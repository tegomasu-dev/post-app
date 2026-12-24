# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev                          # dev server at http://localhost:3000
npm run build                        # production build (does not run lint)
npm run start                        # serve the production build
npm run lint                         # ESLint CLI (flat config); `next lint` no longer exists
npm run lint -- app/page.tsx         # lint a single file
npx next typegen && npx tsc --noEmit # type-check without a full build
```

No test runner is configured.

## Architecture

A Next.js 16 App Router app (React 19, TypeScript, Tailwind CSS 4), currently still the `create-next-app` starter: one layout and one page under `app/`. The `@/*` import alias resolves from the repository root (there is no `src/`).

The settings in `next.config.ts` change how code must be written:

- **`cacheComponents: true`**: data fetching is dynamic by default, and caching is opted into with the `use cache` directive (with `cacheLife` / `cacheTag`). Routes prerender a static shell and stream the rest, so uncached or request-time data needs a `<Suspense>` boundary. The `dynamic`, `dynamicParams`, `revalidate`, `fetchCache` and `runtime` route segment exports are not supported.
- **Preserved UI state**: also from Cache Components, client-side navigation hides the previous route with React `<Activity>` instead of unmounting it. Component state survives navigating away and back, while effects are cleaned up and re-run.
- **`partialPrefetching: true`**: `<Link>` prefetches one reusable App Shell per route. Content that depends on `params` or `searchParams` loads after navigation unless the link sets `prefetch={true}`.
- **Tailwind** runs through a Turbopack loader (`@tailwindcss/turbopack`) on `*.css`, not through PostCSS, so there is no `postcss.config`. Theme tokens are defined in CSS with `@theme` in `app/globals.css`; there is no `tailwind.config`.

The docs for the installed version are in `node_modules/next/dist/docs/`. Start with `app/getting-started/caching.md` for the caching model.

## 作業ルール

- 説明は日本語で。難しい用語はやさしく言い換える
- 会社名、商品名、個人情報をコードや文章に書かない（例外：投稿先の Instagram・X と、使っている技術・開発ツールの名前）
- 健康効果を断定する文を型に入れない
- 変更は小さく分け、確認してから次へ進む
