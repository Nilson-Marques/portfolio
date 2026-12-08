import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { notes } from "@/lib/notes";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return notes.map(({ slug }) => ({ slug }));
}

function findNote(slug: string) {
  const note = notes.find((item) => item.slug === slug);
  if (!note) notFound();
  return note;
}

export function generateMetadata({ params }: Props): Metadata {
  const note = findNote(params.slug);
  return { title: `${note.title} | Nilson Marques`, description: note.summary };
}

export default function NotePage({ params }: Props) {
  const note = findNote(params.slug);

  return (
    <>
      <Navbar />
      <main className="shell note-page">
        <Link className="action" href="/#notes">← All learning notes</Link>
        <article>
          <header>
            <p className="eyebrow">{note.topic}</p>
            <h1>{note.title}</h1>
            <p>{note.summary}</p>
          </header>
          {note.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </>
  );
}
