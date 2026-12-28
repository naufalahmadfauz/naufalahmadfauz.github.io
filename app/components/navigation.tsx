"use client";

import Lenis from "lenis";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useEffectEvent,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
  type RefObject,
} from "react";

export const finePointer = "(pointer: fine) and (hover: hover)";
export const reducedMotion = "(prefers-reduced-motion: reduce)";

const oldBookmarks = new Map([
  ["#surface", "#home"],
  ["#photos", "#signal"],
  ["#void", "#contact"],
]);

const NavigationContext = createContext<{
  navigate: (href: string) => void;
  lock: (locked: boolean) => void;
} | null>(null);

function useReveals() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.classList.add("is-in");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -8%", threshold: 0.05 },
    );

    // A filter change or another batch of photos can add elements after mount.
    const watch = (element: Element) => {
      const selector = ".reveal:not(.is-in)";
      if (element.matches(selector)) observer.observe(element);
      element.querySelectorAll(selector).forEach((item) => observer.observe(item));
    };
    watch(document.body);
    const mutations = new MutationObserver((records) => {
      for (const { addedNodes } of records) {
        addedNodes.forEach((node) => {
          if (node instanceof Element) watch(node);
        });
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);
}

export function Navigation({ children }: { children: ReactNode }) {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const router = useRouter();
  const scroller = useRef<Lenis | null>(null);
  const [phase, setPhase] = useState<"idle" | "in" | "hold" | "out">("idle");
  const destination = useRef("");
  useReveals();

  useEffect(() => {
    if (!matchMedia(finePointer).matches) return;
    const preference = matchMedia(reducedMotion);
    const update = () => {
      scroller.current?.destroy();
      scroller.current = preference.matches
        ? null
        : new Lenis({ lerp: 0.11, autoRaf: true, smoothWheel: true });
      if (document.documentElement.classList.contains("is-locked")) scroller.current?.stop();
    };
    update();
    preference.addEventListener("change", update);
    return () => {
      preference.removeEventListener("change", update);
      scroller.current?.destroy();
      scroller.current = null;
    };
  }, []);

  const lock = useCallback((locked: boolean) => {
    document.documentElement.classList.toggle("is-locked", locked);
    if (locked) scroller.current?.stop();
    else scroller.current?.start();
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const [page, hash] = href.split("#");
      if (page && page !== pathname) {
        if (matchMedia(reducedMotion).matches) router.push(href);
        else {
          destination.current = href;
          setPhase("in");
        }
        return;
      }

      // Let an open menu release its scroll lock before starting the descent.
      requestAnimationFrame(() => {
        const id = hash || "top";
        const target = document.getElementById(id);
        if (!target) return;
        if (scroller.current) {
          // Match the rail's measured stop even during a fractional wheel animation.
          const top = Math.round(target.getBoundingClientRect().top + window.scrollY);
          const offset = -parseFloat(getComputedStyle(target).scrollMarginTop);
          scroller.current.scrollTo(top, { duration: 1.4, offset });
        } else {
          target.scrollIntoView({
            behavior: matchMedia(reducedMotion).matches ? "instant" : "smooth",
          });
        }
        history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
      });
    },
    [pathname, router],
  );

  useEffect(() => {
    const restore = () => {
      // A gallery selection restores the original #photos destination within Stratus.
      let target = document.getElementById(location.hash.slice(1));
      const alias = pathname === "/" && oldBookmarks.get(location.hash);
      if (!target && alias) {
        history.replaceState(history.state, "", alias);
        target = document.getElementById(alias.slice(1));
      }
      if (target) target.scrollIntoView({ behavior: "instant" });
      else if (destination.current) window.scrollTo({ top: 0, behavior: "instant" });
      scroller.current?.resize();
    };
    const timer = window.setTimeout(restore, 40);
    window.addEventListener("hashchange", restore);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("hashchange", restore);
    };
  }, [pathname]);

  useEffect(() => {
    if (phase === "idle") return;
    const arrived = destination.current.split("#")[0] === pathname;
    const timer = window.setTimeout(
      () => {
        if (phase === "in") {
          setPhase("hold");
          router.push(destination.current);
        } else if (phase === "hold") {
          setPhase("out");
        } else {
          destination.current = "";
          setPhase("idle");
        }
      },
      phase === "in" ? 520 : phase === "out" ? 740 : arrived ? 120 : 2500,
    );
    return () => clearTimeout(timer);
  }, [phase, pathname, router]);

  const actions = useMemo(() => ({ navigate, lock }), [navigate, lock]);
  return (
    <NavigationContext.Provider value={actions}>
      {children}
      <div className="curtain" data-state={phase} aria-hidden="true" />
    </NavigationContext.Provider>
  );
}

type LinkProps = ComponentPropsWithoutRef<"a"> & { href: string };

export function SiteLink({ href, ...props }: LinkProps) {
  const { navigate } = useContext(NavigationContext)!;
  return (
    <Link
      {...props}
      href={href}
      prefetch={false}
      onNavigate={(event) => {
        event.preventDefault();
        navigate(href);
      }}
    />
  );
}

// The menu's close button sits in the header, outside its dialog.
export function useDialog(
  open: boolean,
  onClose: () => void,
  trigger?: RefObject<HTMLButtonElement | null>,
  onKey?: (key: string) => void,
) {
  const dialog = useRef<HTMLDivElement>(null);
  const { lock } = useContext(NavigationContext)!;
  const handleKey = useEffectEvent((key: string) => {
    if (key === "Escape") onClose();
    else onKey?.(key);
  });

  useEffect(() => {
    const panel = dialog.current;
    if (!open || !panel) return;
    const previous = trigger?.current ?? document.activeElement;
    const controls = () =>
      Array.from(panel.querySelectorAll<HTMLElement>("a[href], button:enabled"));
    lock(true);
    controls()[0]?.focus({ preventScroll: true });

    function keydown(event: KeyboardEvent) {
      handleKey(event.key);
      if (event.key !== "Tab") return;
      const buttons = controls();
      const first = trigger?.current ?? buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey ? document.activeElement === first : document.activeElement === last) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    }
    document.addEventListener("keydown", keydown);
    return () => {
      document.removeEventListener("keydown", keydown);
      lock(false);
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, [lock, open, trigger]);
  return dialog;
}
