import type { ReactNode } from "react";
import { formatAltitude, layers } from "../../content/layers";
import { numberLabel } from "./format";

type LayerProps = {
  index: 1 | 2 | 3 | 4;
  aside: string;
  children: ReactNode;
};

export function Layer({ index, aside, children }: LayerProps) {
  const { id, altitude, name, hint } = layers[index];
  const contact = id === "contact";
  return (
    <section
      id={id}
      className="wrap layer"
      data-altitude={altitude}
      aria-labelledby={`${id}-title`}
    >
      <div className="layer-head reveal">
        <div>
          <p className="layer-index">
            <span className="mono">
              <b>{numberLabel(index)}</b> {name}
            </span>
            <span className="mono">{formatAltitude(altitude)}</span>
          </p>
          {!contact && (
            <h2 id={`${id}-title`} className="display layer-title">
              {hint}
            </h2>
          )}
        </div>
        <p className={contact ? "mono layer-aside" : "voice layer-aside lead"}>{aside}</p>
      </div>
      {children}
    </section>
  );
}
