import { ArrowUpRight, Briefcase, Code2, Globe, Mail } from "lucide-react";
import { cn } from "@/lib/cn";
import type { SocialLink } from "@/types/portfolio";

interface HeroSocialLinksProps {
  links: readonly SocialLink[];
  className?: string;
}

function SocialPlatformIcon({ platform }: { platform: SocialLink["platform"] }) {
  const iconClass = "h-4 w-4 shrink-0";

  switch (platform) {
    case "github":
      return <Code2 className={iconClass} aria-hidden="true" />;
    case "linkedin":
      return <Briefcase className={iconClass} aria-hidden="true" />;
    case "email":
      return <Mail className={iconClass} aria-hidden="true" />;
    default:
      return <Globe className={iconClass} aria-hidden="true" />;
  }
}

export function HeroSocialLinks({ links, className }: HeroSocialLinksProps) {
  if (links.length === 0) {
    return null;
  }

  return (
    <nav aria-label="Social links" className={cn("pt-1", className)}>
      <ul className="flex flex-wrap items-center gap-3">
        {links.map((link) => {
          const isHttp = /^https?:\/\//i.test(link.href);

          return (
            <li key={link.platform}>
              <a
                href={link.href}
                target={isHttp ? "_blank" : undefined}
                rel={isHttp ? "noopener noreferrer" : undefined}
                aria-label={link.ariaLabel ?? link.label}
                className="group inline-flex items-center gap-2 rounded-lg border border-border bg-bg-secondary px-3 py-1.5 text-sm font-medium text-text-secondary interactive-transition hover:border-border-accent hover:bg-surface hover:text-text-primary focus-ring"
              >
                <SocialPlatformIcon platform={link.platform} />
                <span>{link.label}</span>
                {isHttp && (
                  <ArrowUpRight
                    className="h-3.5 w-3.5 opacity-60 transition-[opacity,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                    aria-hidden="true"
                  />
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
