"use client";

import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";
import { nav } from "@/content/site";

// A pill-shaped menu bar that stays at the top of the screen
export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-4 z-30 flex justify-center">
      <nav
        aria-label="Main"
        className="no-scrollbar flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-zinc-200/80 bg-white/75 p-1 shadow-sm shadow-zinc-900/5 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/75 dark:shadow-black/30"
      >
        {nav.map((item) => {
          const current = item.href === pathname;
          return (
            <a
              key={item.href}
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={`shrink-0 whitespace-nowrap rounded-full px-[7px] py-1.5 text-[13px] transition-colors sm:px-3 sm:text-sm ${
                current
                  ? "bg-zinc-900 font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              }`}
            >
              {item.short ? (
                <>
                  <span className="sm:hidden">{item.short}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </>
              ) : (
                item.label
              )}
            </a>
          );
        })}
        <span aria-hidden="true" className="mx-0.5 hidden h-5 w-px sm:mx-1 sm:block shrink-0 bg-zinc-200 dark:bg-zinc-700" />
        <ThemeToggle />
      </nav>
    </header>
  );
}
