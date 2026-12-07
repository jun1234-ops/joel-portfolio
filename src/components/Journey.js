"use client";

import { useEffect, useRef, useState } from "react";
import { journey, journeyCategories } from "@/data/site";
import { EvidenceThumb, Lightbox } from "./EvidenceViewer";

const badgeStyles = {
  Education: "bg-brand-green text-white",
  Experience: "bg-brand-amber text-brand-green",
  Certification: "bg-foreground text-background",
  Training:
    "border border-brand-green text-brand-green dark:border-brand-amber dark:text-brand-amber",
};

const INITIAL_COUNT = 6;

export default function Journey() {
  const [filter, setFilter] = useState("All");
  const [openId, setOpenId] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState(null);
  const [progress, setProgress] = useState(0);
  const listRef = useRef(null);

  const filtered =
    filter === "All"
      ? journey
      : journey.filter((item) => item.category === filter);

  // In the "All" view, start with a short list
  const limited = filter === "All" && !showAll;
  const visible = limited ? filtered.slice(0, INITIAL_COUNT) : filtered;

  // Draws the amber line down the timeline as you scroll
  useEffect(() => {
    function update() {
      const el = listRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const reached = window.innerHeight * 0.6 - rect.top;
      setProgress(Math.min(1, Math.max(0, reached / rect.height)));
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [visible.length, openId]);

  function changeFilter(category) {
    setFilter(category);
    setOpenId(null);
  }

  return (
    <section id="journey" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20">
      <p className="text-sm">
        <span className="mr-2 text-brand-amber">—</span>
        My Journey
      </p>
      <h2 className="mt-2 text-3xl font-bold">
        Education, Experience &{" "}
        <span className="italic text-brand-amber">Certifications</span>
      </h2>

      {/* Filter tabs */}
      <div className="mt-8 flex flex-wrap gap-2">
        {journeyCategories.map((category) => (
          <button
            key={category}
            onClick={() => changeFilter(category)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${
              filter === category
                ? "bg-brand-green text-white"
                : "bg-surface hover:bg-brand-amber/30"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Timeline */}
      <ol ref={listRef} className="relative ml-3 mt-10">
        {/* Grey track, then the amber line that fills as you scroll */}
        <span
          aria-hidden="true"
          className="absolute left-0 top-0 h-full w-0.5 bg-brand-green/20 dark:bg-brand-amber/20"
        />
        <span
          aria-hidden="true"
          className="absolute left-0 top-0 w-0.5 bg-brand-amber"
          style={{ height: `${progress * 100}%` }}
        />

        {visible.map((item) => {
          const isOpen = openId === item.id;

          return (
            <li key={item.id} className="relative mb-8 pl-8">
              <span className="absolute -left-[7px] top-7 h-4 w-4 rounded-full border-4 border-background bg-brand-amber" />

              <div className="rounded-2xl bg-surface">
                <button
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-4 p-5 text-left"
                >
                  <div>
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${badgeStyles[item.category]}`}
                    >
                      {item.category}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                    <p className="text-sm text-foreground/60">
                      {item.place} · {item.period}
                    </p>
                    <p className="mt-2 text-sm text-foreground/80">
                      {item.summary}
                    </p>
                  </div>
                  <span
                    className={`mt-1 text-xl text-brand-amber transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5">
                      <ul className="list-disc space-y-1 pl-5 text-sm text-foreground/80">
                        {item.details.map((detail, i) => (
                          <li key={i}>{detail}</li>
                        ))}
                      </ul>

                      <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-foreground/50">
                        Evidence · click to view
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {item.evidence.map((ev, i) => (
                          <EvidenceThumb
                            key={i}
                            item={ev}
                            onOpen={setSelected}
                          />
                        ))}
                      </div>

                      {/* Credential link, shown only when you add one */}
                      {item.evidence
                        .filter((ev) => ev.link)
                        .map((ev, i) => (
                          <a
                            key={i}
                            href={ev.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-block text-sm font-medium text-brand-green hover:text-brand-amber dark:text-brand-amber dark:hover:text-white"
                          >
                            Verify credential →
                          </a>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {limited && filtered.length > INITIAL_COUNT && (
        <button
          onClick={() => setShowAll(true)}
          className="mt-2 rounded-full border border-foreground/30 px-6 py-3 text-sm font-medium transition hover:bg-foreground hover:text-background"
        >
          Show all {filtered.length} entries
        </button>
      )}

      {selected && (
        <Lightbox item={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}