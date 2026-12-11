/**
 * ─────────────────────────────────────────────────────────────
 *  ALL THE WORDS ON THE SITE LIVE HERE.
 *  Edit this file to update the site. You don't need to touch
 *  anything else. Lines marked "TODO" are placeholders to replace.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "George Hannah",
  // Used for search engines and link previews (keep it under ~160 characters)
  description:
    "George Hannah is a Solicitor Apprentice at Lewis Silkin in London and the founder of Best Practice, a newsletter, website and podcast on legal AI.",
  // TODO: change this to your real domain once you have one
  url: "https://georgehannah.com",
  headshot: {
    src: "/headshot.jpg",
    alt: "Headshot of George Hannah, smiling, facing the camera",
  },
};

// ── 1. HERO ───────────────────────────────────────────────────
// Each string is one paragraph. Keep it to 2–3 short paragraphs.
// To add a link, write [the words](https://the-link.com)
// TODO: replace with your own bio. This is a draft.
export const bio: string[] = [
  "I'm George. I'm 21, and I'm a Solicitor Apprentice at [Lewis Silkin](https://www.lewissilkin.com) in London, where I'm qualifying as a solicitor while I work.",
  "I also run [Best Practice](https://bestpractice.media), a newsletter, website and podcast about how AI is changing the practice of law. I write it for lawyers who want to know what actually works, not what's in the press releases.",
  "Mostly I'm interested in the gap between what legal technology promises and what it delivers on a Tuesday afternoon. Outside work I'm usually [running](#hobbies). The easiest place to find me is [LinkedIn](https://www.linkedin.com/in/george-hannah-042078217/).",
];

// ── 2. NOW ────────────────────────────────────────────────────
// TODO: replace with what you're focused on right now.
export const now = {
  updated: "December 2026",
  text: "Balancing my apprenticeship with growing Best Practice: a new podcast episode every fortnight, a weekly newsletter, and plenty of early-morning runs ahead of a half marathon in March.",
};

// ── 3. WORK ───────────────────────────────────────────────────
export type WorkItem = { name: string; role: string; href: string };

export const work: WorkItem[] = [
  {
    name: "Lewis Silkin",
    role: "Solicitor Apprentice",
    href: "https://www.lewissilkin.com",
  },
  {
    name: "Best Practice",
    role: "Newsletter, website and podcast on legal AI",
    href: "https://bestpractice.media",
  },
  // TODO: add your podcast, YouTube channel or anything else, e.g.
  // { name: "Best Practice Podcast", role: "Conversations with people building legal AI", href: "https://..." },
];

// ── 4. SPEAKING ───────────────────────────────────────────────
// Leave href out (or as "") if there's no link.
export type Talk = {
  date: string; // e.g. "Nov 2026"
  event: string;
  title: string;
  href?: string;
};

// TODO: replace these examples with your real talks.
export const speaking: Talk[] = [
  {
    date: "Nov 2026",
    event: "Example Legal Tech Conference",
    title: "Example panel: what junior lawyers want from AI",
    href: "",
  },
  {
    date: "Jun 2026",
    event: "Example webinar",
    title: "Example talk: running a newsletter alongside a training contract",
    href: "",
  },
];

// ── 5. WRITING ────────────────────────────────────────────────
export type Piece = { date: string; title: string; href: string };

// TODO: replace these examples with your real pieces.
export const writing: Piece[] = [
  {
    date: "Dec 2026",
    title: "Example piece: the legal AI tools I actually use",
    href: "https://bestpractice.media",
  },
  {
    date: "Oct 2026",
    title: "Example piece: what apprentices see that partners don't",
    href: "https://bestpractice.media",
  },
];

// ── 6. HOBBIES ────────────────────────────────────────────────
// Each string is one short line.
export const hobbies: string[] = [
  "Running. I'm training for a sub-2-hour half marathon in March 2027.",
  // TODO: add a couple more lines about what you do outside work.
];

// ── TOOLS PAGE (/tools) ───── ────────────────────────────────
// Software I use and recommend. "category" decides which toggle it
// appears under at the top of the Tools page. To add a category, add it to
// productCategories and use it on a product.
export const productCategories = ["Productivity", "Creativity", "Coding"] as const;
export type ProductCategory = (typeof productCategories)[number];

export type Product = {
  name: string;
  description: string;
  href: string;
  category: ProductCategory;
};

// TODO: add the products you actually use.
export const products: Product[] = [
  {
    name: "Claude",
    description: "Research, first drafts, and building things like this website.",
    href: "https://claude.ai",
    category: "Productivity",
  },
  {
    name: "Substack",
    description: "Where I write and send the Best Practice newsletter.",
    href: "https://substack.com",
    category: "Creativity",
  },
  {
    name: "Next.js",
    description: "The framework this site is built with.",
    href: "https://nextjs.org",
    category: "Coding",
  },
  {
    name: "Tailwind CSS",
    description: "Styling for this site.",
    href: "https://tailwindcss.com",
    category: "Coding",
  },
  {
    name: "Vercel",
    description: "Hosting for this site.",
    href: "https://vercel.com",
    category: "Coding",
  },
];

// ── BOOKS PAGE (/books) ──────────────────────────────────────
// "status" sorts each book into a shelf. "note" and "href" are optional.
export type Book = {
  title: string;
  author: string;
  status: "Reading" | "Read";
  note?: string;
  href?: string;
};

// TODO: replace these examples with your own books.
export const books: Book[] = [
  {
    title: "Example book I'm reading",
    author: "Example author",
    status: "Reading",
    note: "One line on why it's worth reading.",
  },
  {
    title: "Example book I've read",
    author: "Example author",
    status: "Read",
    note: "One line on what stuck with me.",
  },
  {
    title: "Another example book",
    author: "Example author",
    status: "Read",
  },
];

// ── SAVED PAGE (/saved) ──────────────────────────────────────
// Articles, podcasts, books and videos worth keeping.
export type SavedItem = {
  title: string;
  by: string; // author or publication
  type: "Article" | "Podcast" | "Book" | "Video" | "Newsletter" | "Tool";
  href: string;
};

// TODO: replace these examples with things you've saved.
export const saved: SavedItem[] = [
  {
    title: "Example article about legal AI",
    by: "Example publication",
    type: "Article",
    href: "https://bestpractice.media",
  },
  {
    title: "Example podcast episode",
    by: "Example podcast",
    type: "Podcast",
    href: "https://bestpractice.media",
  },
];

// ── 7. CONTACT ────────────────────────────────────────────────
export const contact = {
  linkedin: "https://www.linkedin.com/in/george-hannah-042078217/",
  newsletter: "https://bestpractice.media",
  // TODO: put the email address you want visitors to use
  email: "hello@example.com",
};

// ── MENU ──────────────────────────────────────────────────────
// The links in the pill-shaped menu at the top, in order.
// "short" is an optional shorter label used on phones.
export const nav: { label: string; href: string; short?: string }[] = [
  { label: "Home", href: "/" },
  { label: "Tools", href: "/tools" },
  { label: "Books", href: "/books" },
  { label: "Saved", href: "/saved" },
  { label: "Agent mode", href: "/llms.txt", short: "Agent" },
];
