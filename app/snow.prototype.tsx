"use client";

// Throwaway: does First light feel connected to Cirrus? A is the revision, E is the snowy first pass.
import { ArrowUpRight, Mail } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useLayoutEffect, type ReactNode } from "react";
import { profile, socials } from "../content/profile";
import { newTab } from "./components/format";
import { Layer } from "./components/layer";
import { PrototypeSwitcher } from "./components/prototype-switcher";
import { AlpineMorning, Aurora, Cabin, MorningHaze } from "./winter-scenes.prototype";
import "./snow.prototype.css";

const variants = [
  { key: "A", name: "First light", Scene: FirstLight },
  { key: "B", name: "Aurora", Scene: NorthernLights },
  { key: "C", name: "Cabin glow", Scene: WinterPost },
  { key: "D", name: "Original", Scene: null },
  { key: "E", name: "Snowy A", Scene: () => <FirstLight><AlpineMorning /></FirstLight> },
];
const networks = socials.filter(({ name }) => name !== "Email");
const email = `mailto:${profile.email}`;

export function SnowPrototype({ children }: { children: ReactNode }) {
  const key = useSearchParams().get("variant")?.toUpperCase();
  const current = Math.max(0, variants.findIndex((v) => v.key === key));
  const variant = variants[current];
  const Scene = variant.Scene;

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.winter = variant.key;
    window.dispatchEvent(new Event("winter-change"));
    return () => {
      delete root.dataset.winter;
      window.dispatchEvent(new Event("winter-change"));
    };
  }, [variant]);

  return (
    <>
      {Scene ? (
        <Layer index={4} aside={`Alun-Alun ${profile.city} · ${profile.country}`}>
          <Scene />
        </Layer>
      ) : children}
      <PrototypeSwitcher variants={variants} current={current} anchor="contact" />
    </>
  );
}

export function FirstLight({ children = <MorningHaze /> }: { children?: ReactNode }) {
  return (
    <>
      <div className="first-light">
        {children}
        <h2 className="display" id="contact-title">Welcome to<br /><em className="voice">{profile.city}.</em></h2>
      </div>
      <p className="bank-invite">Have a project in mind? Let’s talk.</p>
      <div className="snow-bank">
        <a href={email} data-cursor="Write">{profile.email} <ArrowUpRight aria-hidden="true" /></a>
        <nav aria-label="Elsewhere">
          {networks.map(({ name, href, handle, icon: Icon }) => (
            <a key={name} href={href} title={handle} {...newTab}>
              <Icon size={17} aria-hidden="true" />{name}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}

export function NorthernLights() {
  return (
    <>
      <Aurora />
      <div className="aurora-invite">
        <h2 className="display" id="contact-title">
          <em className="voice">Welcome to</em>{" "}{profile.city}.
        </h2>
        <p>Have a project in mind? Let’s talk.</p>
        <a className="aurora-email" href={email}><Mail size={18} aria-hidden="true" />{profile.email}</a>
        <nav aria-label="Elsewhere">
          {networks.map(({ name, href, handle, icon: Icon }) => (
            <a key={name} href={href} title={handle} {...newTab}>
              <Icon size={18} aria-hidden="true" />{name}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}

export function WinterPost() {
  return (
    <>
      <Cabin />
      <article className="postcard">
        <svg viewBox="0 0 145 90" className="postmark" aria-hidden="true">
          <g transform="rotate(9 105 43)">
            <path d="M76 8h58v73H76z" strokeWidth="6" strokeDasharray="3 3" stroke="#a0bbcb" fill="#fefcf4" />
            <path d="M80 12h50v65H80z" fill="#8abdd3" />
            <circle cx="115" cy="30" r="9" fill="#fff1bd" />
            <path d="M80 59l15-25 17 17 9-12 9 8v30H80z" fill="#fffdf9" />
            <path d="M80 58l15-24 2 9 9 12-9-4-6 13zm25 10 16-29-1 15 10 6v17h-23z" fill="#73a4bd" />
          </g>
          <g fill="none" stroke="currentColor" opacity=".6">
            <circle cx="59" cy="51" r="29"/><circle cx="59" cy="51" r="25"/>
            {[0, 7, 14].map(y=><path key={y} transform={`translate(0 ${y})`} d="M2 43q14-8 28 0t28 0t28 0t28 0"/>)}
          </g>
        </svg>
        <p className="voice">Welcome to {profile.city}.</p>
        <h2 id="contact-title" className="display">Let’s talk.</h2>
        <p>Have a project in mind?</p>
        <a className="post-email" data-cursor="Write" href={email}>{profile.email} <ArrowUpRight size={19} /></a>
        <nav aria-label="Elsewhere">
          {networks.map(({ name, href, handle, icon: Icon }) => (
            <a key={name} href={href} {...newTab}>
              <Icon size={15} aria-hidden="true" />{name}<small>{handle}</small>
            </a>
          ))}
        </nav>
      </article>
    </>
  );
}
