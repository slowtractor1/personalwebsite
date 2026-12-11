import type { Metadata } from "next";
import { tools } from "@/content/site";
import { ExternalLink, PageTitle, Section, muted, row } from "@/components/ui";

export const metadata: Metadata = {
  title: "Tools",
  description: "The software and services George Hannah uses for work, writing and Best Practice.",
};

export default function ToolsPage() {
  return (
    <>
      <PageTitle
        title="Tools"
        intro="The software I use day to day, for legal work, writing and running Best Practice."
      />
      {tools.map((g) => (
        <Section key={g.group} id={g.group.toLowerCase().replace(/\W+/g, "-")} title={g.group}>
          <ul>
            {g.items.map((t) => (
              <li key={t.name}>
                <ExternalLink href={t.href} className={`group ${row}`}>
                  <span className="font-medium">{t.name}</span>
                  <span
                    aria-hidden="true"
                    className={`ml-1 inline-block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${muted}`}
                  >
                    ↗
                  </span>
                  <span className={`block ${muted}`}>{t.description}</span>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </>
  );
}
