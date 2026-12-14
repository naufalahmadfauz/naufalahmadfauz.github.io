"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { photos, type Photo } from "../../content/photos";
import { Filters } from "./filters";
import { delay, numberLabel } from "./format";
import { reducedMotion, useDialog } from "./navigation";
import { Zone } from "./zone";

const batchSize = 12;
const speeds = [-0.03, 0.045, -0.018];

function useParallax() {
  const columns = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const group = columns.current;
    if (!group || matchMedia(reducedMotion).matches) return;
    const items = Array.from(group.children) as HTMLElement[];
    let frame = 0;
    let visible = false;
    const update = () => {
      frame = 0;
      const rect = group.getBoundingClientRect();
      const distance = Math.max(-900, Math.min(900, rect.top + (rect.height - innerHeight) / 2));
      items.forEach((item, i) => {
        item.style.transform = `translate3d(0, ${(distance * speeds[i]).toFixed(1)}px, 0)`;
      });
    };
    const schedule = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(group);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return columns;
}

type LightboxProps = {
  images: Photo[];
  index: number;
  onChange: (index: number | null) => void;
};

function Lightbox({ images, index, onChange }: LightboxProps) {
  const photo = images[index];
  const start = useRef<number | null>(null);
  const close = () => onChange(null);
  const previous = () => {
    if (index > 0) onChange(index - 1);
  };
  const next = () => {
    if (index < images.length - 1) onChange(index + 1);
  };
  const panel = useDialog(true, close, undefined, (key) => {
    if (key === "ArrowLeft") previous();
    if (key === "ArrowRight") next();
  });

  return (
    <div
      ref={panel}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${images.length}: ${photo.location}`}
    >
      <div className="lightbox-bar">
        <p className="mono">
          <b>{numberLabel(index + 1)}</b> / {numberLabel(images.length)} · {photo.location} ·{" "}
          {photo.category}
        </p>
        <button type="button" className="icon-button" onClick={close} aria-label="Close">
          <X aria-hidden="true" size={18} strokeWidth={1.5} />
        </button>
      </div>
      <div
        className="lightbox-stage"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onPointerDown={(event) => {
          start.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (start.current === null) return;
          const delta = event.clientX - start.current;
          if (delta > 50) previous();
          if (delta < -50) next();
          start.current = null;
        }}
      >
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          width={1600}
          height={1600}
          sizes="100vw"
          loading="eager"
          draggable={false}
        />
      </div>
      <div className="lightbox-bar">
        <div>
          <button
            type="button"
            className="icon-button"
            onClick={previous}
            aria-label="Previous photo"
            disabled={index === 0}
          >
            <ChevronLeft aria-hidden="true" size={18} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            className="icon-button"
            onClick={next}
            aria-label="Next photo"
            disabled={index === images.length - 1}
          >
            <ChevronRight aria-hidden="true" size={18} strokeWidth={1.5} />
          </button>
        </div>
        <p className="mono">← → to move · Esc to close</p>
      </div>
    </div>
  );
}

export function Gallery() {
  const [category, setCategory] = useState("All");
  const [limit, setLimit] = useState(batchSize);
  const [selected, setSelected] = useState<number | null>(null);
  const columns = useParallax();
  const images = photos.filter((photo) => category === "All" || photo.category === category);
  const visible = images.slice(0, limit);
  const remaining = images.length - visible.length;
  const filters = (
    <Filters
      label="photos"
      items={photos}
      selected={category}
      onSelect={(value) => {
        setCategory(value);
        setLimit(batchSize);
      }}
    />
  );

  return (
    <Zone index={3} aside="Berlin and elsewhere, since 2021." filters={filters}>
      <div ref={columns} className="photo-columns">
        {speeds.map((speed, column) => (
          <div className="photo-column" key={speed}>
            {visible.map(
              (photo, index) =>
                index % speeds.length === column && (
                  <figure key={photo.src} className="photo reveal" style={delay(column * 70)}>
                    <button
                      type="button"
                      data-cursor="View"
                      aria-label={`Open ${photo.category.toLowerCase()} photo, ${photo.location}`}
                      onClick={() => setSelected(index)}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={800}
                        height={1000}
                        sizes="(max-width: 720px) 50vw, 33vw"
                        style={{ height: "auto" }}
                      />
                    </button>
                    <figcaption>
                      <span className="mono">{photo.location}</span>
                      <span className="mono">{photo.category}</span>
                    </figcaption>
                  </figure>
                ),
            )}
          </div>
        ))}
      </div>
      {remaining > 0 && (
        <div className="photos-foot">
          <button type="button" className="button" onClick={() => setLimit(limit + batchSize)}>
            Surface {Math.min(batchSize, remaining)} more · {remaining} left
          </button>
        </div>
      )}
      {selected !== null && <Lightbox images={images} index={selected} onChange={setSelected} />}
    </Zone>
  );
}
