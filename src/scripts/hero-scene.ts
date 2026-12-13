// ============================================================================
//  Scena hero „Żywa witryna” – własny shader WebGL, bez bibliotek.
//  Granatowe tło, kilka miękkich, płynnych kształtów (metaballe + szum) w niebieskim
//  marki i jeden morelowy akcent – jak światło za szybą witryny wieczorem.
//  Kursor działa jak dłoń na szkle: kształty lekko uciekają i rozlewają się wokół niego,
//  z miękkim opóźnieniem. Na telefonie kształty płyną same (dotyk działa opcjonalnie).
//
//  Wydajność: rysujemy w obniżonej rozdzielczości, tylko gdy hero jest na ekranie
//  i karta jest aktywna. Jeśli przez pierwsze 2 s jest za mało klatek albo brak WebGL –
//  canvas znika i zostaje statyczny gradient (fallback w CSS).
// ============================================================================

const VERT = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMysz;     // położenie kursora (0..1, y w górę), wygładzone
uniform float uMoc;     // 0..1 – jak mocno kursor działa (zanika, gdy kursor wyjdzie)
uniform vec4 uTekst;    // prostokąt z tekstem (x0, y0, x1, y1 w 0..1) – tam przygaszamy światło
uniform float uPion;    // 1 = ekran pionowy (telefon)

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float szum(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) { return szum(p) * 0.62 + szum(p * 2.03 + 3.7) * 0.38; }

// kształt: wkład do pola metaballi
float kula(vec2 q, vec2 c, float r) {
  vec2 d = q - c;
  return (r * r) / (dot(d, d) + 0.0025);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float asp = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * asp, uv.y);
  float t = uTime;

  // płynne „rozlewanie się” – zawirowanie przestrzeni szumem
  vec2 w = vec2(fbm(p * 1.25 + vec2(t * 0.05, -t * 0.04)), fbm(p * 1.25 + vec2(-t * 0.04, t * 0.05) + 5.2)) - 0.5;
  vec2 q = p + w * 0.38;

  // dłoń na szkle: kształty uciekają od kursora i rozlewają się wokół
  vec2 m = vec2(uMysz.x * asp, uMysz.y);
  vec2 dm = q - m;
  float wplyw = uMoc * exp(-dot(dm, dm) / 0.05);
  q += dm * wplyw * 1.3; // gładkie odepchnięcie, zero w samym punkcie dotyku (bez „szpica”)

  // pozycje kształtów (na telefonie: górny prawy róg i dół pod napisem – tekst zajmuje środek)
  float px = mix(asp, asp * 1.05, uPion);
  float rs = mix(1.0, 1.35, uPion);
  vec2 c1 = vec2(px * mix(0.72, 0.92, uPion) + 0.10 * sin(t * 0.31), mix(0.62, 0.90, uPion) + 0.08 * cos(t * 0.23));
  vec2 c2 = vec2(px * mix(0.88, 0.80, uPion) + 0.07 * cos(t * 0.27), mix(0.30, 0.10, uPion) + 0.09 * sin(t * 0.19));
  vec2 c3 = vec2(px * 0.52 + 0.12 * sin(t * 0.17 + 1.0), mix(0.12, 0.02, uPion) + 0.06 * sin(t * 0.29));
  vec2 c4 = vec2(px * mix(0.86, 1.02, uPion) + 0.06 * sin(t * 0.22 + 2.0), mix(0.74, 0.70, uPion) + 0.07 * cos(t * 0.16));
  vec2 c5 = vec2(px * mix(0.30, 0.15, uPion) + 0.14 * sin(t * 0.13 + 4.0), mix(-0.06, 0.0, uPion) + 0.05 * cos(t * 0.21));

  float k1 = kula(q, c1, 0.19 * rs);
  float k2 = kula(q, c2, 0.14 * rs);
  float k3 = kula(q, c3, 0.13 * rs);
  float k4 = kula(q, c4, 0.085 * rs);
  float k5 = kula(q, c5, 0.15 * rs);
  float pole = k1 + k2 + k3 + k4 + k5;

  vec3 niebieski = vec3(0.169, 0.247, 0.878);   // #2b3fe0
  vec3 jasny     = vec3(0.36, 0.43, 1.0);       // jaśniejszy niebieski
  vec3 indygo    = vec3(0.22, 0.20, 0.72);
  vec3 morela    = vec3(0.941, 0.647, 0.420);   // #f0a56b – jeden ciepły akcent
  vec3 kolor = (k1 * niebieski + k2 * jasny + k3 * indygo + k4 * morela + k5 * niebieski) / pole;

  vec3 granat = vec3(0.043, 0.071, 0.2);        // #0b1233
  float ksztalt = smoothstep(0.85, 1.35, pole);  // miękka krawędź metaballi
  float poswiata = smoothstep(0.15, 0.9, pole) * 0.22;
  float swiatlo = ksztalt * 0.82 + poswiata;
  // jaśniejszy „rdzeń” kształtu – jak lampa za matową szybą
  kolor += vec3(0.10, 0.10, 0.14) * smoothstep(1.6, 3.5, pole);

  // pod tekstem światło przygaszone (czytelność, kontrast)
  vec2 r0 = uTekst.xy - 0.04, r1 = uTekst.zw + 0.04;
  vec2 dd = max(max(r0 - uv, uv - r1), 0.0);
  float wTekscie = 1.0 - smoothstep(0.0, 0.12, length(dd));
  swiatlo *= mix(1.0, 0.42, wTekscie);

  vec3 c = mix(granat, kolor, clamp(swiatlo, 0.0, 0.92));

  // szkło: delikatny, ukośny refleks i miękkie światło pod „dłonią”
  float refleks = smoothstep(0.42, 0.5, fract(uv.x * 0.55 + uv.y * 0.28 + 0.12)) * (1.0 - smoothstep(0.5, 0.56, fract(uv.x * 0.55 + uv.y * 0.28 + 0.12)));
  c += vec3(0.7, 0.75, 1.0) * refleks * 0.028;
  c += vec3(0.55, 0.62, 1.0) * wplyw * 0.07;

  // winieta + ziarno
  vec2 v = uv - 0.5;
  c *= 1.0 - dot(v, v) * 0.55;
  c += (hash(gl_FragCoord.xy + fract(t * 7.0) * 91.0) - 0.5) * 0.03;

  // sam dół – gładko w kolor granatu (pod falisty brzeg markizy)
  c = mix(c, granat, smoothstep(0.035, 0.0, uv.y));

  gl_FragColor = vec4(c, 1.0);
}
`;

function shader(gl: WebGLRenderingContext, typ: number, zrodlo: string) {
  const s = gl.createShader(typ)!;
  gl.shaderSource(s, zrodlo);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
  return s;
}

export function uruchomScene(sekcja: HTMLElement) {
  const canvas = sekcja.querySelector<HTMLCanvasElement>('[data-scena-canvas]');
  const tekst = sekcja.querySelector<HTMLElement>('[data-scena-tekst]');
  if (!canvas) return;
  const wylacz = () => {
    sekcja.classList.remove('scena-gotowa');
    sekcja.classList.add('scena-statyczna');
    window.setTimeout(() => canvas.remove(), 1000);
  };

  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, depth: false, powerPreference: 'low-power' });
  if (!gl) return wylacz();

  let prog: WebGLProgram;
  try {
    prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
  } catch {
    return wylacz();
  }
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const uRes = u('uRes'), uTime = u('uTime'), uMysz = u('uMysz'), uMoc = u('uMoc'), uTekst = u('uTekst'), uPion = u('uPion');

  // --- rozmiar: obniżona rozdzielczość (ok. 0,6 × gęstości ekranu) -------------
  let szer = 1, wys = 1;
  function rozmiar() {
    const r = sekcja.getBoundingClientRect();
    const skala = Math.min(window.devicePixelRatio || 1, 2) * 0.6;
    szer = Math.max(1, Math.round(r.width * skala));
    wys = Math.max(1, Math.round(r.height * skala));
    canvas!.width = szer;
    canvas!.height = wys;
    gl!.viewport(0, 0, szer, wys);
    gl!.uniform2f(uRes, szer, wys);
    gl!.uniform1f(uPion, r.width < r.height ? 1 : 0);
    if (tekst) {
      // prostokąt zajęty przez tekst (0..1, y w górę) – tam przygaszamy światło
      let x0 = Infinity, x1 = 0;
      Array.from(tekst.children).forEach((d) => {
        const b = d.getBoundingClientRect();
        x0 = Math.min(x0, b.left);
        x1 = Math.max(x1, b.right);
      });
      const t = tekst.getBoundingClientRect();
      gl!.uniform4f(uTekst, (x0 - r.left) / r.width, 1 - (t.bottom - r.top) / r.height, (x1 - r.left) / r.width, 1 - (t.top - r.top) / r.height);
    }
  }
  rozmiar();
  new ResizeObserver(rozmiar).observe(sekcja);

  // --- kursor / dotyk: miękkie opóźnienie (lerp) ------------------------------
  const cel = { x: 0.7, y: 0.5, moc: 0 };
  const mysz = { x: 0.7, y: 0.5, moc: 0 };
  const ustaw = (e: PointerEvent) => {
    const r = sekcja.getBoundingClientRect();
    cel.x = (e.clientX - r.left) / r.width;
    cel.y = 1 - (e.clientY - r.top) / r.height;
    cel.moc = 1;
  };
  sekcja.addEventListener('pointermove', ustaw, { passive: true });
  sekcja.addEventListener('pointerdown', ustaw, { passive: true });
  sekcja.addEventListener('pointerleave', () => (cel.moc = 0));
  sekcja.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') cel.moc = 0; });
  sekcja.addEventListener('pointercancel', () => (cel.moc = 0));

  // --- pętla: tylko gdy hero widoczne i karta aktywna --------------------------
  let widoczna = true;
  let raf = 0;
  let ostatni = 0;
  let czas = 0;
  let klatki = 0;
  let pomiarOd = 0;
  let sprawdzone = false;

  function klatka(teraz: number) {
    raf = 0;
    const dt = ostatni ? Math.min(0.05, (teraz - ostatni) / 1000) : 0.016;
    ostatni = teraz;
    czas += dt;
    const k = 1 - Math.pow(0.0025, dt); // wygładzenie niezależne od liczby klatek
    mysz.x += (cel.x - mysz.x) * k;
    mysz.y += (cel.y - mysz.y) * k;
    mysz.moc += (cel.moc - mysz.moc) * (1 - Math.pow(0.02, dt));
    gl!.uniform1f(uTime, czas + 20);
    gl!.uniform2f(uMysz, mysz.x, mysz.y);
    gl!.uniform1f(uMoc, mysz.moc);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);

    if (klatki === 0) {
      pomiarOd = teraz;
      sekcja.classList.add('scena-gotowa');
    }
    klatki++;
    // słabe urządzenie: mniej niż ok. 24 klatki/s przez pierwsze 2 s → statyczny fallback
    if (!sprawdzone && teraz - pomiarOd > 2000) {
      sprawdzone = true;
      const fps = (klatki - 1) / ((teraz - pomiarOd) / 1000);
      sekcja.dataset.fps = fps.toFixed(0);
      if (fps < 24 && !/[?&]scena=wymus/.test(location.search)) return wylacz();
    }
    zaplanuj();
  }
  function zaplanuj() {
    if (!raf && widoczna && !document.hidden) raf = requestAnimationFrame(klatka);
  }
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
    ostatni = 0;
  }

  new IntersectionObserver(([w]) => {
    widoczna = w.isIntersecting;
    widoczna ? zaplanuj() : stop();
  }).observe(sekcja);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else {
      // po powrocie do karty nie liczymy przerwy do pomiaru wydajności
      if (!sprawdzone) { klatki = 0; }
      zaplanuj();
    }
  });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); stop(); wylacz(); });
  zaplanuj();
}
