import { Link } from 'react-router'
import { useTranslation, Trans } from 'react-i18next'
import type { Route } from './+types/home'

// The Locize demo project uses `index` as the namespace for this route
// (matches the remix-i18next example set). Route file name and i18next
// namespace are independent — keep them out of sync if your repo
// convention differs.
export const handle = { i18n: ['index'] }

export function meta() {
  return [{ title: 'locize-react-router-example' }]
}

export async function loader() {
  return {
    languages: {
      en: { nativeName: 'English' },
      de: { nativeName: 'Deutsch' },
    },
  }
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { t, i18n } = useTranslation('index')

  return (
    <main
      style={{
        fontFamily: 'system-ui, sans-serif',
        padding: '2rem',
        maxWidth: 720,
        margin: '0 auto',
      }}
    >
      <h1>{t('titleNew')}</h1>
      <p>
        <Trans t={t} i18nKey="description.part1">
          To get started, edit <code>app/routes/home.tsx</code> and save to
          reload.
        </Trans>
      </p>
      <p>{t('description.part2')}</p>
      <p>
        <em>{t('new.key', 'this will be added automatically')}</em>
      </p>

      <hr style={{ margin: '2rem 0' }} />

      <nav>
        <strong>Language:</strong>{' '}
        {Object.entries(loaderData.languages).map(([lng, { nativeName }], i, arr) => (
          <span key={lng}>
            <Link
              to={`/?lng=${lng}`}
              style={{ fontWeight: i18n.resolvedLanguage === lng ? 'bold' : 'normal' }}
              reloadDocument
            >
              {nativeName}
            </Link>
            {i < arr.length - 1 && ' · '}
          </span>
        ))}
      </nav>

      <p style={{ marginTop: '2rem' }}>
        <Link to="/second">→ {t('goto.second')}</Link>
      </p>
    </main>
  )
}
