import { projects } from "@/content/projects";
import { experiences } from "@/content/experience";
import { certifications } from "@/content/education";
import { skills } from "@/content/skills";
import { experienceDurations, kpis } from "@/lib/metrics";
import { skillEvidenceLabel, skillLabelOrder } from "@/lib/roles";
import type { ProjectStatus } from "@/content/types";

/** Unit chart for the analytics header: every project, internship, certificate and skill drawn as one mark. */
const statusFill: Record<ProjectStatus, { bg: string; ring?: boolean; dim?: boolean }> = {
  Completed: { bg: "var(--band-accent)" },
  "Working Prototype": { bg: "var(--band-accent)" },
  "In Progress": { bg: "var(--art-c)" },
  "Research / Experimental": { bg: "transparent", ring: true },
  Discontinued: { bg: "var(--band-muted)", dim: true },
};
const skillFill: Record<string, string> = {
  "Used in projects": "var(--band-accent)",
  "Applied during internship": "var(--art-c)",
  "Academic exposure": "var(--band-muted)",
  "Currently learning": "transparent",
};

function Row({ count, label, children, delay }: { count: number; label: string; children: React.ReactNode; delay: number }) {
  return (
    <div className="grid items-center gap-x-5 gap-y-2 border-b border-white/12 py-3.5 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
      <p className="flex items-baseline gap-2">
        <span className="serif text-3xl font-extrabold leading-none text-[var(--band-accent)]">{count}</span>
        <span className="text-sm leading-tight text-band-muted">{label}</span>
      </p>
      <div className="flex flex-wrap items-center gap-1.5" style={{ ["--d0" as string]: `${delay}s` }}>{children}</div>
    </div>
  );
}

export function EvidenceWall() {
  const k = kpis();
  const interns = experienceDurations(experiences.filter((e) => e.category === "Internship"));
  const maxM = Math.max(...interns.map((i) => i.months), 1);
  const internRoles = new Map(experiences.map((e) => [e.id, e.role]));
  let n = 0;
  const pop = () => ({ animationDelay: `${0.25 + n++ * 0.025}s` });
  return (
    <figure className="min-w-0 rounded-[22px] bg-band-2/70 px-5 py-2 ring-1 ring-white/10 sm:px-6" aria-labelledby="wall-cap">
      <figcaption id="wall-cap" className="sr-only">
        {k.projects} case-study projects across {k.domains} domains, {k.internships} internships, {k.certifications} certifications and {skills.length} skills with linked evidence. Each item is drawn as one mark.
      </figcaption>
      <Row count={k.projects} label={`projects, ${k.domains} domains`} delay={0}>
        {projects.map((p) => {
          const f = statusFill[p.status];
          return (
            <span key={p.id} title={`${p.title}: ${p.status}`} className="pop-in block h-8 w-8 rounded-lg" style={{ ...pop(), background: f.bg, boxShadow: f.ring ? "inset 0 0 0 2px var(--band-accent)" : undefined, opacity: f.dim ? 0.45 : 1 }} aria-hidden />
          );
        })}
      </Row>
      <Row count={k.internships} label="internships, by months" delay={0.3}>
        <div className="flex w-full flex-col gap-1.5">
          {interns.map((i) => (
            <span key={i.id} title={`${internRoles.get(i.id)}, ${i.organisation}: ${i.months} ${i.months === 1 ? "month" : "months"}`} className="flex items-center gap-2 text-xs text-band-muted" aria-hidden>
              <span className="bar-fill block h-3 rounded-full" style={{ width: `${Math.max(12, (i.months / maxM) * 70)}%`, background: "var(--art-c)", animationDelay: `${0.4 + n++ * 0.05}s` }} />
              <span className="truncate">{i.organisation}</span>
            </span>
          ))}
        </div>
      </Row>
      <Row count={k.certifications} label="verified certificates" delay={0.5}>
        {certifications.map((c) => (
          <span key={c.id} title={`${c.name} (${c.issuingOrganisation})`} className="pop-in m-1 block h-5 w-5 rotate-45 rounded-[4px]" style={{ ...pop(), background: c.issuingOrganisation === "IBM" ? "var(--band-accent)" : c.issuingOrganisation === "Google" ? "var(--art-c)" : "var(--band-muted)" }} aria-hidden />
        ))}
      </Row>
      <Row count={skills.length} label="skills with evidence" delay={0.7}>
        {skills.map((s) => {
          const l = skillEvidenceLabel(s);
          return <span key={s.id} title={`${s.name}: ${l}`} className="pop-in block h-3.5 w-3.5 rounded-full" style={{ ...pop(), background: skillFill[l], boxShadow: l === "Currently learning" ? "inset 0 0 0 2px var(--band-muted)" : undefined }} aria-hidden />;
        })}
      </Row>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 py-3 text-xs text-band-muted" aria-label="Legend">
        <li className="inline-flex items-center gap-1.5"><span aria-hidden className="h-2.5 w-2.5 rounded-sm bg-[var(--band-accent)]" />Built or used in projects</li>
        <li className="inline-flex items-center gap-1.5"><span aria-hidden className="h-2.5 w-2.5 rounded-sm bg-[var(--art-c)]" />In progress or internship</li>
        <li className="inline-flex items-center gap-1.5"><span aria-hidden className="h-2.5 w-2.5 rounded-sm shadow-[inset_0_0_0_2px_var(--band-accent)]" />Research</li>
        <li className="inline-flex items-center gap-1.5"><span aria-hidden className="h-2.5 w-2.5 rounded-sm bg-[var(--band-muted)]" />Coursework or other issuer</li>
      </ul>
    </figure>
  );
}
