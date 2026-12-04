"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { PROJECTS } from "./projects/data";

import logo from "../public/logo.png";
import name from "../public/name.png";

/* Links after Home and Projects. `match` lists extra paths that keep the link
   marked as current (Our team lives under About, Recruitment under Get involved). */
const NAV_LINKS = [
  { label: "Events", href: "/events", match: [] as string[] },
  { label: "About", href: "/about", match: ["/mass-team"] },
  { label: "Sponsors", href: "/sponsors", match: [] as string[] },
  { label: "Get involved", href: "/contact", match: ["/recruitment"] },
];

const PROJECT_GROUPS = [
  { label: "ACTIVE", status: "current" },
  { label: "COMPLETE", status: "past" },
] as const;

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string, match: string[] = []) =>
    href !== "#" && (pathname === href || match.includes(pathname));
  const isProjectsActive = pathname.startsWith("/projects");

  const linkClass = (active: boolean) =>
    `px-1 py-2 text-[15px] font-medium tracking-[-0.01em] underline-offset-[6px] transition-colors ${
      active ? "text-white underline decoration-white" : "text-[#d6d6da] hover:text-white"
    }`;

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 top-0 z-50"
      style={{ fontFamily: 'var(--font-inter), "Helvetica Neue", Arial, sans-serif' }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -bottom-20 -z-10 backdrop-blur"
        style={{
          background:
            "linear-gradient(to bottom, rgba(16, 16, 16, 0.9) 0%, rgba(16, 16, 16, 0.82) 60%, rgba(16, 16, 16, 0) 100%)",
          maskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
        }}
      />
      <div className="mx-auto flex max-w-page items-center justify-between px-6 py-6 sm:px-12">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label="MASS — McMaster Advanced Space Systems, home"
          className="flex shrink-0 items-center gap-3"
        >
          <Image
            src={logo}
            alt=""
            width={591}
            height={658}
            priority
            className="h-19 w-auto"
          />
          <Image
            src={name}
            alt=""
            width={1106}
            height={338}
            priority
            className="h-13 w-auto"
          />
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            aria-current={isActive("/") ? "page" : undefined}
            className={linkClass(isActive("/"))}
          >
            Home
          </Link>
          <div className="group relative">
            <Link
              href="/projects"
              aria-current={isProjectsActive ? "page" : undefined}
              className={linkClass(isProjectsActive)}
            >
              Projects
            </Link>
            <div className="invisible absolute -left-2 top-full z-50 w-[140px] pt-2 opacity-0 transition-opacity duration-200 ease-out group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="border border-[#2f2f33] bg-[rgba(21,21,23,0.96)] px-4 py-3.5">
                {PROJECT_GROUPS.map(({ label, status }, index) => {
                  const projects = PROJECTS.filter(
                    (project) => project.status === status,
                  );
                  if (projects.length === 0) return null;

                  return (
                    <section key={status} className={index > 0 ? "mt-3.5" : undefined}>
                      <h2 className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#6b6b70]">
                        {label}
                      </h2>
                      <div className="mt-1.5">
                        {projects.map((project) => (
                          <Link
                            key={project.slug}
                            href={`/projects/${project.slug}`}
                            className="block py-1.5 text-[15px] font-medium tracking-[-0.01em] text-[#d6d6da] transition-colors hover:text-white"
                          >
                            {project.name}
                          </Link>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            </div>
          </div>
          {NAV_LINKS.map(({ label, href, match }) => (
            <Link
              key={label}
              href={href}
              aria-current={isActive(href, match) ? "page" : undefined}
              className={linkClass(isActive(href, match))}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 md:hidden"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={open ? "M6 18 18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="flex flex-col gap-1 px-4 pb-4 sm:px-10 md:hidden">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            aria-current={isActive("/") ? "page" : undefined}
            className={`rounded-lg px-3 py-3 text-base font-medium transition-colors ${
              isActive("/") ? "text-white underline underline-offset-[6px]" : "text-[#d6d6da] hover:text-white"
            }`}
          >
            Home
          </Link>
          <Link
            href="/projects"
            onClick={() => setOpen(false)}
            aria-current={isProjectsActive ? "page" : undefined}
            className={`rounded-lg px-3 py-3 text-base font-medium transition-colors ${
              isProjectsActive ? "text-white underline underline-offset-[6px]" : "text-[#d6d6da] hover:text-white"
            }`}
          >
            Projects
          </Link>
          <div className="pl-3">
            {PROJECT_GROUPS.map(({ label, status }) => {
              const projects = PROJECTS.filter(
                (project) => project.status === status,
              );
              if (projects.length === 0) return null;

              return (
                <section key={status} className="py-1">
                  <h2 className="px-3 py-2 text-xs font-medium uppercase tracking-[0.08em] text-[#929297]">
                    {label}
                  </h2>
                  {projects.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      onClick={() => setOpen(false)}
                      aria-current={pathname === `/projects/${project.slug}` ? "page" : undefined}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-[#d6d6da] transition-colors hover:text-white"
                    >
                      {project.name}
                    </Link>
                  ))}
                </section>
              );
            })}
          </div>
          {NAV_LINKS.map(({ label, href, match }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={isActive(href, match) ? "page" : undefined}
              className={`rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                isActive(href, match) ? "text-white underline underline-offset-[6px]" : "text-[#d6d6da] hover:text-white"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
