import Link from "next/link";
import { notFound } from "next/navigation";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { services } from "@/data/services";
import { PROJECTS } from "@/data/projects";

type Props = PageProps<"/services/[slug]">;
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
async function getService({ params }: Props) {
  const { slug } = await params;
  return services.find((item) => item.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const { title, summary } = await getService(props);
  return { title, description: summary };
}
export default async function ServicePage(props: Props) {
  const {
    icon: Icon,
    title,
    summary,
    scope,
    tools,
    project,
  } = await getService(props);
  const work = PROJECTS.find((item) => item.slug === project);
  return (
    <main id="main-content" tabIndex={-1} className="panel-page">
      <Link
        href="/services"
        className="mb-5 inline-flex items-center gap-2 text-sm text-accent-secondary"
      >
        <ArrowLeft size={16} />
        All services
      </Link>
      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <section className="tile">
          <Icon size={28} />
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p>{summary}</p>
          <h2 className="mt-7">What I can help with</h2>
          <ul className="mt-4 space-y-4 text-sm leading-relaxed text-text-secondary">
            {scope.map((text) => (
              <li key={text} className="flex gap-3">
                <Check
                  className="mt-1 shrink-0 text-accent-secondary"
                  size={16}
                />
                {text}
              </li>
            ))}
          </ul>
          <h2 className="mt-7">Tools and technologies</h2>
          <ul className="tool-list">
            {tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
          <Link className="primary mt-7" href="/contact">
            Discuss a project →
          </Link>
        </section>
        {work ? (
          <Link
            className="tile service self-start"
            href={work.caseStudyHref ?? "/projects/" + work.slug}
          >
            <span className="mb-4 text-xs font-semibold uppercase tracking-wider text-accent-secondary">
              Related work
            </span>
            {work.image && (
              <SkeletonImage
                width={work.image.width ?? 540}
                height={work.image.height ?? 280}
                sizes="(max-width: 1023px) 90vw, 420px"
                className="mb-5 w-full rounded-lg"
                src={work.image.src}
                alt={work.image.alt}
              />
            )}
            <h2>{work.title}</h2>
            <p>{work.selectedSummary ?? work.description}</p>
            <span>
              Explore project <ArrowUpRight size={16} />
            </span>
          </Link>
        ) : (
          <Link className="tile service self-start" href="/expertise">
            <h2>Hands-on IT practice</h2>
            <p>
              Explore the tools and tasks I practice alongside my software
              projects.
            </p>
            <span>
              View expertise <ArrowUpRight size={16} />
            </span>
          </Link>
        )}
      </div>
    </main>
  );
}
