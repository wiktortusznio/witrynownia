// Wspólne ustawienia formularzy (Web3Forms). Klucz jest w src/data/site.ts.
import { site } from '../data/site';

export const kluczFormularza = site.web3formsKey.trim();
export const akcjaFormularza = 'https://api.web3forms.com/submit';
export const demoTekst = `Formularz nie jest jeszcze podłączony, więc ta wiadomość nie została wysłana. Zadzwoń: <a href="${site.telefonLink}">${site.telefon}</a> albo napisz: <a href="mailto:${site.email}">${site.email}</a>.`;
export const bladTekst = `Nie udało się wysłać wiadomości. Spróbuj ponownie za chwilę albo zadzwoń: <a href="${site.telefonLink}">${site.telefon}</a>.`;
