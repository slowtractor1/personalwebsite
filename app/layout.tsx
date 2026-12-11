import type { Metadata, Viewport } from "next";
import { Inter, Nanum_Myeongjo } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import { site } from "@/content/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Serif font for the name and headings
const nanum = Nanum_Myeongjo({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-nanum",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} – Solicitor Apprentice & founder of Best Practice`,
    template: `%s – ${site.name}`,
  },
  description: site.description,
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: site.url,
    siteName: site.name,
    title: site.name,
    description: site.description,
  },
  // Browser tab icon: black "G" on light tabs, white "G" on dark tabs
  icons: {
    icon: [
      { url: "/icon-light.png", type: "image/png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark.png", type: "image/png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/icon-dark.png",
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111113" },
  ],
};

// Runs before the page paints so there's no flash of the wrong theme.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${nanum.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="llms.txt" />
      </head>
      <body className="bg-white font-sans text-zinc-900 dark:bg-[#111113] dark:text-zinc-100">
        <div className="mx-auto max-w-xl px-6 pb-16 pt-4">
          <SiteHeader />
          <main className="rise text-[15px] leading-7">{children}</main>
          <footer className="mt-24 flex flex-col gap-1 text-sm text-zinc-500 sm:flex-row sm:justify-between dark:text-zinc-400">
            <p>Built with love and Claude</p>
            <p>© 2026 {site.name}</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
