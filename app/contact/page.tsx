import type { Metadata } from "next";
import Link from "next/link";
import Nav from "../nav";
import Footer from "../footer";

export const metadata: Metadata = {
  title: "Get involved — McMaster Advanced Space Systems",
  description:
    "Join McMaster Advanced Space Systems, sponsor our projects, collaborate with us, or get in touch. Open year round, no experience needed.",
};

/*
  Get involved: the old Contact and Recruitment pages in one, in the same
  system as About and the project pages. Sponsorship has its own page, so it
  only links there.
*/

const INSTAGRAM = "https://www.instagram.com/mcmasteradvancedspacesystems";
const EMAIL = "macspace@mcmaster.ca";

const glow = (tone: "dark" | "light", at: string) =>
  `radial-gradient(ellipse 90% 120% at ${at}, ${
    tone === "dark" ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.07)"
  } 0%, rgba(255,255,255,0) 65%)`;

const wrap = "mx-auto w-full max-w-page px-6 sm:px-12";
const h2 =
  "text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]";
const split = "grid items-start gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16";

const SUBTEAMS = [
  {
    name: "Electrical",
    asks: [
      "Proficiency in communication protocols (UART, SPI, I2C, etc.)",
      "Understanding of microcontrollers and/or proficiency in PCB design software (KiCAD, etc.)",
      "Familiarity with circuit design",
      "Interest in space systems",
    ],
  },
  {
    name: "Mechanical",
    asks: [
      "Proficiency in CAD software (Inventor, AutoCAD, etc.)",
      "Knowledge of manufacturing techniques (3D printing, etc.)",
      "Knowledge of thermal systems, kinematic and dynamic design theory",
      "Excellent communication and organizational skills",
      "Interest in space systems",
    ],
  },
  {
    name: "Science",
    asks: [
      "Familiarity with lab work",
      "Experience with report writing and research",
      "Familiarity with conducting biological experiments",
      "Interest in biological research",
    ],
  },
  {
    name: "Software",
    asks: [
      "Proficiency in C/C++ and Python",
      "Knowledge of data structures, algorithms, and OOP design principles",
      "Knowledge of communication protocols (UART, SPI, I2C, etc.)",
      "Excellent communication, teamwork, and organizational skills",
      "Some knowledge of RTOS",
      "Interest in embedded systems",
    ],
  },
  {
    name: "Outreach lead",
    asks: [
      "Enthusiasm, proactive, excellent spoken and written communication skills, and a willingness to lead",
      "Familiarity with developing outreach strategies",
      "Excellent organizational and time management skills",
      "Experience leading workshops and working with high school students an asset",
    ],
  },
];

function TextLink({
  href,
  children,
  dark,
  external,
}: {
  href: string;
  children: React.ReactNode;
  dark?: boolean;
  external?: boolean;
}) {
  const cls = `text-base font-medium tracking-[-0.01em] underline underline-offset-4 transition-colors ${
    dark ? "decoration-[#929297] hover:decoration-white" : "decoration-[#6b6b70] hover:decoration-[#111]"
  }`;
  const inner = (
    <>
      {children} <span aria-hidden>→</span>
    </>
  );
  return external || href.startsWith("mailto:") ? (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

const Plus = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
    className="shrink-0 text-[#6b6b70] transition-transform group-open:rotate-45"
  >
    <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export default function GetInvolvedPage() {
  return (
    <div className="mass-home" style={{ backgroundColor: "#151517", color: "#fff" }}>
      <Nav />

      {/* Hero: black */}
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 70% 90% at 78% 60%, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0) 65%), #151517",
        }}
      >
        <div className={`${wrap} flex flex-col gap-6 pt-44 pb-16 lg:pb-20`}>
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#929297]">Get involved</p>
          <h1 className="text-[clamp(3rem,7.5vw,5.5rem)] font-medium leading-none tracking-[-0.04em]">
            Build with us.
          </h1>
          <p className="max-w-[40ch] text-[clamp(1.05rem,1.8vw,1.375rem)] leading-[1.45] tracking-[-0.01em] text-[#c9c9ce]">
            Join the club, sponsor our projects, collaborate with us, or ask us anything.
          </p>
        </div>
      </section>

      {/* Join the club: white */}
      <section id="join" style={{ background: `${glow("light", "100% 100%")}, #ffffff`, color: "#111" }}>
        <div className={`${wrap} py-14 sm:py-[72px]`}>
          <div className={split}>
            <div>
              <h2 className={h2}>Join the club.</h2>
              <p className="mt-5 max-w-[34ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#4a4a4f]">
                Open year round, and no experience needed. We take students of every level and
                program who are ready to learn and build.
              </p>
              <div className="mt-7">
                <TextLink href="#">Apply now</TextLink>
              </div>
              <p className="mt-3.5 text-sm text-[#6b6b70]">[Registration form link]</p>
              <p className="mt-7 max-w-[34ch] text-[17px] leading-[1.55] tracking-[-0.01em] text-[#4a4a4f]">
                Looking for a specific position? Check our Instagram for openings.
              </p>
            </div>
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.08em] text-[#6b6b70]">
                Where you could fit
              </p>
              <div className="border-b border-[#dcdcdc]">
                {SUBTEAMS.map((team) => (
                  <details key={team.name} className="group border-t border-[#dcdcdc]">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-[18px] [&::-webkit-details-marker]:hidden">
                      <span className="text-[22px] font-medium tracking-[-0.02em] text-[#111]">{team.name}</span>
                      <Plus />
                    </summary>
                    <div className="pb-5">
                      <p className="mb-1.5 text-xs font-medium uppercase tracking-[0.08em] text-[#6b6b70]">
                        We are looking for
                      </p>
                      <ul className="m-0 list-disc pl-5 text-base leading-6 text-[#4a4a4f]">
                        {team.asks.map((a) => (
                          <li key={a} className="my-1.5">
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsor us: grey */}
      <section style={{ background: `${glow("dark", "0% 0%")}, #2a2a2d` }}>
        <div className={`${wrap} py-14 sm:py-[72px]`}>
          <div className={split}>
            <h2 className={h2}>Sponsor us.</h2>
            <div>
              <p className="max-w-[34ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#c9c9ce]">
                Support a student-built mission to the stratosphere. Sponsorship details and current
                partners live on their own page.
              </p>
              <div className="mt-7">
                <TextLink href="/sponsors" dark>
                  Sponsors
                </TextLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collaborate: black */}
      <section style={{ background: `${glow("dark", "0% 50%")}, #151517` }}>
        <div className={`${wrap} py-14 sm:py-[72px]`}>
          <div className={split}>
            <h2 className={h2}>Collaborate.</h2>
            <div>
              <p className="max-w-[34ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#c9c9ce]">
                We work with organizations, labs and other clubs. If you have a project, facility or
                idea in common, tell us.
              </p>
              <div className="mt-7">
                <TextLink href={`mailto:${EMAIL}`} dark>
                  {EMAIL}
                </TextLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other positions and questions: white */}
      <section style={{ background: `${glow("light", "100% 100%")}, #ffffff`, color: "#111" }}>
        <div className={`${wrap} py-14 sm:py-[72px]`}>
          <div className={split}>
            <h2 className={h2}>Other positions and questions.</h2>
            <div>
              <p className="max-w-[34ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#4a4a4f]">
                Other openings are posted on our Instagram. For anything else, email us.
              </p>
              <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
                <TextLink href={INSTAGRAM} external>
                  Instagram
                </TextLink>
                <TextLink href={`mailto:${EMAIL}`}>{EMAIL}</TextLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
