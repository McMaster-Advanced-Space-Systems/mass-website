import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "../../nav";
import Footer from "../../footer";
import Milestones from "../milestones";

import ngc from "../../../public/projects/solaris/sponsors/ngc-aerospace.png";
import ebyte from "../../../public/projects/solaris/sponsors/ebyte.png";
import mcmasterEng from "../../../public/projects/solaris/sponsors/mcmaster-engineering.png";
import mes from "../../../public/projects/solaris/sponsors/mes.png";
import csa from "../../../public/projects/stellarscope/sponsors/csa.png";
import seds from "../../../public/projects/stellarscope/sponsors/seds-canada.png";

export const metadata: Metadata = {
  title: "SOLARIS — McMaster Advanced Space Systems",
  description:
    "SOLARIS is a high-altitude balloon payload that studies how the atmosphere affects the laser signals used for satellite communication. MASS's entry in SEDS Canada's CAN-SBX.",
};

/*
  SOLARIS project page, short version while the project is underway: what we
  are building, who our sponsors are, and the project timeline. Anything shown
  as a dashed box or in [brackets] is a placeholder waiting for real content.
  The milestone names are the ones StratoGene followed in CAN-SBX and need
  confirming for SOLARIS. Set `REACHED` to the number of milestones completed.
*/

const MILESTONES = [
  { title: "Preliminary Design Review", date: "[Date]" },
  { title: "Preliminary Experiment Safety Data Package", date: "[Date]" },
  { title: "Critical Design Review", date: "[Date]" },
  { title: "Final Experiment Safety Data Package", date: "[Date]" },
  { title: "Launch", date: "[Date]" },
  { title: "Data Analysis", date: "[Date]" },
];
const REACHED = 0;

const SPONSORS = [
  { name: "NGC Aerospace", src: ngc, alt: "NGC Aerospace logo", className: "h-auto w-[150px]" },
  { name: "EBYTE", src: ebyte, alt: "EBYTE logo", className: "h-auto w-[150px]" },
  { name: "McMaster Engineering", src: mcmasterEng, alt: "McMaster Engineering logo", className: "h-32 w-32" },
  { name: "McMaster Engineering Society", src: mes, alt: "McMaster Engineering Society logo", className: "h-24 w-24", tile: true },
];

const HOSTS = [
  { name: "Canadian Space Agency", src: csa, alt: "Canadian Space Agency logo" },
  { name: "SEDS Canada", src: seds, alt: "SEDS Canada logo" },
];

const glow = (tone: "dark" | "light", at: string) =>
  `radial-gradient(ellipse 90% 120% at ${at}, ${
    tone === "dark" ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.07)"
  } 0%, rgba(255,255,255,0) 65%)`;

const wrap = "mx-auto w-full max-w-page px-6 sm:px-12";
const h2 =
  "text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]";

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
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

export default function SolarisPage() {
  return (
    <div className="mass-home" style={{ backgroundColor: "#151517", color: "#fff" }}>
      <Nav />

      {/* Hero: black, image placeholder on the right */}
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 70% 90% at 78% 60%, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0) 65%), #151517",
        }}
      >
        <div
          className={`${wrap} grid items-center gap-10 pt-44 pb-16 lg:min-h-[640px] lg:grid-cols-[5fr_7fr] lg:gap-6 lg:pb-20`}
        >
          <div className="flex flex-col gap-7">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#d6d6da]">
              Active · 2026–2027 · CAN-SBX
            </p>
            <h1 className="text-[clamp(3rem,7.5vw,6rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
              SOLARIS
            </h1>
            <p className="max-w-[30ch] text-[clamp(1.05rem,1.8vw,1.375rem)] leading-[1.45] tracking-[-0.01em] text-[#e6e6ea]">
              A high-altitude balloon payload that studies how the atmosphere affects laser signals
              used for satellite communication.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-10 gap-y-4">
              <BigLink href="#timeline">Project timeline</BigLink>
              <BigLink href="/projects" muted>
                All projects
              </BigLink>
            </div>
          </div>
          <div className="mx-auto flex aspect-[4/3] max-h-[460px] w-full items-center justify-center rounded-xl border border-dashed border-[#6b6b70] p-4 text-center text-[13px] text-[#929297]">
            [SOLARIS: no-background image of the finished build]
          </div>
        </div>
      </section>

      {/* Timeline: white */}
      <section
        id="timeline"
        className="scroll-mt-4"
        style={{ background: `${glow("light", "100% 100%")}, #ffffff`, color: "#111" }}
      >
        <div className={`${wrap} flex flex-col gap-7 pt-9 pb-11`}>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className={h2}>From concept to the stratosphere.</h2>
            <p className="text-base text-[#4a4a4f]">
              Status: <strong className="font-semibold text-[#111]">Active</strong> · [#] of{" "}
              {MILESTONES.length} milestones
            </p>
          </div>
          <Milestones items={MILESTONES} done={REACHED} />
          <p className="text-sm text-[#6b6b70]">
            [Fill in the dates and mark the milestones reached. The milestone names are the ones
            StratoGene followed in CAN-SBX; confirm they apply to SOLARIS.]
          </p>
        </div>
      </section>

      {/* What we are building: black */}
      <section style={{ background: `${glow("dark", "100% 50%")}, #151517` }}>
        <div className={`${wrap} flex flex-col gap-12 pt-14 pb-24`}>
          <h2 className={h2}>What we are building.</h2>
          <div className="flex flex-col gap-5">
            <p className="max-w-[64ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#bdbdc2]">
              SOLARIS investigates how atmospheric distortion from the ground up to approximately 30
              km affects optical signal transmission, and assesses how well optical coatings reduce
              those effects.
            </p>
            <p className="max-w-[64ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#bdbdc2]">
              The data will support research into ground-to-satellite laser communication, where the
              atmosphere is one of the biggest sources of signal loss.
            </p>
            <p className="max-w-[64ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#bdbdc2]">
              SOLARIS is MASS&apos;s entry in SEDS Canada&apos;s CAN-SBX challenge, which flies
              student experiments on a stratospheric balloon.
            </p>
          </div>
        </div>
      </section>

      {/* Sponsors: grey */}
      <section style={{ background: `${glow("dark", "0% 0%")}, #2a2a2d` }}>
        <div className={`${wrap} flex flex-col gap-8 pt-14 pb-24`}>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className={h2}>Our sponsors.</h2>
            <TextLink href="/contact">Become a sponsor</TextLink>
          </div>
          <p className="max-w-[64ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#bdbdc2]">
            SEDS Canada and the Canadian Space Agency host CAN-SBX, the challenge that flies
            SOLARIS. [Add what each sponsor made possible.]
          </p>
          <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
            <div className="flex flex-col gap-7 border-t border-[#2f2f33] pt-6">
              <p className="text-center text-lg font-semibold uppercase tracking-[0.08em] text-white">
                Sponsors
              </p>
              <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
                {SPONSORS.map((s) => (
                  <div key={s.name} className="flex flex-col items-center">
                    <div className="flex h-32 items-center justify-center">
                      <div className={s.tile ? "flex h-32 w-32 items-center justify-center bg-white" : undefined}>
                        <Image src={s.src} alt={s.alt} className={`${s.className} object-contain`} />
                      </div>
                    </div>
                    <p className="mt-4 text-center text-[15px] text-[#bdbdc2]">{s.name}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-7 border-t border-[#2f2f33] pt-6">
              <p className="text-center text-lg font-semibold uppercase tracking-[0.08em] text-white">
                CAN-SBX hosts
              </p>
              <div className="grid grid-cols-2 gap-8">
                {HOSTS.map((h) => (
                  <div key={h.name} className="flex flex-col items-center">
                    <div className="relative h-32 w-32">
                      <Image src={h.src} alt={h.alt} fill sizes="128px" className="object-contain" />
                    </div>
                    <p className="mt-4 text-center text-[15px] text-[#bdbdc2]">{h.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
