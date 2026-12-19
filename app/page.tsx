import { ArrowDown, ArrowUpRight } from "lucide-react";
import { layers } from "../content/layers";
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
  const { id, altitude } = layers[0];
  return (
    <section id={id} className="wrap cirrus" data-altitude={altitude} aria-labelledby="home-title">
      <Sky />
      <p className="cirrus-meta mono reveal is-in" style={delay(400)}>
        <b>{profile.availability}</b>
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

function GroundRidges() {
  return (
    <div className="ground-ridges" aria-hidden="true">
      <svg viewBox="0 0 1600 560" preserveAspectRatio="none" fill="url(#ridge-haze)">
        <defs>
          <linearGradient id="ridge-haze" x2="0" y2="1">
            <stop stopColor="#72a7c8" stopOpacity=".47" />
            <stop offset=".55" stopColor="#bddded" stopOpacity=".36" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 284Q118 299 167 275T277 259C418 297 453 319 587 311S699 257 810 260Q883 261 957 243C1019 230 1098 214 1132 183Q1154 165 1176 167C1216 166 1247 204 1304 216S1429 268 1487 257L1600 236V560H0Z" />
        <path d="M0 308C119 265 201 325 337 329S509 378 652 343C777 310 855 334 941 306S1064 302 1147 289C1243 274 1277 237 1337 242S1438 283 1600 214V560H0Z" />
      </svg>
    </div>
  );
}

function Contact() {
  const networks = socials.filter(({ href }) => href.startsWith("https:"));
  return (
    <Layer index={4} aside={`Alun-Alun ${profile.city} · ${profile.country}`}>
      <GroundRidges />
      <h2 id="contact-title" className="display contact-title">
        Welcome to
        <br />
        <em className="voice">{profile.city}.</em>
      </h2>
      <p className="contact-text">Have a project in mind? Let’s talk.</p>
      <div className="contact-links">
        <a href={`mailto:${profile.email}`} className="contact-email" data-cursor="Write">
          {profile.email} <ArrowUpRight aria-hidden="true" />
        </a>
        <nav className="socials" aria-label="Elsewhere">
          {networks.map(({ name, handle, href, icon: Icon }) => (
            <a key={name} href={href} title={handle} {...newTab}>
              <Icon size={17} aria-hidden="true" />
              {name}
            </a>
          ))}
        </nav>
      </div>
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
