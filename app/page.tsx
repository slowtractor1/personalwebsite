import Image from "next/image";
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
import {
  ExternalLink,
  RichText,
  Section,
  body,
  heroLink,
  link,
  muted,
  row,
} from "@/components/ui";

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <div className="mt-12 sm:mt-16">
        <Image
          src={site.headshot.src}
          alt={site.headshot.alt}
          width={88}
          height={88}
          priority
          className="h-[88px] w-[88px] rounded-full object-cover"
        />
        <h1 className="mt-6 font-serif text-3xl font-extrabold tracking-tight sm:text-4xl">
          {site.name}
        </h1>
        <div className={`mt-5 space-y-4 text-base leading-8 ${body}`}>
          {bio.map((p, i) => (
            <p key={i}>
              <RichText text={p} linkClassName={heroLink} />
            </p>
          ))}
        </div>
      </div>

      {/* 2. Now */}
      <Section id="now" title="Now">
        <p className={body}>
          <RichText text={now.text} />
        </p>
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
        <div className={`space-y-3 ${body}`}>
          {hobbies.map((h, i) => (
            <p key={i}>
              <RichText text={h} />
            </p>
          ))}
        </div>
      </Section>

      {/* 7. Contact */}
      <Section id="contact" title="Contact">
        <p className={body}>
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
    </>
  );
}
