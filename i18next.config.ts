// i18next-cli (https://www.i18next.com/cli) reads this file, for example
// `npx i18next-cli status --unused` to list the keys the code no longer uses.
export default {
  locales: ['en', 'de'],
  extract: {
    input: ['app/**/*.{ts,tsx}'],
    output: 'app/locales/{{language}}/{{namespace}}.json',
    defaultNS: 'common',
    // extract writes new keys only to the source language (en), no empty
    // placeholders in de: i18next falls back to en until de is translated
    omitMissingKeys: true,
  },
}
