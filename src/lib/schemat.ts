// Dane strukturalne schema.org (FAQ, okruszki, usługa, artykuł).
import { bezZnacznikow } from './tekst';
import { absUrl } from './url';

// FAQPage – pytania bez gotowej odpowiedzi ([DO UZUPEŁNIENIA]) są pomijane.
export function schematFaq(lista: { pytanie: string; odpowiedz: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: lista
      .map((f) => ({ q: f.pytanie, a: bezZnacznikow(f.odpowiedz).trim() }))
      .filter((f) => f.a.length > 0)
      .map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function schematOkruszki(site: URL | undefined, okruszki: { nazwa: string; sciezka: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: okruszki.map((o, i) => ({ '@type': 'ListItem', position: i + 1, name: o.nazwa, item: absUrl(o.sciezka, site) })),
  };
}
