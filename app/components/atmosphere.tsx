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
    const motion = !matchMedia(reducedMotion).matches;
    const interactive = motion && matchMedia(finePointer).matches;
    const mouse = { x: Infinity, y: Infinity };
    const follower = { x: 0, y: 0 };
    let particles: ReturnType<typeof createParticles> = [];
    let frame = 0;
    let last = performance.now();

    const draw = (now: number) => {
      const delta = Math.min(0.05, (now - last) / 1000);
      last = now;
      const height = innerHeight + 20;
      const scroll = window.scrollY;
      context.clearRect(0, 0, innerWidth, innerHeight);
      for (const particle of particles) {
        particle.y += particle.velocity * delta;
        if (particle.y > innerHeight + 10) {
          particle.y = -10;
          particle.x = Math.random() * innerWidth;
        }
        const x = particle.x + particle.drift * Math.sin(now / 1800 + particle.phase);
        const y = ((((particle.y - scroll * particle.parallax) % height) + height) % height) - 10;
        const distance = Math.hypot(x - mouse.x, y - mouse.y);
        const glow = Math.max(0, 1 - distance / 180) ** 2;
        context.fillStyle =
          glow > 0.02
            ? `rgba(160,245,214,${0.22 + 0.7 * glow})`
            : `rgba(236,231,220,${0.08 + 0.05 * particle.radius})`;
        context.beginPath();
        context.arc(x, y, particle.radius + glow * 1.6, 0, 2 * Math.PI);
        context.fill();
      }
      if (pointer.dataset.visible) {
        follower.x += (mouse.x - follower.x) * 0.18;
        follower.y += (mouse.y - follower.y) * 0.18;
        ring.current!.style.transform = `translate(${follower.x}px, ${follower.y}px)`;
      }
      if (motion) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const scale = Math.min(devicePixelRatio, 2);
      layer.width = Math.round(innerWidth * scale);
      layer.height = Math.round(innerHeight * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      particles = createParticles(innerWidth, innerHeight);
      if (!motion) draw(performance.now());
    };
    const visibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && motion) frame = requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => {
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
    visibility();
    const controller = new AbortController();
    const { signal } = controller;
    window.addEventListener("resize", resize, { signal });
    document.addEventListener("visibilitychange", visibility, { signal });
    if (interactive) {
      document.documentElement.classList.add("has-cursor");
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
