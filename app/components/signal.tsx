import type { CSSProperties } from "react";
import activity from "../../content/activity.json";
import { photoCredit, photos } from "../../content/photos";
import { kit, profile } from "../../content/profile";
import { newTab } from "./format";
import { Gallery } from "./gallery";
import { Layer } from "./layer";

const total = activity.days.reduce((sum, day) => sum + day.count, 0);
const month = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short" });
const weekMs = 7 * 24 * 60 * 60 * 1000;
const asOf = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });
const months = activity.days
  .filter(({ date }) => date.endsWith("-01"))
  .map(({ date }) => ({
    label: month.format(new Date(date)),
    week: Math.floor((Date.parse(date) - Date.parse(activity.from)) / weekMs),
  }));

export function Signal() {
  return (
    <Layer index={3} aside={`As of ${asOf.format(new Date(activity.to))}.`}>
      <SignalGrid />
      {photos.length > 0 && <Gallery photos={photos} credit={photoCredit} />}
    </Layer>
  );
}

function SignalGrid() {
  return (
    <div className="signal-grid">
      <div className="signal-block reveal">
        <div className="signal-head">
          <h3>GitHub</h3>
          <span className="mono">
            <b>{total}</b> contributions · last 12 months
          </span>
        </div>
        <div className="echo-scroll">
          <div
            className="echo"
            role="img"
            aria-label={`${total} GitHub contributions between ${activity.from} and ${activity.to}`}
          >
            <div className="echo-months" aria-hidden="true">
              {months.map(({ label, week }) => (
                <span key={week} style={{ "--week": week } as CSSProperties}>
                  {label}
                </span>
              ))}
            </div>
            <div className="echo-grid" aria-hidden="true">
              {activity.days.map(({ date, level, count }) => (
                <span
                  className="echo-cell"
                  key={date}
                  data-level={level}
                  title={`${count} contribution${count === 1 ? "" : "s"} on ${date}`}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="signal-foot">
          <a className="mono link" href={profile.github} {...newTab}>
            More on GitHub ↗
          </a>
          <span className="echo-legend" aria-hidden="true">
            <span className="mono">Quiet</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <i key={level} className="echo-cell" data-level={level} />
            ))}
            <span className="mono">Loud</span>
          </span>
        </div>
      </div>
      <div className="kit-block reveal">
        <div className="kit-head">
          <h3>Tools</h3>
          <span className="mono">{Object.values(kit).flat().length} on board</span>
        </div>
        <dl className="kit-groups">
          {Object.entries(kit).map(([group, tools]) => (
            <div className="kit-group" key={group}>
              <dt>{group}</dt>
              <dd>
                {tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
