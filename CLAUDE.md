# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev                          # dev server at http://localhost:3000
npm run build                        # production build, includes type checking
npm run start                        # serve the production build
npm run lint                         # ESLint on the whole project
npx eslint src/app/page.tsx          # lint one file
npx next typegen && npx tsc --noEmit # type check without a full build
```

No test framework is set up, so there are no test commands.

`next typegen` (or `dev` / `build`) generates the global route type helpers such as `LayoutProps<"/">` and `PageProps<'/...'>`, which are used without imports. A bare `tsc` on a fresh checkout cannot resolve them.

## Architecture

A coffee shop website in Indonesian (UI copy and identifiers), App Router under `src/app/`. Every route is statically prerendered: `/`, `/menu`, `/pesan` (order ahead), `/kunjungi` (visit), plus `not-found.tsx`. The `@/*` import alias maps to `src/*`.

The visual design deliberately follows gingerandwhite.com (layout, type and palette only, none of its content or assets).

- `src/lib/kedai.ts` is the data source: shop details, about text, hours, menu, feature list and photo paths. Its values are placeholders until the owner supplies real ones. Section headings live in `page.tsx`.
- Home menu cards show only the first `MENU_PER_KARTU` items of each category and link to `/menu` for the rest. `/menu` and `/pesan` list everything, with `NavKategori` shortcut pills at the top. Category cards on the home page, `/menu` and `/pesan` alternate charcoal (photo on the left) and cream (photo on the right) via `nadaKategori(i)` in `gaya.ts`, so a category keeps its colour on every page. The dotted leader between name and price is `garisTitik`, also in `gaya.ts`. Order rows on `/pesan` are laid out by the `.baris-pesan` grid in `globals.css` (stacked below `md`, one line from `md` up). They share `BarisMenu` (name, dotted leader, price) and `LabelFavorit`, which captions the item marked `andalan: true` on the category photo as "Favorit kami", so that item should be the dish shown in the photo.
- Photos in `public/foto/` are temporary Unsplash stock images. The owner replaces them by overwriting files with the same names.
- A menu item with a `takaran` field also appears in the interactive glass band (`src/components/gelas-takaran.tsx`, a client component). It returns two grid columns, so its parent must be the two-column grid. Layers stack in the order of the `bahan` array.
- Optional fields (`whatsapp`, `peta`, `instagram`, `pengumuman`) render their button, link or bar only when non-empty.
- `/kunjungi` shows a live "Buka sekarang / Sedang tutup" label and highlights today's hours (`status-buka.tsx`). The logic in `src/lib/jam-buka.ts` reads `jamBuka[].hariKe` (0 = Minggu) and the `"07.00 - 22.00"` strings in `kedai.zonaWaktu`, so the status is right for visitors in any time zone. The current time is read only in the browser (`useSyncExternalStore` with a `null` server snapshot), which keeps the page statically prerendered; the label appears after hydration.
- The root layout renders the shared header (`kepala.tsx`) and footer (`kaki.tsx`), so pages return only their sections. Inner pages open with `HeroHalaman`. Nav links live in `src/lib/situs.ts`; shared Tailwind class strings (container, pill buttons, bordered frame) live in `src/lib/gaya.ts`.
- `/pesan` uses `form-pesanan.tsx` (client) to build a cart and open `wa.me/<whatsapp>?text=...` with the order. There is no backend; the order exists only in that WhatsApp message.
- Client navigation keeps visited routes mounted (Activity), so `id` attributes must be unique across all pages, not just within one. Category anchors are prefixed per page (`menu-kopi`, `pesan-kopi`).

### Rendering model

`next.config.ts` enables `cacheComponents` and `partialPrefetching`, which changes how every route must be written. Read `node_modules/next/dist/docs/app/getting-started/caching.md` before adding data fetching or new routes.

- Data fetching is uncached by default. Cache a function or component with the `'use cache'` directive plus `cacheLife` (and `cacheTag` for on-demand invalidation).
- Uncached reads and request-time APIs (`cookies`, `headers`, `params`, `searchParams`) need a `<Suspense>` boundary, placed as deep as possible so the rest of the page stays in the prerendered static shell.
- `Date.now()`, `Math.random()` and `crypto.randomUUID()` need either `await connection()` inside `<Suspense>` or a `'use cache'` scope.
- The `dynamic`, `revalidate`, `fetchCache`, `dynamicParams` and `runtime` route segment configs do not apply under this model. See `node_modules/next/dist/docs/app/guides/migrating-to-cache-components.md`.
- Client navigation keeps previous routes mounted in a hidden React `<Activity>`, so component state survives navigating away and back.

### Styling

Tailwind CSS v4, run through the `@tailwindcss/turbopack` loader configured in `next.config.ts`. There is no PostCSS config or `tailwind.config.*` file.

- Color tokens (`arang`, `krem`, `abu`, `fokus`) are CSS variables on `:root` in `src/app/globals.css`, exposed to Tailwind in the `@theme inline` block. The site is light-only.
- Ovo (headings, `font-serif`) and Quicksand (body, `font-sans`) are loaded in `layout.tsx`.
- Use `preload` rather than the deprecated `priority` on `next/image`.
- Motion is deliberately restrained ("classic modern", per the owner): short distances, no overshoot or bounce, no infinite loops, and the shared `--halus` easing curve. The owner rejected flashier transitions (a curtain, a coffee-pour overlay) as too much.
- Animations are plain CSS classes in `globals.css` (`zoom-pelan`, `kata-isi`, `tampil-lambat`, `muncul`, `foto-masuk`, `ganti`, `geser-masuk`, ...), all inside `prefers-reduced-motion: no-preference`. Scroll reveals (`muncul`, `foto-masuk`) use CSS scroll-driven timelines with no JavaScript; browsers without support show the content immediately. Delay and stagger come from the `--tunda` / `--urut` variables, set with `tunda()` and `urut()` from `gaya.ts`.
- Page transitions: `transisi.tsx` wraps the app in the root layout. Internal links must import `Link` from `@/components/tautan`, not `next/link`. Its `onNavigate` hands the click to the provider, which cancels the default navigation and fades `<main>` out (`data-transisi="keluar"`) while a hairline runs along the top edge. It then calls `router.push` and fades the new `<main>` in when the pathname changes. Header and footer stay still.
- Hash links within the same page, Ctrl/Cmd-clicks and reduced-motion users navigate normally. Browser Back/Forward only plays the fade-in. `KELUAR_MS`/`MASUK_MS` must match the CSS durations. A 4s fallback shows the content again if the route never changes.
- React `<ViewTransition>` was considered for transitions and rejected: React cancels the root snapshot in some updates, so whole-page effects are unreliable.
- Keyframes animate `transform`, while hover and loop effects use the separate `scale`, `rotate` and `translate` properties (Tailwind v4 utilities do too), so the two compose instead of overriding each other. Keep that split when adding motion.
