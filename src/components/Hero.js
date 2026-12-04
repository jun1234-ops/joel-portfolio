import Image from "next/image";
import { profile } from "@/data/site";
import TypingText from "./TypingText";

export default function Hero() {
  return (
    <section id="home" className="mx-auto max-w-6xl px-4 pt-16 pb-24">
      <div className="grid items-center gap-12 md:grid-cols-2">
        {/* Text side */}
        <div>
          <span className="inline-block border border-dashed border-brand-amber px-3 py-1 text-sm">
            {profile.greeting}
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">
            I&apos;m{" "}
            <span className="italic text-brand-amber">{profile.name}</span>
            <span className="mt-2 block min-h-[2.5em] text-3xl md:min-h-[1.25em] md:text-4xl">
              <TypingText words={profile.roles} />
            </span>
          </h1>

          <p className="mt-4 text-sm font-medium text-brand-green dark:text-brand-amber">
            {profile.headline}
          </p>
          <p className="mt-4 max-w-md text-foreground/70">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={profile.primaryButton.href}
              className="rounded-full bg-brand-green px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
              {profile.primaryButton.label}
            </a>
            <a
              href={profile.secondaryButton.href}
              className="rounded-full border border-foreground/30 px-6 py-3 text-sm font-medium transition hover:bg-foreground hover:text-background"
            >
              {profile.secondaryButton.label}
            </a>
          </div>
        </div>

               {/* Photo side */}
        <div className="relative mx-auto w-72 md:w-80">
          {/* Amber shape behind the photo */}
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -right-4 h-full w-full rounded-[2.5rem] bg-brand-amber"
          />

          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-[#0a1606]">
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={800}
              height={1000}
              sizes="(min-width: 768px) 320px, 288px"
              priority
              className="h-full w-full object-cover object-top"
            />
          </div>

          {/* Tags sit low, over the jacket, so they never cover your face */}
          <span className="absolute -left-6 bottom-14 whitespace-nowrap rounded-full bg-brand-green px-4 py-2 text-xs font-medium text-white shadow-lg">
            {profile.floatingTags[0]}
          </span>
          <span className="absolute -right-8 bottom-32 whitespace-nowrap rounded-full bg-white px-4 py-2 text-xs font-medium text-brand-green shadow-lg">
            {profile.floatingTags[1]}
          </span>
        </div>
      </div>
    </section>
  );
}