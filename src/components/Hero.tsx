import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { getPhoto } from "@/content/photos";
import { kpis } from "@/lib/metrics";
import { formatMonth } from "@/lib/dates";
import { ProfileLinks } from "./ProfileLinks";
import { ResumeButton } from "./ResumeButton";
import { SignalNet } from "./SignalNet";

export function Hero({ resume }: { resume: boolean }) {
  const portrait = getPhoto("main-profile")!;
  const k = kpis();
  const figures = [
    { value: String(k.projects), label: "projects with case studies" },
    { value: String(k.internships), label: "internships, incl. CSIR-NPL" },
    { value: String(k.certifications), label: "verified certifications" },
    { value: formatMonth(k.degree.end), label: "graduating, open to roles" },
  ];
  return (
    <section aria-labelledby="hero-title" className="band relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60" style={{ backgroundImage: "radial-gradient(rgba(185,198,234,.14) 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
      <div className="wrap relative grid items-center gap-10 pt-8 pb-6 sm:pt-16 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
        <div className="order-2 lg:order-1">
          <p className="flex items-center gap-2 text-band-muted">
            <MapPin size={16} aria-hidden /> {site.location}
          </p>
          <h1 id="hero-title" className="display mt-4">
            <span className="block">Uttam Singh</span>
            <span className="mt-2 block text-[0.52em] font-semibold tracking-[-0.02em] text-band-muted">AI / ML Engineer</span>
          </h1>
          <p className="lede mt-6 max-w-[44ch] text-band-ink">
            I build machine learning systems I can explain and defend: signal processing, computer vision, LLM agents and the data pipelines behind them.
          </p>
          <p className="mt-3 max-w-[58ch] text-[0.95rem] text-band-muted">{site.academicStatus}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/projects" className="btn btn-primary">See the work <ArrowRight size={17} aria-hidden /></Link>
            <ResumeButton available={resume} />
          </div>
          <div className="mt-5"><ProfileLinks only={["linkedin", "github", "email"]} /></div>
        </div>

        <figure className="order-1 mx-auto w-full max-w-[12rem] sm:max-w-[20rem] lg:order-2 lg:max-w-[23rem] lg:justify-self-end">
          <div className="relative">
            <div aria-hidden className="absolute -right-3 -bottom-3 h-full w-full rounded-[28px] bg-accent sm:-right-4 sm:-bottom-4" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-band-2 ring-1 ring-white/15" style={{ background: "var(--band-2)" }}>
              <Image src={portrait.file} alt={portrait.alt} fill priority sizes="(min-width: 1024px) 368px, 320px" className="object-cover object-[50%_20%]" />
            </div>
            <p className="absolute -left-3 bottom-6 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[var(--band)] shadow-lg sm:-left-6">
              <span aria-hidden className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-[#16a34a] align-middle" />
              Open to AI/ML roles
            </p>
          </div>
          <figcaption className="sr-only">Uttam Singh, B.Tech CSE (Data Science), The NorthCap University</figcaption>
        </figure>
      </div>

      <div className="wrap relative">
        <div className="mt-4 hidden sm:block"><SignalNet /></div>
        <div aria-hidden className="relative mt-1 hidden h-5 text-xs text-band-muted sm:block">
          <span className="absolute left-[22%] -translate-x-1/2">raw signal</span>
          <span className="absolute left-[72%] -translate-x-1/2">model</span>
          <span className="absolute left-[93.3%] -translate-x-1/2">insight</span>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/15 py-8 mt-6 lg:grid-cols-4">
          {figures.map((f) => (
            <div key={f.label} className="flex flex-col-reverse">
              <dt className="mt-2 text-sm text-band-muted">{f.label}</dt>
              <dd className="serif text-[clamp(2rem,4vw,2.8rem)] font-extrabold leading-none tracking-tight">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
