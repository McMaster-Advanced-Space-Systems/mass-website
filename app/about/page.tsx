import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "../nav";
import Footer from "../footer";
import TeamDropdowns from "./team";

import canSbxTeam from "../../public/about/can-sbx-2024-team.jpg";
import canArxTeam from "../../public/about/can-arx-2024-team.jpg";
import communityEvent from "../../public/about/community-event.jpg";
import groupPhoto from "../../public/projects/stellarscope/multi-team-photo.png";

export const metadata: Metadata = {
  title: "About Us — McMaster Advanced Space Systems",
  description:
    "McMaster Advanced Space Systems (MASS) is a student-run engineering team at McMaster University that designs and builds hardware for space research.",
};

/*
  About page, in the same system as the project pages: alternating black /
  white / grey sections with hard edges and a soft corner glow, Inter only,
  text links instead of buttons.
*/

const glow = (tone: "dark" | "light", at: string) =>
  `radial-gradient(ellipse 90% 120% at ${at}, ${
    tone === "dark" ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.07)"
  } 0%, rgba(255,255,255,0) 65%)`;

const wrap = "mx-auto w-full max-w-page px-6 sm:px-12";
const h2 =
  "text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]";

function TextLink({ href, children, dark }: { href: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <Link
      href={href}
      className={`text-base font-medium tracking-[-0.01em] underline underline-offset-4 transition-colors ${
        dark ? "decoration-[#929297] hover:decoration-white" : "decoration-[#6b6b70] hover:decoration-[#111]"
      }`}
    >
      {children} <span aria-hidden>→</span>
    </Link>
  );
}

export default function AboutPage() {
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
        <div
          className={`${wrap} grid items-center gap-10 pt-44 pb-16 lg:min-h-[640px] lg:grid-cols-[5fr_7fr] lg:gap-12 lg:pb-20`}
        >
          <div className="flex flex-col gap-7">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#d6d6da]">
              McMaster Advanced Space Systems
            </p>
            <h1 className="text-[clamp(3rem,7.5vw,6rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
              About us.
            </h1>
            <p className="max-w-[32ch] text-[clamp(1.05rem,1.8vw,1.375rem)] leading-[1.45] tracking-[-0.01em] text-[#e6e6ea]">
              A student-run engineering team at McMaster University. We design, build and test
              hardware for space research, and we are growing every year.
            </p>
          </div>
          <figure className="m-0">
            <Image
              src={canSbxTeam}
              alt="The CAN-SBX 2024 team standing behind a table with their payload, a weather balloon behind them"
              priority
              placeholder="blur"
              sizes="(max-width: 1024px) 90vw, 58vw"
              className="h-auto w-full rounded-xl"
            />
            <figcaption className="mt-3 text-sm text-[#929297]">
              The CAN-SBX 2024 team with their payload
            </figcaption>
          </figure>
        </div>
      </section>

      {/* We build for space: white */}
      <section style={{ background: `${glow("light", "100% 100%")}, #ffffff`, color: "#111" }}>
        <div className={`${wrap} grid items-start gap-10 pt-14 pb-[72px] lg:grid-cols-[5fr_7fr] lg:gap-16`}>
          <div className="flex flex-col gap-7">
            <h2 className={h2}>We build for space.</h2>
            <p className="max-w-[40ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#4a4a4f]">
              MASS is a technical engineering club focused on space and space-adjacent technology.
              Most of our 85 members study engineering, and students from science and other
              programs work alongside them.
            </p>
            <p className="max-w-[40ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#4a4a4f]">
              The club is organized around project teams. Each has its own leads and subteams for
              mechanical, electrical, software and science work, and an executive team handles
              finance, outreach and the day-to-day running of the club.
            </p>
          </div>
          <figure className="m-0">
            <Image
              src={groupPhoto}
              alt="A group of MASS members posing together on a forest trail"
              placeholder="blur"
              sizes="(max-width: 1024px) 90vw, 58vw"
              className="h-auto w-full rounded-xl"
            />
            <figcaption className="mt-3 text-sm text-[#6b6b70]">MASS members</figcaption>
          </figure>
        </div>
      </section>

      {/* We learn by building: grey */}
      <section style={{ background: `${glow("dark", "0% 0%")}, #2a2a2d` }}>
        <div className={`${wrap} flex flex-col gap-12 pt-14 pb-[72px]`}>
          <h2 className={h2}>We learn by building.</h2>
          <div className="grid items-start gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
            <figure className="m-0">
              <Image
                src={canArxTeam}
                alt="The CAN-ARX 2024 team on a rocky mountain summit, gathered around their radio telescope"
                placeholder="blur"
                sizes="(max-width: 1024px) 90vw, 58vw"
                className="h-auto w-full rounded-xl"
              />
              <figcaption className="mt-3 text-sm text-[#929297]">
                The CAN-ARX 2024 team with their radio telescope in Baie-Saint-Paul, Quebec
              </figcaption>
            </figure>
            <div className="flex flex-col gap-6">
              <p className="max-w-[44ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#c9c9ce]">
                Most of our projects are built for expeditions run by Students for the Exploration
                and Development of Space (SEDS) Canada, such as CAN-ARX, CAN-RGX and CAN-SBX.
              </p>
              <p className="max-w-[44ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#c9c9ce]">
                In 2024, our CAN-ARX team built a collapsible radio telescope and took it to
                Baie-Saint-Paul, Quebec, to measure radio emissions from the Sun and from hydrogen
                gas in our galaxy. That same year, our CAN-SBX team sent E.&nbsp;coli and yeast more
                than 30&nbsp;km into the stratosphere: the first biological payload in the history
                of CAN-SBX.
              </p>
              <p className="max-w-[44ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#c9c9ce]">
                That telescope became the starting point for Stellarscope. Our CAN-SBX work
                continues with SOLARIS, which is studying how the atmosphere distorts optical
                signals travelling between the ground and space.
              </p>
              <div className="mt-1 flex flex-wrap gap-x-8 gap-y-3">
                <TextLink href="/projects/stellarscope" dark>
                  Stellarscope
                </TextLink>
                <TextLink href="/projects/stratogene" dark>
                  StratoGene
                </TextLink>
                <TextLink href="/projects/solaris" dark>
                  SOLARIS
                </TextLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beyond the lab: black */}
      <section style={{ background: `${glow("dark", "0% 50%")}, #151517` }}>
        <div className={`${wrap} grid items-center gap-10 pt-14 pb-[72px] lg:grid-cols-[7fr_5fr] lg:gap-16`}>
          <div className="flex flex-col gap-7">
            <h2 className={h2}>Beyond the lab.</h2>
            <p className="max-w-[46ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#bdbdc2]">
              Outside the lab, we run technical workshops, co-host Industry Night with other
              McMaster space teams, and take part in community events to share what we do.
            </p>
          </div>
          {/* This photo is only 637px wide, so it is never shown larger than that. */}
          <figure className="m-0">
            <Image
              src={communityEvent}
              alt="A group of MASS members standing together outdoors at a community event"
              placeholder="blur"
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="h-auto w-full max-w-[637px] rounded-xl"
            />
            <figcaption className="mt-3 text-sm text-[#929297]">
              MASS members at a community event
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Aiming higher: white */}
      <section style={{ background: `${glow("light", "100% 100%")}, #ffffff`, color: "#111" }}>
        <div className={`${wrap} grid items-start gap-10 pt-14 pb-[72px] lg:grid-cols-[5fr_7fr] lg:gap-16`}>
          <h2 className={h2}>We aim higher every year.</h2>
          <div className="flex flex-col gap-6">
            <p className="max-w-[46ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#4a4a4f]">
              McMaster Advanced Space Systems (MASS) is a student-led team focused on advancing
              space research and inspiring the next generation of engineers. Founded in 2023, our
              projects have taken part in challenges such as CAN-SBX and CAN-ARX, hosted by SEDS
              Canada.
            </p>
            <p className="max-w-[46ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#4a4a4f]">
              That means taking on harder problems each year, growing what our CAN-ARX and CAN-SBX
              systems can do, and completing projects set by leading space organizations. We are
              also building closer ties with industry and academia, so that every student at Mac
              gets more out of being part of the team.
            </p>
          </div>
        </div>
      </section>

      {/* Our team: grey, dropdowns */}
      <section id="team" className="scroll-mt-4" style={{ background: `${glow("dark", "100% 0%")}, #2a2a2d` }}>
        <div className={`${wrap} flex flex-col gap-10 pt-14 pb-[72px]`}>
          <div className="grid items-start gap-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <h2 className={h2}>Our team.</h2>
            <p className="max-w-[46ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#c9c9ce]">
              The people who run MASS and the teams behind each project. Open a team to see who is on it.
            </p>
          </div>
          <TeamDropdowns />
        </div>
      </section>

      <Footer />
    </div>
  );
}
