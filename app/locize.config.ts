/**
 * Locize project configuration.
 *
 * The project id below points at a public demo project so the example
 * works out of the box. For your own project, swap it out. No API key
 * lives in the repository: the dev `apiKey` comes from a git-ignored env
 * file (`VITE_LOCIZE_APIKEY` in `.env.development.local`). Never set it
 * for a production build.
 *
 * Sign up at https://www.locize.com/?from=locize-react-router-example
 */
export const locizeConfig = {
  projectId: 'f6d74b76-9677-4a0d-b400-86e1507397ab',
  // Dev-only: used by saveMissing to push new keys to Locize. Empty
  // unless VITE_LOCIZE_APIKEY is set in a git-ignored env file.
  apiKey: import.meta.env.VITE_LOCIZE_APIKEY as string | undefined,
  version: import.meta.env.PROD ? 'production' : 'latest',
  namespace: 'common',
  // CDN endpoint your Locize project lives on:
  //   'standard' → https://api.lite.locize.app — BunnyCDN, free for
  //                generous monthly volumes, 1-hour cache, public-only.
  //                Default for newly created Locize projects.
  //   'pro'      → https://api.locize.app — CloudFront, paid, supports
  //                private downloads, custom caching, namespace backups.
  // The shipped demo project is on the Pro CDN.
  // See https://www.locize.com/docs/integration/cdn-types-standard-vs-pro
  cdnType: 'pro' as const,
} as const
