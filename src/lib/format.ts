// Grupowanie tysięcy twardą spacją także dla liczb 4-cyfrowych (1 999, nie 1999),
// żeby cena nie łamała się w dwóch liniach.
export const liczba = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
export const zl = (n: number) => `${liczba(n)} zł`;
