/**
 * Public origin used for canonical URLs, the sitemap and structured data.
 * Order: NEXT_PUBLIC_SITE_URL (a custom domain), then the production URL Vercel
 * exposes at build time, then localhost for development.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")
).replace(/\/$/, "");
