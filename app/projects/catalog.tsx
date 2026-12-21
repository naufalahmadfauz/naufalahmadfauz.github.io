"use client";

import Image from "next/image";
import { useState } from "react";
import { layers } from "../../content/layers";
import { projects } from "../../content/projects";
import { BackLink } from "../components/back-link";
import { Filters } from "../components/filters";
import { delay, numberLabel } from "../components/format";
import { ProjectLink, ProjectMeta, ProjectStatus } from "../components/project-meta";

export function Catalog() {
  const [category, setCategory] = useState("All");
  const entries = projects.filter((project) => category === "All" || project.category === category);
  return (
    <main id="main-content" className="wrap page" data-altitude={layers[2].altitude}>
      <div className="page-head">
        <BackLink />
        <h1 className="display page-title">
          <span className="line">
            <span>Catalog</span>
          </span>
        </h1>
        <p className="lead reveal is-in" style={delay(200)}>
          My backend projects and the AI agents I build at Sawala.
        </p>
        <div className="catalog-tools reveal is-in" style={delay(320)}>
          <Filters label="projects" items={projects} selected={category} onSelect={setCategory} />
          <p className="mono" aria-live="polite">
            {entries.length} of {projects.length} entries
          </p>
        </div>
      </div>
      <div className="catalog">
        {entries.map((project, index) => (
          <article className="entry reveal" key={project.name}>
            <ProjectLink project={project} className="entry-media" tabIndex={-1} data-cursor="Open">
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 860px) 100vw, 55vw"
                preload={index === 0}
              />
            </ProjectLink>
            <div className="entry-body">
              <p className="mono">
                <b>{numberLabel(index + 1)}</b>
                <span>{project.category}</span>
                <ProjectStatus project={project} />
              </p>
              <h2 className="entry-title">
                <ProjectLink project={project}>{project.name}</ProjectLink>
              </h2>
              <p className="prose">{project.description}</p>
              <ProjectMeta project={project} />
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
