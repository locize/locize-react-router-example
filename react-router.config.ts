import type { Config } from '@react-router/dev/config'

export default {
  ssr: true,
  // remix-i18next 7.x uses React Router middleware — opt-in is required
  // until the v8 default lands.
  future: {
    v8_middleware: true,
  },
} satisfies Config
