"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { featured, projects } from "../../content/projects";
import { delay, newTab, numberLabel } from "./format";
import { SiteLink } from "./navigation";
import { ProjectMeta } from "./project-meta";
import { Zone } from "./zone";

export function Work() {
  const [active, setActive] = useState(featured[0].name);
  const list = useRef<HTMLDivElement>(null);
  const hovering = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (hovering.current) return;
        const row = entries.find((entry) => entry.isIntersecting)?.target;
        if (row instanceof HTMLElement && row.dataset.project) setActive(row.dataset.project);
      },
      { rootMargin: "-45% 0px -45%" },
    );
    list.current?.querySelectorAll("article").forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <Zone index={2} aside="Tools, extensions, a game, and one site for a friend.">
      <div className="index">
        <div className="index-preview reveal" aria-hidden="true">
          <div className="index-preview-stage">
            {featured.map(({ image, name }) => (
              <Image
                key={name}
                src={image}
                alt=""
                fill
                sizes="(max-width: 900px) 0px, 50vw"
                data-active={active === name}
              />
            ))}
          </div>
          <span className="index-preview-tag mono">{active}</span>
        </div>
        <div
          ref={list}
          className="index-list"
          onMouseEnter={() => {
            hovering.current = true;
          }}
          onMouseLeave={() => {
            hovering.current = false;
          }}
        >
          {featured.map((project, index) => (
            <article
              className="index-row reveal"
              key={project.name}
              style={delay(index * 60)}
              data-project={project.name}
              data-active={active === project.name}
              onMouseEnter={() => setActive(project.name)}
              onFocus={() => setActive(project.name)}
            >
              <div className="index-row-media" aria-hidden="true">
                <Image src={project.image} alt="" fill sizes="(max-width: 900px) 100vw, 0px" />
              </div>
              <span className="index-row-number">{numberLabel(index + 1)}</span>
              <h3 className="index-row-title">
                <a href={project.url} {...newTab} data-cursor="Open">
                  {project.name}
                </a>
                {project.inDevelopment && <span className="status">In development</span>}
              </h3>
              <p className="index-row-desc">{project.summary ?? project.description}</p>
              <ProjectMeta project={project} compact />
            </article>
          ))}
          <div className="index-more reveal">
            <SiteLink href="/projects" className="button">
              All {projects.length} projects{" "}
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </SiteLink>
          </div>
        </div>
      </div>
    </Zone>
  );
}
