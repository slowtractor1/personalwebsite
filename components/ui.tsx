import { Fragment } from "react";

/* Shared styles and building blocks, so every page looks consistent */

export const muted = "text-zinc-500 dark:text-zinc-400";
export const body = "text-zinc-700 dark:text-zinc-300";

// Plain underlined link (used in sentences)
export const link =
  "underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-zinc-900 dark:decoration-zinc-600 dark:hover:decoration-zinc-100";

// Inline link inside the hero bio: a soft highlight that deepens on hover
export const heroLink =
  "rounded-[3px] font-medium text-zinc-900 underline decoration-zinc-300 decoration-1 underline-offset-[5px] transition-colors hover:bg-zinc-100 hover:decoration-zinc-900 dark:text-zinc-100 dark:decoration-zinc-600 dark:hover:bg-zinc-800 dark:hover:decoration-zinc-100";

// A row in a list: hovering gently shades the whole row
export const row =
  "-mx-3 block rounded-lg px-3 py-2.5 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800/60";

export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

export function ExternalLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ext = isExternal(href);
  return (
    <a
      href={href}
      className={className}
      {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

/* Turns "text with [a link](https://...)" into real links */
export function RichText({
  text,
  linkClassName = link,
}: {
  text: string;
  linkClassName?: string;
}) {
  const parts = text.split(/(\[[^\]]+\]\([^)\s]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (!m) return <Fragment key={i}>{part}</Fragment>;
        return (
          <ExternalLink key={i} href={m[2]} className={linkClassName}>
            {m[1]}
          </ExternalLink>
        );
      })}
    </>
  );
}

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="mt-16 scroll-mt-8">
      <h2 id={`${id}-heading`} className="mb-4 font-serif text-xl font-bold">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function PageTitle({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mt-12 sm:mt-16">
      <h1 className="font-serif text-3xl font-extrabold tracking-tight">{title}</h1>
      {intro && <p className={`mt-4 ${body}`}>{intro}</p>}
    </div>
  );
}
