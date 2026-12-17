import { ArrowUpRight } from "lucide-react";
import type { ComponentPropsWithoutRef } from "react";
import type { Project } from "../../content/projects";
import { newTab, publicPath } from "./format";

type ProjectLinkProps = ComponentPropsWithoutRef<"a"> & { project: Project };

export function ProjectLink({ project, ...props }: ProjectLinkProps) {
  const url = project.url ?? project.image;
  return <a {...props} {...newTab} href={url.startsWith("/") ? publicPath(url) : url} />;
}

export function ProjectStatus({ project }: { project: Project }) {
  return (
    <span className="status" data-ongoing={project.status === "In development"}>
      {project.status}
    </span>
  );
}

export function ProjectMeta({ project, compact = false }: { project: Project; compact?: boolean }) {
  const { name, tags, linkLabel } = project;
  return (
    <div className={compact ? "index-row-meta" : "entry-meta"}>
      <ul className="chips">
        {tags.slice(0, compact ? 3 : 6).map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <div className="row-links">
        <ProjectLink project={project} aria-label={`${linkLabel} for ${name}`}>
          {linkLabel} <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
        </ProjectLink>
      </div>
    </div>
  );
}
