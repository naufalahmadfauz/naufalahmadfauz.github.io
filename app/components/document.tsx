import type { ReactNode } from "react";
import { BackLink } from "./back-link";
import { SiteLink } from "./navigation";

type DocumentProps = {
  title: string;
  label: string;
  updated: string;
  sections: { id: string; label: string; heading?: string; body: ReactNode }[];
};

export function DocumentPage({ title, label, updated, sections }: DocumentProps) {
  return (
    <main id="main-content" className="wrap page document" data-altitude="0">
      <aside className="document-side">
        <BackLink />
        <nav aria-label="On this page">
          {sections.map((section) => (
            <SiteLink key={section.id} href={`#${section.id}`} className="mono">
              {section.label}
            </SiteLink>
          ))}
        </nav>
      </aside>
      <div className="document-body">
        <p className="mono">{label}</p>
        <h1 className="display">{title}</h1>
        <p className="updated mono">{updated}</p>
        {sections.map((section) => (
          <section id={section.id} key={section.id} className="document-section">
            <h2>{section.heading ?? section.label}</h2>
            {section.body}
          </section>
        ))}
      </div>
    </main>
  );
}
