/**
 * Non-production hostnames (Cloudflare Pages previews such as fsrs-favs.chadmurchison-duki.pages.dev)
 * show a small TEST badge so a preview is never mistaken for the live app. Production
 * (duki.chadmurchison.com) and local dev never show it.
 */
export function isTestHost(hostname: string = typeof location === "undefined" ? "" : location.hostname): boolean {
  return /\.pages\.dev$/i.test(hostname);
}
