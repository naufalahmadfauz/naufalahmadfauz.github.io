import type { ReactNode } from "react";
import { zones } from "../../content/zones";
import { numberLabel } from "./format";

type ZoneProps = {
  index: 1 | 2 | 3 | 4;
  aside: string;
  filters?: ReactNode;
  children: ReactNode;
};

export function Zone({ index, aside, filters, children }: ZoneProps) {
  const { id, depth, name, range, hint } = zones[index];
  const isVoid = id === "void";
  return (
    <section
      id={id}
      className={`wrap zone${isVoid ? " void" : ""}`}
      data-depth={depth}
      aria-labelledby={`${id}-title`}
    >
      <div className="zone-head reveal">
        <div>
          <p className="zone-index">
            <span className="mono">
              <b>{numberLabel(index)}</b> {name}
              {!isVoid && " zone"}
            </span>
            <span className="mono">{range}</span>
          </p>
          {!isVoid && (
            <h2 id={`${id}-title`} className="display zone-title">
              {hint}
            </h2>
          )}
        </div>
        {filters ? (
          <div className="zone-aside">
            <p className="voice lead">{aside}</p>
            {filters}
          </div>
        ) : (
          <p className={isVoid ? "mono zone-aside" : "voice zone-aside lead"}>{aside}</p>
        )}
      </div>
      {children}
    </section>
  );
}
