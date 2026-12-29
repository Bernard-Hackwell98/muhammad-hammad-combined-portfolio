# Muhammad Hammad — Agentic AI Developer Portfolio

A single-page, dark-first personal portfolio built with TanStack Start, React, TypeScript and
Tailwind CSS. All content lives in typed data files under `src/data/`, so the site can be
maintained without touching UI components.

## How to run locally

Requires Node.js 20+.

```sh
npm install
npm run dev
```

The dev server prints a local URL. To create a production build:

```sh
npm run build
```

## Content files

| File | What it holds |
| --- | --- |
| `src/data/profile.ts` | Name, headline, location, email, social links, hero copy, About text, Current Focus, nav items |
| `src/data/projects.ts` | Every project card in "Selected Work" |
| `src/data/experience.ts` | Work timeline **and** education |
| `src/data/skills.ts` | Skill groups shown in the Skills section |
| `src/data/certifications.ts` | Certifications and the blog topic list |

## How to add a project

Open `src/data/projects.ts` and add one object to the `projects` array. Nothing else needs to
change — the cards, the category filter chips, and the counts are all derived from this array.

```ts
{
  id: "my-new-project",                      // unique, kebab-case
  title: "My New Project",
  shortDescription: "One sentence on what it does and why it matters.",
  description: "Optional longer text shown when 'Details' is expanded.",
  category: "Agentic AI",                    // "Agentic AI" | "AI Engineering" | "Full-Stack" | "Cybersecurity"
  technologies: ["Python", "OpenAI API"],
  githubUrl: "https://github.com/Bernard-Hackwell98/my-new-project",
  liveUrl: "https://my-new-project.vercel.app", // omit if there is no live demo
  featured: true,                            // the first featured project spans both columns
  year: "2026",
  repos: [                                   // optional sub-repo links inside Details
    { label: "related-repo", href: "https://github.com/Bernard-Hackwell98/related-repo" },
  ],
},
```

Only `id`, `title`, `shortDescription`, `category` and `technologies` are required. Adding a new
value to `category` also requires adding it to the `ProjectCategory` union at the top of the file;
the filter buttons then pick it up automatically.

## How to remove a project

Delete its object from the `projects` array in `src/data/projects.ts`. The card and any now-unused
filter chip disappear. Project order on the page follows array order.

## How to edit profile information

Everything personal is in `src/data/profile.ts`:

- `name`, `headline`, `role`, `location`, `email`
- `hero` — eyebrow, main heading, supporting paragraph, secondary line
- `about` — paragraphs, and `aboutHighlights` for the checklist card
- `currentFocus` — the "What I'm building toward" items
- `links` — GitHub, GitHub repositories, LinkedIn, blog
- `navItems` — the navigation entries and their anchor targets

The page title, meta description and structured data live in `src/routes/index.tsx`.

## How to update experience

Edit the `experience` array in `src/data/experience.ts`. Each entry has `role`, `company`,
`period`, `location` and a `points` array of bullet points. The timeline renders in array order,
newest first. Education is the `education` object in the same file.

## How to deploy

- **Lovable** — open the project in Lovable and use Publish. Publishing is also what pushes any
  title / description / share-image change to the live URL.
- **Vercel** — connect the GitHub repository, framework preset "Vite"; build command `npm run build`.
  No environment variables or API keys are required.

No secrets are used anywhere in this project.

## How to change colors

All theme values are CSS custom properties in `src/styles.css` inside the `:root` block, in `oklch`
format. The most useful ones:

- `--background` — near-black page background
- `--foreground` — off-white body text
- `--primary` / `--accent` — the electric cyan accent (buttons, tags, highlights)
- `--violet` — secondary accent used in the hero gradient
- `--surface`, `--surface-raised` — card backgrounds
- `--border` — hairline borders
- `--radius` — global corner rounding

Fonts are loaded in `src/routes/__root.tsx` and mapped in the `@theme inline` block of
`src/styles.css` (`--font-display`, `--font-sans`, `--font-mono`).
