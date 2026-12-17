import { ArrowDown, ArrowUpRight } from "lucide-react";
import { photos } from "../content/photos";
import { profile, socials } from "../content/profile";
import { projects } from "../content/projects";
import { delay, newTab } from "./components/format";
import { Gallery } from "./components/gallery";
import { Portrait, Sky } from "./components/media";
import { SiteLink } from "./components/navigation";
import { Signal } from "./components/signal";
import { Work } from "./components/work";
import { Zone } from "./components/zone";

export const viewport = { colorScheme: "light", themeColor: "#55b5f8" };

function Surface() {
  return (
    <section id="surface" className="wrap surface" data-depth="0" aria-labelledby="surface-title">
      <Sky />
      <p className="surface-meta">
        <span className="mono reveal is-in" style={delay(400)}>
          <b>00</b> Surface · 0 m
        </span>
        <span className="mono reveal is-in" style={delay(520)}>
          {profile.city}, {profile.country} · {profile.coordinates}
        </span>
        <span className="mono reveal is-in" style={delay(640)}>
          <b>{profile.availability}</b>
        </span>
      </p>
      <div className="surface-body">
        <h1 id="surface-title" className="display surface-title">
          <span className="line">
            <span style={delay(200)}>Somewhere between</span>
          </span>
          <span className="line">
            <span style={delay(340)}>
              <em className="voice">chaos</em>&amp; calm.
            </span>
          </span>
        </h1>
        <div className="surface-side">
          <p className="prose reveal is-in" style={delay(700)}>
            {profile.intro}
          </p>
          <div className="surface-actions reveal is-in" style={delay(820)}>
            <SiteLink href="#who" className="button button-primary">
              Dive in <ArrowDown aria-hidden="true" size={14} strokeWidth={1.75} />
            </SiteLink>
            <a href={`mailto:${profile.email}`} className="button">
              {profile.email}
            </a>
          </div>
        </div>
      </div>
      <div className="waterline" aria-hidden="true">
        <span className="mono">Waterline</span>
        <svg viewBox="0 0 1000 12" preserveAspectRatio="none">
          <path
            pathLength="1"
            d="M0 6 C 40 2, 60 10, 100 6 S 160 2, 200 6 S 260 10, 300 6 S 360 2, 400 6 S 460 10, 500 6 S 560 2, 600 6 S 660 10, 700 6 S 760 2, 800 6 S 860 10, 900 6 S 960 2, 1000 6"
          />
        </svg>
        <span className="mono">Scroll to descend</span>
      </div>
    </section>
  );
}

function Who() {
  const facts = {
    Age: profile.age,
    Based: profile.city,
    "Developing since": 2019,
    "Shooting since": 2021,
    Projects: projects.length,
    Photos: photos.length,
  };
  return (
    <Zone index={1} aside={`Somewhere in ${profile.city}, camera ready.`}>
      <div className="who-grid">
        <div>
          <p className="who-lead reveal" style={delay(80)}>
            I&apos;m {profile.name}, {profile.age}, based in {profile.city}. I make websites and
            tools, and I take photos. Big fan of dark themes and minimalism, currently deep into web
            dev, 3D, and game dev.{" "}
            <em>Started photography in 2021 as a hobby: street and travel, camera always ready.</em>
          </p>
          <div className="who-columns prose reveal" style={delay(160)}>
            {profile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="voice who-quote reveal" style={delay(200)}>
            “{profile.quote}”
          </p>
        </div>
        <Portrait />
      </div>
      <dl className="facts reveal">
        {Object.entries(facts).map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </Zone>
  );
}

function Contact() {
  return (
    <Zone index={4} aside="No light reaches this far. You did.">
      <p className="voice void-text reveal">
        Still reading? That means something clicked. Let&apos;s talk.
      </p>
      <h2 id="void-title" className="display void-title reveal" style={delay(80)}>
        You reached
        <br />
        the bottom.
      </h2>
      <a
        href={`mailto:${profile.email}`}
        className="void-email reveal"
        style={delay(160)}
        data-cursor="Write"
      >
        {profile.email}
      </a>
      <nav className="socials reveal" aria-label="Elsewhere" style={delay(220)}>
        {socials.map(({ name, handle, href, icon: Icon }) => (
          <a key={name} href={href} {...(href.startsWith("https:") ? newTab : {})}>
            <span>
              <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
              {name}
            </span>
            <span className="mono">{handle}</span>
            <ArrowUpRight size={16} strokeWidth={1.5} className="arrow" aria-hidden="true" />
          </a>
        ))}
      </nav>
    </Zone>
  );
}

export default function Home() {
  return (
    <main id="main-content">
      <Surface />
      <Who />
      <Work />
      <Signal />
      <Gallery />
      <Contact />
    </main>
  );
}
