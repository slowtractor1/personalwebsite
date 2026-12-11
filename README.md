# georgehannah.com

Personal website for George Hannah, built with Next.js, TypeScript and Tailwind CSS.

## Editing the site

All the words live in **`content/site.ts`**. Change the text there, save, and the site updates. Lines marked `TODO` are placeholders.

It also holds the lists for the **Tools** (`/tools`) and **Saved** (`/saved`) pages and the burger menu links. **Agent mode** (`/llms.txt`) is a plain-text version of the site for AI assistants, built automatically from the same file.

To add a link inside a sentence, write `[the words](https://the-link.com)`.

To change the photo, replace **`public/headshot.jpg`** with a square photo, keeping the same name.

## Running it on your computer

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploying on Vercel

1. Go to vercel.com, sign in with GitHub and click **Add New → Project**.
2. Pick this repository and click **Deploy**. No settings need changing.
3. Once you have a domain, update `url` in `content/site.ts` so link previews point to the right place.
