"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { about, profile } from "@/data/site";

// Counts from 0 up to a number when it scrolls into view
function CountUp({ end, suffix }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const duration = 1500;
        const startTime = performance.now();

        function tick(now) {
          const progress = Math.min((now - startTime) / duration, 1);
          setValue(Math.round(end * progress));
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [end]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-brand-green py-20 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
        {/* Photo */}
        <div className="relative mx-auto w-72 md:w-80">
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -left-4 h-full w-full rounded-[2.5rem] bg-brand-amber"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-[#0a1606]">
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={800}
              height={1000}
              sizes="(min-width: 768px) 320px, 288px"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Text */}
        <div>
          <p className="text-sm">
            <span className="mr-2 text-brand-amber">—</span>
            {about.label}
          </p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            {about.title}{" "}
            <span className="italic text-brand-amber">{profile.name}?</span>
          </h2>

          <p className="mt-5 font-medium italic text-brand-amber">
            {about.hook}
          </p>

          <div className="mt-5 space-y-4 text-white/80">
            {about.bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <blockquote className="mt-6 border-l-4 border-brand-amber pl-4 text-lg font-medium italic">
            {about.quote}
          </blockquote>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            {about.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-bold text-brand-amber">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm text-white/70">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Beyond work */}
          <p className="mt-8 text-xs font-semibold uppercase tracking-wide text-white/60">
            Beyond work
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {about.beyondWork.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/30 px-4 py-1.5 text-sm"
              >
                {item}
              </span>
            ))}
          </div>

          {/* CV button + signature */}
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href={about.cv.href}
              className="rounded-full bg-brand-amber px-6 py-3 text-sm font-medium text-brand-green transition hover:opacity-90"
            >
              {about.cv.label}
            </a>
                       <span
              aria-hidden="true"
              style={{ fontFamily: "var(--font-signature), cursive" }}
              className="text-4xl text-brand-amber"
            >
              {about.signature}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}