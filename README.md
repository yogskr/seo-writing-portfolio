# yogaonpage.com

Personal blog and portfolio of Blasius Yoga Puspa Krisanta, built with
[Astro](https://astro.build) and Tailwind CSS. The contact form is the only part
that runs React in the browser.

## Setup

1. Use the Node.js version in `.nvmrc` (`nvm use`).
2. Run `npm install`.
3. Copy `.env.example` to `.env` and fill in the EmailJS values.

## Commands

| Command                | What it does                                           |
| ---------------------- | ------------------------------------------------------ |
| `npm run dev`          | Local server; drafts are visible here only             |
| `npm run build`        | Builds the site into `dist/`                           |
| `npx wrangler dev`     | Serves `dist/` as Cloudflare does; start after a build |
| `npm run lint`         | Checks the code with ESLint                            |
| `npm run format:check` | Checks the formatting with Prettier                    |
| `npm test`             | Runs the unit tests                                    |

## Content

- Page copy lives in `src/data.jsx`.
- Posts are Markdown files in `src/content/blog/`. The file name becomes the URL,
  and `src/content.config.js` lists the frontmatter fields.
- A post is a draft until it has `draft: false` and a `publishedDate`.

## Deployment

Cloudflare Workers builds and deploys every push to `main`. The `PUBLIC_EMAILJS_*`
values must be set there as build variables.
