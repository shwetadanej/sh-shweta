// Prefixes a path with the site's base path (needed for GitHub Pages project URLs).
export function url(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (/^(https?:|mailto:)/.test(path)) return path;
  return base + (path.startsWith('/') ? path : '/' + path);
}
