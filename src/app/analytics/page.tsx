import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AnalyticsBoard } from "@/components/analytics/AnalyticsBoard";
import { formatMonth } from "@/lib/dates";
import { asOf, kpis } from "@/lib/metrics";
import { skills } from "@/content/skills";

export const metadata: Metadata = {
  title: "Portfolio analytics",
  description: "An interactive view of Uttam Singh's projects, experience, skills and education as an AI/ML engineer. Every figure is derived from the portfolio's own records.",
  alternates: { canonical: "/analytics" },
};

const jump = [
  ["progress", "Degree"],
  ["roles", "Roles"],
  ["strengths", "Strengths"],
  ["timeline", "Timeline"],
  ["skills", "Skill map"],
  ["composition", "Projects"],
  ["evidence", "Evidence"],
] as const;

export default function AnalyticsPage() {
  const k = kpis();
  const tiles = [
    { value: k.projects, label: "Case-study projects" },
    { value: k.domains, label: "Domains covered" },
    { value: k.internships, label: "Internships" },
    { value: k.certifications, label: "Certifications" },
    { value: skills.length, label: "Skills with linked evidence" },
  ];
  return (
    <>
      <header className="band relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60" style={{ backgroundImage: "radial-gradient(color-mix(in srgb, var(--band-muted) 16%, transparent) 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
        <div className="wrap relative pt-10 pb-10 sm:pt-14">
          <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-band-muted hover:text-band-ink"><ArrowLeft size={16} aria-hidden /> Back to portfolio</Link>
          <div className="mt-3 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-end">
            <div>
              <h1 className="serif text-[clamp(2.4rem,5.5vw,4.2rem)] leading-[1.02] font-extrabold tracking-[-0.03em]">What the evidence shows</h1>
              <p className="mt-4 max-w-[52ch] text-lg text-band-muted">
                Progress, role evidence, milestones and skills, built only from dated and linked records. No scores, no skill percentages. Data last reviewed {formatMonth(asOf)}.
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-5 [&>*:last-child]:col-span-2 sm:[&>*:last-child]:col-span-1">
              {tiles.map((t, i) => (
                <div key={t.label} className="count-up flex flex-col-reverse rounded-2xl bg-band-2 p-4 ring-1 ring-white/10" style={{ animationDelay: `${i * 0.08}s` }}>
                  <dt className="mt-1 text-xs leading-snug text-band-muted">{t.label}</dt>
                  <dd className="serif text-4xl font-extrabold tracking-tight text-[var(--band-accent)]">{t.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </header>
      <nav aria-label="Dashboard sections" className="sticky top-16 z-30 border-b border-line bg-bg/90 backdrop-blur-md">
        <ul className="jump-nav wrap flex gap-2 overflow-x-auto py-3">
          {jump.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className="pill whitespace-nowrap">{label}</a></li>
          ))}
        </ul>
      </nav>
      <div className="wrap pt-8"><AnalyticsBoard /></div>
    </>
  );
}
