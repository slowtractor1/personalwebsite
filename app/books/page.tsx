import type { Metadata } from "next";
import { books, type Book } from "@/content/site";
import { ExternalLink, PageTitle, Section, muted } from "@/components/ui";

export const metadata: Metadata = {
  title: "Books",
  description: "Books George Hannah is reading and has read.",
};

// Each book gets its own cover colour, picked from its title
const covers = [
  "from-[#7c2d12] to-[#431407]",
  "from-[#1e3a5f] to-[#0f1f33]",
  "from-[#14532d] to-[#052e16]",
  "from-[#4c1d95] to-[#2e1065]",
  "from-[#78350f] to-[#451a03]",
  "from-[#3f3f46] to-[#18181b]",
  "from-[#9f1239] to-[#4c0519]",
  "from-[#155e75] to-[#083344]",
];
function coverFor(title: string) {
  let h = 0;
  for (const c of title) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return covers[h % covers.length];
}

function BookCard({ book }: { book: Book }) {
  const inner = (
    <>
      <div
        className={`relative aspect-[2/3] overflow-hidden rounded-r-md rounded-l-sm bg-gradient-to-br ${coverFor(
          book.title,
        )} p-3 shadow-md shadow-zinc-900/20 transition-transform duration-300 group-hover:-translate-y-1 group-hover:-rotate-1 dark:shadow-black/40`}
      >
        {/* Spine shading */}
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-2 bg-black/20" />
        <span aria-hidden="true" className="absolute inset-y-0 left-2 w-px bg-white/15" />
        <span className="relative block pl-2 font-serif text-sm font-bold leading-snug text-white/95">
          {book.title}
        </span>
        <span className="absolute bottom-3 left-5 right-3 text-[11px] leading-4 text-white/70">
          {book.author}
        </span>
      </div>
      <p className="mt-3 text-sm font-medium leading-5">{book.title}</p>
      <p className={`text-sm leading-5 ${muted}`}>{book.author}</p>
      {book.note && <p className={`mt-1.5 text-sm leading-5 ${muted}`}>{book.note}</p>}
    </>
  );
  return book.href ? (
    <ExternalLink href={book.href} className="group block">
      {inner}
    </ExternalLink>
  ) : (
    <div className="group">{inner}</div>
  );
}

function Shelf({ id, title, list }: { id: string; title: string; list: Book[] }) {
  if (list.length === 0) return null;
  return (
    <Section id={id} title={title}>
      <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3">
        {list.map((b) => (
          <li key={b.title + b.author}>
            <BookCard book={b} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default function BooksPage() {
  return (
    <>
      <PageTitle title="Books" intro="What I'm reading now, and the books I've finished." />
      <Shelf id="reading" title="Reading now" list={books.filter((b) => b.status === "Reading")} />
      <Shelf id="read" title="Read" list={books.filter((b) => b.status === "Read")} />
    </>
  );
}
