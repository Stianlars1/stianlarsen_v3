/* One place that decides the site's public origin.

   Parsing through URL normalises whatever the environment variable holds — a
   trailing slash there used to produce "//api/..." style paths downstream. */
const configured =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')

export const siteURL = new URL(configured)

export const absoluteURL = (path: string) => new URL(path, siteURL).toString()
