import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "../../nav";
import Footer from "../../footer";
import DesignTabs from "./design-tabs";

import payload from "../../../public/projects/stratogene/payload.png";
import teamPhoto from "../../../public/about/can-sbx-2024-team.jpg";
import seds from "../../../public/projects/stellarscope/sponsors/seds-canada.png";

export const metadata: Metadata = {
  title: "StratoGene — McMaster Advanced Space Systems",
  description:
    "StratoGene was the first biological payload in the history of SEDS Canada's CAN-SBX: E. coli and yeast flown more than 30 km into the stratosphere on a high-altitude balloon.",
};

/*
  StratoGene project page. Same structure and system as the Stellarscope page:
  alternating black / white / grey sections with hard edges and a soft corner
  glow, Inter only, text links instead of buttons. Anything shown as a dashed
  box or in [brackets] is a placeholder waiting for real content.
*/

const INSTAGRAM = "https://www.instagram.com/mcmasteradvancedspacesystems";

const MILESTONES = [
  { title: "Preliminary Design Review", date: "Jan 2024" },
  { title: "Preliminary Experiment Safety Data Package", date: "Feb 2024" },
  { title: "Critical Design Review", date: "Mar 2024" },
  { title: "Final Experiment Safety Data Package", date: "May 2024" },
  { title: "Launch", date: "Jun 2024" },
  { title: "Data Analysis", date: "Sept 2024" },
];

const KPIS = [
  { value: "41", label: "Members" },
  { value: "4", label: "Subteams" },
  { value: "30+ km", label: "Flight altitude, in the stratosphere" },
  { value: "2", label: "Organisms flown: E. coli and yeast" },
  { value: "1st", label: "Biological payload in CAN-SBX" },
  { value: "3", label: "Supporters: CSA, SNOLAB, NOSM University" },
];

const SUPPORTERS = ["Canadian Space Agency", "SNOLAB", "NOSM University"];

const CONNECT = [
  { name: "Join MASS", body: "Open year round. No experience needed." },
  { name: "Sponsor a project", body: "Support the club with funding or equipment." },
  { name: "Follow along", body: "Instagram, LinkedIn and TikTok." },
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
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  return (
    <Link
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className="text-base font-medium tracking-[-0.01em] underline decoration-[#929297] underline-offset-4 transition-colors hover:decoration-white"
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

/* Empty wireframe box. `tone` follows the section it sits in. */
function Box({
  children,
  className = "",
  tone = "light",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <div
      className={`flex items-center justify-center rounded-xl border border-dashed p-4 text-center text-[13px] ${
        tone === "dark" ? "border-[#6b6b70] text-[#929297]" : "border-[#a0a0a6] text-[#a0a0a6]"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function StratoGenePage() {
  return (
    <div className="mass-home" style={{ backgroundColor: "#151517", color: "#fff" }}>
      <Nav />

      {/* Hero: black, payload on the right */}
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
              Completed · 2023–2024 · CAN-SBX
            </p>
            <h1 className="text-[clamp(3rem,7.5vw,6rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
              StratoGene
            </h1>
            <p className="max-w-[30ch] text-[clamp(1.05rem,1.8vw,1.375rem)] leading-[1.45] tracking-[-0.01em] text-[#e6e6ea]">
              The first biological payload in CAN-SBX history: E. coli and yeast flown more than 30
              km into the stratosphere.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-10 gap-y-4">
              <BigLink href="#how-it-works">Read the build</BigLink>
              <BigLink href="/projects" muted>
                All projects
              </BigLink>
            </div>
          </div>
          <Image
            src={payload}
            alt="The finished StratoGene payload: a hexagonal black frame between two pale green plates"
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
            <h2 className={h2}>From concept to the stratosphere.</h2>
            <p className="text-base text-[#4a4a4f]">
              Status: <strong className="font-semibold text-[#111]">Completed</strong> · 6 of 6
              milestones
            </p>
          </div>

          {/* Wide screens: horizontal timeline */}
          <ol className="hidden list-none grid-cols-6 pt-4 md:grid">
            {MILESTONES.map((m, i) => {
              const last = i === MILESTONES.length - 1;
              return (
                <li key={m.title} className="flex flex-col gap-7">
                  <div className="relative h-0.5" style={{ background: last ? "transparent" : "#111" }}>
                    {last ? (
                      <span
                        className="absolute -top-[11px] left-0 flex h-6 w-6 items-center justify-center rounded-full bg-[#111]"
                        style={{ boxShadow: "0 0 0 6px rgba(17,17,17,0.14)" }}
                      >
                        <Check />
                      </span>
                    ) : (
                      <span className="absolute -top-1.5 left-0 h-3.5 w-3.5 rounded-full bg-[#111]" />
                    )}
                  </div>
                  <div className="pr-7">
                    <p className="text-[15px] font-medium text-[#6b6b70]">{m.date}</p>
                    <p
                      className={`mt-2.5 leading-[1.25] tracking-[-0.03em] ${
                        last ? "text-[22px] font-semibold text-[#111]" : "text-xl font-medium text-[#4a4a4f]"
                      }`}
                    >
                      {m.title}
                    </p>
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
              StratoGene sent E. coli and yeast more than 30 km into the stratosphere on a
              high-altitude balloon, making it the first biological payload in the history of SEDS
              Canada&apos;s CAN-SBX.
            </p>
            <Box tone="dark" className="!justify-start !p-6 !text-left !text-lg !leading-normal">
              [Paragraph two: the science question, why it mattered, and what made it novel or
              interesting. Also what CAN-SBX is and how StratoGene took part.]
            </Box>
          </div>
        </div>
      </section>

      {/* Numbers: black */}
      <section style={{ background: `${glow("dark", "100% 50%")}, #151517` }}>
        <div className={`${wrap} flex flex-col gap-10 pt-12 pb-16`}>
          <h2 className={h2}>StratoGene in numbers</h2>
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
              StratoGene is four teams working together. Pick a team to see its design and how it
              came together.
            </p>
          </div>
          <DesignTabs />
        </div>
      </section>

      {/* Results: grey */}
      <section style={{ background: `${glow("dark", "100% 0%")}, #2a2a2d` }}>
        <div className={`${wrap} flex flex-col gap-12 pt-14 pb-24`}>
          <div className="grid items-start gap-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <h2 className={h2}>What we found.</h2>
            <p className="max-w-[44ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#c9c9ce]">
              StratoGene flew E. coli and yeast more than 30 km into the stratosphere. [One or two
              sentences on what the lab analysis found.]
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <Box tone="dark" className="aspect-[4/3]">
              [Launch photo or flight data plot]
            </Box>
            <Box tone="dark" className="aspect-[4/3]">
              [Lab analysis photo or result]
            </Box>
          </div>
        </div>
      </section>

      {/* Thank you: black */}
      <section style={{ background: `${glow("dark", "50% 100%")}, #151517` }}>
        <div className={`${wrap} flex flex-col gap-8 pt-14 pb-24`}>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className={h2}>Thank you to our supporters.</h2>
            <TextLink href="/contact">Become a sponsor</TextLink>
          </div>
          <p className="max-w-[64ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#bdbdc2]">
            StratoGene was supported by the Canadian Space Agency, SNOLAB and NOSM University. SEDS
            Canada hosts CAN-SBX, the program that made the flight possible. [What each supporter
            made possible.]
          </p>
          <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
            <div className="flex flex-col gap-7 border-t border-[#2f2f33] pt-6">
              <p className="text-center text-lg font-semibold uppercase tracking-[0.08em] text-white">
                Our supporters
              </p>
              <div className="grid gap-8 sm:grid-cols-3">
                {SUPPORTERS.map((name) => (
                  <div key={name} className="flex flex-col items-center">
                    <Box tone="dark" className="h-32 w-32">
                      [Logo]
                    </Box>
                    <p className="mt-4 text-center text-[15px] text-[#bdbdc2]">{name}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-7 border-t border-[#2f2f33] pt-6">
              <p className="text-center text-lg font-semibold uppercase tracking-[0.08em] text-white">
                CAN-SBX host
              </p>
              <div className="flex flex-col items-center">
                <div className="relative h-32 w-32">
                  <Image src={seds} alt="SEDS Canada logo" fill sizes="128px" className="object-contain" />
                </div>
                <p className="mt-4 text-center text-[15px] text-[#bdbdc2]">SEDS Canada</p>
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
            <p className="text-base text-[#4a4a4f]">Build days, launch and the lab.</p>
          </div>
          <div className="grid auto-rows-[150px] grid-cols-2 gap-4 sm:auto-rows-[190px] md:auto-rows-[220px] md:grid-cols-4">
            <div className="relative col-span-2 row-span-2 overflow-hidden rounded-xl">
              <Image
                src={teamPhoto}
                alt="The CAN-SBX 2024 team standing behind a table with their payload, a weather balloon behind them"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                style={{ objectPosition: "center 30%" }}
              />
            </div>
            <Box className="col-span-2 !p-0">[Photo]</Box>
            <Box className="!p-0">[Photo]</Box>
            <Box className="!p-0">[Photo]</Box>
            <Box className="col-span-2 !p-0">[Photo]</Box>
            <Box className="col-span-2 !p-0">[Photo]</Box>
          </div>
        </div>
      </section>

      {/* Connect: grey */}
      <section style={{ background: `${glow("dark", "0% 0%")}, #2a2a2d` }}>
        <div className={`${wrap} grid items-start gap-10 pt-14 pb-24 lg:grid-cols-[5fr_7fr] lg:gap-16`}>
          <div className="flex flex-col gap-7">
            <h2 className={h2}>Connect with us.</h2>
            <p className="max-w-[40ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#c9c9ce]">
              Questions about StratoGene, or want to be part of what we build next? Get in touch.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col">
              {CONNECT.map((item) => (
                <div key={item.name} className="flex flex-col gap-2 border-t border-[#434347] py-[22px]">
                  <span className="text-2xl font-medium tracking-[-0.025em]">{item.name}</span>
                  <span className="max-w-[52ch] text-base leading-6 text-[#c9c9ce]">{item.body}</span>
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
              href="/projects/solaris"
              className="text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-none tracking-[-0.04em] text-white transition-opacity hover:opacity-80"
            >
              SOLARIS <span aria-hidden>→</span>
            </Link>
            <p className="max-w-[40ch] text-lg leading-[1.5] text-[#bdbdc2]">
              Does the atmosphere bend a laser? SOLARIS flies to 30 km to find out.
            </p>
          </div>
          <TextLink href="/projects">All projects</TextLink>
        </div>
      </section>

      <Footer />
    </div>
  );
}
