import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'

export function meta() {
  return [{ title: '404 — not found' }]
}

export default function NotFound() {
  const { t } = useTranslation('common')

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem', maxWidth: 720, margin: '0 auto' }}>
      <h1>{t('notFound.title', '404 — page not found')}</h1>
      <p>
        <Link to="/">← {t('notFound.backToHome', 'Back to the home page')}</Link>
      </p>
    </main>
  )
}
