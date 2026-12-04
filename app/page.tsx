import Image from "next/image";
import Link from "next/link";
import Nav from "./nav";
import Footer from "./footer";
import background from "../public/background.jpg";
import industryNight from "../public/home/industry-night.jpg";
import teamLaunch from "../public/home/team-launch.jpg";
import stellarscopeModel from "../public/projects/stellarscope/telescope-model.webp";
import stratogenePayload from "../public/projects/stratogene/payload.png";

/*
  Home page. One idea per section, alternating white / black / grey backgrounds
  with hard edges and a soft corner gradient on each. Type is Inter only (see
  `.mass-home` in globals.css). Content that still needs real assets:
    - SPONSORS: add logos and the logo row appears.
    - SOLARIS has no finished-build image yet, so it shows an "In development" panel.
*/

const INSTAGRAM = "https://www.instagram.com/mcmasteradvancedspacesystems";

const STATS = [
  { value: "190+", label: "Members" },
  { value: "3", label: "Projects" },
  { value: "6", label: "Technical teams" },
  { value: "200+", label: "Industry night guests" },
  { value: "10+", label: "Engineering disciplines" },
  { value: "3+", label: "Years building" },
];

type HomeProject = {
  slug: string;
  name: string;
  meta: string;
  live?: boolean;
  blurb: string;
  image?: typeof stellarscopeModel;
  alt: string;
};

const PROJECTS: HomeProject[] = [
  {
    slug: "solaris",
    name: "SOLARIS",
    meta: "Active · 2026–2027",
    live: true,
    blurb: "Does the atmosphere bend a laser? SOLARIS flies to 30 km to find out.",
    alt: "SOLARIS payload",
  },
  {
    slug: "stellarscope",
    name: "Stellarscope",
    meta: "Completed · 2023–2024",
    blurb:
      "A radio telescope that collapses for transport. Used in Quebec to measure the Sun and our galaxy.",
    image: stellarscopeModel,
    alt: "The finished Stellarscope radio telescope: a silver dish with a feed arm on a tripod",
  },
  {
    slug: "stratogene",
    name: "StratoGene",
    meta: "Completed · 2023–2024",
    blurb: "The first biology in CAN-SBX. E. coli and yeast, flown past 30 km.",
    image: stratogenePayload,
    alt: "The finished StratoGene payload: a hexagonal black frame between two pale green plates",
  },
];

const EVENT_TYPES = [
  { name: "Industry nights", body: "Meet our sponsors and industry guests." },
  { name: "Workshops", body: "Learn the skills we use on our projects." },
  { name: "Talks", body: "Hear from people working in space and engineering." },
];

const WAYS_IN = [
  { name: "Join", body: "Open year round. No experience needed." },
  { name: "Sponsor", body: "Support the club with funding or equipment." },
  { name: "Collaborate", body: "Partner with us on a project or event." },
];

/** Sponsor logos: { name, logo (static import), href? }. Empty until real logos exist. */
const SPONSORS: { name: string; logo: typeof stellarscopeModel; href?: string }[] = [];

/** Soft corner glow. Each section lights from a different direction. */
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

function Rows({
  items,
  line,
  nameWidth,
  muted,
}: {
  items: { name: string; body: string }[];
  line: string;
  nameWidth: string;
  muted: string;
}) {
  return (
    <div className="flex flex-col">
      {items.map((item) => (
        <div
          key={item.name}
          className="flex flex-col gap-1 border-t py-[18px] sm:flex-row sm:items-baseline sm:gap-6"
          style={{ borderColor: line }}
        >
          <span
            className="shrink-0 text-xl font-medium tracking-[-0.02em] sm:w-[var(--name-w)]"
            style={{ "--name-w": nameWidth } as React.CSSProperties}
          >
            {item.name}
          </span>
          <span className="text-base leading-6" style={{ color: muted }}>
            {item.body}
          </span>
        </div>
      ))}
      <div className="border-t" style={{ borderColor: line }} />
    </div>
  );
}

export default function Home() {
  return (
    <div className="mass-home" style={{ backgroundColor: "#151517", color: "#fff" }}>
      <Nav />

      {/* Hero */}
      <section className="relative flex min-h-[760px] flex-col justify-center overflow-hidden bg-[#0d0d0d]">
        <Image
          src={background}
          alt="A view of Earth from orbit at night"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(13,13,13,0.88) 0%, rgba(13,13,13,0.5) 55%, rgba(13,13,13,0.15) 100%)",
          }}
        />
        <div className={`${wrap} relative pt-40 pb-28`}>
          <div className="flex max-w-[960px] flex-col gap-7">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#d6d6da]">
              McMaster Advanced Space Systems
            </p>
            <h1 className="text-[clamp(2.75rem,7.5vw,6rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-white">
              Real space problems.
              <br />
              Built by students.
            </h1>
            <p className="max-w-[46ch] text-[clamp(1.05rem,1.8vw,1.375rem)] leading-[1.45] tracking-[-0.01em] text-[#e6e6ea]">
              We are McMaster students working on a range of space and aerospace projects,
              with stakeholders in both academic and industrial settings. No experience needed.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-10 gap-y-4 text-xl font-medium tracking-[-0.03em]">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 border-b border-white pb-2.5 text-white transition-opacity hover:opacity-80"
              >
                Get involved <span aria-hidden>→</span>
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-3 border-b border-[#2f2f33] pb-2.5 text-[#bdbdc2] transition-colors hover:border-white hover:text-white"
              >
                See projects <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Numbers: white */}
      <section
        style={{
          background: `${glow("light", "100% 100%")}, #ffffff`,
          color: "#111111",
        }}
      >
        <div className={`${wrap} flex flex-col gap-7 pt-14 pb-14`}>
          <div className="flex flex-col gap-3">
            <h2 className={h2}>MASS in numbers</h2>
            <p className="text-xl leading-[1.55] tracking-[-0.01em] text-[#4a4a4f]">
              MASS is a student-run club that designs, builds and tests real hardware for space
              research. Members from every engineering discipline work side by side on our
              projects, and we host industry nights, workshops and talks along the way.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-10 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="border-t border-[#dcdcdc] pt-5">
                <p className="text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-none tracking-[-0.04em]">
                  {stat.value}
                </p>
                <p className="mt-4 max-w-[16ch] text-base leading-[1.4] text-[#4a4a4f]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects: black, no card chrome */}
      <section
        style={{ background: `${glow("dark", "0% 0%")}, #151517`, color: "#fff" }}
      >
        <div className={`${wrap} flex flex-col gap-10 pt-14 pb-24`}>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className={h2}>Our projects</h2>
            <TextLink href="/projects">All projects</TextLink>
          </div>
          <div className="grid gap-12 md:grid-cols-3">
            {PROJECTS.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex flex-col gap-8 border-t border-[#2f2f33] pt-8"
              >
                <div
                  className="flex h-[420px] items-center justify-center"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 55%, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 68%)",
                  }}
                >
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.alt}
                      sizes="(max-width: 768px) 90vw, 33vw"
                      className="max-h-[392px] w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-[260px] w-[72%] items-center justify-center rounded-xl border border-white/10 text-sm tracking-[0.04em] text-[#929297]">
                      In development
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-3">
                  <p
                    className="flex items-center text-xs font-medium uppercase tracking-[0.08em]"
                    style={{ color: project.live ? "#fff" : "#929297" }}
                  >
                    {project.live && (
                      <span
                        aria-hidden
                        className="mr-2 inline-block h-2 w-2 rounded-full bg-white"
                      />
                    )}
                    {project.meta}
                  </p>
                  <span className="text-[2rem] font-medium leading-[1.05] tracking-[-0.035em]">
                    {project.name}
                  </span>
                  <span className="max-w-[36ch] text-base leading-6 text-[#bdbdc2]">
                    {project.blurb}
                  </span>
                  <span className="mt-2 text-base font-medium underline decoration-[#929297] underline-offset-4 group-hover:decoration-white">
                    See the project <span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Events: grey, photo left */}
      <section
        style={{ background: `${glow("dark", "100% 50%")}, #2a2a2d`, color: "#fff" }}
      >
        <div
          className={`${wrap} grid items-start gap-12 pt-14 pb-24 lg:grid-cols-[7fr_5fr] lg:gap-16`}
        >
          <Image
            src={industryNight}
            alt="Two MASS members at an Industry night, looking at a clipboard together"
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="aspect-[3/2] w-full rounded-xl object-cover"
            style={{ objectPosition: "50% 40%" }}
          />
          <div className="flex flex-col gap-7">
            <h2 className={h2}>Our events</h2>
            <p className="max-w-[44ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#c9c9ce]">
              Open to every discipline. Here is what we run:
            </p>
            <Rows items={EVENT_TYPES} line="#434347" nameWidth="170px" muted="#c9c9ce" />
            <p className="max-w-[44ch] text-[1.0625rem] leading-[1.55] tracking-[-0.01em] text-[#c9c9ce]">
              Every event is announced on Instagram first.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <TextLink href="/events">About our events</TextLink>
              <TextLink href={INSTAGRAM} external>
                Follow on Instagram
              </TextLink>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsors: white */}
      <section
        style={{
          background: `${glow("light", "0% 100%")}, #ffffff`,
          color: "#111111",
        }}
      >
        <div className={`${wrap} flex flex-col gap-7 pt-14 pb-24`}>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className={h2}>Our sponsors</h2>
            <TextLink href="/contact" tone="light">
              Become a sponsor
            </TextLink>
          </div>
          <p className="max-w-[62ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#4a4a4f]">
            Our sponsors support the club with funding, equipment, or both. That support goes
            straight into the hardware we build, and our industry nights give sponsors a chance
            to meet our members.
          </p>
          {SPONSORS.length > 0 && (
            <div className="mt-3 grid grid-cols-2 gap-12 md:grid-cols-4">
              {SPONSORS.map((sponsor) => (
                <div key={sponsor.name} className="border-t border-[#dcdcdc] pt-6">
                  <Image
                    src={sponsor.logo}
                    alt={sponsor.name}
                    className="h-24 w-auto object-contain object-left"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Get involved: black, photo right */}
      <section
        style={{ background: `${glow("dark", "100% 0%")}, #151517`, color: "#fff" }}
      >
        <div
          className={`${wrap} grid items-start gap-12 pt-14 pb-24 lg:grid-cols-[5fr_7fr] lg:gap-16`}
        >
          <div className="flex flex-col gap-7">
            <h2 className={h2}>Build with us.</h2>
            <p className="max-w-[40ch] text-xl leading-[1.55] tracking-[-0.01em] text-[#bdbdc2]">
              Every discipline is welcome. Here is how to get involved:
            </p>
            <Rows items={WAYS_IN} line="#2f2f33" nameWidth="130px" muted="#bdbdc2" />
            <div className="mt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 border-b border-white pb-2.5 text-xl font-medium tracking-[-0.03em] text-white transition-opacity hover:opacity-80"
              >
                Get involved <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
          <Image
            src={teamLaunch}
            alt="MASS members standing with a balloon and payload outside a hangar"
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="aspect-[3/2] w-full rounded-xl object-cover"
            style={{ objectPosition: "50% 60%" }}
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
