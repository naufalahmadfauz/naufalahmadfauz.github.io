import { ArrowDown, ArrowUpRight } from "lucide-react";
import { formatAltitude, layers } from "../content/layers";
import { profile, socials } from "../content/profile";
import { projects } from "../content/projects";
import { delay, newTab } from "./components/format";
import { Layer } from "./components/layer";
import { Portrait, Sky } from "./components/media";
import { SiteLink } from "./components/navigation";
import { Signal } from "./components/signal";
import { Work } from "./components/work";

export const viewport = { colorScheme: "light", themeColor: "#55b5f8" };

function Cirrus() {
  const { id, name, altitude } = layers[0];
  return (
    <section id={id} className="wrap cirrus" data-altitude={altitude} aria-labelledby="home-title">
      <Sky />
      <p className="cirrus-meta">
        <span className="mono reveal is-in" style={delay(400)}>
          <b>00</b> {name} · {formatAltitude(altitude)}
        </span>
        <span className="mono reveal is-in" style={delay(520)}>
          {profile.city}, {profile.country} · {profile.coordinates}
        </span>
        <span className="mono reveal is-in" style={delay(640)}>
          <b>{profile.role}</b>
        </span>
      </p>
      <div className="cirrus-body">
        <h1 id="home-title" className="display cirrus-title">
          <span className="line">
            <span style={delay(200)}>Somewhere between</span>
          </span>
          <span className="line">
            <span style={delay(340)}>
              <em className="voice">chaos</em>&amp; calm.
            </span>
          </span>
        </h1>
        <div className="cirrus-side">
          <p className="prose reveal is-in" style={delay(700)}>
            {profile.intro}
          </p>
          <div className="cirrus-actions reveal is-in" style={delay(820)}>
            <SiteLink href="#who" className="button button-primary">
              Begin descent <ArrowDown aria-hidden="true" size={14} strokeWidth={1.75} />
            </SiteLink>
            <a href={`mailto:${profile.email}`} className="button">
              {profile.email}
            </a>
          </div>
        </div>
      </div>
      <div className="horizon" aria-hidden="true">
        <span className="mono">Horizon</span>
        <svg viewBox="0 0 1000 12" preserveAspectRatio="none">
          <path pathLength="1" d="M0 10 Q500 -8 1000 10" />
        </svg>
        <span className="mono">Scroll to descend</span>
      </div>
    </section>
  );
}

function Who() {
  const facts = {
    Based: profile.city,
    "Local time": "WIB",
    "Coding since": 2023,
    "Backend since": 2025,
    "AI since": 2026,
    Projects: projects.length,
  };
  return (
    <Layer index={1} aside={`${profile.city}, West Java.`}>
      <div className="who-grid">
        <div>
          <p className="who-lead reveal" style={delay(80)}>
            I’m {profile.fullName}, a backend and AI engineer based in {profile.city}, Indonesia.{" "}
            <em>I design databases, build APIs and teach voice agents what to ask next.</em>
          </p>
          <div className="who-columns prose reveal" style={delay(160)}>
            {profile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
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
    </Layer>
  );
}

function Contact() {
  return (
    <Layer index={4} aside={`Alun-Alun ${profile.city} · ${profile.country}`}>
      <p className="voice contact-text reveal">
        Have a project in mind? Let’s talk.
      </p>
      <h2 id="contact-title" className="display contact-title reveal" style={delay(80)}>
        Welcome to
        <br />
        {profile.city}.
      </h2>
      <a
        href={`mailto:${profile.email}`}
        className="contact-email reveal"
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
    </Layer>
  );
}

export default function Home() {
  return (
    <main id="main-content">
      <Cirrus />
      <Who />
      <Work />
      <Signal />
      <Contact />
    </main>
  );
}
