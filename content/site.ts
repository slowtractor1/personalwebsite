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

// ── TOOLS PAGE (/tools) ──────────────────────────────────────
export type Tool = { name: string; description: string; href: string };
export type ToolGroup = { group: string; items: Tool[] };

// TODO: add the tools you actually use. Groups appear in this order.
export const tools: ToolGroup[] = [
  {
    group: "Writing",
    items: [
      {
        name: "Substack",
        description: "Where I write and send the Best Practice newsletter.",
        href: "https://substack.com",
      },
    ],
  },
  {
    group: "AI",
    items: [
      {
        name: "Claude",
        description: "Research, first drafts, and building things like this website.",
        href: "https://claude.ai",
      },
    ],
  },
  {
    group: "This website",
    items: [
      { name: "Next.js", description: "The framework the site is built with.", href: "https://nextjs.org" },
      { name: "Tailwind CSS", description: "Styling.", href: "https://tailwindcss.com" },
      { name: "Vercel", description: "Hosting.", href: "https://vercel.com" },
    ],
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
// The links in the burger menu, in order. "note" is optional small grey text.
export const nav: { label: string; href: string; note?: string }[] = [
  { label: "Home", href: "/" },
  { label: "Tools", href: "/tools" },
  { label: "Saved", href: "/saved" },
  { label: "Agent mode", href: "/llms.txt", note: "llms.txt" },
];
