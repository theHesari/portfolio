/**
 * Public origin used for canonical URLs, the sitemap and structured data.
 * Order: NEXT_PUBLIC_SITE_URL (a custom domain), then the address the host
 * exposes at build time (Vercel or Netlify), then localhost for development.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
// Netlify sets NETLIFY=true and URL to the site's main address, with https://.
const netlifyUrl = process.env.NETLIFY ? process.env.URL : undefined;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  netlifyUrl ??
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")
).replace(/\/$/, "");
