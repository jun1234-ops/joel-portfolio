"use client";

import { useEffect, useState } from "react";

// Types a word, pauses, deletes it, then moves to the next one
export default function TypingText({ words }) {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(words[0].length); // starts fully typed
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    // Visitors with "reduce motion" on just see the first role
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const word = words[index];
    let delay;
    let next;

    if (!deleting && count === word.length) {
      delay = 1800; // pause on the finished word
      next = () => setDeleting(true);
    } else if (deleting && count === 0) {
      delay = 300;
      next = () => {
        setDeleting(false);
        setIndex((index + 1) % words.length);
      };
    } else {
      delay = deleting ? 40 : 80;
      next = () => setCount(count + (deleting ? -1 : 1));
    }

    const timer = setTimeout(next, delay);
    return () => clearTimeout(timer);
  }, [count, deleting, index, words]);

  return (
    <span>
      {words[index].slice(0, count)}
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.1em] animate-pulse bg-brand-amber"
      />
    </span>
  );
}