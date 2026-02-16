import SectionTitle from "@/components/SectionTitle";
import Link from "next/link";

const PROJECTS = [
  {
    title: "Secure Business Website",
    tag: "Web Development",
    desc: "Modern responsive website with SEO, performance optimization, and clean UI.",
  },
  {
    title: "SOC Monitoring Setup",
    tag: "Cybersecurity (CyberArmy)",
    desc: "Security monitoring pipeline, alerting, and incident response workflow.",
  },
  {
    title: "AI Automation Workflow",
    tag: "AI Team",
    desc: "Automated repetitive tasks using AI agents + dashboards for analytics.",
  },
];

export default function PortfolioPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16">
      <SectionTitle
        eyebrow="Portfolio"
        title="Work examples and case studies"
        subtitle="A few examples of how BDFY IT delivers cybersecurity, AI, and software solutions."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {PROJECTS.map((p) => (
          <div
            key={p.title}
            className="rounded-2xl border border-black/[.08] bg-white p-6"
          >
            <p className="text-xs font-semibold text-zinc-600">{p.tag}</p>
            <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
            <p className="mt-3 text-sm text-zinc-600">{p.desc}</p>

            <div className="mt-6">
              <span className="inline-flex rounded-full border border-black/[.12] bg-white px-4 py-2 text-xs font-medium">
                Case study (coming soon)
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-black/[.08] bg-zinc-50 p-6 md:flex md:items-center md:justify-between">
        <div>
          <h3 className="text-lg font-semibold">Want your project here?</h3>
          <p className="mt-2 text-sm text-zinc-600">
            Tell us your goal and we’ll suggest the best team and roadmap.
          </p>
        </div>

        <Link
          href="/contact"
          className="mt-4 inline-flex rounded-full bg-black px-5 py-3 text-sm font-medium text-white md:mt-0"
        >
          Contact BDFY IT
        </Link>
      </div>
    </main>
  );
}
