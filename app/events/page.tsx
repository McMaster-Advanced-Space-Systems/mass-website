import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "../nav";
import Footer from "../footer";
import industryNight from "../../public/home/industry-night.jpg";

export const metadata: Metadata = {
  title: "Events — McMaster Advanced Space Systems",
  description:
    "Industry nights, workshops and talks run by McMaster Advanced Space Systems. Open to every discipline. Announced on Instagram first.",
};

const INSTAGRAM = "https://www.instagram.com/mcmasteradvancedspacesystems";

const EVENT_TYPES = [
  {
    name: "Industry nights",
    body: "Our sponsors and industry guests come to meet our members, see the work and talk to the people building it.",
  },
  {
    name: "Workshops",
    body: "Hands-on sessions that teach the skills we use on our projects. No experience needed.",
  },
  {
    name: "Talks",
    body: "People working in space and engineering share what they do and how they got there.",
  },
];

const glow = (tone: "dark" | "light", at: string) =>
  `radial-gradient(ellipse 90% 120% at ${at}, ${
    tone === "dark" ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.07)"
  } 0%, rgba(255,255,255,0) 65%)`;

const wrap = "mx-auto w-full max-w-page px-6 sm:px-12";
const h2 =
  "text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]";

export default function EventsPage() {
  return (
    <div className="mass-home" style={{ backgroundColor: "#151517", color: "#fff" }}>
      <Nav />

      {/* Intro: black */}
      <section style={{ background: `${glow("dark", "100% 100%")}, #151517` }}>
        <div className={`${wrap} flex flex-col gap-7 pt-44 pb-24`}>
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#929297]">Events</p>
          <h1 className="max-w-[16ch] text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
            Come meet the team.
          </h1>
          <p className="max-w-[52ch] text-[clamp(1.05rem,1.8vw,1.375rem)] leading-[1.45] tracking-[-0.01em] text-[#bdbdc2]">
            We run industry nights, workshops and talks throughout the year. Every event is open
            to every discipline, and every one is announced on Instagram first.
          </p>
        </div>
      </section>

      {/* What we run: grey, photo left */}
      <section style={{ background: `${glow("dark", "100% 50%")}, #2a2a2d` }}>
        <div className={`${wrap} grid items-start gap-12 py-24 lg:grid-cols-[7fr_5fr] lg:gap-16`}>
          <figure className="flex flex-col gap-4">
            <Image
              src={industryNight}
              alt="Two MASS members at an Industry night, looking at a clipboard together"
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="aspect-[3/2] w-full rounded-xl object-cover"
              style={{ objectPosition: "50% 40%" }}
            />
            <figcaption className="text-sm text-[#a0a0a6]">MASS members at an Industry night</figcaption>
          </figure>
          <div className="flex flex-col gap-7">
            <h2 className={h2}>What we run</h2>
            <div className="flex flex-col">
              {EVENT_TYPES.map((event) => (
                <div key={event.name} className="flex flex-col gap-2 border-t border-[#434347] py-6">
                  <span className="text-2xl font-medium tracking-[-0.02em]">{event.name}</span>
                  <span className="text-base leading-6 text-[#c9c9ce]">{event.body}</span>
                </div>
              ))}
              <div className="border-t border-[#434347]" />
            </div>
          </div>
        </div>
      </section>

      {/* Highlight: white */}
      <section style={{ background: `${glow("light", "0% 100%")}, #ffffff`, color: "#111" }}>
        <div className={`${wrap} grid items-end gap-10 py-24 md:grid-cols-[auto_1fr] md:gap-16`}>
          <p className="text-[clamp(4rem,10vw,8rem)] font-semibold leading-none tracking-[-0.04em]">
            200+
          </p>
          <div className="flex flex-col gap-3">
            <h2 className={h2}>Industry night guests</h2>
            <p className="max-w-[56ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#4a4a4f]">
              Industry nights are where our sponsors, industry guests and members meet. We plan to
              keep running them every year.
            </p>
          </div>
        </div>
      </section>

      {/* Find the next one: black */}
      <section style={{ background: `${glow("dark", "100% 0%")}, #151517` }}>
        <div className={`${wrap} flex flex-col gap-7 py-24`}>
          <h2 className={h2}>Find the next one</h2>
          <p className="max-w-[52ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#bdbdc2]">
            Dates and sign-ups are posted on our Instagram before anywhere else. Follow us, or
            email us if you would like to host or join an event.
          </p>
          <div className="mt-2 flex flex-wrap gap-x-10 gap-y-4 text-xl font-medium tracking-[-0.03em]">
            <Link
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border-b border-white pb-2.5 text-white transition-opacity hover:opacity-80"
            >
              Follow on Instagram <span aria-hidden>→</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 border-b border-[#2f2f33] pb-2.5 text-[#bdbdc2] transition-colors hover:border-white hover:text-white"
            >
              Get in touch <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
