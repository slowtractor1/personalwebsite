import {
  site,
  bio,
  now,
  work,
  speaking,
  writing,
  hobbies,
  tools,
  saved,
  contact,
} from "@/content/site";

// "Agent mode": a plain-text (Markdown) version of the site for AI assistants.
// See https://llmstxt.org. Built automatically from content/site.ts.

export const dynamic = "force-static";

// Turn "#hobbies"-style links into full addresses
const abs = (text: string) => text.replace(/\]\(#/g, `](${site.url}/#`);

export function GET() {
  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    ...bio.map((p) => abs(p) + "\n"),
    `## Now (updated ${now.updated})`,
    "",
    abs(now.text),
    "",
    "## Work",
    "",
    ...work.map((w) => `- [${w.name}](${w.href}): ${w.role}`),
    "",
    "## Speaking",
    "",
    ...speaking.map(
      (t) => `- ${t.date}: ${t.href ? `[${t.title}](${t.href})` : t.title} (${t.event})`,
    ),
    "",
    "## Writing",
    "",
    ...writing.map((p) => `- ${p.date}: [${p.title}](${p.href})`),
    "",
    "## Outside work",
    "",
    ...hobbies.map((h) => `- ${abs(h)}`),
    "",
    "## Tools",
    "",
    ...tools.flatMap((g) => [
      `### ${g.group}`,
      "",
      ...g.items.map((t) => `- [${t.name}](${t.href}): ${t.description}`),
      "",
    ]),
    "## Saved",
    "",
    ...saved.map((s) => `- [${s.title}](${s.href}): ${s.type} by ${s.by}`),
    "",
    "## Contact",
    "",
    `- LinkedIn: ${contact.linkedin}`,
    `- Newsletter: ${contact.newsletter}`,
    `- Email: ${contact.email}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
