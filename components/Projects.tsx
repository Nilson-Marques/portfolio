import Image from "next/image";
import { projects, contact } from "@/lib/data";

const statusLabel = {
  ongoing: "In progress",
  live: "Live",
  completed: "Completed",
};

const statusStyle = {
  ongoing: "bg-accent/10 text-accent border border-accent/30",
  live: "bg-green-500/10 text-green-400 border border-green-500/30",
  completed: "bg-blue-500/10 text-blue-300 border border-blue-500/30",
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="mb-12">
        <h2 className="text-4xl font-bold mt-2">Labs and learning projects</h2>
        <p className="text-muted mt-3 max-w-2xl leading-relaxed">
          Hands-on work is how I turn study into evidence. I document the goal, steps, observations and lessons from each exercise as the portfolio grows.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {projects.map((project) => (
          <article
            key={project.title}
            className={`group border rounded-2xl p-6 flex flex-col gap-4 transition-colors hover:border-accent bg-surface dark:bg-card-dark ${
              project.highlight ? "border-accent/40" : "border-border dark:border-border-dark"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-muted font-mono mb-1">{project.domain}</p>
                <h3 className="font-bold text-lg leading-tight">{project.title}</h3>
              </div>
              <span className={`shrink-0 text-xs px-2.5 py-1 rounded-full font-medium ${statusStyle[project.status]}`}>
                {statusLabel[project.status]}
              </span>
            </div>

            <p className="text-muted text-sm leading-relaxed flex-1">{project.description}</p>

            {project.screenshot && (
              <Image
                src={project.screenshot.image}
                alt={project.screenshot.alt}
                className="h-auto w-full rounded-lg border border-border dark:border-border-dark"
              />
            )}

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="text-xs px-2.5 py-1 bg-border/50 dark:bg-border-dark/70 rounded-full text-muted font-mono">
                  {tag}
                </span>
              ))}
            </div>

            {project.demo ? (
              <a href={project.demo} className="self-start text-sm font-medium text-accent underline underline-offset-4">
                Visit {project.title}
              </a>
            ) : project.github && (
              <a href={project.github} className="self-start text-sm font-medium text-accent underline underline-offset-4">
                View {project.title} on GitHub
              </a>
            )}
          </article>
        ))}
      </div>

      <div className="mt-8 text-center">
        <a href={contact.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-mono text-muted hover:text-accent border border-border dark:border-border-dark hover:border-accent px-6 py-3 rounded-full transition-colors">
          Explore my GitHub ↗
        </a>
      </div>
    </section>
  );
}
