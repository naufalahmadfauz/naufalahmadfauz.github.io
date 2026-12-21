"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { featured, projects } from "../../content/projects";
import { delay, numberLabel } from "./format";
import { Layer } from "./layer";
import { SiteLink } from "./navigation";
import { ProjectLink, ProjectMeta, ProjectStatus } from "./project-meta";

export function Work() {
  const [active, setActive] = useState(featured[0]);
  const list = useRef<HTMLDivElement>(null);
  const hovering = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (hovering.current) return;
        const row = entries.find((entry) => entry.isIntersecting)?.target;
        if (row instanceof HTMLElement) {
          const project = featured.find((item) => item.name === row.dataset.project);
          if (project) setActive(project);
        }
      },
      { rootMargin: "-45% 0px -45%" },
    );
    list.current?.querySelectorAll("article").forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <Layer index={2} aside="Backend systems and conversational AI.">
      <div className="index">
        <ProjectLink
          project={active}
          className="index-preview reveal"
          aria-hidden="true"
          tabIndex={-1}
          data-cursor="Open"
        >
          <div className="index-preview-stage">
            {featured.map(({ image, name }) => (
              <Image
                key={name}
                src={image}
                alt=""
                fill
                sizes="(max-width: 900px) 0px, 50vw"
                data-active={active.name === name}
              />
            ))}
          </div>
          <span className="index-preview-tag mono">{active.name}</span>
        </ProjectLink>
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
              data-active={active === project}
              onMouseEnter={() => setActive(project)}
              onFocus={() => setActive(project)}
            >
              <ProjectLink project={project} className="index-row-media" tabIndex={-1}>
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 0px"
                />
              </ProjectLink>
              <span className="index-row-number">{numberLabel(index + 1)}</span>
              <h3 className="index-row-title">
                <ProjectLink project={project} data-cursor="Open">
                  {project.name}
                </ProjectLink>
                <ProjectStatus project={project} />
              </h3>
              <p className="index-row-desc">{project.summary}</p>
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
    </Layer>
  );
}
