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
  const [photo, setPhoto] = useState(false);
  useEffect(() => {
    try {
      setPhoto(localStorage.getItem("portrait-mode") === "photo");
    } catch {
      /* Storage can be disabled. */
    }
  }, []);
  function toggle() {
    setPhoto(!photo);
    try {
      localStorage.setItem("portrait-mode", photo ? "drawing" : "photo");
    } catch {
      /* The toggle still works for this visit. */
    }
  }
  const mode = photo ? "photo" : "drawing";
  const sizes = "(max-width: 900px) 320px, 420px";
  return (
    <figure className="portrait reveal" style={delay(120)}>
      <div className="portrait-frame" data-mode={mode}>
        <Image
          className="portrait-drawing"
          src="/meta/avatar.png"
          alt={`Line-drawn portrait of ${profile.name}`}
          width={640}
          height={800}
          sizes={sizes}
        />
        <Image
          className="portrait-photo"
          src="/meta/pfp.jpg"
          alt={`Photograph of ${profile.name}`}
          loading={photo ? "eager" : "lazy"}
          width={1086}
          height={1086}
          sizes={sizes}
        />
      </div>
      <figcaption className="portrait-caption">
        <span className="mono">Portrait · {mode}</span>
        <button type="button" className="toggle" aria-pressed={photo} onClick={toggle}>
          <i aria-hidden="true" />
          Show photo
        </button>
      </figcaption>
    </figure>
  );
}
