# automation-site

The site of the social network automation tools: https://automation.suenot.com

One page that lists the packages of [automation-workspace](https://github.com/suenot/automation-workspace) with what each does and a link to its repository.

- The list of tools: `src/app/tools.ts`.
- The page: `src/app/page.tsx`.
- Why the texts say what they say: `docs/copy-notes.md`.

## Run it

Next.js 16, Tailwind 4, Node 20 or newer.

```bash
npm ci
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

A push to `main` deploys the site on Vercel.
