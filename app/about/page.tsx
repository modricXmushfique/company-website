import SectionTitle from "@/components/SectionTitle";
import Link from "next/link";

const VALUES = [
  {
    title: "Quality & Reliability",
    desc: "We build clean, maintainable systems and deliver with clear milestones.",
  },
  {
    title: "Security-first",
    desc: "Security is not an add-on. We design and test with real-world threats in mind.",
  },
  {
    title: "Speed with Process",
    desc: "Fast delivery with proper planning, documentation, and long-term support.",
  },
];

const TEAMS = [
  {
    name: "CyberArmy",
    desc: "Protection, penetration testing, monitoring (SOC), incident response, and compliance support.",
  },
  {
    name: "AI Team",
    desc: "AI/ML solutions, automation workflows, analytics, and intelligent systems tailored to your business.",
  },
  {
    name: "Web Team",
    desc: "Modern websites and web apps with Next.js/React, APIs, databases, and performance optimization.",
  },
  {
    name: "Product & Support",
    desc: "Project management, QA testing, deployment, maintenance, and continuous improvements.",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16">
      <SectionTitle
        eyebrow="About"
        title="BDFY IT — teams that build and protect"
        subtitle="We’re an IT services company focused on cybersecurity, AI solutions, and modern software development—delivered by specialized teams."
      />

      {/* Intro */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-black/[.08] bg-white p-6">
          <h3 className="text-lg font-semibold">Who we are</h3>
          <p className="mt-3 text-sm leading-7 text-zinc-600">
            BDFY IT helps businesses launch, secure, and scale digital products.
            We work with a team-based structure so the right experts handle the
            right tasks—security, AI, development, and delivery.
          </p>
          <p className="mt-3 text-sm leading-7 text-zinc-600">
            Whether you need a secure website, an internal dashboard, a custom AI
            workflow, or a full cybersecurity assessment—our teams can deliver
            end-to-end.
          </p>
        </div>

        <div className="rounded-2xl border border-black/[.08] bg-white p-6">
          <h3 className="text-lg font-semibold">How we work</h3>
          <ul className="mt-4 space-y-3 text-sm text-zinc-600">
            <li className="flex gap-2">
              <span className="mt-[6px] h-2 w-2 rounded-full bg-black" />
              <span>Discovery → clear scope, timeline, and deliverables</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-[6px] h-2 w-2 rounded-full bg-black" />
              <span>Build → development with reviews and testing</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-[6px] h-2 w-2 rounded-full bg-black" />
              <span>Deploy → production-ready setup and handover</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-[6px] h-2 w-2 rounded-full bg-black" />
              <span>Support → maintenance, updates, and improvements</span>
            </li>
          </ul>

          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex rounded-full bg-black px-5 py-3 text-sm font-medium text-white"
            >
              Talk to us
            </Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mt-16">
        <SectionTitle
          eyebrow="Our values"
          title="Focused on outcomes"
          subtitle="We care about performance, security, and building systems that last."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {VALUES.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-black/[.08] bg-white p-6"
            >
              <h3 className="text-base font-semibold">{v.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Teams */}
      <section className="mt-16">
        <SectionTitle
          eyebrow="Teams"
          title="Specialized teams for each service"
          subtitle="Different teams handle different workstreams so projects move faster and stay high quality."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {TEAMS.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-black/[.08] bg-white p-6"
            >
              <h3 className="text-lg font-semibold">{t.name}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
