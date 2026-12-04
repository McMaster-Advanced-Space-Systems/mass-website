import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "../nav";
import Footer from "../footer";

import rasc from "../../public/projects/stellarscope/sponsors/rasc.webp";

export const metadata: Metadata = {
  title: "Sponsors — McMaster Advanced Space Systems",
  description:
    "The organizations that support McMaster Advanced Space Systems, and how to become a sponsor.",
};

/*
  Sponsors page template. Same system as the project pages: alternating
  black / white / grey sections with hard edges and a soft corner glow, Inter
  only, text links instead of buttons. Dashed boxes and [bracketed] text are
  placeholders waiting for real content.
*/

const glow = (tone: "dark" | "light", at: string) =>
  `radial-gradient(ellipse 90% 120% at ${at}, ${
    tone === "dark" ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.07)"
  } 0%, rgba(255,255,255,0) 65%)`;

const wrap = "mx-auto w-full max-w-page px-6 sm:px-12";
const h2 =
  "text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]";

const SPONSORS = [
  { name: "Royal Astronomical Society of Canada", logo: rasc },
  { name: "Canadian Space Agency" },
  { name: "SNOLAB" },
  { name: "NOSM University" },
];

const SUPPORT_AREAS = [
  { title: "[Area 1]", body: "[What sponsorship pays for, for example hardware or travel.]" },
  { title: "[Area 2]", body: "[What sponsorship pays for, for example testing or launch costs.]" },
  { title: "[Area 3]", body: "[What sponsorship pays for, for example outreach or events.]" },
];

const TIERS = [
  { name: "[Tier name]", amount: "[Amount]", perks: "[What this tier includes.]" },
  { name: "[Tier name]", amount: "[Amount]", perks: "[What this tier includes.]" },
  { name: "[Tier name]", amount: "[Amount]", perks: "[What this tier includes.]" },
];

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
        tone === "dark" ? "border-[#6b6b70] text-[#929297]" : "border-[#a0a0a6] text-[#6b6b70]"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function SponsorsPage() {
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
        <div className={`${wrap} flex flex-col gap-7 pt-44 pb-24 lg:pb-32`}>
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#d6d6da]">Sponsors</p>
          <h1 className="max-w-[14ch] text-[clamp(3rem,7.5vw,6rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
            Help us build for space.
          </h1>
          <p className="max-w-[40ch] text-[clamp(1.05rem,1.8vw,1.375rem)] leading-[1.45] tracking-[-0.01em] text-[#e6e6ea]">
            [One or two sentences on what MASS builds and why sponsors matter.]
          </p>
          <div className="mt-3 flex flex-wrap gap-x-10 gap-y-4">
            <BigLink href="/contact">Become a sponsor</BigLink>
            <BigLink href="#our-sponsors" muted>
              Our sponsors
            </BigLink>
          </div>
        </div>
      </section>

      {/* Why sponsor: white */}
      <section style={{ background: `${glow("light", "100% 100%")}, #ffffff`, color: "#111" }}>
        <div className={`${wrap} flex flex-col gap-12 pt-14 pb-24`}>
          <div className="grid items-start gap-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <h2 className={h2}>Why sponsor MASS.</h2>
            <Box className="!justify-start !p-6 !text-left !text-lg !leading-normal lg:max-w-[52ch]">
              [Why a company or organization would sponsor MASS: the students, the projects, the
              reach.]
            </Box>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {SUPPORT_AREAS.map((area, i) => (
              <div key={i} className="rounded-xl border border-dashed border-[#a0a0a6] px-[22px] py-5">
                <p className="text-xl font-medium tracking-[-0.025em] text-[#111]">{area.title}</p>
                <p className="mt-2 text-[15px] leading-6 text-[#6b6b70]">{area.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our sponsors: grey */}
      <section
        id="our-sponsors"
        className="scroll-mt-4"
        style={{ background: `${glow("dark", "0% 0%")}, #2a2a2d` }}
      >
        <div className={`${wrap} flex flex-col gap-10 pt-14 pb-24`}>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className={h2}>Our sponsors.</h2>
            <p className="text-base text-[#bdbdc2]">Thank you for backing student space.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 border-t border-[#434347] pt-8 md:grid-cols-4">
            {SPONSORS.map((sponsor) => (
              <div key={sponsor.name} className="flex flex-col items-center">
                {sponsor.logo ? (
                  <div className="relative h-32 w-32">
                    <Image
                      src={sponsor.logo}
                      alt={`${sponsor.name} logo`}
                      fill
                      sizes="128px"
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <Box tone="dark" className="h-32 w-32">
                    [Logo]
                  </Box>
                )}
                <p className="mt-4 text-center text-[15px] text-[#bdbdc2]">{sponsor.name}</p>
              </div>
            ))}
          </div>
          <p className="text-[15px] text-[#929297]">
            [Confirm this list and add any other sponsors and logos.]
          </p>
        </div>
      </section>

      {/* Ways to sponsor: black */}
      <section style={{ background: `${glow("dark", "100% 50%")}, #151517` }}>
        <div className={`${wrap} flex flex-col gap-10 pt-14 pb-24`}>
          <div className="grid items-start gap-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <h2 className={h2}>Ways to sponsor.</h2>
            <p className="max-w-[44ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#bdbdc2]">
              [Short intro to the sponsorship options: funding, equipment, services.]
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {TIERS.map((tier, i) => (
              <div key={i} className="flex flex-col gap-3 rounded-xl border border-dashed border-[#6b6b70] p-6">
                <p className="text-2xl font-medium tracking-[-0.025em]">{tier.name}</p>
                <p className="text-lg font-semibold tracking-[-0.02em] text-[#d6d6da]">{tier.amount}</p>
                <p className="text-[15px] leading-6 text-[#929297]">{tier.perks}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connect: white */}
      <section style={{ background: `${glow("light", "0% 100%")}, #ffffff`, color: "#111" }}>
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-8 py-[72px]`}>
          <div className="flex flex-col gap-5">
            <h2 className={h2}>Become a sponsor.</h2>
            <p className="max-w-[44ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#4a4a4f]">
              Get in touch and we will share the sponsorship package and answer your questions.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 border-b border-[#111] pb-2.5 text-xl font-medium tracking-[-0.03em] text-[#111] transition-opacity hover:opacity-70"
          >
            Get in touch <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
