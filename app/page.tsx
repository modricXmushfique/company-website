import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";
import Link from "next/link";

const SERVICES = [
  {
    title: "Cybersecurity (CyberArmy)",
    points: [
      "Penetration testing & vulnerability assessment",
      "SOC monitoring & incident response",
      "Security hardening & compliance guidance",
    ],
  },
  {
    title: "AI Solutions (AI Team)",
    points: [
      "Custom AI/ML model development",
      "Automation with AI agents & workflows",
      "Data analytics dashboards & insights",
    ],
  },
  {
    title: "Web & Software Development",
    points: [
      "Next.js / React websites & web apps",
      "Backend APIs & database integration",
      "Maintenance, optimization & scaling",
    ],
  },
];

const TEAMS = [
  {
    name: "CyberArmy",
    desc: "Security-first team focused on protection, testing, monitoring, and response.",
  },
  {
    name: "AI Team",
    desc: "Data + ML engineers building automation, prediction, and intelligent systems.",
  },
  {
    name: "Web Team",
    desc: "Front-end + back-end team delivering fast, modern, responsive products.",
  },
];

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Services */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionTitle
          eyebrow="What we do"
          title="IT services built by specialized teams"
          subtitle="BDFY IT delivers cybersecurity, AI, and software solutions with dedicated teams so projects move faster and stay reliable."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-black/[.08] bg-white p-6"
            >
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-zinc-600">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-[6px] h-2 w-2 rounded-full bg-black" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/services"
            className="inline-flex rounded-full border border-black/[.12] bg-white px-5 py-3 text-sm font-medium"
          >
            View all services
          </Link>
        </div>
      </section>

      {/* Teams */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionTitle
          eyebrow="Teams"
          title="Different teams for different work"
          subtitle="We organize delivery with dedicated teams—so each project gets the right expertise and faster execution."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TEAMS.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-black/[.08] bg-white p-6"
            >
              <h3 className="text-lg font-semibold">{t.name}</h3>
              <p className="mt-2 text-sm text-zinc-600">{t.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/contact"
            className="inline-flex rounded-full bg-black px-5 py-3 text-sm font-medium text-white"
          >
            Contact us
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="rounded-3xl border border-black/[.08] bg-zinc-50 p-8 md:p-10">
          <h2 className="text-2xl font-semibold tracking-tight">
            Ready to build with BDFY IT?
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600">
            Tell us what you need—security, AI, or software—and we’ll connect you
            with the right team to start quickly.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex justify-center rounded-full bg-black px-5 py-3 text-sm font-medium text-white"
            >
              Start a project
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex justify-center rounded-full border border-black/[.12] bg-white px-5 py-3 text-sm font-medium"
            >
              View portfolio
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
