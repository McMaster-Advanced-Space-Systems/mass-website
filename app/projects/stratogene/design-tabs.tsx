"use client";

import { useState } from "react";

/*
  The "How it works" tabs for StratoGene. Every tab is a wireframe for now:
  an intro, two feature boxes and a scrollable design-process strip of empty
  figure boxes. Replace the bracketed placeholders as content arrives.
*/

type Tab = {
  id: string;
  label: string;
  intro: string;
  features: { title: string; body: string }[];
  steps: { box: string; caption: string }[];
};

const TABS: Tab[] = [
  {
    id: "science",
    label: "Science",
    intro: "Experiment design and sample analysis. [Placeholder: describe what the science team set out to learn.]",
    features: [
      { title: "Sample preparation", body: "How the E. coli and yeast samples were cultured and loaded." },
      { title: "Ground controls", body: "How flown samples were compared with controls kept on the ground." },
    ],
    steps: [
      { box: "[Concept]", caption: "Concept" },
      { box: "[Sample prep]", caption: "Sample prep" },
      { box: "[Flight conditions]", caption: "Flight" },
      { box: "[Lab result]", caption: "Result" },
    ],
  },
  {
    id: "mechanical",
    label: "Mechanical",
    intro: "Payload structure and containment. [Placeholder: describe the enclosure and how it attached to the balloon.]",
    features: [
      { title: "Sample containment", body: "How the samples were stored and protected." },
      { title: "Flight structure", body: "The enclosure and how it attached to the balloon." },
    ],
    steps: [
      { box: "[CAD render]", caption: "CAD" },
      { box: "[Build photo]", caption: "Build" },
      { box: "[Integration photo]", caption: "Integration" },
      { box: "[Final payload]", caption: "Final" },
    ],
  },
  {
    id: "electrical",
    label: "Electrical",
    intro: "Sensors, power and data logging. [Placeholder: describe the electrical system.]",
    features: [
      { title: "Environmental sensing", body: "Sensors that recorded the conditions the samples experienced." },
      { title: "Thermal control", body: "How the payload kept the samples within limits." },
    ],
    steps: [
      { box: "[Schematic]", caption: "Schematic" },
      { box: "[Bench build]", caption: "Bench build" },
      { box: "[Bench test]", caption: "Bench test" },
      { box: "[Integrated electronics]", caption: "Integrated" },
    ],
  },
  {
    id: "software",
    label: "Software",
    intro: "Flight software and data processing. [Placeholder: describe the software.]",
    features: [
      { title: "Flight software", body: "What ran on board and what it logged." },
      { title: "Data processing", body: "How the logged data became results." },
    ],
    steps: [
      { box: "[Architecture]", caption: "Architecture" },
      { box: "[First data]", caption: "First data" },
      { box: "[Processing pipeline]", caption: "Pipeline" },
      { box: "[Final plot]", caption: "Result" },
    ],
  },
];

const FLOW = [
  { name: "Sample preparation", step: "Prepare" },
  { name: "Stratospheric flight", step: "Fly" },
  { name: "Recovery", step: "Recover" },
  { name: "Lab analysis", step: "Analyse" },
];

const Arrow = () => (
  <svg width="24" height="16" viewBox="0 0 32 16" fill="none" aria-hidden="true" className="shrink-0">
    <path d="M2 8h26M22 3l6 5-6 5" stroke="#6b6b70" strokeWidth="1.5" strokeLinecap="square" />
  </svg>
);

function Flow() {
  return (
    <div>
      <p className="mb-3.5 text-xs font-medium uppercase tracking-[0.08em] text-[#6b6b70]">
        Experiment flow, from the lab to the stratosphere and back
      </p>
      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-3">
        {FLOW.map((node, i) => (
          <div key={node.name} className="flex min-w-0 flex-1 flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-3">
            <div className="flex min-h-[104px] min-w-0 flex-1 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#6b6b70] px-2 py-3.5 text-center">
              <p className="text-base font-medium tracking-[-0.02em] text-[#111]">{node.name}</p>
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#6b6b70]">{node.step}</p>
            </div>
            {i < FLOW.length - 1 && (
              <span className="flex justify-center sm:block">
                <Arrow />
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DesignTabs() {
  const [active, setActive] = useState(TABS[0].id);

  return (
    <div>
      <div role="tablist" aria-label="StratoGene systems" className="flex flex-wrap gap-x-9 border-b border-[#dcdcdc]">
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
                on ? "border-[#111] text-[#111]" : "border-transparent text-[#8a8a90] hover:text-[#111]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {TABS.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`panel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          hidden={tab.id !== active}
          className="pt-10"
        >
          <div className="grid items-start gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <p className="max-w-[40ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#4a4a4f]">{tab.intro}</p>
            {tab.id === "science" ? (
              <Flow />
            ) : (
              <div className="flex min-h-[360px] items-center justify-center rounded-xl border border-dashed border-[#6b6b70] p-4 text-center text-sm text-[#6b6b70]">
                [Diagram: {tab.label.toLowerCase()} system]
              </div>
            )}
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {tab.features.map((feature) => (
              <div key={feature.title} className="rounded-xl border border-dashed border-[#6b6b70] px-[22px] py-5">
                <p className="text-xl font-medium tracking-[-0.025em] text-[#111]">{feature.title}</p>
                <p className="mt-2 text-[15px] leading-6 text-[#6b6b70]">[Placeholder] {feature.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#6b6b70]">
              Design process, scroll to explore
            </p>
            <div className="mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3">
              {tab.steps.map((step, i) => (
                <figure key={step.caption} className="m-0 w-[300px] shrink-0 snap-start sm:w-[340px]">
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-dashed border-[#6b6b70] p-4 text-center text-[13px] text-[#6b6b70]">
                    {step.box}
                  </div>
                  <figcaption className="mt-2.5 text-sm text-[#6b6b70]">
                    {i + 1} · {step.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
