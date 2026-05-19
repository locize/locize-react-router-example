/**
 * Locize project configuration.
 *
 * The values below point at a public demo project so the example works
 * out of the box. For your own project, swap them out — and source the
 * dev `apiKey` from a git-ignored env file (e.g. `.env.development`)
 * rather than committing it. Never bundle a write-enabled key into a
 * production build.
 *
 * Sign up at https://www.locize.com/?from=locize-react-router-example
 */
export const locizeConfig = {
  projectId: 'f6d74b76-9677-4a0d-b400-86e1507397ab',
  // Dev-only — used by saveMissing to push new keys to Locize.
  apiKey: '1c2bbc21-027d-4f41-995a-e8beb451cdef',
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
