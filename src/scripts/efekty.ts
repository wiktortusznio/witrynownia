// ============================================================================
//  Lekkie efekty i interakcje strony (bez bibliotek). Wszystko jest dodatkiem:
//  bez JS strona działa, a przy prefers-reduced-motion ruch jest wyłączony.
// ============================================================================

import { liczba } from '../lib/format';

const ruchOk = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const precyzyjnyWskaznik = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T & Element>(sel)) as unknown as T[];

// --- Nagłówek: linia po przewinięciu + pasek mobilny ------------------------
function naglowek() {
  const h = document.querySelector<HTMLElement>('[data-naglowek]');
  const pasek = document.querySelector<HTMLElement>('[data-pasek-mobilny]');
  const formularze = $$('[data-ukryj-pasek]');
  const widoczne = new Set<Element>();
  if (pasek && formularze.length) {
    const io = new IntersectionObserver((wpisy) => {
      wpisy.forEach((e) => (e.isIntersecting ? widoczne.add(e.target) : widoczne.delete(e.target)));
      aktualizuj();
    }, { rootMargin: '0px 0px -20% 0px' });
    formularze.forEach((f) => io.observe(f));
  }
  function aktualizuj() {
    const y = window.scrollY;
    h?.classList.toggle('przewiniety', y > 8);
    pasek?.classList.toggle('widoczny', y > window.innerHeight * 0.7 && widoczne.size === 0);
  }
  aktualizuj();
  window.addEventListener('scroll', aktualizuj, { passive: true });
}

// --- Menu na telefonie --------------------------------------------------------
function menuMobilne() {
  const przycisk = document.querySelector<HTMLButtonElement>('[data-burger]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  if (!przycisk || !menu) return;
  const html = document.documentElement;

  function ustaw(otwarte: boolean, wrocFokus = true) {
    menu!.hidden = !otwarte;
    przycisk!.setAttribute('aria-expanded', String(otwarte));
    przycisk!.querySelector('.burger-tekst')!.textContent = otwarte ? 'Zamknij' : 'Menu';
    html.classList.toggle('menu-otwarte', otwarte);
    // blokada przewijania strony pod menu
    document.body.style.overflow = otwarte ? 'hidden' : '';
    if (otwarte) menu!.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    else if (wrocFokus) przycisk!.focus({ preventScroll: true });
  }
  przycisk.addEventListener('click', () => ustaw(menu.hidden));
  $$('[data-zamknij-menu]', menu).forEach((a) => a.addEventListener('click', () => ustaw(false, false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) ustaw(false);
  });
  // po powiększeniu okna do szerokości komputera menu się zamyka
  window.matchMedia('(min-width: 1060px)').addEventListener('change', (e) => {
    if (e.matches && !menu.hidden) ustaw(false, false);
  });
}

// --- Rozwijane podmenu „Oferta” (komputer) -----------------------------------
function podmenu() {
  $$('[data-podmenu]').forEach((li) => {
    const btn = li.querySelector<HTMLButtonElement>('.nav-rozwin');
    if (!btn) return;
    const ustaw = (o: boolean) => {
      btn.setAttribute('aria-expanded', String(o));
      li.classList.toggle('otwarte', o);
      li.classList.toggle('zamkniete', !o);
    };
    btn.addEventListener('click', () => ustaw(btn.getAttribute('aria-expanded') !== 'true'));
    li.addEventListener('mouseleave', () => li.classList.remove('zamkniete'));
    li.addEventListener('keydown', (e) => {
      if ((e as KeyboardEvent).key === 'Escape') {
        ustaw(false);
        btn.focus();
      }
    });
    li.addEventListener('focusout', (e) => {
      if (!li.contains((e as FocusEvent).relatedTarget as Node)) {
        btn.setAttribute('aria-expanded', 'false');
        li.classList.remove('otwarte', 'zamkniete');
      }
    });
  });
}

// --- Pojawianie się elementów przy przewijaniu ------------------------------
function pojawianie() {
  const el = $$('[data-reveal]');
  if (!('IntersectionObserver' in window) || !ruchOk()) {
    el.forEach((e) => e.classList.add('widoczny'));
    return;
  }
  const io = new IntersectionObserver(
    (wpisy) =>
      wpisy.forEach((w) => {
        if (w.isIntersecting) {
          w.target.classList.add('widoczny');
          io.unobserve(w.target);
        }
      }),
    { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
  );
  el.forEach((e) => io.observe(e));
}

// --- Witryny: przewijanie zrzutów, przyspieszanie, kółko myszy, Komputer/Telefon ---
// Krzywa ease-in-out (jak w CSS) – potrzebna, żeby kółkiem przewijać zrzut „po pikselach”.
const bez = (t: number, a: number, b: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t ** 2 * (1 - t) + t ** 3;
function odwroc(v: number, a: number, b: number) {
  let lo = 0, hi = 1;
  for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; bez(m, a, b) < v ? (lo = m) : (hi = m); }
  return (lo + hi) / 2;
}
// czas w segmencie (0..1) → położenie (0..1) i odwrotnie, dla ease-in-out
const czasNaPolozenie = (x: number) => bez(odwroc(x, 0.42, 0.58), 0, 1);
const polozenieNaCzas = (y: number) => bez(odwroc(y, 0, 1), 0.42, 0.58);

function witryny() {
  if (!('IntersectionObserver' in window)) return;
  const bloki = $$('[data-witryna-blok]');
  const io = new IntersectionObserver(
    (wpisy) =>
      wpisy.forEach((w) => {
        w.target.classList.toggle('gra', w.isIntersecting);
        // nowa animacja CSS startuje po dodaniu klasy – ustaw, który zrzut ma grać
        requestAnimationFrame(() => (w.target as HTMLElement & { _sync?: () => void })._sync?.());
      }),
    { threshold: 0.25 },
  );

  bloki.forEach((blok) => {
    const fig = blok.querySelector<HTMLElement & { _sync?: () => void }>('[data-witryna]');
    if (!fig) return;
    io.observe(fig);
    let najechany = false;
    let reczny = false;

    const aktywnyZrzut = () =>
      fig.querySelector<HTMLImageElement>(fig.dataset.tryb === 'telefon' ? '.zrzut-telefon' : '.zrzut-komputer');
    // tylko animacja przewijania (nie przejścia przezroczystości przy zmianie widoku)
    const animacja = (img: HTMLElement | null) =>
      img?.getAnimations().find((a) => (a as CSSAnimation).animationName === 'przewin') as Animation | undefined;

    fig._sync = () => {
      const aktywny = aktywnyZrzut();
      $$<HTMLImageElement>('[data-zrzut]', fig).forEach((img) => {
        const a = animacja(img);
        if (!a) return;
        if (img !== aktywny) a.pause();
        else {
          a.playbackRate = najechany ? 2.5 : 1;
          if (!reczny) a.play();
        }
      });
    };

    // Przełącznik Komputer / Telefon
    const widok = blok.querySelector<HTMLElement>('[data-widok]');
    if (widok) {
      widok.hidden = false;
      $$<HTMLButtonElement>('[data-widok-wybor]', widok).forEach((b) =>
        b.addEventListener('click', () => {
          const tryb = b.dataset.widokWybor!;
          if (fig.dataset.tryb === tryb) return;
          fig.dataset.tryb = tryb;
          $$<HTMLButtonElement>('[data-widok-wybor]', widok).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
          if (tryb === 'telefon') fig.querySelectorAll<HTMLImageElement>('.zrzut-telefon').forEach((i) => (i.loading = 'eager'));
          reczny = false;
          fig._sync?.();
        }),
      );
    }

    if (!precyzyjnyWskaznik() || !ruchOk()) return;
    const szyba = fig.querySelector<HTMLElement>('[data-szyba]');
    if (!szyba) return;
    // Najechanie: przewijanie przyspiesza
    szyba.addEventListener('pointerenter', () => { najechany = true; fig._sync?.(); });
    szyba.addEventListener('pointerleave', () => { najechany = false; reczny = false; fig._sync?.(); });
    // Kółko myszy wewnątrz ramki przewija zrzut; na końcu zrzutu przewija się dalej strona
    szyba.addEventListener(
      'wheel',
      (e) => {
        const img = aktywnyZrzut();
        const a = animacja(img);
        if (!img || !a || a.currentTime == null) return;
        const D = 13000;
        const zakres = (Math.abs(parseFloat(img.style.getPropertyValue('--koniec'))) / 100) * img.getBoundingClientRect().height;
        if (!zakres) return;
        const t = Number(a.currentTime) % (2 * D);
        const faza = t < D ? t / D : 2 - t / D; // 0..1 w obrębie jednego przewinięcia
        const x = Math.min(1, Math.max(0, (faza - 0.1) / 0.8));
        const teraz = czasNaPolozenie(x);
        const nowe = Math.min(1, Math.max(0, teraz + e.deltaY / zakres));
        if (nowe === teraz) return; // koniec zrzutu – niech przewija się strona
        e.preventDefault();
        reczny = true;
        a.pause();
        a.currentTime = (0.1 + polozenieNaCzas(nowe) * 0.8) * D;
      },
      { passive: false },
    );
  });
}

// --- Przyciski „magnetyczne” (jak w wersji 1) ---------------------------------
function magnes() {
  if (!precyzyjnyWskaznik() || !ruchOk()) return;
  $$('[data-magnes]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.18;
      const y = (e.clientY - r.top - r.height / 2) * 0.28;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    });
    el.addEventListener('pointerleave', () => (el.style.transform = ''));
  });
}

// --- „Jak pracuję”: linia postępu i podświetlanie kroków (jak w wersji 1) ---
function proces() {
  const sekcja = document.querySelector<HTMLElement>('[data-proces]');
  if (!sekcja) return;
  const kroki = $$('[data-krok]', sekcja);
  const linia = sekcja.querySelector<HTMLElement>('[data-proces-linia]');
  const licznik = sekcja.querySelector<HTMLElement>('[data-proces-licznik]');
  let raf = 0;
  function licz() {
    raf = 0;
    const srodek = window.innerHeight * 0.55;
    let aktywny = -1;
    kroki.forEach((k, i) => {
      if (k.getBoundingClientRect().top < srodek) aktywny = i;
    });
    kroki.forEach((k, i) => {
      k.classList.toggle('aktywny', i === aktywny);
      k.classList.toggle('zrobiony', i < aktywny);
    });
    if (licznik) licznik.style.transform = `translateY(${(-Math.max(0, aktywny) * 100) / kroki.length}%)`;
    if (linia && kroki.length) {
      const pierwszy = kroki[0].getBoundingClientRect();
      const ostatni = kroki[kroki.length - 1].getBoundingClientRect();
      const p = (srodek - pierwszy.top) / Math.max(1, ostatni.top - pierwszy.top);
      linia.style.transform = `scaleY(${Math.min(1, Math.max(0, p)).toFixed(4)})`;
    }
  }
  const zaplanuj = () => { if (!raf) raf = requestAnimationFrame(licz); };
  licz();
  window.addEventListener('scroll', zaplanuj, { passive: true });
  window.addEventListener('resize', zaplanuj);
}

// --- Płynna zmiana liczby (bez animacji przy prefers-reduced-motion) --------
function animujLiczbe(el: HTMLElement, od: number, doL: number, czas = 650, format = liczba) {
  if (!ruchOk() || od === doL) { el.textContent = format(doL); return; }
  const start = performance.now();
  const krok = (t: number) => {
    const p = Math.min(1, (t - start) / czas);
    const e = 1 - (1 - p) ** 3;
    el.textContent = format(Math.round(od + (doL - od) * e));
    if (p < 1) requestAnimationFrame(krok);
  };
  requestAnimationFrame(krok);
}

// --- Cennik: „Jednorazowo / Z Opieką na 12 miesięcy” -------------------------
function cennikOkres() {
  $$('[data-cennik]').forEach((sekcja) => {
    const grupa = sekcja.querySelector<HTMLElement>('[data-okres]');
    if (!grupa) return;
    grupa.hidden = false;
    const przyciski = $$<HTMLButtonElement>('[data-okres-wybor]', grupa);
    const suwak = grupa.querySelector<HTMLElement>('.okres-suwak');
    const komunikat = sekcja.querySelector<HTMLElement>('[data-okres-komunikat]');
    let tryb = 'raz';
    const ustawSuwak = () => {
      const b = przyciski.find((x) => x.dataset.okresWybor === tryb)!;
      suwak?.style.setProperty('--x', `${b.offsetLeft}px`);
      suwak?.style.setProperty('--w', `${b.offsetWidth}px`);
    };
    ustawSuwak();
    window.addEventListener('resize', ustawSuwak);
    document.fonts?.ready.then(ustawSuwak);
    przyciski.forEach((b) =>
      b.addEventListener('click', () => {
        const nowy = b.dataset.okresWybor!;
        if (nowy === tryb) return;
        const stary = tryb;
        tryb = nowy;
        przyciski.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        ustawSuwak();
        $$('[data-kwota]', sekcja).forEach((k) => {
          const od = Number(k.dataset[stary === 'raz' ? 'raz' : 'rok']);
          const doL = Number(k.dataset[tryb === 'raz' ? 'raz' : 'rok']);
          animujLiczbe(k, od, doL, 650, (n) => `${liczba(n)} zł`);
        });
        $$('[data-dop]', sekcja).forEach((d) => (d.textContent = d.dataset[tryb === 'raz' ? 'raz' : 'rok'] ?? ''));
        $$('[data-wyliczenie]', sekcja).forEach((w) => (w.hidden = tryb === 'raz'));
        if (komunikat)
          komunikat.textContent = tryb === 'raz' ? 'Pokazuję ceny jednorazowe.' : 'Pokazuję koszt pierwszego roku: cena pakietu i 12 miesięcy Opieki.';
      }),
    );
  });
}

// --- Mini-kreator „Który pakiet dla mnie?” ----------------------------------
function kreator() {
  const k = document.querySelector<HTMLElement>('[data-kreator]');
  if (!k) return;
  k.hidden = false;
  const pytania = $$<HTMLFieldSetElement>('[data-pytanie]', k);
  const wynik = k.querySelector<HTMLElement>('[data-kreator-wynik]')!;
  const numer = k.querySelector<HTMLElement>('[data-kreator-krok]');
  const pasek = k.querySelector<HTMLElement>('[data-kreator-pasek]');
  const wstecz = k.querySelector<HTMLButtonElement>('[data-kreator-wstecz]')!;
  const odp: Record<string, string> = {};
  let krok = 0;

  function polecany() {
    if (odp.zakres === 'duzo') return 'indywidualny';
    if (odp.narzedzia === 'tak' || odp.zakres === 'kilka') return 'firma';
    if (odp.produkt === 'tak') return 'sprzedaz';
    return 'start';
  }
  function pokaz(i: number, fokus = true) {
    krok = i;
    pytania.forEach((p, j) => (p.hidden = j !== i));
    wynik.hidden = i < pytania.length;
    wstecz.hidden = i === 0 || i >= pytania.length;
    if (numer) numer.textContent = String(Math.min(i + 1, pytania.length));
    if (pasek) pasek.style.transform = `scaleX(${Math.min(1, (i + 1) / pytania.length)})`;
    const cel = i < pytania.length ? pytania[i] : wynik;
    cel.classList.remove('wchodzi');
    void cel.offsetWidth;
    cel.classList.add('wchodzi');
    if (i >= pytania.length) {
      const id = polecany();
      $$('[data-wynik]', wynik).forEach((w) => (w.hidden = w.dataset.wynik !== id));
      if (fokus) wynik.focus({ preventScroll: true });
    } else if (fokus) {
      pytania[i].querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true });
    }
  }
  pytania.forEach((p, i) =>
    $$<HTMLButtonElement>('[data-odpowiedz]', p).forEach((b) =>
      b.addEventListener('click', () => {
        odp[p.dataset.pytanie!] = b.dataset.odpowiedz!;
        pokaz(i + 1);
      }),
    ),
  );
  wstecz.addEventListener('click', () => pokaz(Math.max(0, krok - 1)));
  $$('[data-kreator-od-nowa]', k).forEach((b) => b.addEventListener('click', () => pokaz(0)));
}

// --- Pasek zaufania: liczby „doliczają się” raz, przy pierwszym pojawieniu ----
function liczniki() {
  const pasek = document.querySelector<HTMLElement>('[data-liczniki]');
  if (!pasek || !ruchOk() || !('IntersectionObserver' in window)) return;
  const el = $$('[data-licz]', pasek);
  el.forEach((e) => (e.textContent = '0'));
  const io = new IntersectionObserver(([w]) => {
    if (!w.isIntersecting) return;
    io.disconnect();
    el.forEach((e, i) => window.setTimeout(() => animujLiczbe(e, 0, Number(e.dataset.licz), 900, String), i * 120));
  }, { threshold: 0.6 });
  io.observe(pasek);
}

// --- Audyt: po zaznaczeniu 2+ punktów pojawia się zachęta do mini-audytu ----
function audyt() {
  const lista = document.querySelector<HTMLElement>('[data-audyt-lista]');
  const zacheta = document.querySelector<HTMLElement>('[data-audyt-zacheta]');
  if (!lista || !zacheta) return;
  const ile = zacheta.querySelector<HTMLElement>('[data-audyt-ile]');
  const oferta = document.querySelector<HTMLElement>('#audyt [data-formularz-kontener]');
  let pokazana = false;
  lista.addEventListener('change', () => {
    const n = lista.querySelectorAll('input:checked').length;
    if (ile) ile.textContent = String(n);
    const pokaz = n >= 2;
    zacheta.hidden = !pokaz;
    if (pokaz && !pokazana) {
      zacheta.classList.add('wchodzi');
      oferta?.classList.remove('podswietl');
      void oferta?.offsetWidth;
      oferta?.classList.add('podswietl');
    }
    pokazana = pokaz;
  });
  zacheta.querySelector('[data-audyt-do-formularza]')?.addEventListener('click', (e) => {
    const pole = document.getElementById('au-link');
    if (!pole) return;
    e.preventDefault();
    pole.scrollIntoView({ behavior: ruchOk() ? 'smooth' : 'auto', block: 'center' });
    window.setTimeout(() => pole.focus({ preventScroll: true }), ruchOk() ? 500 : 0);
  });
}

// --- Odręczny podpis: rysuje się raz, gdy pojawi się na ekranie --------------
function podpis() {
  const p = document.querySelector<SVGElement>('[data-podpis]');
  if (!p) return;
  if (!('IntersectionObserver' in window)) { p.classList.add('rysuj'); return; }
  const io = new IntersectionObserver(([w]) => {
    if (w.isIntersecting) { p.classList.add('rysuj'); io.disconnect(); }
  }, { threshold: 0.8 });
  io.observe(p);
}

// --- Formularze (Web3Forms): walidacja, wysyłka, komunikaty ------------------
function sprawdzKontakt(input: HTMLInputElement) {
  // pole „Telefon lub e-mail”: poprawny e-mail albo min. 9 cyfr
  const v = input.value.trim();
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const telefon = v.replace(/\D/g, '').length >= 9 && /^[\d\s+()-]+$/.test(v);
  input.setCustomValidity(v && !email && !telefon ? 'Wpisz numer telefonu (min. 9 cyfr) albo adres e-mail.' : '');
}

function komunikatPola(pole: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) {
  const v = pole.validity;
  if (v.valueMissing) return pole.type === 'checkbox' ? 'Zaznacz zgodę, żebym mógł odpowiedzieć.' : 'To pole jest wymagane.';
  if (v.typeMismatch && pole.type === 'email') return 'Wpisz poprawny adres e-mail.';
  if (v.typeMismatch && pole.type === 'url') return 'Wpisz poprawny adres strony.';
  if (v.customError) return pole.validationMessage;
  return 'Sprawdź to pole.';
}

function pokazBledy(form: HTMLFormElement) {
  let pierwszy: HTMLElement | null = null;
  $$<HTMLInputElement>('input, select, textarea', form).forEach((pole) => {
    if (pole.type === 'hidden' || pole.name === 'botcheck') return;
    const blad = pole.id ? form.querySelector<HTMLElement>(`[data-blad-dla="${pole.id}"]`) : null;
    if (!pole.checkValidity()) {
      pole.setAttribute('aria-invalid', 'true');
      if (blad) blad.textContent = komunikatPola(pole);
      pierwszy ??= pole;
    } else {
      pole.removeAttribute('aria-invalid');
      if (blad) blad.textContent = '';
    }
  });
  return pierwszy as HTMLElement | null;
}

function formularze() {
  $$<HTMLFormElement>('form[data-formularz]').forEach((form) => {
    form.noValidate = true; // własne, czytelne komunikaty zamiast dymków przeglądarki
    const status = form.querySelector<HTMLElement>('[data-status]');
    const przycisk = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const klucz = form.dataset.klucz;
    const kontener = form.closest<HTMLElement>('[data-formularz-kontener]');
    const kontakt = form.querySelector<HTMLInputElement>('[data-kontakt]');
    let probowano = false;

    const pokazStatus = (typ: 'demo' | 'blad' | 'walidacja') => {
      if (!status) return;
      status.hidden = false;
      status.dataset.typ = typ === 'walidacja' ? 'blad' : typ;
      status.innerHTML =
        typ === 'walidacja' ? 'Uzupełnij zaznaczone pola i spróbuj jeszcze raz.' : (typ === 'demo' ? status.dataset.demo : status.dataset.blad) ?? '';
    };

    form.addEventListener('input', (e) => {
      const t = e.target as HTMLInputElement;
      if (t === kontakt) sprawdzKontakt(kontakt);
      if (probowano) pokazBledy(form);
    });
    kontakt?.addEventListener('blur', () => sprawdzKontakt(kontakt));

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      probowano = true;
      if (kontakt) sprawdzKontakt(kontakt);
      const pierwszy = pokazBledy(form);
      if (pierwszy) {
        pokazStatus('walidacja');
        pierwszy.focus();
        return;
      }
      if (status) status.hidden = true;
      if (!klucz) {
        pokazStatus('demo');
        return;
      }
      przycisk?.setAttribute('disabled', '');
      przycisk?.classList.add('wysylanie');
      try {
        const odp = await fetch(form.action, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form),
        });
        const dane = await odp.json().catch(() => ({}));
        if (!odp.ok || dane.success === false) throw new Error('blad');
        kontener?.classList.add('wyslano');
        kontener?.querySelector<HTMLElement>('[data-podziekowanie]')?.focus();
      } catch {
        pokazStatus('blad');
      } finally {
        przycisk?.removeAttribute('disabled');
        przycisk?.classList.remove('wysylanie');
      }
    });
  });
}

// --- Wybór pakietu z cennika → pole „Pakiet” w głównym formularzu ----------
function wyborPakietu() {
  const form = document.querySelector<HTMLFormElement>('form[data-formularz="kontakt"]');
  const pakiet = form?.querySelector<HTMLSelectElement>('select[name="pakiet"]');
  if (!form || !pakiet) return;

  function ustawPakiet(id: string | null) {
    if (!pakiet || !id) return;
    const opcja = Array.from(pakiet.options).find((o) => o.dataset.id === id);
    if (opcja) {
      pakiet.value = opcja.value;
      const pole = pakiet.closest('.pole');
      pole?.classList.remove('mignij');
      void (pole as HTMLElement | null)?.offsetWidth;
      pole?.classList.add('mignij');
    }
  }
  ustawPakiet(new URLSearchParams(location.search).get('pakiet'));
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-pakiet]');
    const cel = document.getElementById('kontakt');
    if (!a || !cel) return;
    e.preventDefault();
    ustawPakiet(a.dataset.pakiet ?? null);
    cel.scrollIntoView({ behavior: ruchOk() ? 'smooth' : 'auto' });
    history.replaceState(null, '', '#kontakt');
    window.setTimeout(() => form.querySelector<HTMLInputElement>('input[name="imie"]')?.focus({ preventScroll: true }), ruchOk() ? 700 : 0);
  });
}

naglowek();
menuMobilne();
podmenu();
pojawianie();
witryny();
magnes();
proces();
cennikOkres();
kreator();
liczniki();
audyt();
podpis();
formularze();
wyborPakietu();
