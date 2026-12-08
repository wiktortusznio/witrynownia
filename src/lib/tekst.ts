// Zamienia znaczniki [DO UZUPEŁNIENIA] / [DO POTWIERDZENIA] w tekście na wyróżnione
// wizualnie <mark>, żeby braki były widoczne na stronie. Tekst pochodzi z naszych plików danych.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function tekst(s: string): string {
  return esc(s).replace(/\[(DO [A-ZĄĆĘŁŃÓŚŹŻ ]+)(?:[–:-]\s*([^\]]*))?\]/g, (_, znacznik, opis) =>
    `<mark class="todo" title="${opis ? esc(opis) : 'Do uzupełnienia'}">${znacznik}${opis ? ': ' + opis : ''}</mark>`,
  );
}

// Czy tekst zawiera znacznik braku (np. do pominięcia w danych strukturalnych).
export const maBrak = (s: string) => /\[DO [A-ZĄĆĘŁŃÓŚŹŻ ]+/.test(s);
export const bezZnacznikow = (s: string) => s.replace(/\s*\[DO [^\]]*\]/g, '').trim();
