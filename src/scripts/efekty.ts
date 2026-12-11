// ============================================================================
//  Lekkie efekty i interakcje strony (bez bibliotek). Wszystko jest dodatkiem:
//  bez JS strona działa, a przy prefers-reduced-motion ruch jest wyłączony.
// ============================================================================

const ruchOk = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

// --- Witryny: zrzut przewija się powoli tylko wtedy, gdy jest na ekranie ----
function witryny() {
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(
    (wpisy) => wpisy.forEach((w) => w.target.classList.toggle('gra', w.isIntersecting)),
    { threshold: 0.25 },
  );
  $$('[data-witryna]').forEach((w) => io.observe(w));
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
  $$<HTMLAnchorElement>('[data-pakiet]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const cel = document.getElementById('kontakt');
      if (!cel) return;
      e.preventDefault();
      ustawPakiet(a.dataset.pakiet ?? null);
      cel.scrollIntoView({ behavior: ruchOk() ? 'smooth' : 'auto' });
      history.replaceState(null, '', '#kontakt');
      window.setTimeout(() => form.querySelector<HTMLInputElement>('input[name="imie"]')?.focus({ preventScroll: true }), ruchOk() ? 700 : 0);
    }),
  );
}

naglowek();
menuMobilne();
podmenu();
pojawianie();
witryny();
formularze();
wyborPakietu();
