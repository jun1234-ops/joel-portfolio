import * as SimpleIcons from "react-icons/si";
import { tools } from "@/data/site";

export default function Marquee() {
  // The list is doubled so the loop never shows a gap
  const items = [...tools, ...tools];

  return (
    <div className="overflow-hidden bg-brand-amber py-5 text-brand-green">
      <div className="marquee-track flex w-max items-center gap-14 whitespace-nowrap">
        {items.map((tool, i) => {
          // Looks the logo up by name. Missing logos return undefined.
          const Icon = SimpleIcons[tool.icon];

          return (
            <span
              key={i}
              className="flex items-center gap-3 text-lg font-bold"
            >
              {Icon ? (
                <Icon size={26} aria-hidden="true" />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex h-[26px] w-[26px] items-center justify-center rounded-md bg-brand-green text-sm text-brand-amber"
                >
                  {tool.label[0]}
                </span>
              )}
              {tool.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}