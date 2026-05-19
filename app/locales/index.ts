// Translation resources bundled at build time.
// JSON files are synced from Locize via `npm run downloadLocales` and
// kept in `app/locales/<lng>/<ns>.json`. The shipped demo project uses
// `common`, `index`, `second` namespaces.
//
// These files live under `app/` (not `public/`) because Vite refuses
// to bundle assets from `public/` — they would only be available as
// static URLs at runtime, never as bundled imports.
import enCommon from './en/common.json'
import enIndex from './en/index.json'
import enSecond from './en/second.json'
import deCommon from './de/common.json'
import deIndex from './de/index.json'
import deSecond from './de/second.json'

export default {
  en: {
    common: enCommon,
    index: enIndex,
    second: enSecond,
  },
  de: {
    common: deCommon,
    index: deIndex,
    second: deSecond,
  },
}
