// ============================================================================
//  Lekkie efekty strony (bez bibliotek). Wszystko jest dodatkiem:
//  bez JS strona działa, a przy prefers-reduced-motion ruch jest wyłączony.
// ============================================================================

const ruchOk = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const precyzyjnyWskaznik = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T & Element>(sel)) as unknown as T[];

// --- Nagłówek: rozmycie tła po przewinięciu + pasek mobilny ----------------
function naglowek() {
  const h = document.querySelector<HTMLElement>('[data-naglowek]');
  const pasek = document.querySelector<HTMLElement>('[data-pasek-mobilny]');
  const kontakt = document.getElementById('kontakt');
  let kontaktWidoczny = false;
  if (kontakt && pasek) {
    new IntersectionObserver(([e]) => {
      kontaktWidoczny = e.isIntersecting;
      aktualizuj();
    }, { rootMargin: '0px 0px -30% 0px' }).observe(kontakt);
  }
  function aktualizuj() {
    const y = window.scrollY;
    h?.classList.toggle('przewiniety', y > 8);
    pasek?.classList.toggle('widoczny', y > window.innerHeight * 0.6 && !kontaktWidoczny);
  }
  aktualizuj();
  window.addEventListener('scroll', aktualizuj, { passive: true });

  // Zamknij menu mobilne po kliknięciu w link
  const menu = document.getElementById('menu-mobilne') as (HTMLElement & { hidePopover?: () => void }) | null;
  $$('[data-zamknij-menu]').forEach((a) =>
    a.addEventListener('click', () => {
      try { menu?.hidePopover?.(); } catch { /* menu już zamknięte */ }
    }),
  );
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
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  el.forEach((e) => io.observe(e));
}

// --- Mockupy: pokaz slajdów w hero, przewijanie na kartach -----------------
function mockupy() {
  $$('[data-mockup]').forEach((m) => {
    const tryb = m.dataset.mockup;
    const interwal = Number(m.dataset.interwal) || 6500;
    let widoczny = false;

    // Uruchamiamy animacje tylko, gdy mockup jest na ekranie (oszczędza baterię).
    new IntersectionObserver(([e]) => {
      widoczny = e.isIntersecting;
      m.classList.toggle('gra', widoczny);
      if (tryb === 'hero') widoczny ? start() : stop();
    }, { threshold: 0.15 }).observe(m);

    if (tryb !== 'hero') return;
    const liczba = new Set($$('[data-slajd]', m).map((s) => s.dataset.slajd)).size;
    if (liczba < 2) return;
    let biezacy = 0;
    let timer: number | undefined;

    function pokaz(i: number) {
      if (i === biezacy) return;
      $$('.slajd', m).forEach((s) => {
        s.classList.remove('wychodzi');
        if (s.dataset.slajd === String(biezacy)) {
          s.classList.replace('aktywny', 'wychodzi');
          window.setTimeout(() => s.classList.remove('wychodzi'), 950);
        }
        if (s.dataset.slajd === String(i)) {
          s.classList.add('aktywny');
          const img = s.querySelector('img');
          if (img) img.loading = 'eager';
        }
      });
      $$('.adres-tekst', m).forEach((s) => s.classList.toggle('aktywny', s.dataset.slajd === String(i)));
      $$<HTMLButtonElement>('.zakladka', m).forEach((b) => {
        const a = b.dataset.idz === String(i);
        b.classList.toggle('aktywny', a);
        b.setAttribute('aria-pressed', String(a));
      });
      biezacy = i;
    }
    function start() {
      stop();
      if (!ruchOk()) return;
      timer = window.setInterval(() => pokaz((biezacy + 1) % liczba), interwal);
    }
    function stop() { window.clearInterval(timer); }

    $$<HTMLButtonElement>('.zakladka', m).forEach((b) =>
      b.addEventListener('click', () => {
        pokaz(Number(b.dataset.idz));
        if (widoczny) start();
      }),
    );
    // Wstępnie doczytaj kolejne zrzuty, gdy przeglądarka ma wolną chwilę.
    const doczytaj = () => $$<HTMLImageElement>('.slajd img', m).forEach((img) => (img.loading = 'eager'));
    'requestIdleCallback' in window ? requestIdleCallback(doczytaj, { timeout: 4000 }) : setTimeout(doczytaj, 3000);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : widoczny && start()));
  });
}

// --- Przyciski „magnetyczne” -------------------------------------------------
function magnes() {
  if (!precyzyjnyWskaznik() || !ruchOk()) return;
  $$('[data-magnes]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.22;
      const y = (e.clientY - r.top - r.height / 2) * 0.3;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    });
    el.addEventListener('pointerleave', () => (el.style.transform = ''));
  });
}

// --- Przechylenie 3D kart realizacji za kursorem (tylko komputer) ---------
function przechylenie() {
  if (!precyzyjnyWskaznik() || !ruchOk()) return;
  $$('[data-tilt]').forEach((el) => {
    let raf = 0;
    el.addEventListener('pointermove', (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--rx', `${(-py * 4).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${(px * 5).toFixed(2)}deg`);
        el.style.setProperty('--mx', `${((px + 0.5) * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${((py + 0.5) * 100).toFixed(1)}%`);
      });
    });
    el.addEventListener('pointerleave', () => {
      cancelAnimationFrame(raf);
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });
}

// --- „Jak pracuję”: linia postępu i podświetlanie kroków ------------------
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

// --- Formularz: wybór pakietu z cennika + wysyłka ---------------------------
function formularz() {
  const form = document.querySelector<HTMLFormElement>('[data-formularz]');
  if (!form) return;
  const pakiet = form.querySelector<HTMLSelectElement>('select[name="pakiet"]');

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

  const status = form.querySelector<HTMLElement>('[data-status]');
  const przycisk = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const klucz = form.dataset.klucz;
  const kontener = form.closest<HTMLElement>('[data-formularz-kontener]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (!klucz) {
      if (status) {
        status.hidden = false;
        status.dataset.typ = 'demo';
        status.innerHTML = status.dataset.demo ?? '';
      }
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
      if (status) {
        status.hidden = false;
        status.dataset.typ = 'blad';
        status.innerHTML = status.dataset.blad ?? '';
      }
    } finally {
      przycisk?.removeAttribute('disabled');
      przycisk?.classList.remove('wysylanie');
    }
  });
}

naglowek();
pojawianie();
mockupy();
magnes();
przechylenie();
proces();
formularz();
