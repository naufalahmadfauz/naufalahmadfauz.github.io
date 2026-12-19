"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { finePointer, reducedMotion } from "./navigation";

function createParticles(width: number, height: number, home: boolean) {
  const area = width * height;
  const count = home
    ? Math.round(Math.min(320, Math.max(68, area / 7000)))
    : Math.round(Math.min(160, Math.max(50, area / 14000)));
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: 0.6 + Math.random() * 1.6,
    velocity: 4 + Math.random() * 10,
    drift: 6 + Math.random() * 14,
    phase: Math.random() * Math.PI * 2,
    parallax: 0.15 + Math.random() * 0.35,
  }));
}

export function Atmosphere() {
  const home = usePathname() === "/";
  const canvas = useRef<HTMLCanvasElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const ring = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const layer = canvas.current!;
    const context = layer.getContext("2d");
    if (!context) return;
    const pointer = cursor.current!;
    const preference = matchMedia(reducedMotion);
    const fine = matchMedia(finePointer).matches;
    const mouse = { x: 0, y: 0 };
    const follower = { x: 0, y: 0 };
    let particles: ReturnType<typeof createParticles> = [];
    let horizon = 0;
    let frame = 0;
    let last = performance.now();

    const requestDraw = () => {
      if (!frame && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const draw = (now: number) => {
      frame = 0;
      const motion = !preference.matches;
      const delta = motion ? Math.min(0.05, (now - last) / 1000) : 0;
      const phase = motion ? now / (home ? 3000 : 1800) : 0;
      last = now;
      const height = innerHeight + 20;
      const scroll = motion ? window.scrollY : 0;
      const top = horizon - window.scrollY;
      const count = top < innerHeight ? particles.length : 0;
      const hasPointer = pointer.dataset.visible === "true";
      context.clearRect(0, 0, innerWidth, innerHeight);
      for (let i = 0; i < count; i++) {
        const particle = particles[i];
        // Freckles float in place below the Horizon. Other pages keep their slow fall.
        if (!home) {
          particle.y += particle.velocity * delta;
          if (particle.y > innerHeight + 10) {
            particle.y = -10;
            particle.x = Math.random() * innerWidth;
          }
        }
        const lift = home ? particle.velocity * Math.cos(phase * 0.8 + particle.phase) : 0;
        const offset = particle.y + lift - scroll * particle.parallax;
        const y = (((offset % height) + height) % height) - 10;
        if (home && y < top) continue;
        const x = particle.x + particle.drift * Math.sin(phase + particle.phase);
        const glow = hasPointer
          ? Math.max(0, 1 - Math.hypot(x - mouse.x, y - mouse.y) / 180) ** 2
          : 0;
        const radius = particle.radius + glow * 1.6;
        if (home) {
          // Blue flecks stay visible as the ivory ones blend into Ground.
          const fade = Math.min(1, (y - top) / 48);
          const blue = i % 5 === 0 && glow < 0.1;
          context.fillStyle = blue ? "#2674a5" : "#fffff9";
          context.globalAlpha = fade * (blue ? 0.44 : Math.min(1, 0.62 + radius * 0.16 + glow));
        } else {
          context.fillStyle = glow > 0.02 ? "#a0f5d6" : "#ece7dc";
          context.globalAlpha = glow > 0.02 ? 0.22 + 0.7 * glow : 0.08 + 0.05 * particle.radius;
        }
        context.beginPath();
        context.arc(x, y, radius, 0, 2 * Math.PI);
        context.fill();
      }
      let following = false;
      if (hasPointer) {
        follower.x += (mouse.x - follower.x) * 0.18;
        follower.y += (mouse.y - follower.y) * 0.18;
        ring.current!.style.transform = `translate(${follower.x}px, ${follower.y}px)`;
        following = Math.hypot(mouse.x - follower.x, mouse.y - follower.y) > 0.1;
      }
      if (motion && (count || following)) requestDraw();
    };

    const resize = () => {
      const scale = Math.min(devicePixelRatio, 2);
      layer.width = Math.round(innerWidth * scale);
      layer.height = Math.round(innerHeight * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      particles = createParticles(innerWidth, innerHeight, home);
      requestDraw();
    };
    const visibility = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      requestDraw();
    };
    const updateMotion = () => {
      document.documentElement.classList.toggle("has-cursor", fine && !preference.matches);
      delete pointer.dataset.visible;
      delete pointer.dataset.pressed;
      requestDraw();
    };
    const move = (event: PointerEvent) => {
      if (preference.matches) return;
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      if (!pointer.dataset.visible) {
        Object.assign(follower, mouse);
        pointer.dataset.visible = "true";
      }
      dot.current!.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;
      const target = event.target instanceof Element ? event.target : null;
      const text = target?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor;
      pointer.dataset.mode = text ? "view" : target?.closest("a, button") ? "link" : "default";
      if (text && label.current!.textContent !== text) label.current!.textContent = text;
      requestDraw();
    };

    resize();
    updateMotion();
    const controller = new AbortController();
    const { signal } = controller;
    window.addEventListener("resize", resize, { signal });
    document.addEventListener("visibilitychange", visibility, { signal });
    preference.addEventListener("change", updateMotion, { signal });
    if (home) {
      const measureHorizon = () => {
        const who = document.getElementById("who");
        horizon = who ? who.getBoundingClientRect().top + window.scrollY : Infinity;
        requestDraw();
      };
      const observer = new ResizeObserver(measureHorizon);
      observer.observe(document.body);
      signal.addEventListener("abort", () => observer.disconnect());
      window.addEventListener("scroll", requestDraw, { signal, passive: true });
      measureHorizon();
    }
    if (fine) {
      window.addEventListener("pointermove", move, { signal, passive: true });
      window.addEventListener(
        "pointerdown",
        () => {
          pointer.dataset.pressed = "true";
        },
        { signal },
      );
      window.addEventListener(
        "pointerup",
        () => {
          delete pointer.dataset.pressed;
        },
        { signal },
      );
      document.addEventListener(
        "mouseleave",
        () => {
          delete pointer.dataset.visible;
        },
        { signal },
      );
    }
    return () => {
      document.documentElement.classList.remove("has-cursor");
      controller.abort();
      cancelAnimationFrame(frame);
    };
  }, [home]);

  return (
    <>
      {!home && <div className="page-sky" aria-hidden="true" />}
      <canvas className="particles" ref={canvas} aria-hidden="true" />
      <div className="cursor" ref={cursor} aria-hidden="true">
        <span className="cursor-dot" ref={dot} />
        <span className="cursor-ring" ref={ring}>
          <span ref={label} />
        </span>
      </div>
    </>
  );
}
