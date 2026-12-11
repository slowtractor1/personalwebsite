import Image from "next/image";
import ThemeToggle from "@/components/ThemeToggle";
import {
  site,
  bio,
  now,
  work,
  speaking,
  writing,
  hobbies,
  contact,
} from "@/content/site";

/* Small building blocks so every section looks consistent */

const link =
  "underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-zinc-900 dark:decoration-zinc-600 dark:hover:decoration-zinc-100";

const muted = "text-zinc-500 dark:text-zinc-400";

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-16">
      <h2 id={id} className={`mb-5 text-sm font-medium ${muted}`}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function isExternal(href: string) {
  return href.startsWith("http");
}

function ExternalLink({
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

/* A row in a list: hovering gently shades the whole row */
const row =
  "-mx-3 block rounded-lg px-3 py-2.5 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800/60";

export default function Home() {
  return (
    <div className="mx-auto max-w-xl px-6 pb-16 pt-8 sm:pt-12">
      <header className="flex justify-end">
        <ThemeToggle />
      </header>

      <main className="text-[15px] leading-7">
        {/* 1. Hero */}
        <div className="mt-6 sm:mt-10">
          <Image
            src={site.headshot.src}
            alt={site.headshot.alt}
            width={88}
            height={88}
            priority
            className="h-[88px] w-[88px] rounded-full object-cover"
          />
          <h1 className="mt-6 text-2xl font-semibold tracking-tight">
            {site.name}
          </h1>
          <div className="mt-4 space-y-4 text-zinc-700 dark:text-zinc-300">
            {bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        {/* 2. Now */}
        <Section id="now" title="Now">
          <p className="text-zinc-700 dark:text-zinc-300">{now.text}</p>
          <p className={`mt-2 text-sm ${muted}`}>Updated {now.updated}</p>
        </Section>

        {/* 3. Work */}
        <Section id="work" title="Work">
          <ul>
            {work.map((w) => (
              <li key={w.name}>
                <ExternalLink href={w.href} className={`group ${row}`}>
                  <span className="font-medium">{w.name}</span>
                  <span
                    aria-hidden="true"
                    className={`ml-1 inline-block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${muted}`}
                  >
                    ↗
                  </span>
                  <span className={`block ${muted}`}>{w.role}</span>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </Section>

        {/* 4. Speaking */}
        <Section id="speaking" title="Speaking">
          <ul>
            {speaking.map((t) => {
              const inner = (
                <div className="grid gap-x-6 sm:grid-cols-[5.5rem_1fr]">
                  <span className={`text-sm leading-7 tabular-nums ${muted}`}>
                    {t.date}
                  </span>
                  <span>
                    <span className="block font-medium">{t.title}</span>
                    <span className={`block ${muted}`}>{t.event}</span>
                  </span>
                </div>
              );
              return (
                <li key={`${t.date}-${t.title}`}>
                  {t.href ? (
                    <ExternalLink href={t.href} className={row}>
                      {inner}
                    </ExternalLink>
                  ) : (
                    <div className="-mx-3 px-3 py-2.5">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Section>

        {/* 5. Writing */}
        <Section id="writing" title="Writing">
          <ul>
            {writing.map((p) => (
              <li key={`${p.date}-${p.title}`}>
                <ExternalLink href={p.href} className={row}>
                  <div className="grid gap-x-6 sm:grid-cols-[5.5rem_1fr]">
                    <span className={`text-sm leading-7 tabular-nums ${muted}`}>
                      {p.date}
                    </span>
                    <span className="font-medium">{p.title}</span>
                  </div>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </Section>

        {/* 6. Hobbies */}
        <Section id="hobbies" title="Outside work">
          <div className="space-y-3 text-zinc-700 dark:text-zinc-300">
            {hobbies.map((h, i) => (
              <p key={i}>{h}</p>
            ))}
          </div>
        </Section>

        {/* 7. Contact */}
        <Section id="contact" title="Contact">
          <p className="text-zinc-700 dark:text-zinc-300">
            The best ways to reach me are{" "}
            <ExternalLink href={contact.linkedin} className={link}>
              LinkedIn
            </ExternalLink>{" "}
            and{" "}
            <a href={`mailto:${contact.email}`} className={link}>
              email
            </a>
            . For my writing on legal AI, subscribe to the{" "}
            <ExternalLink href={contact.newsletter} className={link}>
              Best Practice newsletter
            </ExternalLink>
            .
          </p>
        </Section>
      </main>

      <footer className={`mt-24 flex flex-col gap-1 text-sm sm:flex-row sm:justify-between ${muted}`}>
        <p>Built with love and Claude</p>
        <p>© 2026 {site.name}</p>
      </footer>
    </div>
  );
}
