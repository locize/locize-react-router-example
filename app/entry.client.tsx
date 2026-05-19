import { startTransition, StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { HydratedRouter } from 'react-router/dom'
import i18next from 'i18next'
import { I18nextProvider, initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import Backend from 'i18next-locize-backend'
import LastUsed from 'locize-lastused'
import { locizePlugin } from 'locize'
import { locizeConfig } from './locize.config'

const isProduction = import.meta.env.PROD

const locizeOptions = {
  projectId: locizeConfig.projectId,
  // Dev-only — see locize.config.ts. Never bundle this in production.
  apiKey: !isProduction ? locizeConfig.apiKey : undefined,
  version: locizeConfig.version,
  cdnType: locizeConfig.cdnType,
}

async function main() {
  if (!isProduction) {
    // locize-lastused — sets a timestamp on every translation segment
    // so unused keys can later be cleaned up in Locize. Dev-only.
    i18next.use(LastUsed)
  }

  await i18next
    // locize in-context editor — open the page with ?locize=true to
    // edit translations inline. The package was fixed in 4.0.23 to be
    // SSR-safe in Node 20+ (Gatsby/Next/Astro/Nuxt SSR).
    .use(locizePlugin)
    // i18next-locize-backend — fetches fresh translations from the
    // Locize CDN on the client. The server-rendered HTML used the
    // bundled translations from app/locales/index.ts via the
    // middleware (see app/middleware/i18next.ts).
    .use(Backend)
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      // No bundled `resources` on the client — i18next-locize-backend
      // is the source of truth. Awaiting `init()` blocks until the CDN
      // responds, so hydration happens with translations already in
      // place. You'll see one GET per language × namespace fire
      // against `api.locize.app` in DevTools' Network tab.
      //
      // The same locize-cli sync that drops JSON into `app/locales/`
      // for the server-side middleware also keeps the CDN's `latest`
      // version in sync, so the two sides see identical translations
      // (no hydration mismatch).
      debug: !isProduction,
      fallbackLng: 'en',
      supportedLngs: ['en', 'de'],
      defaultNS: 'common',
      ns: ['common', 'index', 'second'],
      // We already decided the language server-side; just read it back
      // from the <html lang> attribute and don't keep a separate cache.
      detection: { order: ['htmlTag'], caches: [] },
      backend: locizeOptions,
      locizeLastUsed: locizeOptions,
      saveMissing: !isProduction,
      react: { useSuspense: false },
    })

  startTransition(() => {
    hydrateRoot(
      document,
      <I18nextProvider i18n={i18next}>
        <StrictMode>
          <HydratedRouter />
        </StrictMode>
      </I18nextProvider>,
    )
  })
}

main().catch((error) => console.error(error))
