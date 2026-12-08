"use client";

import { useState } from "react";
import Link from "next/link";
import { notes } from "@/lib/notes";

const topics = ["All notes", ...Array.from(new Set(notes.map((note) => note.topic)))];

export default function LearningNotes() {
  const [topic, setTopic] = useState("All notes");
  const visible = topic === "All notes" ? notes : notes.filter((note) => note.topic === topic);

  return (
    <section id="notes" className="notes-band" aria-labelledby="notes-title">
      <div className="shell">
        <div className="section-heading">
          <h2 id="notes-title">Learning Notes</h2>
          <p>Short write-ups from my cybersecurity study and lab practice.</p>
        </div>
        <div className="topic-filters" role="group" aria-label="Filter learning notes by topic">
          {topics.map((item) => (
            <button type="button" key={item} aria-pressed={topic === item} onClick={() => setTopic(item)}>{item}</button>
          ))}
        </div>
        <p className="sr-only" role="status">{visible.length} {visible.length === 1 ? "note" : "notes"}</p>
        <div className="notes-grid">
          {visible.map((note) => (
            <article key={note.slug} className="note-card" data-topic={note.topic}>
              <Link href={`/notes/${note.slug}`} aria-labelledby={`title-${note.slug}`}>
                <div className="note-cover" aria-hidden="true"><span /><i>↗</i></div>
                <div className="note-copy">
                  <p className="eyebrow">{note.topic}</p>
                  <h3 id={`title-${note.slug}`}>{note.title}</h3>
                  <p>{note.summary}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
