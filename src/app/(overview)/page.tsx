import Link from "next/link";
import {
  ArrowUpRight,
  ChevronRight,
  GraduationCap,
  Mail,
  MessagesSquare,
  Route,
  UserRound,
  BriefcaseBusiness,
  Quote,
  type LucideIcon,
} from "lucide-react";
import { FeaturedWork } from "@/components/dashboard/FeaturedWork";
import { ToolLogo } from "@/components/sections/Skills/SkillItem";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import { services } from "@/data/services";
import { getFeaturedProjects } from "@/data/projects";
import { JOURNEY_MILESTONES } from "@/data/experience";
import { overviewIntro, overviewTools } from "@/components/dashboard/overview";
import { ABOUT_SUMMARY } from "@/data/about";
import { siteConfig } from "@/data/site";
import "../overview.css";

function SectionLink({
  href,
  icon: Icon,
  title,
}: {
  href: string;
  icon: LucideIcon;
  title: string;
}) {
  return (
    <h2>
      <Link href={href}>
        <Icon />
        {title}
        <ArrowUpRight />
      </Link>
    </h2>
  );
}

export default function HomePage() {
  const tools = overviewTools.map((name) => (
    <span className="tool-item" key={name}>
      <ToolLogo name={name} />
      {name}
    </span>
  ));

  return (
    <main id="main-content" tabIndex={-1} className="panel-page overview">
      <header className="overview-intro">
        <h1>
          Hi, I’m <span>{siteConfig.name}.</span>
        </h1>
        <p>{overviewIntro}</p>
        <Link className="primary" href="/contact">
          <Mail size={16} /> Get in touch
        </Link>
      </header>
      <Link className="tool-strip" href="/expertise">
        <strong>
          Tools I use <ArrowUpRight size={15} />
        </strong>
        <span className="tool-viewport">
          <span className="tool-group">{tools}</span>
          <span className="tool-group" aria-hidden="true">
            {tools}
          </span>
        </span>
      </Link>
      <div className="overview-grid">
        <FeaturedWork projects={getFeaturedProjects()} />
        <section className="tile academic">
          <SectionLink
            title="Credentials"
            icon={GraduationCap}
            href="/credentials"
          />
          <Link className="defense" href="/credentials">
            <SkeletonImage
              src="/images/richie-capstone-defense.webp"
              alt="Richie presenting TCCSched at the capstone defense"
              width={430}
              height={573}
              sizes="(max-width:600px) 90vw, 260px"
            />
            <span>Capstone final defense</span>
          </Link>
        </section>
        <section className="tile profile-note">
          <SectionLink title="About me" icon={UserRound} href="/about" />
          <div className="profile-summary">
            {ABOUT_SUMMARY.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Link className="overview-link" href="/about">
            Read my story <ArrowUpRight size={15} />
          </Link>
        </section>
        <section className="tile feedback">
          <SectionLink
            title="Testimonials"
            icon={MessagesSquare}
            href="/testimonials"
          />
          <div>
            <Quote size={28} />
            <h3>Worked with me?</h3>
            <p>I’d love to hear about your experience.</p>
            <Link className="overview-link" href="/contact">
              Share feedback <ArrowUpRight size={15} />
            </Link>
          </div>
        </section>
        <section className="tile overview-services">
          <SectionLink
            title="Services"
            icon={BriefcaseBusiness}
            href="/services"
          />
          <ul>
            {services.map(({ slug, icon: Icon, title, shortTitle }) => (
              <li key={slug}>
                <Link href={"/services/" + slug} aria-label={title}>
                  <Icon size={16} />
                  {shortTitle}
                  <ChevronRight size={14} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="tile milestones">
          <SectionLink title="My journey" icon={Route} href="/journey" />
          <ul>
            {JOURNEY_MILESTONES.map((item) => (
              <li key={item.id}>
                <div>
                  <h3>{item.title.split(" — ")[0]}</h3>
                  <p>{item.category}</p>
                </div>
                <span>{item.date}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
