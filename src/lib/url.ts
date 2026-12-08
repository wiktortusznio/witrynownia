// Buduje ścieżkę z uwzględnieniem podkatalogu GitHub Pages (np. /witrynownia/).
// Zawsze używaj url('/coś') zamiast wpisywać ścieżki na sztywno.
export function url(path = ''): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = path.replace(/^\/+/, '');
  return `${base}/${clean}`;
}

// Pełny adres (do canonical, Open Graph, danych strukturalnych).
export function absUrl(path = '', site?: URL): string {
  return new URL(url(path), site ?? import.meta.env.SITE).href;
}
