import {
  FaDiagramProject,
  FaBug,
  FaHeadset,
  FaShieldHalved,
} from "react-icons/fa6";
import { services } from "@/data/site";

const icons = {
  project: FaDiagramProject,
  qa: FaBug,
  support: FaHeadset,
  security: FaShieldHalved,
};

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20">
      <p className="text-sm">
        <span className="mr-2 text-brand-amber">—</span>
        {services.label}
      </p>
      <h2 className="mt-2 text-3xl font-bold">
        {services.title}{" "}
        <span className="italic text-brand-amber">{services.highlight}</span>
      </h2>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.items.map((item) => {
          const Icon = icons[item.icon];
          return (
            <article
              key={item.title}
              className="group rounded-2xl bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-green text-lg text-brand-amber transition group-hover:bg-brand-amber group-hover:text-brand-green">
                <Icon />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-foreground/80">{item.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}