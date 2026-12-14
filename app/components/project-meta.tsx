import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "../../content/projects";
import { newTab } from "./format";

export function ProjectMeta({ project, compact = false }: { project: Project; compact?: boolean }) {
  const { url, name, tags, code } = project;
  return (
    <div className={compact ? "index-row-meta" : "entry-meta"}>
      <ul className="chips">
        {tags.slice(0, compact ? 4 : 6).map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <div className="row-links">
        <a href={url} {...newTab} aria-label={code ? `Source code for ${name}` : `Open ${name}`}>
          {code ? (
            <>
              Code <Github size={12} strokeWidth={1.75} aria-hidden="true" />
            </>
          ) : (
            <>
              Live <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
            </>
          )}
        </a>
      </div>
    </div>
  );
}
