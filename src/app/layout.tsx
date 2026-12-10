import type { Metadata, Viewport } from "next";
import "@fontsource-variable/red-hat-display";
import "@fontsource-variable/red-hat-text";
import "./globals.css";
import { site } from "@/content/site";
import { getAssets } from "@/lib/assets";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MotionRoot } from "@/components/MotionRoot";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { skills } from "@/content/skills";
import { PalettePicker } from "@/components/PalettePicker";

const showPalettePicker = process.env.NEXT_PUBLIC_VERCEL_ENV === "preview" || process.env.SHOW_PALETTE_PICKER === "1";

const title = "Uttam Singh | AI/ML Engineer";
const description =
  "Uttam Singh is an AI/ML engineer from Gurugram, India, and a B.Tech CSE (Data Science) student. Machine learning, computer vision, signal processing and LLM agent projects with full case studies.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}, AI/ML Engineer` },
  description,
  applicationName: `${site.name} portfolio`,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: ["Uttam Singh", "Uttam Singh AI ML engineer", "AI engineer", "machine learning engineer", "data scientist", "computer vision", "LLM agents", "portfolio", "Gurugram", "NorthCap University"],
  openGraph: { type: "profile", siteName: site.name, title, description, locale: "en_IN", url: "/", firstName: "Uttam", lastName: "Singh" },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  // Google Search Console: set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in Vercel to the code from the HTML-tag method.
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } } : {}),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#060d22" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.dataset.theme=t;var q=new URLSearchParams(location.search).get('palette');if(q)localStorage.setItem('palette',q);var p=q||localStorage.getItem('palette');if(p&&/^(signal|ocean|ember|electric)$/.test(p))document.documentElement.dataset.palette=p}catch(e){document.documentElement.dataset.theme='dark'}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { resume } = getAssets();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.name,
    url: site.url,
    image: `${site.url}/images/personal/main-profile-pic.jpeg`,
    jobTitle: "AI/ML Engineer",
    description,
    knowsAbout: skills.filter((s) => s.evidenceLevel === "demonstrated" || s.evidenceLevel === "working").map((s) => s.name),
    address: { "@type": "PostalAddress", addressLocality: "Gurugram", addressRegion: "Haryana", addressCountry: "IN" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "The NorthCap University" },
    sameAs: [site.links.github, site.links.linkedin].filter(Boolean),
  };
  const websiteLd = { "@context": "https://schema.org", "@type": "WebSite", name: `${site.name}, AI/ML Engineer`, url: site.url, author: { "@id": `${site.url}/#person` } };
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, websiteLd]) }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <div aria-hidden className="scroll-progress" />
        <MotionRoot>
          <SiteHeader hasResume={Boolean(resume)} />
          <main id="main">{children}</main>
          <SiteFooter />
        </MotionRoot>
        {showPalettePicker && <PalettePicker />}
        {process.env.VERCEL && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
