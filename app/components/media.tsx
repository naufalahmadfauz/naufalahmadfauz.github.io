"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { profile } from "../../content/profile";
import { delay } from "./format";

export function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      <Image
        src="/meta/coastal-sky.webp"
        fill
        sizes="(max-aspect-ratio: 1/1) 160vh, 110vw"
        alt=""
        preload
      />
    </div>
  );
}

export function Portrait() {
  const [monogram, setMonogram] = useState(false);
  useEffect(() => {
    try {
      setMonogram(localStorage.getItem("portrait-mode") === "monogram");
    } catch {
      /* Storage can be disabled. */
    }
  }, []);
  function toggle() {
    setMonogram(!monogram);
    try {
      localStorage.setItem("portrait-mode", monogram ? "avatar" : "monogram");
    } catch {
      /* The toggle still works for this visit. */
    }
  }
  const mode = monogram ? "monogram" : "avatar";
  return (
    <figure className="portrait reveal" style={delay(120)}>
      <div className="portrait-frame" data-mode={mode}>
        <svg
          className="monogram"
          viewBox="0 0 400 400"
          role="img"
          aria-hidden={!monogram}
          aria-label={`${profile.name}’s N monogram`}
        >
          <g fill="none" stroke="currentColor" opacity=".46">
            <circle cx="200" cy="200" r="146" />
            <ellipse cx="200" cy="200" rx="187" ry="43" transform="rotate(-24 200 200)" />
          </g>
          <path
            fill="currentColor"
            d="M111 296v-9c20-2 25-8 25-32V142c0-19-4-25-25-28v-9h60l81 125v-83c0-24-6-31-27-33v-9h67v9c-21 2-26 9-26 33v150h-16L150 144v111c0 24 5 30 27 32v9z"
          />
          <path
            fill="currentColor"
            d="M324 84q2 23 23 25-21 3-23 25-3-22-24-25 21-2 24-25"
          />
        </svg>
        <Image
          src="/meta/naufal.jpg"
          alt={`${profile.name}’s GitHub avatar`}
          aria-hidden={monogram}
          width={395}
          height={395}
          sizes="(max-width: 900px) 320px, 395px"
        />
      </div>
      <figcaption className="portrait-caption">
        <span className="mono">{mode}</span>
        <button type="button" className="toggle" aria-pressed={monogram} onClick={toggle}>
          <i aria-hidden="true" />
          Show monogram
        </button>
      </figcaption>
    </figure>
  );
}
