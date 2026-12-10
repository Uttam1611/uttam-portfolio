import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Github } from "./ui/BrandIcons";
import type { Project } from "@/content/types";
import { Chips, ExternalLink, StatusBadge } from "./ui/primitives";
import { ProjectArt } from "./ProjectArt";

/** Project card used on Home and Work. The title is the case-study link and covers the card. */
export function ProjectRow({ project: p }: { project: Project }) {
  return (
    <article className="work-card group reveal" data-testid="project-row" data-slug={p.slug}>
      <div className="work-art relative aspect-[40/17] overflow-hidden">
        <ProjectArt cluster={p.cluster} seed={p.slug} />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[var(--band)]">{p.cluster}</span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="serif text-[clamp(1.5rem,2.4vw,1.9rem)] font-extrabold leading-tight tracking-tight">
          <Link href={`/projects/${p.slug}`} className="inline-flex items-start gap-2 after:absolute after:inset-0 after:content-[''] group-hover:text-accent">
            {p.title}
            <ArrowUpRight size={22} className="mt-1.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </h3>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
          <StatusBadge status={p.status} />
          <span className="text-sm text-muted">{p.collaboration === "collaborative" ? "Team project" : "Individual project"}</span>
          {p.ranking !== "Featured" && <span className="chip">{p.ranking}</span>}
        </div>
        <p className="mt-4 text-muted">{p.shortDescription}</p>
        <div className="mt-5"><Chips items={p.technologies} /></div>
        <div className="relative z-10 mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-6 text-[0.95rem]">
          <Link href={`/projects/${p.slug}`} className="font-semibold text-accent hover:underline">Read the case study</Link>
          {p.repositoryUrl ? (
            <ExternalLink href={p.repositoryUrl} className="link-quiet"><Github size={15} aria-hidden /> Repository</ExternalLink>
          ) : (
            <span className="text-sm text-muted">{p.status === "In Progress" ? "Repository private for now" : "No repository available"}</span>
          )}
        </div>
      </div>
    </article>
  );
}
