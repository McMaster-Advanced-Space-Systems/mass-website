"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

import assemblyRear from "../../../public/projects/stellarscope/cad/assembly-rear.webp";
import assemblyFront from "../../../public/projects/stellarscope/cad/assembly-front.webp";
import assemblyRibs from "../../../public/projects/stellarscope/cad/assembly-ribs.webp";
import dishSide from "../../../public/projects/stellarscope/cad/dish-side.webp";
import dishBack from "../../../public/projects/stellarscope/cad/dish-back.webp";
import dishFront from "../../../public/projects/stellarscope/cad/dish-front.webp";
import prototype from "../../../public/projects/stellarscope/prototype.webp";
import finalBuild from "../../../public/projects/stellarscope/telescope-model.webp";

/*
  The "How it works" tabs. Client component because the tab state lives here.
  Mechanical shows the full CAD model and a scrollable design-process strip.
  Electrical shows the system architecture. Software and data shows where the
  digitized signal goes after the SDR.
*/

const TABS = [
  { id: "mechanical", label: "Mechanical" },
  { id: "electrical", label: "Electrical" },
  { id: "software", label: "Software and data" },
] as const;

type TabId = (typeof TABS)[number]["id"];

type Step = { image: StaticImageData; alt: string; caption: string; bg: string };

const MECH_STEPS: Step[] = [
  {
    image: dishSide,
    alt: "CAD model of the dish from the side, with the feed arm and feedhorn",
    caption: "CAD: Dish and feed arm, side view",
    bg: "#ffffff",
  },
  {
    image: assemblyRear,
    alt: "CAD model of the full telescope on its tripod, rear angle",
    caption: "CAD: Full assembly, angle 1",
    bg: "#ffffff",
  },
  {
    image: assemblyFront,
    alt: "CAD model of the full telescope on its tripod, from the front",
    caption: "CAD: Full assembly, angle 2",
    bg: "#ffffff",
  },
  {
    image: assemblyRibs,
    alt: "CAD model of the full telescope showing the ribbed back of the dish",
    caption: "CAD: Full assembly, rib structure",
    bg: "#ffffff",
  },
  {
    image: dishBack,
    alt: "CAD model of the back of the dish with its ribs",
    caption: "CAD: Dish ribs",
    bg: "#ffffff",
  },
  {
    image: dishFront,
    alt: "CAD model of the front of the dish with the feed arm and clamp",
    caption: "CAD: Dish and feed arm, front",
    bg: "#ffffff",
  },
  {
    image: prototype,
    alt: "Prototype: a conical reflector lined with foil insulation, held by carbon rods on a wooden stand",
    caption: "Prototype",
    bg: "#ffffff",
  },
  {
    image: finalBuild,
    alt: "The finished radio telescope: a silver dish with a feed arm on a motorised tripod",
    caption: "Final build",
    bg: "#f1f1f1",
  },
];

type NodeDef = { name: string; team: "Mechanical" | "Electrical" | "Software" };

const Arrow = ({ direction = "right", dashed }: { direction?: "right" | "down"; dashed?: boolean }) =>
  direction === "right" ? (
    <svg width="32" height="16" viewBox="0 0 32 16" fill="none" aria-hidden="true">
      <path d="M2 8h26M22 3l6 5-6 5" stroke="#6b6b70" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  ) : (
    <svg width="16" height="40" viewBox="0 0 16 40" fill="none" aria-hidden="true">
      <path
        d="M8 2v32M3 28l5 6 5-6"
        stroke="#6b6b70"
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeDasharray={dashed ? "3 3" : undefined}
      />
    </svg>
  );

function Node({ name, team, className = "" }: NodeDef & { className?: string }) {
  const cross = team !== "Electrical";
  return (
    <div
      className={`flex min-h-[104px] flex-col items-center justify-center gap-2 rounded-xl p-5 text-center ${
        cross ? "border border-dashed border-[#6b6b70]" : "border border-[#dcdcdc] bg-[#f1f1f1]"
      } ${className}`}
    >
      <p className="text-xl font-medium leading-[1.15] tracking-[-0.025em] text-[#111]">{name}</p>
      <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#6b6b70]">{team}</p>
    </div>
  );
}

const ELECTRICAL_CHAIN: NodeDef[] = [
  { name: "Antenna", team: "Electrical" },
  { name: "Combined LNA and filter", team: "Electrical" },
  { name: "Pass-band filter", team: "Electrical" },
  { name: "SDR", team: "Electrical" },
  { name: "Digital computer", team: "Electrical" },
];

function Strip({ steps }: { steps: Step[] }) {
  return (
    <div className="mt-12">
      <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#6b6b70]">
        Design process, scroll to explore
      </p>
      <div className="mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3">
        {steps.map((step, i) => (
          <figure key={step.caption} className="m-0 w-[300px] shrink-0 snap-start sm:w-[340px]">
            <div
              className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#dcdcdc]"
              style={{ background: step.bg }}
            >
              <Image
                src={step.image}
                alt={step.alt}
                fill
                sizes="340px"
                className="object-contain p-3"
              />
            </div>
            <figcaption className="mt-2.5 text-sm text-[#6b6b70]">
              {i + 1} · {step.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

export default function DesignTabs() {
  const [active, setActive] = useState<TabId>("mechanical");

  return (
    <div>
      <div role="tablist" aria-label="Stellarscope systems" className="flex flex-wrap gap-x-9 border-b border-[#dcdcdc]">
        {TABS.map((tab) => {
          const on = tab.id === active;
          return (
            <button
              key={tab.id}
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={on}
              aria-controls={`panel-${tab.id}`}
              type="button"
              onClick={() => setActive(tab.id)}
              className={`-mb-px border-b-2 py-3.5 text-lg font-medium tracking-[-0.02em] transition-colors ${
                on
                  ? "border-[#111] text-[#111]"
                  : "border-transparent text-[#8a8a90] hover:text-[#111]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Mechanical */}
      <div role="tabpanel" id="panel-mechanical" aria-labelledby="tab-mechanical" hidden={active !== "mechanical"} className="pt-10">
        <div className="relative h-[320px] overflow-hidden rounded-xl border border-[#dcdcdc] bg-white sm:h-[420px]">
          <Image
            src={assemblyRear}
            alt="CAD model of the full Stellarscope assembly on its tripod, with dish, support struts and counterweight arm"
            fill
            sizes="(max-width: 1280px) 92vw, 1184px"
            className="object-contain p-4"
          />
        </div>
        <Strip steps={MECH_STEPS} />
      </div>

      {/* Electrical */}
      <div role="tabpanel" id="panel-electrical" aria-labelledby="tab-electrical" hidden={active !== "electrical"} className="pt-10">
        {/* Wide screens: the architecture laid out as designed */}
        <div className="hidden grid-cols-5 gap-x-12 lg:grid">
          <Node name="Feedhorn" team="Mechanical" className="col-start-1 row-start-1" />
          <div className="col-start-1 row-start-2 flex items-center justify-center">
            <Arrow direction="down" dashed />
          </div>
          {ELECTRICAL_CHAIN.map((node, i) => (
            <div key={node.name} className="relative row-start-3" style={{ gridColumnStart: i + 1 }}>
              <Node {...node} className="h-full" />
              {i < ELECTRICAL_CHAIN.length - 1 && (
                <span className="absolute top-1/2 -right-10 -mt-2" aria-hidden>
                  <Arrow />
                </span>
              )}
            </div>
          ))}
          <div className="col-start-5 row-start-4 flex items-center justify-center">
            <Arrow direction="down" dashed />
          </div>
          <Node name="Signal processing" team="Software" className="col-start-5 row-start-5" />
        </div>
        {/* Small screens: the same chain, top to bottom */}
        <div className="flex flex-col items-stretch lg:hidden">
          {[
            { name: "Feedhorn", team: "Mechanical" } as NodeDef,
            ...ELECTRICAL_CHAIN,
            { name: "Signal processing", team: "Software" } as NodeDef,
          ].map((node, i, all) => (
            <div key={node.name} className="flex flex-col items-stretch">
              <Node {...node} />
              {i < all.length - 1 && (
                <div className="flex h-10 items-center justify-center">
                  <Arrow direction="down" />
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="mt-6 text-[13px] text-[#6b6b70]">
          System architecture. Solid boxes are the electrical system. Dashed boxes belong to the
          mechanical and software teams.
        </p>
      </div>

      {/* Software and data */}
      <div role="tabpanel" id="panel-software" aria-labelledby="tab-software" hidden={active !== "software"} className="pt-10">
        <p className="max-w-[56ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#4a4a4f]">
          The SDR digitizes the signal and passes it to a digital computer. Signal processing turns
          those samples into the spectra shown under Results.
        </p>
        <div className="mt-8 flex flex-col items-stretch gap-0 md:flex-row md:items-center md:gap-3">
          <Node name="SDR" team="Electrical" className="md:flex-1" />
          <div className="flex h-10 items-center justify-center md:h-auto md:w-8">
            <span className="md:hidden"><Arrow direction="down" /></span>
            <span className="hidden md:block"><Arrow /></span>
          </div>
          <Node name="Digital computer" team="Electrical" className="md:flex-1" />
          <div className="flex h-10 items-center justify-center md:h-auto md:w-8">
            <span className="md:hidden"><Arrow direction="down" /></span>
            <span className="hidden md:block"><Arrow /></span>
          </div>
          <Node name="Signal processing" team="Software" className="md:flex-1" />
        </div>
      </div>
    </div>
  );
}
