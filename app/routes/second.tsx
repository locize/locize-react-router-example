import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'

export const handle = { i18n: ['second'] }

export function meta() {
  return [{ title: 'second page' }]
}

export default function Second() {
  const { t } = useTranslation('second')

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem', maxWidth: 720, margin: '0 auto' }}>
      <h1>{t('title')}</h1>
      <p>
        {/* `backToHome` isn't in the demo project — it'll be added
            via saveMissing on first hit, with the fallback shown
            until Locize publishes a translation. */}
        <Link to="/">← {t('backToHome', 'Back to the home page')}</Link>
      </p>
    </main>
  )
}
