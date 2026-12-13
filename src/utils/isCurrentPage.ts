export function isCurrentPage(url: string, href: string) {
  if (href === '/') {
    return url === href;
  }
  const normalize = (path: string) => (path.endsWith('/') ? path.slice(0, -1) : path);
  return normalize(url).includes(normalize(href));
}
