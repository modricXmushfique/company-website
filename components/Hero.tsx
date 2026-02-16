import Link from "next/link";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
          BDFY IT
        </p>

        <h1 className="mt-3 text-4xl font-semibold tracking-tight">
          Cybersecurity, AI, and modern web solutions — delivered by dedicated teams.
        </h1>

        <p className="mt-4 text-base leading-7 text-zinc-600">
          We work through specialized teams like <b>CyberArmy</b> and <b>AI Team</b> so every
          project gets the right expertise, faster.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white"
          >
            Get a Quote
          </Link>
          <Link
            href="/services"
            className="rounded-full border border-black/[.12] bg-white px-5 py-3 text-sm font-medium"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
