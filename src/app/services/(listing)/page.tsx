import { servicesIntro } from "./content";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { services } from "@/data/services";
import "../services.css";

export const metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <main className="panel-page services-page" id="main-content" tabIndex={-1}>
      <header className="services-intro">
        <h1>What I can help you build</h1>
        <p>{servicesIntro}</p>
      </header>

      <div className="info-grid">
        {services.map(({ icon: Icon, title, slug, summary }) => (
          <Link href={`/services/${slug}`} className="tile service" key={slug}>
            <h2>
              <span className="service-icon">
                <Icon size={21} aria-hidden="true" />
              </span>
              {title}
            </h2>
            <p>{summary}</p>
            <span>
              View scope <ArrowRight size={16} aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>

      <section
        className="tile services-banner"
        aria-labelledby="project-inquiry"
      >
        <div>
          <h2 id="project-inquiry">Have a project in mind?</h2>
          <p>Tell me what you’re working on and where you’d like a hand.</p>
        </div>
        <Link className="primary" href="/contact">
          <Mail size={16} aria-hidden="true" />
          Discuss a project
        </Link>
      </section>
    </main>
  );
}
