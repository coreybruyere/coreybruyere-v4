# coreybruyere.com v4

Static Astro site, same look as v3. Content is Markdown in `src/content/` (migrated from Contentful via `scripts/migrate-contentful.mjs`). The frozen v3 site lives in `public/archive/v3/`.

```sh
pnpm install
pnpm dev     # localhost:4321
pnpm build   # astro check + build to dist/
```

Requires Node >= 22.23.4. Deployed on Netlify (see netlify.toml).
