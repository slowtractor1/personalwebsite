import ThemeToggle from "@/components/ThemeToggle";
import Menu from "@/components/Menu";
import { site } from "@/content/site";

export default function SiteHeader() {
  return (
    <header className="flex items-center justify-between">
      <a
        href="/"
        className="font-serif text-base font-bold tracking-tight text-zinc-900 transition-opacity hover:opacity-70 dark:text-zinc-100"
      >
        {site.name}
      </a>
      <div className="-mr-2 flex items-center gap-1">
        <ThemeToggle />
        <Menu />
      </div>
    </header>
  );
}
