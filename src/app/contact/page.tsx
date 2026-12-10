import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/BrandIcons";
import { site } from "@/content/site";
import { getAssets } from "@/lib/assets";
import { profileItems } from "@/components/ProfileLinks";
import { ResumeButton } from "@/components/ResumeButton";
import { PageIntro } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Contact",
  description: "Email, LinkedIn, GitHub and resume for Uttam Singh, open to AI/ML engineering and data science roles.",
  alternates: { canonical: "/contact" },
};

const icons = { github: Github, linkedin: Linkedin, email: Mail };

export default function ContactPage() {
  const { resume } = getAssets();
  const items = profileItems();
  const any = items.some((i) => i.href);
  return (
    <>
      <PageIntro title="Contact">
        The quickest way to reach me is by email or LinkedIn. I am looking for AI/ML engineering, machine learning engineering and data science roles from mid 2027.
      </PageIntro>
      <div className="wrap">
        <ul className="grid gap-5 md:grid-cols-3">
          {items.map((i, n) => {
            const Icon = icons[i.key];
            const detail = i.key === "email" ? site.links.email : i.href?.replace(/^https?:\/\/(www\.)?/, "");
            const blurb = { email: "Best for roles and interviews.", linkedin: "Experience, recommendations and updates.", github: "Code for the projects on this site." }[i.key];
            return (
              <li key={i.key} className="reveal min-w-0">
                {i.href ? (
                  <a href={i.href} {...(i.key === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })} className={`work-card group h-full p-7 ${n === 0 ? "band" : ""}`}>
                    <span aria-hidden className="grid h-14 w-14 place-items-center rounded-2xl bg-accent text-accent-ink transition-transform group-hover:-rotate-6 group-hover:scale-110"><Icon size={26} /></span>
                    <span className="serif mt-6 block text-2xl font-extrabold">{i.label}</span>
                    <span className="mt-1 block truncate text-sm text-muted">{detail}</span>
                    <span className="mt-4 block text-[0.95rem] text-muted">{blurb}</span>
                    <span className="mt-6 inline-flex items-center gap-1 font-semibold text-accent">{i.key === "email" ? "Write an email" : `Open ${i.label}`} <ArrowUpRight size={18} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
                  </a>
                ) : (
                  <div className="work-card h-full p-7 text-muted">
                    <Icon size={24} aria-hidden />
                    <span className="mt-4 block text-xl">{i.label}</span>
                    <span className="mt-1 block text-sm">Not published yet</span>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        <div className="reveal mt-8 grid gap-6 rounded-[24px] border border-line bg-surface-2/60 p-7 sm:p-9 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="flex items-center gap-2 font-semibold"><MapPin size={18} aria-hidden className="text-accent" /> {site.location}</p>
            <p className="prose-body mt-3 text-muted">
              There is no contact form on purpose: this site does not collect visitor data, so messages go straight to my inbox.
            </p>
            {!any && <p className="mt-4 text-sm text-muted">Contact links will appear here once they are published.</p>}
          </div>
          <ResumeButton available={Boolean(resume)} variant="primary" />
        </div>
      </div>
    </>
  );
}
