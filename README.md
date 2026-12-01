# React Router v7 framework-mode + [Locize](https://www.locize.com/?from=locize-react-router-example) example

A minimal **React Router v7 (framework mode)** sample showing how to
wire [remix-i18next](https://github.com/sergiodxa/remix-i18next) (v7.x,
the RR-v7-targeting major) with
[Locize](https://www.locize.com/?from=locize-react-router-example) for
server-side language detection plus client-side translation loading.

Companion blog post:
[How to internationalize a React Router v7 app with remix-i18next](https://www.locize.com/blog/react-router-i18next?from=locize-react-router-example).

Stack: React Router 7.15 (framework mode, middleware enabled) ·
`remix-i18next` 7.5 · i18next 26 · react-i18next 17 ·
`i18next-locize-backend` 10 · `locize` 4.0.24 (with the SSR-safe
isInIframe fix and the hydration-mismatch popup fix) ·
React 19 · Vite 7.

> Migrating from Remix v2? See the companion
> [`locize-remix-i18next-example`](https://github.com/locize/locize-remix-i18next-example),
> which stays on Remix v2 + `remix-i18next` 6.x for projects that
> haven't moved to React Router v7 framework mode yet.

## Getting started

1. Create a free account and a project at <https://www.locize.com/?from=locize-react-router-example>,
   then grab your project id (and an API key if you want
   `saveMissing` writes during local dev).
2. Either put your project id into
   [`app/locize.config.ts`](app/locize.config.ts) and
   [`package.json`'s `downloadLocales`/`syncLocales` scripts](package.json),
   or keep the shipped demo project id to try it out first. No API key
   is shipped, see [Production safety](#production-safety).
3. Pre-bundle the translations: `npm run downloadLocales` — pulls the
   latest published JSON from Locize into `app/locales/` (the JSON
   files there are committed as sane defaults so the example builds
   without a Locize account).
4. `npm install && npm run dev`, then open <http://localhost:3000>.

## How the Locize integration works

React Router v7's framework mode runs the same React tree on the
server and on the client. We use **different translation sources on
each side** to get the best of both:

### Server side — `app/middleware/i18next.ts`

`createI18nextMiddleware` from `remix-i18next/middleware` (the new
RR-v7 middleware pattern, opt-in via `future.v8_middleware: true` in
`react-router.config.ts`) detects the locale from the request (cookie
→ URL param → `Accept-Language`) and seeds a per-request i18next
instance.

Resources come from the **statically-imported JSON** in
[`app/locales/index.ts`](app/locales/index.ts) — i.e. the JSON files
in `app/locales/` that `locize download` placed there at build
time. No runtime calls to the Locize CDN from the server. This is
important on serverless platforms (Vercel/Netlify/Cloudflare Workers)
where each request would otherwise be a fresh cold-start re-download.

`getLocale(context)` and `getInstance(context)` (returned by
`createI18nextMiddleware`) are how loaders and `entry.server.tsx`
access what the middleware decided.

### Client side — `app/entry.client.tsx`

After the SSR-rendered HTML reaches the browser, i18next initialises
with `i18next-locize-backend` directly against the Locize CDN. This
means content updates published in Locize show up on the next page
view without a redeploy. The
[`locize` in-context editor plugin](https://github.com/locize/locize)
(append `?incontext=true` to the URL) rounds out the integration.

`hydrateRoot` is wrapped in `startTransition` per React 19 + RR v7
guidance.

### Pushing missing keys back — `saveMissing`

Set in `app/entry.client.tsx` via `saveMissing: !isProduction`. When
i18next requests a key that the loaded JSON doesn't yet have, it
pushes the key to Locize so translators can fill it in — analogous
to a build-time extraction step, but live during dev.

### Keys the app no longer uses

[i18next-cli](https://www.i18next.com/cli) finds the keys your code no
longer uses by comparing your code (it reads TypeScript and TSX) with
your translation files, here `app/locales/` as set in
[`i18next.config.ts`](i18next.config.ts):
`npx i18next-cli status --unused` lists them, and
`npx i18next-cli extract` removes them from the files (it also writes
the keys the code uses but the English files lack, with the code's
default text). `npm run syncLocales -- --dry=false` then deletes the
removed keys in Locize and uploads the new ones. More in
[remove unused keys](https://www.locize.com/docs/best-practices?from=locize-react-router-example#6-remove-unused-keys).

### `locize@4.0.24` SSR + hydration safety

Two recent fixes in the `locize` package matter specifically for React
Router v7 framework mode (full details in the
[changelog](https://github.com/locize/locize/blob/master/CHANGELOG.md)):

- **4.0.23** fixed `isInIframe` detection in Node 20+ SSR builds. Prior
  versions evaluated `self !== top` (where `self` is now `globalThis`
  in modern Node), making locize wrongly believe it was inside the
  Locize editor iframe during the SSR pass.
- **4.0.24** fixed the InContext editor popup disappearing when
  `?incontext=true` is opened in apps that hydrate the whole document
  via `hydrateRoot(document, ...)` — which RR v7 framework mode does
  by default. React's hydration-mismatch recovery (triggered on the
  client by `i18next-subliminal`'s invisible-marker post-processor)
  was sweeping the popup out of `<body>` along with everything else it
  didn't own. The popup now lives outside `<body>`, and a short-lived
  MutationObserver re-attaches it (against the same iframe element,
  preserving message ports) if a recovery still removes it. Same
  release also re-resolves the iframe's `contentWindow` on every
  outgoing postMessage so the editor handshake survives the iframe
  re-navigation that the resurrection triggers.

## Production safety

No API key is committed. [`app/locize.config.ts`](app/locize.config.ts)
reads the dev `apiKey` from `import.meta.env.VITE_LOCIZE_APIKEY`, and
`saveMissing` only runs in development when it is set:

```sh
# .env.development.local (gitignored)
VITE_LOCIZE_APIKEY=your-dev-only-api-key
```

Never set it where you build for production: Vite inlines `VITE_*`
values into the client bundle. The `syncLocales` script takes its key
from a flag first, then from `apiKey` in a `.locize` file, then from
`LOCIZE_API_KEY` in the environment.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | React Router dev server on <http://localhost:3000> |
| `npm run build` | Production build into `build/` |
| `npm start` | Run the production build via `@react-router/serve` |
| `npm run typecheck` | `react-router typegen && tsc` |
| `npm run downloadLocales` | `locize download` — pull translations into `app/locales/` |
| `npm run syncLocales` | `locize sync` — two-way sync (dry-run by default) |

## Locize CDN endpoint

The example talks to the **Pro CDN** (`api.locize.app`) by default
because the shipped demo project lives there. If your project is on
the Standard CDN (`api.lite.locize.app`, the default for new Locize
projects), set `cdnType: 'standard'` in
[`app/locize.config.ts`](app/locize.config.ts). See
[CDN types: Standard vs. Pro](https://www.locize.com/docs/integration/cdn-types-standard-vs-pro?from=locize-react-router-example)
for the full comparison.

## Related

- [Locize platform docs](https://www.locize.com/docs?from=locize-react-router-example)
- [remix-i18next documentation](https://github.com/sergiodxa/remix-i18next)
- [Sergio Xalambri's reference RR v7 example](https://github.com/sergiodxa/react-router-i18next-example)
- Remix v2 alternative (for projects not yet on RR v7):
  [locize-remix-i18next-example](https://github.com/locize/locize-remix-i18next-example)
- Next.js + Locize alternative:
  [next-i18next-locize](https://github.com/locize/next-i18next-locize)
