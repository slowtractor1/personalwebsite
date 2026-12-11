"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { productCategories, type Product } from "@/content/site";
import { ExternalLink, muted } from "@/components/ui";

const tabs = ["All", ...productCategories] as const;
type Tab = (typeof tabs)[number];

function domain(href: string) {
  try {
    return new URL(href).hostname;
  } catch {
    return "";
  }
}

// App-style icon: the site's own icon, with the first letter underneath in case it fails to load
function ProductIcon({ name, href }: { name: string; href: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 font-serif text-lg font-bold text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
      {name[0]}
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://www.google.com/s2/favicons?domain=${domain(href)}&sz=64`}
          alt=""
          width={28}
          height={28}
          loading="lazy"
          // Catches icons that failed before the page became interactive
          ref={(img) => {
            if (img?.complete && img.naturalWidth === 0) setFailed(true);
          }}
          onError={() => setFailed(true)}
          className="absolute h-7 w-7 rounded-md bg-zinc-50 dark:bg-zinc-900"
        />
      )}
    </span>
  );
}

export default function ProductList({ products }: { products: Product[] }) {
  const [active, setActive] = useState<Tab>("All");
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

  // Slide the highlight under the selected category
  useLayoutEffect(() => {
    const measure = () => {
      const el = refs.current[active];
      if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  const shown = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <>
      <div className="no-scrollbar mt-8 -mx-6 overflow-x-auto px-6">
        <div
          role="tablist"
          aria-label="Filter by category"
          className="relative inline-flex rounded-full border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-900"
        >
          {indicator && (
            <span
              aria-hidden="true"
              className="absolute top-1 bottom-1 rounded-full bg-white shadow-sm ring-1 ring-zinc-200 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-zinc-700 dark:ring-zinc-600"
              style={{ left: indicator.left, width: indicator.width }}
            />
          )}
          {tabs.map((t) => (
            <button
              key={t}
              ref={(el) => {
                refs.current[t] = el;
              }}
              type="button"
              role="tab"
              aria-selected={active === t}
              onClick={() => setActive(t)}
              className={`relative z-10 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                active === t
                  ? "font-medium text-zinc-900 dark:text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <ul key={active} className="mt-6 grid gap-3 sm:grid-cols-2">
        {shown.map((p, i) => (
          <li key={p.name} className="pop" style={{ animationDelay: `${i * 40}ms` }}>
            <ExternalLink
              href={p.href}
              className="group flex h-full gap-3.5 rounded-2xl border border-zinc-200 p-4 transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md hover:shadow-zinc-900/5 dark:border-zinc-800 dark:hover:border-zinc-700 dark:hover:shadow-black/30"
            >
              <ProductIcon name={p.name} href={p.href} />
              <span className="min-w-0">
                <span className="flex items-baseline gap-1 font-medium">
                  {p.name}
                  <span
                    aria-hidden="true"
                    className={`inline-block text-sm transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${muted}`}
                  >
                    ↗
                  </span>
                </span>
                <span className={`block text-sm leading-6 ${muted}`}>{p.description}</span>
                {active === "All" && (
                  <span className="mt-2 inline-block rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                    {p.category}
                  </span>
                )}
              </span>
            </ExternalLink>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className={`mt-6 ${muted}`}>Nothing here yet.</p>}
    </>
  );
}
