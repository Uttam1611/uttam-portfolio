import { skills } from "@/content/skills";

/** A moving strip of demonstrated and working skills. Decorative duplicate is hidden from assistive tech. */
export function SkillTicker() {
  const names = skills.filter((s) => s.evidenceLevel === "demonstrated" || s.evidenceLevel === "working").map((s) => s.name);
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={hidden || undefined} aria-label={hidden ? undefined : "Core skills"}>
      {names.map((n, i) => (
        <li key={n} className={`whitespace-nowrap rounded-full px-5 py-2.5 text-[1.05rem] font-semibold ${i % 3 === 0 ? "bg-accent text-accent-ink" : "border border-line-strong"}`}>{n}</li>
      ))}
    </ul>
  );
  return (
    <div className="ticker-wrap overflow-hidden border-y border-line py-6" style={{ maskImage: "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)" }}>
      <div className="ticker">{row(false)}{row(true)}</div>
    </div>
  );
}
