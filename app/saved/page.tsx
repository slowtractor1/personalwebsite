import type { Metadata } from "next";
import { saved } from "@/content/site";
import { ExternalLink, PageTitle, muted, row } from "@/components/ui";

export const metadata: Metadata = {
  title: "Saved",
  description: "Articles, podcasts and books George Hannah thinks are worth your time.",
};

export default function SavedPage() {
  return (
    <>
      <PageTitle
        title="Saved"
        intro="Articles, podcasts and books I keep coming back to."
      />
      <ul className="mt-10">
        {saved.map((s) => (
          <li key={s.href + s.title}>
            <ExternalLink href={s.href} className={row}>
              <div className="grid gap-x-6 sm:grid-cols-[5.5rem_1fr]">
                <span className={`text-sm leading-7 ${muted}`}>{s.type}</span>
                <span>
                  <span className="block font-medium">{s.title}</span>
                  <span className={`block ${muted}`}>{s.by}</span>
                </span>
              </div>
            </ExternalLink>
          </li>
        ))}
      </ul>
    </>
  );
}
