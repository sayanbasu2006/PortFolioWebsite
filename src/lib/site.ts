export function siteOrigin() {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const vercelOrigin = process.env.VERCEL_ENV === "production" && vercelHost ? `https://${vercelHost}` : undefined;
  const value = process.env.SITE_URL?.trim() || vercelOrigin;
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (["https:", "http:"].includes(url.protocol) && url.pathname === "/" &&
      !url.username && !url.password && !url.search && !url.hash) return url.origin;
  } catch { /* An invalid deployment URL is treated as unset. */ }
  return undefined;
}
