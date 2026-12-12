import { automotiveCredential, educationSummary } from "./content";
import Link from "next/link";
import { AboutIntroduction } from "@/components/sections/About/AboutIntroduction";
import { ABOUT_CONTENT } from "@/data/about";
import { RESUME_DATA } from "@/data/resume";
export const metadata = { title: "Credentials" };
export default function CredentialsPage() {
  return (
    <main className="panel-page" id="main-content" tabIndex={-1}>
      <h1 className="sr-only">Credentials</h1>
      <AboutIntroduction
        content={{
          ...ABOUT_CONTENT,
          eyebrow: "Education",
          heading: { lead: "My", highlight: "BSIT studies" },
          paragraphs: [educationSummary],
        }}
        headingId="education-heading"
      />
      <div className="tile mt-6">
        <h2>Academic involvement · {RESUME_DATA.education.period}</h2>
        <p>{RESUME_DATA.involvement}</p>
        <Link
          className="mt-4 inline-block text-sm font-semibold text-accent-secondary"
          href="/resume"
        >
          View résumé →
        </Link>
      </div>
      <section className="tile mt-6">
        <h2>{automotiveCredential.title}</h2>
        <p>{automotiveCredential.description}</p>
      </section>
    </main>
  );
}
