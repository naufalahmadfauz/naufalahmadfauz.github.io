"use client";

import { useEffect, useRef } from "react";
import { finePointer, reducedMotion } from "./navigation";

function createParticles(width: number, height: number) {
  const count = Math.round(Math.min(160, Math.max(50, (width * height) / 14000)));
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
    const fine = matchMedia(finePointer);
    let motion = !preference.matches;
    const mouse = { x: Infinity, y: Infinity };
    const follower = { x: 0, y: 0 };
    let particles: ReturnType<typeof createParticles> = [];
    let originalCount = 0;
    let freckleCount = 0;
    let clearSky = false;
    let startY = Infinity;
    let descent = 1;
    let frame = 0;
    let last = performance.now();

    const draw = (now: number) => {
      const delta = motion ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const height = innerHeight + 20;
      const scroll = window.scrollY;
      context.clearRect(0, 0, innerWidth, innerHeight);
      const phase = motion ? now / (clearSky ? 3000 : 1800) : 0;
      let count = originalCount;
      if (clearSky) count = scroll + height > startY ? freckleCount : 0;
      else if (scroll + height > startY) count = particles.length;
      for (let i = 0; i < count; i++) {
        const particle = particles[i];
        const x = particle.x + particle.drift * Math.sin(phase + particle.phase);
        const offset = motion ? scroll * particle.parallax : 0;
        const float = clearSky ? particle.velocity * Math.cos(phase * 0.8 + particle.phase) : 0;
        const y = ((((particle.y + float - offset) % height) + height) % height) - 10;
        const below = scroll + y - startY;
        if (clearSky && below < 0) continue;
        const snow = clearSky ? 0 : Math.min(1, Math.max(0, below / descent)) ** 0.65;
        if (!clearSky) {
          particle.y += (particle.velocity + snow * (9 + 8 * particle.radius)) * delta;
          if (i >= originalCount && !snow) continue;
        }
        const distance = Math.hypot(x - mouse.x, y - mouse.y);
        const glow = Math.max(0, 1 - distance / 180) ** 2;
        const radius = particle.radius * (1 + snow * (i % 13 === 0 ? 1.05 : 0.36)) + glow * 1.6;
        if (clearSky) {
          // A few blue flecks stay visible where the sky fades to nearly white.
          const fade = Math.min(1, below / 48);
          context.fillStyle = i % 5 === 0 && glow < 0.1
            ? `rgba(38,116,165,${fade * 0.44})`
            : `rgba(255,255,249,${fade * Math.min(1, 0.62 + radius * 0.16 + glow)})`;
        } else if (snow) {
          const base = i < originalCount ? 0.08 + 0.05 * particle.radius : 0;
          const alpha = base + snow * (0.38 + 0.25 * particle.radius - base);
          if (particle.radius > 1.8 || glow) {
            context.fillStyle = `rgba(235,251,255,${snow * 0.14 + glow * 0.24})`;
            context.beginPath();
            context.arc(x, y, radius * 1.9, 0, 2 * Math.PI);
            context.fill();
          }
          context.fillStyle = `rgba(255,255,255,${Math.min(1, alpha + glow)})`;
        } else {
          context.fillStyle = glow > 0.02
            ? `rgba(160,245,214,${0.22 + 0.7 * glow})`
            : `rgba(236,231,220,${0.08 + 0.05 * particle.radius})`;
        }
        context.beginPath();
        context.arc(x, y, radius, 0, 2 * Math.PI);
        context.fill();
      }
      if (pointer.dataset.visible) {
        follower.x += (mouse.x - follower.x) * 0.18;
        follower.y += (mouse.y - follower.y) * 0.18;
        ring.current!.style.transform = `translate(${follower.x}px, ${follower.y}px)`;
      }
      if (motion) frame = requestAnimationFrame(draw);
    };

    const still = () => {
      if (!motion) draw(0);
    };
    const measureParticles = () => {
      const variant = document.documentElement.dataset.winter;
      clearSky = variant === "A";
      const start = document.getElementById(clearSky ? "who" : "signal");
      const end = document.getElementById("contact");
      if (variant && variant !== "D" && start && end) {
        startY = start.getBoundingClientRect().top + window.scrollY;
        descent = end.getBoundingClientRect().top + window.scrollY - startY;
      } else startY = Infinity;
      still();
    };
    const resize = () => {
      const scale = Math.min(devicePixelRatio, 2);
      layer.width = Math.round(innerWidth * scale);
      layer.height = Math.round(innerHeight * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      particles = createParticles(innerWidth, innerHeight);
      originalCount = particles.length;
      if (process.env.NODE_ENV !== "production") {
        freckleCount = Math.min(originalCount * 2, Math.max(68, Math.round(innerWidth * innerHeight / 7000)));
        particles.push(...createParticles(innerWidth, innerHeight), ...createParticles(innerWidth, innerHeight));
      }
      still();
    };
    const visibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && motion) frame = requestAnimationFrame(draw);
    };
    const updateMotion = () => {
      motion = !preference.matches;
      document.documentElement.classList.toggle("has-cursor", fine.matches && motion);
      delete pointer.dataset.visible;
      mouse.x = mouse.y = Infinity;
      visibility();
      still();
    };
    const move = (event: PointerEvent) => {
      if (!motion) return;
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
    };

    resize();
    updateMotion();
    const controller = new AbortController();
    const { signal } = controller;
    window.addEventListener("resize", resize, { signal });
    document.addEventListener("visibilitychange", visibility, { signal });
    preference.addEventListener("change", updateMotion, { signal });
    if (process.env.NODE_ENV !== "production") {
      const observer = new ResizeObserver(measureParticles);
      observer.observe(document.body);
      signal.addEventListener("abort", () => observer.disconnect());
      window.addEventListener("winter-change", measureParticles, { signal });
      window.addEventListener("scroll", still, { signal, passive: true });
      measureParticles();
    }
    if (fine.matches) {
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
          mouse.x = mouse.y = Infinity;
        },
        { signal },
      );
    }
    return () => {
      document.documentElement.classList.remove("has-cursor");
      controller.abort();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="night-sky" aria-hidden="true" />
      <canvas className="snow" ref={canvas} aria-hidden="true" />
      <div className="cursor" ref={cursor} aria-hidden="true">
        <span className="cursor-dot" ref={dot} />
        <span className="cursor-ring" ref={ring}>
          <span ref={label} />
        </span>
      </div>
    </>
  );
}
