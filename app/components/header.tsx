"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { formatAltitude, layers } from "../../content/layers";
import { profile, socials } from "../../content/profile";
import { newTab, numberLabel } from "./format";
import { SiteLink, useDialog } from "./navigation";

// Give the low clouds enough room for their labels on the rail.
const railPosition = (altitude: number) => 1 - Math.sqrt(altitude / layers[0].altitude);
const stratus = layers[3].altitude;

// The fixed controls cross dusk at different times. Measure their positions
// together with the stops so scrolling doesn't require a layout read per label.
function measureDusk(track: HTMLSpanElement | null) {
  const signal = document.querySelector("#signal");
  const top = signal ? signal.getBoundingClientRect().top + window.scrollY : Infinity;
  const controls = Array.from(document.querySelectorAll(".header, .rail-stop"), (element) => {
    const rect = element.getBoundingClientRect();
    return { element, y: rect.top + rect.height / 2 };
  });
  return { top, controls, rail: track?.getBoundingClientRect() };
}

function measureStops() {
  const bottom = document.documentElement.scrollHeight - innerHeight;
  return Array.from(document.querySelectorAll<HTMLElement>("[data-altitude]"), (element) => ({
    top: Math.min(bottom, Math.round(element.getBoundingClientRect().top + window.scrollY)),
    altitude: Number(element.dataset.altitude),
  }));
}

function altitudeAt(y: number, stops: ReturnType<typeof measureStops>) {
  if (!stops.length) return 0;
  if (y <= stops[0].top) return stops[0].altitude;
  for (let i = 1; i < stops.length; i++) {
    const from = stops[i - 1];
    const to = stops[i];
    if (y <= to.top) {
      const fraction = (y - from.top) / (to.top - from.top);
      return from.altitude + fraction * (to.altitude - from.altitude);
    }
  }
  return stops[stops.length - 1].altitude;
}

function useAltitude(pathname: string) {
  const output = useRef<HTMLOutputElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  const track = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(layers[0].id);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let stops = measureStops();
    let dusk = measureDusk(track.current);
    let frame = 0;
    const paint = () => {
      frame = 0;
      const scroll = window.scrollY;
      const altitude = altitudeAt(Math.round(scroll), stops);
      const boundary = dusk.top - scroll;
      const offset = railPosition(altitude) * (dusk.rail?.height ?? 0);
      if (marker.current) {
        marker.current.style.transform = `translateY(${offset.toFixed(1)}px)`;
        marker.current.toggleAttribute("data-dark", (dusk.rail?.top ?? 0) + offset >= boundary);
      }
      if (output.current) output.current.value = formatAltitude(altitude);
      const night = Math.max(0, 1 - altitude / stratus);
      document.documentElement.style.setProperty("--night", `${(night * 100).toFixed(2)}%`);
      for (const { element, y } of dusk.controls) {
        element.toggleAttribute("data-dark", y >= boundary);
        element.toggleAttribute("data-dusk", Math.abs(y - boundary) < 96);
      }
      setScrolled(scroll > 24);
      setActive(layers.findLast((layer) => altitude <= layer.altitude)?.id ?? layers[0].id);
    };
    const update = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const measure = () => {
      stops = measureStops();
      dusk = measureDusk(track.current);
      update();
    };
    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    const timer = window.setTimeout(measure, 800);
    paint();
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
    };
  }, [pathname]);

  return { active, scrolled, output, track, marker };
}

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: profile.timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 20000);
    return () => clearInterval(timer);
  }, []);
  return <b>{time}</b>;
}

export function Header() {
  const pathname = usePathname();
  const home = pathname === "/";
  const initialAltitude = home
    ? layers[0].altitude
    : pathname.startsWith("/projects")
      ? layers[2].altitude
      : 0;
  const hrefFor = (id: string) => `${home ? "" : "/"}#${id}`;
  const { active, scrolled, output, track, marker } = useAltitude(pathname);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  const panel = useDialog(open, close, button);
  const links = [
    ...layers.map((layer) => ({ ...layer, href: hrefFor(layer.id) })),
    { name: "Catalog", hint: "All projects", href: "/projects" },
  ];

  return (
    <>
      <header className={`header${scrolled ? " is-scrolled" : ""}`}>
        <SiteLink
          href="/"
          className="wordmark"
          aria-label={`${profile.name} — back to Cirrus`}
          onClick={close}
        >
          <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true" fill="none">
            <path
              d="M9.2 14.6C9.9 10.9 12.6 8.5 16 8.5s6.1 2.4 6.8 6.1"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <ellipse cx="16" cy="17.5" rx="13" ry="5" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="16" cy="22.4" r="1" fill="currentColor" />
          </svg>
          <span>{profile.name}</span>
        </SiteLink>
        <div className="header-tools">
          <p className="gauge" title={`Altitude above Alun-Alun ${profile.city}`}>
            <small>Altitude</small>
            <output ref={output} aria-live="off" aria-label="Current altitude">
              {formatAltitude(initialAltitude)}
            </output>
          </p>
          <button
            ref={button}
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(!open)}
          >
            <span>{open ? "Close" : "Menu"}</span>
            <i aria-hidden="true" />
          </button>
        </div>
      </header>
      <div
        ref={panel}
        id="site-menu"
        className="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        data-open={open}
        aria-hidden={!open}
        inert={!open}
        data-lenis-prevent=""
      >
        <div />
        <div className="menu-body">
          <nav className="menu-layers" aria-label="Sky layers">
            {links.map(({ name, hint, href }, index) => (
              <SiteLink
                key={name}
                href={href}
                onClick={close}
                className="menu-layer"
                style={{ "--i": index } as CSSProperties}
              >
                <span className="mono">{numberLabel(index)}</span>
                <span>{name}</span>
                <span className="menu-layer-hint">{hint}</span>
              </SiteLink>
            ))}
          </nav>
          <div className="menu-side">
            <div>
              <p className="mono">Elsewhere</p>
              <ul>
                {socials.map(({ name, handle, href }) => (
                  <li key={name}>
                    <a href={href} {...(href.startsWith("https:") ? newTab : {})}>
                      {name}
                      <small>{handle}</small>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="menu-foot">
          <p className="mono">
            {profile.city}, {profile.country} · <Clock /> WIB · {profile.coordinates}
          </p>
          <p className="mono">
            <SiteLink href="/legal" onClick={close}>
              Legal
            </SiteLink>{" "}
            ·{" "}
            <SiteLink href="/privacy" onClick={close}>
              Privacy
            </SiteLink>
          </p>
        </div>
      </div>
      <nav className="rail" aria-label="Altitude">
        <span ref={track} className="rail-track" aria-hidden="true" />
        <span className="rail-ticks" aria-hidden="true" />
        <span ref={marker} className="rail-marker" aria-hidden="true" />
        {layers.map((layer) => {
          const position = railPosition(layer.altitude);
          return (
            <SiteLink
              key={layer.id}
              href={hrefFor(layer.id)}
              className="rail-stop"
              style={{
                top: `calc(8px + ${(position * 100).toFixed(2)}% - ${(position * 16).toFixed(1)}px)`,
              }}
              aria-current={home && active === layer.id ? "true" : undefined}
            >
              {layer.name}
              <span>{formatAltitude(layer.altitude)}</span>
            </SiteLink>
          );
        })}
      </nav>
    </>
  );
}
