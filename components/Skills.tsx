"use client";

import { useState } from "react";
import { skills } from "@/lib/data";
import type { Skill } from "@/lib/types";

type Category = Skill["category"] | "all";

const categories: { key: Category; label: string }[] = [
  { key: "all", label: "All" },
  { key: "security", label: "Security" },
  { key: "tools", label: "Tools" },
  { key: "frameworks", label: "Frameworks" },
  { key: "foundation", label: "Foundations" },
];

const categoryColor: Record<Skill["category"], string> = {
  security: "bg-orange-500/10 text-orange-300 border-orange-500/20",
  tools: "bg-blue-500/10 text-blue-300 border-blue-500/20",
  frameworks: "bg-purple-500/10 text-purple-300 border-purple-500/20",
  foundation: "bg-accent/10 text-accent border-accent/20",
};

export default function Skills() {
  const [active, setActive] = useState<Category>("all");
  const filtered = active === "all" ? skills : skills.filter((skill) => skill.category === active);

  return (
    <section id="skills" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="mb-12">
        <h2 className="text-4xl font-bold mt-2">What I&apos;m learning and practising</h2>
        <p className="text-muted mt-3 max-w-2xl leading-relaxed">
          A transparent snapshot of my current development. These are learning areas and lab skills, not claims of professional specialisation or completed certifications.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => (
          <button
            key={category.key}
            type="button"
            aria-pressed={active === category.key}
            onClick={() => setActive(category.key)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              active === category.key
                ? "bg-accent text-ink border-accent"
                : "border-border dark:border-border-dark text-muted hover:border-accent hover:text-accent"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((skill) => (
          <article key={skill.name} className="border border-border dark:border-border-dark rounded-xl p-5 bg-surface dark:bg-card-dark hover:border-accent/60 transition-colors">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3 className="font-semibold text-sm">{skill.name}</h3>
              <span className={`shrink-0 text-[10px] uppercase tracking-wide px-2 py-1 rounded-full border ${categoryColor[skill.category]}`}>
                {skill.category}
              </span>
            </div>
            <p className="text-sm text-muted leading-relaxed">{skill.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
