import { experience, education, certifications } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="mb-12">
        <h2 className="text-4xl font-bold mt-2">Experience, study and training</h2>
        <p className="text-muted mt-3 max-w-2xl leading-relaxed">
          My emergency-services background is the foundation of my move into cybersecurity: incident awareness, teamwork, communication and sound decisions under pressure.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        <div className="space-y-10">
          <div>
            <h3 className="text-xs font-mono text-muted uppercase tracking-widest mb-5">Professional experience</h3>
            <div className="space-y-7">
              {experience.map((item) => (
                <article key={`${item.role}-${item.company}`} className="border-l-2 border-accent pl-5">
                  <h4 className="font-bold">{item.role}</h4>
                  <p className="text-sm text-accent font-mono mt-1">{item.company}</p>
                  <p className="text-xs text-muted mt-1 mb-3">{item.period}{item.hours ? ` · ${item.hours}` : ""}</p>
                  <ul className="space-y-2">
                    {item.points.map((point) => (
                      <li key={point} className="text-sm text-muted leading-relaxed flex gap-2">
                        <span className="text-accent mt-1 shrink-0">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono text-muted uppercase tracking-widest mb-5">Certification and courses</h3>
            <div className="space-y-3">
              {certifications.map((cert) => (
                <article key={cert.title} className="border border-border dark:border-border-dark rounded-xl p-4 bg-surface dark:bg-card-dark">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="font-medium text-sm">{cert.title}</h4>
                      <p className="text-xs text-muted mt-1">{cert.issuer}</p>
                    </div>
                    <span className={`shrink-0 text-[10px] font-mono px-2 py-1 rounded-full border ${cert.status === "in-progress" ? "text-accent border-accent/30 bg-accent/10" : "text-muted border-border dark:border-border-dark"}`}>
                      {cert.status === "in-progress" ? "In progress" : cert.year}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {cert.topics.map((topic) => (
                      <span key={topic} className="text-xs px-2 py-0.5 rounded bg-border/50 dark:bg-border-dark text-muted font-mono">
                        {topic}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <p className="text-xs text-muted mt-3 leading-relaxed">
              GDPR, DORA, NIS2 and ISO 27001 are current study areas, not certifications held.
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-mono text-muted uppercase tracking-widest mb-5">Education</h3>
          <div className="space-y-4">
            {education.map((item) => (
              <article key={item.degree} className="border border-border dark:border-border-dark rounded-xl p-5 bg-surface dark:bg-card-dark">
                <div className="flex items-start justify-between gap-3 mb-1">
                  <h4 className="font-semibold text-sm leading-snug">{item.degree}</h4>
                  {item.status === "in-progress" && (
                    <span className="shrink-0 text-xs bg-accent/10 text-accent border border-accent/30 px-2 py-0.5 rounded-full">In progress</span>
                  )}
                </div>
                <p className="text-sm text-muted">{item.institution}</p>
                <p className="text-xs font-mono text-muted mt-1">{item.location} · {item.year}</p>
              </article>
            ))}
          </div>

          <aside className="mt-8 border border-accent/30 bg-accent/5 rounded-2xl p-6">
            <p className="text-accent font-mono text-xs tracking-widest uppercase mb-2">Why cybersecurity</p>
            <p className="text-sm leading-relaxed text-muted">
              Emergency response and cybersecurity both depend on preparation, clear procedures, teamwork and learning from incidents. I&apos;m building on my public-safety experience with formal study and repeatable technical labs.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
