"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { profile } from "../../content/profile";
import { delay, publicPath } from "./format";
import { reducedMotion } from "./navigation";

export function Sky() {
  const video = useRef<HTMLVideoElement>(null);
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const media = matchMedia(`${reducedMotion}, (max-width: 860px)`);
    const network = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    const update = () =>
      setAnimate(
        !media.matches && !network?.saveData && !/^(slow-)?2g$/.test(network?.effectiveType ?? ""),
      );
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const update = () => {
      if (document.hidden) player.pause();
      else
        player.play().catch(() => {
          /* Keep the poster when autoplay is blocked. */
        });
    };
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, [animate]);

  return (
    <div className="sky" aria-hidden="true">
      <Image
        src="/meta/stormlight-poster.webp"
        width={1600}
        height={816}
        sizes="100vw"
        alt=""
        preload
      />
      {animate && (
        <video
          ref={video}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          onContextMenu={(event) => event.preventDefault()}
          onPlaying={(event) => {
            event.currentTarget.dataset.ready = "true";
          }}
        >
          <source src={publicPath("/meta/stormlight-loop.mp4")} type="video/mp4" />
        </video>
      )}
      <div className="sky-shade" />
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
