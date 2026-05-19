import type { RouteConfig } from '@react-router/dev/routes'
import { index, route } from '@react-router/dev/routes'

export default [
  index('./routes/home.tsx'),
  route('second', './routes/second.tsx'),
  // Catch-all so the i18next middleware always runs (including for
  // probes like /.well-known/* that Chrome DevTools fires).
  route('*', './routes/not-found.tsx'),
] satisfies RouteConfig
