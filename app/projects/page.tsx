import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import Nav from "../nav";
import Footer from "../footer";
import { PROJECTS, type Project } from "./data";

import telescope from "../../public/projects/stellarscope/telescope-model.webp";
import payload from "../../public/projects/stratogene/payload.png";

export const metadata: Metadata = {
  title: "Projects — McMaster Advanced Space Systems",
  description:
    "The engineering projects McMaster Advanced Space Systems (MASS) designs, builds, and tests.",
};

/*
  Projects list. Same system as the Home and project pages: alternating
  black / white / grey sections with hard edges and a soft corner glow, Inter
  only, text links instead of buttons. Each project is a row with its image on
  one side and its text on the other. A project with no entry in IMAGES shows a
  dashed placeholder until its image is added.
*/

const IMAGES: Record<string, { src: StaticImageData; alt: string }> = {
  stellarscope: { src: telescope, alt: "The finished Stellarscope radio telescope" },
  stratogene: { src: payload, alt: "The StratoGene payload" },
};

const glow = (tone: "dark" | "light", at: string) =>
  `radial-gradient(ellipse 90% 120% at ${at}, ${
    tone === "dark" ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.07)"
  } 0%, rgba(255,255,255,0) 65%)`;

const wrap = "mx-auto w-full max-w-page px-6 sm:px-12";
const h2 =
  "text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]";

function BigLink({
  href,
  children,
  tone = "dark",
  muted,
}: {
  href: string;
  children: React.ReactNode;
  tone?: "dark" | "light";
  muted?: boolean;
}) {
  const color =
    tone === "light"
      ? "border-[#111] text-[#111] hover:opacity-70"
      : muted
        ? "border-[#2f2f33] text-[#bdbdc2] hover:border-white hover:text-white"
        : "border-white text-white hover:opacity-80";
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-3 border-b pb-2.5 text-xl font-medium tracking-[-0.03em] transition-colors ${color}`}
    >
      {children} <span aria-hidden>→</span>
    </Link>
  );
}

function ProjectRow({
  project,
  tone,
  flip,
  first,
}: {
  project: Project;
  tone: "dark" | "light";
  flip?: boolean;
  first?: boolean;
}) {
  const dark = tone === "dark";
  const image = IMAGES[project.slug];
  const status = project.status === "current" ? "Active" : "Complete";

  const media = (
    <div
      className="flex h-[300px] items-center justify-center sm:h-[440px]"
      style={{
        background: `radial-gradient(ellipse at 50% 55%, ${
          dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"
        } 0%, rgba(255,255,255,0) 68%)`,
      }}
    >
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          sizes="(max-width: 1024px) 80vw, 40vw"
          className="max-h-[400px] w-auto max-w-[80%] object-contain"
        />
      ) : (
        <div
          className={`flex h-[260px] w-[72%] items-center justify-center rounded-xl border border-dashed p-4 text-center text-[13px] leading-[1.4] ${
            dark ? "border-[#929297] text-[#929297]" : "border-[#6b6b70] text-[#6b6b70]"
          }`}
        >
          [{project.name}: no-background image of the finished build]
        </div>
      )}
    </div>
  );

  const text = (
    <div className="flex flex-col justify-center gap-5">
      <p className="flex items-center text-xs font-medium uppercase tracking-[0.08em]">
        {project.status === "current" && (
          <span className={`mr-2 inline-block h-2 w-2 rounded-full ${dark ? "bg-white" : "bg-[#111]"}`} />
        )}
        {status} · {project.years}
      </p>
      <h2 className={h2}>{project.name}</h2>
      <p className={`text-[15px] ${dark ? "text-[#929297]" : "text-[#6b6b70]"}`}>{project.tagline}</p>
      <p
        className={`max-w-[40ch] text-xl leading-[1.55] tracking-[-0.01em] ${
          dark ? "text-[#bdbdc2]" : "text-[#4a4a4f]"
        }`}
      >
        {project.blurb}
      </p>
      <div className="mt-2">
        <BigLink href={`/projects/${project.slug}`} tone={tone}>
          See the project
        </BigLink>
      </div>
    </div>
  );

  return (
    <div
      className={`grid items-center gap-10 py-12 lg:grid-cols-2 lg:gap-16 ${
        first ? "" : dark ? "border-t border-[#2f2f33]" : "border-t border-[#dcdcdc]"
      }`}
    >
      {flip ? (
        <>
          <div className="lg:order-2">{media}</div>
          <div className="lg:order-1">{text}</div>
        </>
      ) : (
        <>
          {media}
          {text}
        </>
      )}
    </div>
  );
}

export default function ProjectsPage() {
  const active = PROJECTS.filter((project) => project.status === "current");
  const complete = PROJECTS.filter((project) => project.status === "past");

  return (
    <div className="mass-home" style={{ backgroundColor: "#151517", color: "#fff" }}>
      <Nav />

      {/* Hero: black */}
      <section
        style={{
          background:
            "radial-gradient(ellipse 70% 90% at 78% 60%, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0) 65%), #151517",
        }}
      >
        <div className={`${wrap} flex flex-col gap-7 pt-44 pb-20`}>
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#d6d6da]">Projects</p>
          <h1 className="text-[clamp(3rem,7.5vw,6rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
            What we build.
          </h1>
          <p className="max-w-[44ch] text-[clamp(1.05rem,1.8vw,1.375rem)] leading-[1.45] tracking-[-0.01em] text-[#e6e6ea]">
            MASS designs, builds and flies its own hardware, mostly for expeditions run by SEDS
            Canada. Here is what we are working on now and what we have built so far.
          </p>
        </div>
      </section>

      {/* Active: white */}
      {active.length > 0 && (
        <section style={{ background: `${glow("light", "100% 0%")}, #ffffff`, color: "#111" }}>
          <div className={`${wrap} pt-14 pb-16`}>
            <h2 className={`${h2} mb-2`}>Active.</h2>
            {active.map((project, i) => (
              <ProjectRow key={project.slug} project={project} tone="light" first={i === 0} />
            ))}
          </div>
        </section>
      )}

      {/* Complete: grey */}
      {complete.length > 0 && (
        <section style={{ background: `${glow("dark", "0% 0%")}, #2a2a2d` }}>
          <div className={`${wrap} pt-14 pb-14`}>
            <h2 className={`${h2} mb-2`}>Complete.</h2>
            {complete.map((project, i) => (
              <ProjectRow
                key={project.slug}
                project={project}
                tone="dark"
                flip={i % 2 === 1}
                first={i === 0}
              />
            ))}
          </div>
        </section>
      )}

      {/* Closing: black */}
      <section style={{ background: `${glow("dark", "100% 50%")}, #151517` }}>
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-8 py-[72px]`}>
          <div className="flex flex-col gap-5">
            <h2 className={h2}>Build the next one with us.</h2>
            <p className="max-w-[44ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#bdbdc2]">
              Open year round. No experience needed.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-10 gap-y-4">
            <BigLink href="/contact">Join MASS</BigLink>
            <BigLink href="/sponsors" muted>
              Become a sponsor
            </BigLink>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
