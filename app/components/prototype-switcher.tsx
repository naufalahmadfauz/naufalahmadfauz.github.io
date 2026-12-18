"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { SiteLink } from "./navigation";

type Props = {
  variants: readonly { key: string; name: string }[];
  current: number;
  anchor: string;
};

export function PrototypeSwitcher({ variants, current, anchor }: Props) {
  const router = useRouter();
  const { key, name } = variants[current];
  const change = (step: number) => {
    const next = variants[(current + step + variants.length) % variants.length];
    const url = new URL(location.href);
    url.searchParams.set("variant", next.key);
    router.replace(url.pathname + url.search + url.hash, { scroll: false });
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      if (document.documentElement.classList.contains("is-locked")) return;
      const el = event.target;
      if (el instanceof HTMLElement && (el.isContentEditable || el.closest("input, textarea, select"))) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      change(event.key === "ArrowRight" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (process.env.NODE_ENV === "production") return null;
  return (
    <nav aria-label="Prototype variants" className="prototype-switcher">
      <button type="button" aria-label="Previous variant" onClick={() => change(-1)}>
        <ArrowLeft size={18} aria-hidden="true" />
      </button>
      <SiteLink href={`#${anchor}`} title="Jump to Ground" aria-live="polite">
        <small>Prototype</small>
        {key} · {name}
      </SiteLink>
      <button type="button" aria-label="Next variant" onClick={() => change(1)}>
        <ArrowRight size={18} aria-hidden="true" />
      </button>
    </nav>
  );
}
