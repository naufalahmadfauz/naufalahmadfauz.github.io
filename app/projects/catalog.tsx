"use client";

import Image from "next/image";
import { useState } from "react";
import { projects } from "../../content/projects";
import { BackLink } from "../components/back-link";
import { Filters } from "../components/filters";
import { delay, newTab, numberLabel } from "../components/format";
import { ProjectMeta } from "../components/project-meta";

export function Catalog() {
  const [category, setCategory] = useState("All");
  const entries = projects.filter((project) => category === "All" || project.category === category);
  return (
    <main id="main-content" className="wrap page" data-depth="600">
      <div className="page-head">
        <BackLink />
        <h1 className="display page-title">
          <span className="line">
            <span>Catalog</span>
          </span>
        </h1>
        <p className="lead reveal is-in" style={delay(200)}>
          Everything I&apos;ve shipped: web apps, tools, VS Code extensions, a Minecraft server, and
          a game in the making.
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
            <a
              href={project.url}
              {...newTab}
              className="entry-media"
              tabIndex={-1}
              aria-hidden="true"
              data-cursor="Open"
            >
              <Image
                src={project.image}
                alt=""
                fill
                sizes="(max-width: 860px) 100vw, 55vw"
                preload={index === 0}
              />
            </a>
            <div className="entry-body">
              <p className="mono">
                <b>{numberLabel(index + 1)}</b>
                <span>{project.category}</span>
                {project.inDevelopment && <span className="status">In development</span>}
              </p>
              <h2 className="entry-title">
                <a href={project.url} {...newTab}>
                  {project.name}
                </a>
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
