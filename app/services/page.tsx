import SectionTitle from "@/components/SectionTitle";
import Link from "next/link";

const SERVICES = [
  {
    category: "Cybersecurity (CyberArmy)",
    items: [
      "Penetration Testing (Web / API / Network)",
      "Vulnerability Assessment & Security Audits",
      "SOC Monitoring & Incident Response Support",
      "Security Hardening (Server / Cloud / App)",
      "Compliance Guidance (basic readiness)",
    ],
  },
  {
    category: "AI Solutions (AI Team)",
    items: [
      "Custom AI/ML Model Development",
      "AI Automation (agents + workflows)",
      "Data Analytics Dashboards & Reporting",
      "Chatbots / Assistants for Business",
      "Document Processing & Smart Search",
    ],
  },
  {
    category: "Web & Software Development (Web Team)",
    items: [
      "Modern Websites (Next.js / React)",
      "Web Applications (Admin panels, portals, dashboards)",
      "Backend APIs & Database Integration",
      "Performance Optimization & Scaling",
      "Maintenance & Feature Updates",
    ],
  },
  {
    category: "Cloud / Deployment / Support",
    items: [
      "Deployment (Vercel / VPS / Cloud)",
      "CI/CD Setup (basic pipelines)",
      "Monitoring & Logging Setup",
      "Bug Fixing & Ongoing Support Plans",
      "Security + Performance Reviews",
    ],
  },
];

export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16">
      <SectionTitle
        eyebrow="Services"
        title="IT services built by specialized teams"
        subtitle="BDFY IT delivers cybersecurity, AI, and software solutions with clear scope, fast delivery, and long-term support."
      />

      {/* Services grid */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        {SERVICES.map((s) => (
          <div
            key={s.category}
            className="rounded-2xl border border-black/[.08] bg-white p-6"
          >
            <h3 className="text-lg font-semibold">{s.category}</h3>
            <ul className="mt-4 space-y-2 text-sm text-zinc-600">
              {s.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-[6px] h-2 w-2 rounded-full bg-black" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="mt-14 rounded-2xl border border-black/[.08] bg-white p-6 md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-lg font-semibold">Need a custom solution?</h3>
            <p className="mt-2 text-sm text-zinc-600">
              Tell us what you need and we’ll suggest the best team + plan.
            </p>
          </div>

          <div className="flex gap-3">
            <Link
              href="/contact"
              className="inline-flex rounded-full bg-black px-5 py-3 text-sm font-medium text-white"
            >
              Request a quote
            </Link>
            <Link
              href="/"
              className="inline-flex rounded-full border border-black/[.12] bg-white px-5 py-3 text-sm font-medium"
            >
              Back to home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
