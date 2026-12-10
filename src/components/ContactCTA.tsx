import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { ProfileLinks } from "./ProfileLinks";
import { ResumeButton } from "./ResumeButton";

export function ContactCTA({ resume }: { resume: boolean }) {
  return (
    <section aria-labelledby="cta" className="wrap mt-8">
      <div className="band reveal relative overflow-hidden rounded-[28px] p-8 sm:p-14">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--art-a)] opacity-90" />
        <div aria-hidden className="pointer-events-none absolute -right-8 top-24 h-40 w-40 rounded-full border-[14px] border-[var(--art-b)] opacity-80" />
        <div className="relative max-w-[40rem]">
          <h2 id="cta" className="h-section">Hiring for AI, ML or data science? Let&rsquo;s talk.</h2>
          <p className="mt-4 max-w-[52ch] text-band-muted">
            I am based in {site.location.split(",")[0]}, graduate in May 2027 and am open to internships and full-time roles in machine learning, data science and applied AI.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/contact" className="btn btn-primary">Get in touch <ArrowRight size={17} aria-hidden /></Link>
            <ResumeButton available={resume} />
          </div>
          <div className="mt-5"><ProfileLinks /></div>
        </div>
      </div>
    </section>
  );
}
