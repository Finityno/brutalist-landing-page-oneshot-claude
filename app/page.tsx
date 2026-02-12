"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [time, setTime] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const services = [
    { num: "01", title: "Brand Identity", desc: "Visual systems that cut through noise" },
    { num: "02", title: "Web Design", desc: "Interfaces that refuse to be ignored" },
    { num: "03", title: "Art Direction", desc: "Concepts that demand attention" },
    { num: "04", title: "Development", desc: "Code as honest as concrete" },
  ];

  const stats = [
    { value: "127", label: "Projects Delivered" },
    { value: "14", label: "Countries" },
    { value: "2019", label: "Founded" },
    { value: "100%", label: "Independent" },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Grain overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
          animation: "grain 8s steps(10) infinite",
        }}
      />

      {/* ===== NAV ===== */}
      <nav
        className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between border-b-2 border-foreground px-6 py-4 bg-background/90 backdrop-blur-sm"
        style={{
          animation: mounted ? "fadeInUp 0.6s ease-out both" : "none",
        }}
      >
        <div className="flex items-center gap-3">
          <div className="h-3 w-3 bg-foreground" />
          <span
            className="text-sm font-bold uppercase tracking-[0.3em]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Struktur
          </span>
        </div>
        <div className="hidden items-center gap-8 md:flex">
          {["Work", "About", "Services", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-xs font-bold uppercase tracking-[0.2em] transition-colors hover:text-muted"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {item}
            </a>
          ))}
        </div>
        <div
          className="text-xs tabular-nums tracking-widest text-muted"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          {time}
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section className="relative min-h-screen border-b-2 border-foreground pt-20">
        {/* Grid lines background */}
        <div className="absolute inset-0 opacity-[0.06]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative flex min-h-screen flex-col justify-between px-6 pb-8 pt-16 md:px-12">
          {/* Top label */}
          <div
            className="mb-12"
            style={{
              animation: mounted ? "fadeInUp 0.6s ease-out 0.2s both" : "none",
            }}
          >
            <span
              className="inline-block border-2 border-foreground px-4 py-2 text-[10px] font-bold uppercase tracking-[0.4em]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Design Studio — Est. 2019
            </span>
          </div>

          {/* Main headline */}
          <div className="mb-12 flex-1 flex flex-col justify-center">
            <h1
              className="leading-[0.85] font-black uppercase tracking-[-0.04em]"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(3.5rem, 12vw, 14rem)",
              }}
            >
              <span
                className="block"
                style={{
                  animation: mounted
                    ? "fadeInUp 0.8s ease-out 0.3s both"
                    : "none",
                }}
              >
                We Build
              </span>
              <span
                className="block"
                style={{
                  WebkitTextStroke: "2px var(--foreground)",
                  color: "transparent",
                  animation: mounted
                    ? "fadeInUp 0.8s ease-out 0.45s both"
                    : "none",
                }}
              >
                Digital
              </span>
              <span
                className="relative block"
                style={{
                  animation: mounted
                    ? "fadeInUp 0.8s ease-out 0.6s both"
                    : "none",
                }}
              >
                <span className="relative z-10">Brutalism</span>
                <span
                  className="absolute bottom-[0.1em] left-0 -z-0 h-[0.35em] w-full bg-accent"
                  style={{
                    animation: mounted
                      ? "revealLine 0.6s ease-out 1s both"
                      : "none",
                    transformOrigin: "left",
                  }}
                />
              </span>
            </h1>
          </div>

          {/* Bottom bar */}
          <div
            className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
            style={{
              animation: mounted ? "fadeInUp 0.6s ease-out 0.8s both" : "none",
            }}
          >
            <p
              className="max-w-md text-sm leading-relaxed text-muted"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Uncompromising design for brands that refuse to blend in. Raw
              aesthetics. Brutal honesty. Zero decoration.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#work"
                className="group flex items-center gap-3 border-2 border-foreground bg-foreground px-8 py-4 text-xs font-bold uppercase tracking-[0.3em] text-background transition-all hover:bg-accent hover:text-foreground hover:border-foreground"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                View Work
                <span className="inline-block transition-transform group-hover:translate-x-1">
                  &rarr;
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MARQUEE ===== */}
      <div className="overflow-hidden border-b-2 border-foreground bg-foreground py-4">
        <div
          className="flex whitespace-nowrap"
          style={{ animation: "marquee 20s linear infinite" }}
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="mx-8 text-sm font-bold uppercase tracking-[0.5em] text-background"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Brand &middot; Web &middot; Code &middot; Art Direction &middot;
              Strategy &middot; Motion
            </span>
          ))}
        </div>
      </div>

      {/* ===== ABOUT ===== */}
      <section id="about" className="border-b-2 border-foreground">
        <div className="grid md:grid-cols-2">
          {/* Left - text */}
          <div className="flex flex-col justify-between border-b-2 border-foreground p-8 md:border-b-0 md:border-r-2 md:p-16">
            <div>
              <span
                className="mb-8 inline-block text-[10px] font-bold uppercase tracking-[0.4em] text-muted"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                ( About )
              </span>
              <h2
                className="mb-8 text-4xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Design should
                <br />
                be{" "}
                <em
                  className="not-italic"
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontStyle: "italic",
                  }}
                >
                  honest.
                </em>
              </h2>
            </div>
            <p
              className="max-w-sm text-sm leading-relaxed text-muted"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              We strip away the unnecessary. No gradients pretending to be
              depth. No shadows faking dimension. What remains is structure,
              type, and intention. Every pixel earns its place.
            </p>
          </div>

          {/* Right - stats grid */}
          <div className="grid grid-cols-2">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col justify-between p-8 md:p-12 ${
                  i < 2 ? "border-b-2 border-foreground" : ""
                } ${i % 2 === 0 ? "border-r-2 border-foreground" : ""}`}
              >
                <span
                  className="text-5xl font-black md:text-7xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {stat.value}
                </span>
                <span
                  className="mt-4 text-[10px] font-bold uppercase tracking-[0.3em] text-muted"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" className="border-b-2 border-foreground">
        <div className="p-8 md:p-16">
          <span
            className="mb-16 inline-block text-[10px] font-bold uppercase tracking-[0.4em] text-muted"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            ( Services )
          </span>
        </div>
        {services.map((service) => (
          <div
            key={service.num}
            className="group border-t-2 border-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            <div className="flex flex-col gap-4 px-8 py-8 md:flex-row md:items-center md:justify-between md:px-16 md:py-12">
              <div className="flex items-baseline gap-6 md:gap-12">
                <span
                  className="text-xs font-bold text-muted transition-colors group-hover:text-background/50"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {service.num}
                </span>
                <h3
                  className="text-3xl font-black uppercase tracking-tight md:text-5xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {service.title}
                </h3>
              </div>
              <div className="flex items-center gap-8 md:gap-16">
                <p
                  className="max-w-xs text-xs leading-relaxed text-muted transition-colors group-hover:text-background/60"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {service.desc}
                </p>
                <span className="text-2xl transition-transform group-hover:translate-x-2">
                  &rarr;
                </span>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* ===== WORK / PROJECTS ===== */}
      <section id="work" className="border-b-2 border-foreground">
        <div className="p-8 md:p-16">
          <span
            className="mb-4 inline-block text-[10px] font-bold uppercase tracking-[0.4em] text-muted"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            ( Selected Work )
          </span>
        </div>
        <div className="grid md:grid-cols-2">
          {[
            {
              title: "Monolith",
              category: "Brand Identity",
              year: "2024",
              bg: "bg-foreground",
              text: "text-background",
            },
            {
              title: "Slab",
              category: "Web Platform",
              year: "2024",
              bg: "bg-accent",
              text: "text-foreground",
            },
            {
              title: "Rebar",
              category: "Art Direction",
              year: "2023",
              bg: "bg-accent",
              text: "text-foreground",
            },
            {
              title: "Void",
              category: "Digital Product",
              year: "2023",
              bg: "bg-foreground",
              text: "text-background",
            },
          ].map((project, i) => (
            <div
              key={project.title}
              className={`group relative aspect-[4/3] border-foreground ${project.bg} overflow-hidden ${
                i < 2 ? "border-b-2" : ""
              } ${i % 2 === 0 ? "md:border-r-2" : ""}`}
            >
              <div
                className={`relative z-10 flex h-full flex-col justify-between p-8 md:p-12 ${project.text}`}
              >
                <div className="flex justify-between">
                  <span
                    className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-60"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {project.category}
                  </span>
                  <span
                    className="text-[10px] font-bold tracking-[0.3em] opacity-60"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {project.year}
                  </span>
                </div>
                <div>
                  <h3
                    className="text-6xl font-black uppercase tracking-tight transition-transform group-hover:-translate-y-2 md:text-8xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {project.title}
                  </h3>
                  <div className="mt-4 h-0.5 w-12 bg-current opacity-40 transition-all group-hover:w-24" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CTA / CONTACT ===== */}
      <section id="contact" className="border-b-2 border-foreground">
        <div className="flex flex-col items-center justify-center px-8 py-32 text-center md:py-48">
          <span
            className="mb-8 inline-block text-[10px] font-bold uppercase tracking-[0.4em] text-muted"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            ( Start a Project )
          </span>
          <h2
            className="mb-12 text-5xl font-black uppercase leading-[0.9] tracking-tight md:text-8xl lg:text-9xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Let&apos;s make
            <br />
            something{" "}
            <em
              className="not-italic"
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
              }}
            >
              brutal.
            </em>
          </h2>
          <a
            href="mailto:hello@struktur.studio"
            className="group inline-flex items-center gap-4 border-2 border-foreground bg-foreground px-12 py-5 text-xs font-bold uppercase tracking-[0.3em] text-background transition-all hover:bg-accent hover:text-foreground"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Get in Touch
            <span className="inline-block transition-transform group-hover:translate-x-1">
              &rarr;
            </span>
          </a>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-b-2 border-foreground">
        <div className="grid gap-0 md:grid-cols-3">
          {/* Col 1 */}
          <div className="border-b-2 border-foreground p-8 md:border-b-0 md:border-r-2 md:p-12">
            <div className="mb-8 flex items-center gap-3">
              <div className="h-2.5 w-2.5 bg-foreground" />
              <span
                className="text-xs font-bold uppercase tracking-[0.3em]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Struktur
              </span>
            </div>
            <p
              className="text-xs leading-relaxed text-muted"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Design studio focused on
              <br />
              brutalist digital experiences.
            </p>
          </div>

          {/* Col 2 */}
          <div className="border-b-2 border-foreground p-8 md:border-b-0 md:border-r-2 md:p-12">
            <span
              className="mb-6 inline-block text-[10px] font-bold uppercase tracking-[0.3em] text-muted"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Links
            </span>
            <div className="flex flex-col gap-3">
              {["Twitter/X", "Instagram", "Dribbble", "LinkedIn"].map(
                (link) => (
                  <a
                    key={link}
                    href="#"
                    className="text-xs font-bold uppercase tracking-[0.2em] transition-colors hover:text-muted"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {link}
                  </a>
                )
              )}
            </div>
          </div>

          {/* Col 3 */}
          <div className="p-8 md:p-12">
            <span
              className="mb-6 inline-block text-[10px] font-bold uppercase tracking-[0.3em] text-muted"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Contact
            </span>
            <div
              className="flex flex-col gap-3 text-xs"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              <span>hello@struktur.studio</span>
              <span>+1 (555) 000-0000</span>
              <span className="text-muted">
                Berlin, DE / New York, US
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t-2 border-foreground px-8 py-6 md:flex-row md:px-12">
          <span
            className="text-[10px] uppercase tracking-[0.3em] text-muted"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            &copy; 2025 Struktur Studio. All rights reserved.
          </span>
          <span
            className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            <span
              className="inline-block h-2 w-2 bg-accent"
              style={{ animation: "blink 2s ease-in-out infinite" }}
            />
            Available for new projects
          </span>
        </div>
      </footer>
    </div>
  );
}
