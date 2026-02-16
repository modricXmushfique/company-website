"use client";

import SectionTitle from "@/components/SectionTitle";
import Link from "next/link";
import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [error, setError] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");

    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      team: String(form.get("team") ?? ""),
      message: String(form.get("message") ?? ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setError(data?.error ?? "Failed to send.");
        return;
      }

      setStatus("success");
      (e.target as HTMLFormElement).reset();
    } catch {
      setStatus("error");
      setError("Network/server error.");
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-16">
      <SectionTitle
        eyebrow="Contact"
        title="Let’s build something with BDFY IT"
        subtitle="Tell us about your project. We’ll route it to the right team (CyberArmy, AI Team, Web Team, etc.) and get back to you."
      />

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        {/* Form */}
        <div className="rounded-2xl border border-black/[.08] bg-white p-6">
          <h3 className="text-lg font-semibold">Send a message</h3>

          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <div>
              <label className="text-sm font-medium">Full Name</label>
              <input
                name="name"
                type="text"
                placeholder="Your name"
                className="mt-2 w-full rounded-xl border border-black/[.12] px-4 py-3 text-sm outline-none"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium">Email</label>
              <input
                name="email"
                type="email"
                placeholder="you@email.com"
                className="mt-2 w-full rounded-xl border border-black/[.12] px-4 py-3 text-sm outline-none"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium">Interested Team</label>
              <select
                name="team"
                className="mt-2 w-full rounded-xl border border-black/[.12] px-4 py-3 text-sm outline-none"
                required
              >
                <option value="CyberArmy (Cybersecurity)">CyberArmy (Cybersecurity)</option>
                <option value="AI Team (AI Solutions)">AI Team (AI Solutions)</option>
                <option value="Web Team (Web & Software)">Web Team (Web & Software)</option>
                <option value="Cloud / Deployment / Support">Cloud / Deployment / Support</option>
                <option value="Not sure (recommend)">Not sure (recommend)</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">Message</label>
              <textarea
                name="message"
                placeholder="Briefly describe what you need..."
                rows={5}
                className="mt-2 w-full rounded-xl border border-black/[.12] px-4 py-3 text-sm outline-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full rounded-full bg-black px-5 py-3 text-sm font-medium text-white disabled:opacity-60"
            >
              {status === "loading" ? "Sending..." : "Send message"}
            </button>

            {status === "success" && (
              <p className="text-sm text-green-600">✅ Message saved! We’ll contact you soon.</p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-600">❌ {error}</p>
            )}
          </form>
        </div>

        {/* Info */}
        <div className="rounded-2xl border border-black/[.08] bg-white p-6">
          <h3 className="text-lg font-semibold">Company info</h3>

          <div className="mt-6 space-y-4 text-sm text-zinc-600">
            <div>
              <p className="font-medium text-black">Company</p>
              <p>BDFY IT</p>
            </div>

            <div>
              <p className="font-medium text-black">Teams</p>
              <ul className="mt-2 space-y-1">
                <li>• CyberArmy — cybersecurity & protection</li>
                <li>• AI Team — AI automation & analytics</li>
                <li>• Web Team — websites, apps, APIs</li>
              </ul>
            </div>

            <div>
              <p className="font-medium text-black">Response time</p>
              <p>Usually within 24–48 hours.</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/services"
              className="inline-flex rounded-full border border-black/[.12] bg-white px-5 py-3 text-sm font-medium"
            >
              View services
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
