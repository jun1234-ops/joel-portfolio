import {
  SiNotion,
  SiCanva,
  SiPython,
  SiDjango,
  SiMysql,
  SiGit,
  SiGithub,
  SiCisco,
} from "react-icons/si";
import { tools } from "@/data/site";

// Which logo goes with each "icon" key in site.js
const icons = {
  notion: SiNotion,
  canva: SiCanva,
  python: SiPython,
  django: SiDjango,
  mysql: SiMysql,
  git: SiGit,
  github: SiGithub,
  cisco: SiCisco,
};

export default function Marquee() {
  // The list is doubled so the loop never shows a gap
  const items = [...tools, ...tools];

  return (
    <div className="overflow-hidden bg-brand-amber py-5 text-brand-green">
      <div className="marquee-track flex w-max items-center gap-14 whitespace-nowrap">
        {items.map((tool, i) => {
          const Icon = icons[tool.icon];
          return (
            <span
              key={i}
              className="flex items-center gap-3 text-lg font-bold"
            >
              <Icon size={26} aria-hidden="true" />
              {tool.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}