# Contributing

1. Fork and create a branch.
2. Keep user content in `config/` and `content/`, never inside components.
3. Source files (`.ts`, `.tsx`, `.css`, `.mjs`) carry no comments.
4. Animate only `transform` and `opacity`. Do not add `backdrop-filter`.
5. Test at 360px and 1280px, in light and dark mode.
6. Run `npx tsc --noEmit`, `npx tsx scripts/verify-atelier-core.ts pre` and `npm run build`.
