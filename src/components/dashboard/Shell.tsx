"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import Link from "next/link";
import { useMediaQuery } from "@/hooks/use-media-query";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  BriefcaseBusiness,
  Layers,
  GraduationCap,
  Route,
  MessagesSquare,
  Mail,
  Menu,
  X,
  FileText,
  MapPin,
} from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ChannelIcon } from "@/components/sections/Contact/ContactLinks";
import { ToolLogo } from "@/components/sections/Skills/SkillItem";
import { CONTACT_CHANNELS } from "@/data/contact";
import { GITHUB_SECTION_CONTENT } from "@/data/github";
import { siteConfig } from "@/data/site";
import { WorkspaceAtmosphere } from "./WorkspaceAtmosphere";

const links = [
  ["/", "Overview", LayoutDashboard],
  ["/projects", "Projects", FolderKanban],
  ["/services", "Services", BriefcaseBusiness],
  ["/expertise", "Expertise", Layers],
  ["/credentials", "Credentials", GraduationCap],
  ["/journey", "Journey", Route],
  ["/testimonials", "Testimonials", MessagesSquare],
  ["/contact", "Contact", Mail],
] as const;
const legacy = new Map(
  Object.entries({
    about: "/about",
    skills: "/expertise",
    experience: "/journey",
    projects: "/projects",
    contact: "/contact",
    github: "/projects#github",
    home: "/",
  }),
);

export function Shell({ children }: { children: ReactNode }) {
  const compact = useMediaQuery("(max-width: 1050px)");
  const path = usePathname();
  const router = useRouter();
  const drawer = useRef<HTMLDialogElement>(null);
  const current = links.find(
    ([href]) => path === href || path.startsWith(href + "/"),
  );
  useEffect(() => {
    function translate() {
      const target = legacy.get(location.hash.slice(1));
      if (location.pathname === "/" && target) {
        const url = new URL(target, location.origin);
        router.replace(url.pathname + location.search + url.hash);
      }
    }
    translate();
    window.addEventListener("hashchange", translate);
    return () => window.removeEventListener("hashchange", translate);
  }, [path, router]);
  const close = () => drawer.current?.close();
  const overview = path === "/" && !compact;
  const controls = (
    <>
      <Link className="resume-link" href="/resume" aria-label="View résumé">
        <FileText size={16} />
        <span>Résumé</span>
      </Link>
      <ThemeToggle />
    </>
  );
  const menu = (
    <>
      <Link className="identity" href="/" onClick={close}>
        <span className="identity-portrait">
          <SkeletonImage
            src="/images/richie-portrait.webp"
            width={80}
            height={80}
            alt=""
          />
        </span>
        <strong>{siteConfig.name}</strong>
        <span>BSIT Student &amp; Developer</span>
        <small>
          <MapPin size={13} /> Bukidnon, Philippines
        </small>
      </Link>
      <div className="socials" role="group" aria-label="Social and email links">
        <a
          href={GITHUB_SECTION_CONTENT.profileUrl}
          aria-label="GitHub"
          title="GitHub"
          target="_blank"
          rel="noreferrer"
        >
          <ToolLogo name="GitHub" />
        </a>
        {CONTACT_CHANNELS.map((c) => (
          <a
            key={c.platform}
            aria-label={c.ariaLabel}
            title={c.label}
            href={c.href}
            target={c.external ? "_blank" : undefined}
            rel="noreferrer"
          >
            <ChannelIcon platform={c.platform} />
          </a>
        ))}
      </div>
      <nav aria-label="Portfolio">
        {links.map(([href, label, Icon]) => (
          <Link
            key={href}
            href={href}
            aria-current={current?.[0] === href ? "page" : undefined}
            onClick={close}
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}
      </nav>
      {overview && <div className="rail-controls">{controls}</div>}
    </>
  );
  return (
    <div className={path === "/" ? "workspace home-workspace" : "workspace"}>
      {compact ? (
        <dialog
          className="drawer"
          ref={drawer}
          aria-label="Portfolio menu"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="rail">
            <button aria-label="Close menu" className="dismiss" onClick={close}>
              <X size={20} />
            </button>
            {menu}
          </div>
        </dialog>
      ) : (
        <aside className="rail print:hidden">{menu}</aside>
      )}
      <div className="desk">
        <WorkspaceAtmosphere pathname={path} />
        <header className="toolbar print:hidden">
          <button
            className="open-menu"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => drawer.current?.showModal()}
          >
            <Menu size={21} />
          </button>
          <span className="page-name">
            {path === "/about"
              ? "About me"
              : (current?.[1] ?? (path === "/resume" ? "Résumé" : "Portfolio"))}
          </span>
          {!overview && controls}
        </header>
        {children}
      </div>
    </div>
  );
}
