"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Photo } from "../../content/photos";
import { Filters } from "./filters";
import { delay, numberLabel } from "./format";
import { reducedMotion, useDialog } from "./navigation";

const batchSize = 12;
const speeds = [-0.03, 0.045, -0.018];
const narrow = "(max-width: 720px)";

function watchWidth(update: () => void) {
  const media = matchMedia(narrow);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

function arrangePhotos(images: Photo[], count: number) {
  // Estimate heights in column widths, including the stagger and gaps.
  const heights: number[] = Array.from({ length: count }, (_, i) => (i === 1 ? 0.3 : 0));
  const columns: number[][] = heights.map(() => []);
  images.forEach(({ width, height }, index) => {
    const column = index < count ? index : heights.indexOf(Math.min(...heights));
    columns[column].push(index);
    heights[column] += height / width + 0.07;
  });
  return columns;
}

function useParallax(columnCount: number) {
  const columns = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const group = columns.current;
    if (!group) return;
    const preference = matchMedia(reducedMotion);
    const items = Array.from(group.children) as HTMLElement[];
    let frame = 0;
    let visible = false;
    const update = () => {
      frame = 0;
      const rect = group.getBoundingClientRect();
      // Keep the movement gentle over the entire collection as more photos appear.
      const travel = rect.height + innerHeight;
      const progress = (innerHeight - rect.top) / travel;
      const distance = (0.5 - progress) * Math.min(travel, 1800);
      items.forEach((item, i) => {
        item.style.transform = `translate3d(0, ${(distance * speeds[i]).toFixed(1)}px, 0)`;
      });
    };
    const schedule = () => {
      if (visible && !preference.matches && !frame) frame = requestAnimationFrame(update);
    };
    const changeMotion = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      items.forEach((item) => item.style.removeProperty("transform"));
      schedule();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(group);
    const resize = new ResizeObserver(schedule);
    resize.observe(group);
    preference.addEventListener("change", changeMotion);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", changeMotion);
      window.removeEventListener("scroll", schedule);
    };
  }, [columnCount]);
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
  const swiped = useRef(false);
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
      aria-label="Photo viewer"
      data-lenis-prevent=""
    >
      <div className="lightbox-bar">
        <p className="mono" aria-live="polite" aria-atomic="true">
          <b>{numberLabel(index + 1)}</b> / {numberLabel(images.length)}
          {photo.location && ` · ${photo.location}`} · {photo.category}
        </p>
        <button type="button" className="icon-button" onClick={close} aria-label="Close">
          <X aria-hidden="true" size={18} strokeWidth={1.5} />
        </button>
      </div>
      <div
        className="lightbox-stage"
        onClick={(event) => {
          if (!swiped.current && event.target === event.currentTarget) close();
        }}
        onPointerDown={(event) => {
          swiped.current = false;
          start.current = event.clientX;
        }}
        onPointerCancel={() => {
          start.current = null;
        }}
        onPointerUp={(event) => {
          if (start.current === null) return;
          const delta = event.clientX - start.current;
          swiped.current = Math.abs(delta) > 50;
          if (delta > 50) previous();
          if (delta < -50) next();
          start.current = null;
        }}
      >
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes={`min(91vw, ${Math.ceil(100 * photo.width / photo.height)}vh)`}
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

export function Gallery({ photos, credit }: { photos: Photo[]; credit?: string }) {
  const [category, setCategory] = useState("All");
  const [limit, setLimit] = useState(batchSize);
  const [selected, setSelected] = useState<number | null>(null);
  const columnCount = useSyncExternalStore(
    watchWidth,
    () => (matchMedia(narrow).matches ? 2 : 3),
    () => 3,
  );
  const columns = useParallax(columnCount);
  const firstInBatch = useRef<HTMLButtonElement>(null);
  const focusBatch = useRef(false);
  const images = photos.filter((photo) => category === "All" || photo.category === category);
  const visible = images.slice(0, limit);
  const remaining = images.length - visible.length;

  useEffect(() => {
    if (focusBatch.current) firstInBatch.current?.focus();
    focusBatch.current = false;
  }, [limit]);

  return (
    <section id="photos" aria-labelledby="photos-title">
      <div className="layer-head reveal">
        <h3 id="photos-title" className="display layer-title">
          Photos
        </h3>
        <div>
          {credit && <p className="voice layer-aside lead">{credit}</p>}
          <Filters
            label="photos"
            items={photos}
            selected={category}
            onSelect={(value) => {
              setCategory(value);
              setLimit(batchSize);
            }}
          />
        </div>
      </div>
      <div ref={columns} className="photo-columns">
        {arrangePhotos(visible, columnCount).map((indices, column) => (
          <div className="photo-column" key={column}>
            {indices.map((index) => {
              const photo = visible[index];
              return (
                <figure key={photo.src} className="photo reveal" style={delay(column * 70)}>
                  <button
                    ref={index === limit - batchSize ? firstInBatch : undefined}
                    type="button"
                    data-cursor="View"
                    aria-haspopup="dialog"
                    aria-label={`View photo ${index + 1}: ${photo.alt}`}
                    onClick={() => setSelected(index)}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(max-width: 720px) 50vw, 33vw"
                    />
                  </button>
                  <figcaption>
                    {photo.location && <span className="mono">{photo.location}</span>}
                    <span className="mono">{photo.category}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        ))}
      </div>
      {remaining > 0 && (
        <div className="photos-foot">
          <button
            type="button"
            className="button"
            onClick={(event) => {
              // Keyboard users would otherwise tab past the new photos into Ground.
              focusBatch.current = event.detail === 0;
              setLimit(limit + batchSize);
            }}
          >
            Show {Math.min(batchSize, remaining)} more · {remaining} left
          </button>
        </div>
      )}
      {selected !== null && <Lightbox images={images} index={selected} onChange={setSelected} />}
    </section>
  );
}
