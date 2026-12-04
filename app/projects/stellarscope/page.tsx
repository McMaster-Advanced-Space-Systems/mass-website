import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "../../nav";
import Footer from "../../footer";
import DesignTabs from "./design-tabs";

import telescope from "../../../public/projects/stellarscope/telescope-model.webp";
import usingTelescope from "../../../public/projects/stellarscope/using-telescope.png";
import teamPhoto from "../../../public/about/can-arx-2024-team.jpg";
import forestTeam from "../../../public/projects/stellarscope/multi-team-photo.png";
import campusTable from "../../../public/projects/stellarscope/gallery/campus-table.jpg";
import laptopSummit from "../../../public/projects/stellarscope/gallery/laptop-summit.jpg";
import teamCliff from "../../../public/projects/stellarscope/gallery/team-cliff.jpg";
import h1Isolated from "../../../public/projects/stellarscope/results/h1-isolated.png";
import h1Annotated from "../../../public/projects/stellarscope/results/h1-annotated.png";
import rasc from "../../../public/projects/stellarscope/sponsors/rasc.webp";
import seds from "../../../public/projects/stellarscope/sponsors/seds-canada.png";
import livingLab from "../../../public/projects/stellarscope/sponsors/living-lab-charlevoix.png";

export const metadata: Metadata = {
  title: "Stellarscope — McMaster Advanced Space Systems",
  description:
    "Stellarscope is a fully collapsible radio telescope built by MASS for SEDS Canada's CAN-ARX expedition. It measured the 21 cm hydrogen line in Baie-Saint-Paul, Quebec.",
};

/*
  Stellarscope project page. Same system as the Home page: alternating black /
  white / grey sections with hard edges and a soft corner glow, Inter only,
  text links instead of buttons. Sections run in this order: hero, timeline,
  why we built it, numbers, how it works (tabs), results, thank you, gallery,
  connect, next project.
*/

const INSTAGRAM = "https://www.instagram.com/mcmasteradvancedspacesystems";

const MILESTONES = [
  { title: "Preliminary Project Proposal", date: "Nov 2023" },
  { title: "Preliminary Design Review", date: "Mar 2024" },
  { title: "Critical Project Review", date: "Jun 2024" },
  { title: "Launch", date: "Aug 2024" },
];

const KPIS = [
  { value: "40", label: "Members" },
  { value: "5", label: "Subteams" },
  { value: "21 cm", label: "Hydrogen line wavelength, 1420.405 MHz" },
  { value: "2", label: "Sources observed: the Sun and galactic hydrogen" },
  { value: "Quebec", label: "Field site: Baie-Saint-Paul" },
  { value: "2024", label: "CAN-ARX expedition, SEDS Canada" },
];

const CONNECT = [
  { name: "Join MASS", body: "Open year round. No experience needed." },
  { name: "Sponsor a project", body: "Support the club with funding or equipment." },
  { name: "Follow along", body: "Instagram, LinkedIn and TikTok." },
];

type GalleryItem = {
  src: typeof usingTelescope;
  alt: string;
  span: string;
  position?: string;
};

const GALLERY: GalleryItem[] = [
  {
    src: usingTelescope,
    alt: "Team members operating the radio telescope on a mountain summit",
    span: "col-span-2 row-span-2",
  },
  {
    src: teamPhoto,
    alt: "The CAN-ARX 2024 team with the telescope on a mountain summit",
    span: "col-span-2",
    position: "50% 40%",
  },
  {
    src: laptopSummit,
    alt: "Team members working on a laptop at the telescope on the summit",
    span: "",
  },
  {
    src: campusTable,
    alt: "Team members with the telescope at a MASS table on campus",
    span: "",
  },
  {
    src: teamCliff,
    alt: "The team on a rocky ledge in front of a cliff face in Quebec",
    span: "col-span-2",
    position: "50% 85%",
  },
  {
    src: forestTeam,
    alt: "The Stellarscope team on a forest road",
    span: "col-span-2",
    position: "50% 30%",
  },
];

const glow = (tone: "dark" | "light", at: string) =>
  `radial-gradient(ellipse 90% 120% at ${at}, ${
    tone === "dark" ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.07)"
  } 0%, rgba(255,255,255,0) 65%)`;

const wrap = "mx-auto w-full max-w-page px-6 sm:px-12";
const h2 =
  "text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]";

function TextLink({
  href,
  children,
  external,
  tone = "dark",
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  tone?: "dark" | "light";
}) {
  return (
    <Link
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`text-base font-medium tracking-[-0.01em] underline underline-offset-4 transition-colors ${
        tone === "light"
          ? "decoration-[#6b6b70] hover:decoration-[#111]"
          : "decoration-[#929297] hover:decoration-white"
      }`}
    >
      {children} <span aria-hidden>→</span>
    </Link>
  );
}

function BigLink({
  href,
  children,
  muted,
}: {
  href: string;
  children: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-3 border-b pb-2.5 text-xl font-medium tracking-[-0.03em] transition-colors ${
        muted
          ? "border-[#2f2f33] text-[#bdbdc2] hover:border-white hover:text-white"
          : "border-white text-white hover:opacity-80"
      }`}
    >
      {children} <span aria-hidden>→</span>
    </Link>
  );
}

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="block">
      <path d="M3 7.5l2.6 2.6L11 4.5" stroke="#fff" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

export default function StellarscopePage() {
  return (
    <div className="mass-home" style={{ backgroundColor: "#151517", color: "#fff" }}>
      <Nav />

      {/* Hero: black, telescope on the right */}
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 70% 90% at 78% 60%, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0) 65%), #151517",
        }}
      >
        <div
          className={`${wrap} grid items-center gap-10 pt-44 pb-16 lg:min-h-[820px] lg:grid-cols-[5fr_7fr] lg:gap-6 lg:pb-20`}
        >
          <div className="flex flex-col gap-7">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#d6d6da]">
              Completed · 2023–2024 · CAN-ARX
            </p>
            <h1 className="text-[clamp(3rem,7.5vw,6rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
              Stellarscope
            </h1>
            <p className="max-w-[30ch] text-[clamp(1.05rem,1.8vw,1.375rem)] leading-[1.45] tracking-[-0.01em] text-[#e6e6ea]">
              A radio telescope that collapses for transport. Used in Quebec to measure the Sun and
              the hydrogen in our galaxy.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-10 gap-y-4">
              <BigLink href="#how-it-works">Read the build</BigLink>
              <BigLink href="/projects" muted>
                All projects
              </BigLink>
            </div>
          </div>
          <Image
            src={telescope}
            alt="The finished radio telescope: a silver dish with a feed arm on a motorised tripod"
            priority
            sizes="(max-width: 1024px) 90vw, 58vw"
            className="mx-auto max-h-[580px] w-full object-contain"
          />
        </div>
      </section>

      {/* Timeline: white */}
      <section style={{ background: `${glow("light", "100% 100%")}, #ffffff`, color: "#111" }}>
        <div className={`${wrap} flex flex-col gap-7 pt-9 pb-11`}>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className={h2}>From concept to the field.</h2>
            <p className="text-base text-[#4a4a4f]">
              Status: <strong className="font-semibold text-[#111]">Completed</strong> · 4 of 4
              milestones
            </p>
          </div>

          {/* Wide screens: horizontal timeline */}
          <ol className="hidden list-none grid-cols-[repeat(3,minmax(0,1fr))_140px] md:grid">
            {MILESTONES.map((m, i) => {
              const last = i === MILESTONES.length - 1;
              return (
                <li key={m.title} className="flex flex-col gap-6">
                  <div>
                    <p
                      className={`leading-[1.2] tracking-[-0.03em] ${
                        last
                          ? "text-right text-2xl font-semibold"
                          : "pr-5 text-xl font-medium"
                      }`}
                    >
                      {m.title}
                    </p>
                    <p
                      className={`mt-2 text-[15px] ${
                        last ? "text-right font-medium text-[#111]" : "pr-5 text-[#6b6b70]"
                      }`}
                    >
                      {m.date}
                    </p>
                  </div>
                  <div
                    className="relative h-0.5"
                    style={{
                      background: last ? "transparent" : "#111",
                      marginRight: i === 2 ? "-140px" : 0,
                    }}
                  >
                    {last ? (
                      <span
                        className="absolute -top-[11px] right-0 flex h-6 w-6 items-center justify-center rounded-full bg-[#111]"
                        style={{ boxShadow: "0 0 0 6px rgba(17,17,17,0.14)" }}
                      >
                        <Check />
                      </span>
                    ) : (
                      <span className="absolute -top-1.5 left-0 h-3.5 w-3.5 rounded-full bg-[#111]" />
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Small screens: vertical timeline */}
          <ol className="m-0 flex list-none flex-col gap-6 border-l-2 border-[#111] p-0 pl-6 md:hidden">
            {MILESTONES.map((m, i) => {
              const last = i === MILESTONES.length - 1;
              return (
                <li key={m.title} className="relative">
                  <span
                    className={`absolute top-1 rounded-full bg-[#111] ${
                      last
                        ? "-left-[38px] flex h-6 w-6 items-center justify-center"
                        : "-left-[31px] h-3.5 w-3.5"
                    }`}
                  >
                    {last && <Check />}
                  </span>
                  <p className={`tracking-[-0.03em] ${last ? "text-2xl font-semibold" : "text-xl font-medium"}`}>
                    {m.title}
                  </p>
                  <p className="mt-1 text-[15px] text-[#6b6b70]">{m.date}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Why we built it: grey */}
      <section style={{ background: `${glow("dark", "0% 0%")}, #2a2a2d` }}>
        <div className={`${wrap} flex flex-col gap-12 pt-14 pb-24`}>
          <h2 className={h2}>Why we built it.</h2>
          <div className="flex flex-col gap-5">
            <p className="text-xl leading-[1.55] tracking-[-0.01em] text-[#c9c9ce]">
              Stellarscope is a fully collapsible radio telescope. It was built as a proof of
              concept for a radio telescope that could one day be launched off-planet to collect
              data. We believed it mattered for expanding the reach and capability of radio
              astronomy research.
            </p>
            <p className="text-xl leading-[1.55] tracking-[-0.01em] text-[#c9c9ce]">
              We proposed Stellarscope to SEDS Canada to take part in CAN-ARX, the Analogue
              Research Expedition. CAN-ARX creates a simulated analogue space environment, where
              weather and experimental conditions resemble those found off Earth.
            </p>
          </div>
        </div>
      </section>

      {/* Numbers: black */}
      <section style={{ background: `${glow("dark", "100% 50%")}, #151517` }}>
        <div className={`${wrap} flex flex-col gap-10 pt-12 pb-16`}>
          <h2 className={h2}>Stellarscope in numbers</h2>
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-5">
            {KPIS.map((kpi) => (
              <div key={kpi.label} className="border-t border-[#2f2f33] pt-5">
                <p className="text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-none tracking-[-0.04em]">
                  {kpi.value}
                </p>
                <p className="mt-3.5 text-[15px] leading-[1.4] text-[#bdbdc2]">{kpi.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works: white, tabs */}
      <section
        id="how-it-works"
        className="scroll-mt-4"
        style={{ background: `${glow("light", "0% 100%")}, #ffffff`, color: "#111" }}
      >
        <div className={`${wrap} flex flex-col gap-10 pt-14 pb-24`}>
          <div className="grid items-start gap-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <h2 className={h2}>How it works.</h2>
            <p className="max-w-[44ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#4a4a4f]">
              Stellarscope is three systems working together. Pick a team to see its design and how
              it came together.
            </p>
          </div>
          <DesignTabs />
        </div>
      </section>

      {/* Results: grey */}
      <section style={{ background: `${glow("dark", "100% 0%")}, #2a2a2d` }}>
        <div className={`${wrap} flex flex-col gap-12 pt-14 pb-24`}>
          <div className="grid items-start gap-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <h2 className={h2}>What we measured.</h2>
            <p className="max-w-[44ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#c9c9ce]">
              Stellarscope accurately measured the hydrogen line at 1420 MHz from the Sun and from
              other celestial bodies it swept across. The H1 peak stands clearly above the
              background signal, which shows a collapsible radio telescope can collect real
              astronomical data.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <figure className="m-0">
              <div className="rounded-xl bg-white p-5">
                <Image
                  src={h1Isolated}
                  alt="Plot of intensity versus frequency with the isolated hydrogen line signal peaking near 1420.5"
                  sizes="(max-width: 768px) 90vw, 45vw"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-3.5 text-[15px] leading-6 text-[#c9c9ce]">
                The hydrogen line isolated: a clear peak near 1420.5.
              </figcaption>
            </figure>
            <figure className="m-0">
              <div className="rounded-xl bg-white p-5">
                <Image
                  src={h1Annotated}
                  alt="Plot of intensity versus frequency showing the hydrogen line peak above the background signal, annotated"
                  sizes="(max-width: 768px) 90vw, 45vw"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-3.5 text-[15px] leading-6 text-[#c9c9ce]">
                The raw reading: the H1 peak stands well above the background signal.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Thank you: black */}
      <section style={{ background: `${glow("dark", "50% 100%")}, #151517` }}>
        <div className={`${wrap} flex flex-col gap-8 pt-14 pb-24`}>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className={h2}>Thank you to our sponsor and hosts.</h2>
            <TextLink href="/contact">Become a sponsor</TextLink>
          </div>
          <p className="max-w-[64ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#bdbdc2]">
            Stellarscope was sponsored by the Royal Astronomical Society of Canada. SEDS Canada and
            Living Lab Charlevoix ran CAN-ARX, the expedition that took it into the field. We could
            not have done this without them.
          </p>
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
            <div className="flex flex-col gap-7 border-t border-[#2f2f33] pt-6">
              <p className="text-center text-lg font-semibold uppercase tracking-[0.08em] text-white">
                Our sponsor
              </p>
              <div className="flex flex-col items-center">
                <div className="relative h-32 w-32">
                  <Image
                    src={rasc}
                    alt="Royal Astronomical Society of Canada logo"
                    fill
                    sizes="128px"
                    className="object-contain"
                  />
                </div>
                <p className="mt-4 text-center text-[15px] text-[#bdbdc2]">
                  Royal Astronomical Society of Canada
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-7 border-t border-[#2f2f33] pt-6">
              <p className="text-center text-lg font-semibold uppercase tracking-[0.08em] text-white">
                CAN-ARX hosts
              </p>
              <div className="grid gap-8 sm:grid-cols-2">
                <div className="flex flex-col items-center">
                  <div className="relative h-32 w-32">
                    <Image
                      src={seds}
                      alt="SEDS Canada logo"
                      fill
                      sizes="128px"
                      className="object-contain"
                    />
                  </div>
                  <p className="mt-4 text-center text-[15px] text-[#bdbdc2]">SEDS Canada</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="relative h-32 w-32">
                    <Image
                      src={livingLab}
                      alt="Living Lab Charlevoix logo"
                      fill
                      sizes="128px"
                      className="object-contain"
                    />
                  </div>
                  <p className="mt-4 text-center text-[15px] text-[#bdbdc2]">
                    Living Lab Charlevoix
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery: white */}
      <section style={{ background: `${glow("light", "100% 100%")}, #ffffff`, color: "#111" }}>
        <div className={`${wrap} flex flex-col gap-10 pt-14 pb-24`}>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className={h2}>Gallery</h2>
            <p className="text-base text-[#4a4a4f]">Expedition days in Baie-Saint-Paul.</p>
          </div>
          <div className="grid auto-rows-[150px] grid-cols-2 gap-4 sm:auto-rows-[190px] md:auto-rows-[220px] md:grid-cols-4">
            {GALLERY.map((item) => (
              <div key={item.alt} className={`relative overflow-hidden rounded-xl ${item.span}`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                  style={item.position ? { objectPosition: item.position } : undefined}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connect: grey */}
      <section style={{ background: `${glow("dark", "0% 0%")}, #2a2a2d` }}>
        <div className={`${wrap} grid items-start gap-10 pt-14 pb-24 lg:grid-cols-[5fr_7fr] lg:gap-16`}>
          <div className="flex flex-col gap-7">
            <h2 className={h2}>Connect with us.</h2>
            <p className="max-w-[40ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#c9c9ce]">
              Questions about Stellarscope, or want to be part of what we build next? Get in touch.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col">
              {CONNECT.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col gap-2 border-t border-[#434347] py-[22px]"
                >
                  <span className="text-2xl font-medium tracking-[-0.025em]">{item.name}</span>
                  <span className="max-w-[52ch] text-base leading-6 text-[#c9c9ce]">
                    {item.body}
                  </span>
                </div>
              ))}
              <div className="border-t border-[#434347]" />
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <BigLink href="/contact">Get in touch</BigLink>
              <TextLink href={INSTAGRAM} external>
                Instagram
              </TextLink>
            </div>
          </div>
        </div>
      </section>

      {/* Next project: black */}
      <section style={{ background: `${glow("dark", "100% 50%")}, #151517` }}>
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-8 py-[72px]`}>
          <div className="flex flex-col gap-5">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#929297]">
              Next project
            </p>
            <Link
              href="/projects/stratogene"
              className="text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-none tracking-[-0.04em] text-white transition-opacity hover:opacity-80"
            >
              StratoGene <span aria-hidden>→</span>
            </Link>
            <p className="max-w-[40ch] text-lg leading-[1.5] text-[#bdbdc2]">
              The first biology in CAN-SBX. E. coli and yeast, flown past 30 km.
            </p>
          </div>
          <TextLink href="/projects">All projects</TextLink>
        </div>
      </section>

      <Footer />
    </div>
  );
}
