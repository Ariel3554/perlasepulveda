(() => {
  const S = window.SITE, main = document.getElementById('main');
  /* ───── taal: altijd Spaans, tenzij de bezoeker zelf een andere taal koos ───── */
  const TALEN = window.TALEN;
  let L = 'es';
  try { L = localStorage.getItem('taal') || ''; } catch (e) { L = ''; }
  if (!TALEN[L]) L = 'es';
  let T = TALEN[L];
  const sub = g => L === 'es' ? '' : g.titel[1];            // ondertitel bij een gedicht
  const noot = g => L === 'nl' ? g.noot : T.noot[g.slug];
  const hfd = d => T.hoofdstuk[d] || d;
  const werkTitel = t => t.titel.replace(/^Tekening /, T.tekening).replace(/^Werk in kleur /, T.kleurwerk);
  const metNL = () => L !== 'es';
  const SPRIG = '<svg viewBox="0 0 200 240" aria-hidden="true"><path d="M100 220c0-60-8-90-30-120M100 220c0-70 12-100 40-135M70 100c-22-6-34-26-30-48 20 2 36 18 30 48zM140 85c4-24 22-38 44-38-2 24-18 40-44 38zM100 150c-14-10-34-10-46 0M100 170c12-12 30-14 44-6M96 60c-8-18-2-36 12-46 10 16 6 34-12 46z"/></svg>';

  // klein hulpje om elementen te maken; tekst wordt altijd veilig als tekst gezet
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid);
    return el;
  }
  const label = t => h('span', { class: 'label' }, t);
  function plate(src, alt, empty, cls) {
    const p = h('div', { class: 'plate ' + (cls || '') });
    if (src) { const img = h('img', { src, alt: alt || '', loading: 'lazy' }); p.append(img); if (/\.webp$/.test(src)) p.classList.add('lijn'); leven(p, img, src); }
    else { p.innerHTML = SPRIG; p.append(label(empty || '')); }
    return p;
  }
  /* ───── levende tekeningen: bij hoveren (of tikken) beweegt de tekening ───── */
  const LEVEND = window.LEVEND || {}, stil = matchMedia('(prefers-reduced-motion: reduce)').matches, tik = matchMedia('(hover: none)');
  function leven(box, img, src) {
    const m = /tekeningen\/tek-(\d+)\.webp$/.exec(src || ''), d = m && LEVEND[+m[1]];
    if (!d || stil) return;
    const [fam, fx, fy, fw, fh] = d;
    let laag, v;
    box.classList.add('leeft');
    const aan = () => {
      if (!img.naturalWidth) return;
      // waar staat de tekening echt (object-fit: contain), gemeten binnen het vak
      const b = box.getBoundingClientRect(), r = img.getBoundingClientRect(), k = Math.min(r.width / img.naturalWidth, r.height / img.naturalHeight);
      const w = img.naturalWidth * k, hh = img.naturalHeight * k;
      if (!laag) {
        v = h('video', { muted: true, loop: true, playsinline: true, preload: 'auto', 'aria-hidden': 'true' });
        v.muted = true; v.src = 'media/levend/tek-' + m[1] + '.mp4';
        Object.assign(v.style, { width: 100 / fw + '%', height: 100 / fh + '%', left: -fx / fw * 100 + '%', top: -fy / fh * 100 + '%' });
        laag = h('span', { class: 'leef', 'aria-hidden': 'true' }, v);
        box.append(laag);
      }
      Object.assign(laag.style, { left: r.left - b.left + (r.width - w) / 2 + 'px', top: r.top - b.top + (r.height - hh) / 2 + 'px', width: w + 'px', height: hh + 'px' });
      v.currentTime = 0; const p = v.play(); p && p.catch(() => {});
      box.classList.add('aan');
    };
    const uit = () => { box.classList.remove('aan'); if (v) setTimeout(() => !box.classList.contains('aan') && v.pause(), 450); };
    box.addEventListener('mouseenter', () => !tik.matches && aan());
    box.addEventListener('mouseleave', uit);
    // op de telefoon: in de galerij opent een tik de grote weergave, elders zet een tik de beweging aan of uit
    box.addEventListener('click', e => { if (!tik.matches || box.closest('.gallery, a')) return; e.preventDefault(); e.stopPropagation(); box.classList.contains('aan') ? uit() : aan(); });
  }
  const head = (kicker, title, sub) => h('div', { class: 'pagehead' }, kicker && label(kicker), h('h1', {}, title), sub && h('p', {}, sub));
  const cursief = s => s.split('*').map((d, i) => i % 2 ? h('i', {}, d) : d); // *titel* wordt cursief
  const poemBySlug = s => S.gedichten.find(g => g.slug === s);
  // kamers die nog leeg zijn (voordrachten, films) verschijnen vanzelf zodra er materiaal is ingevuld
  const heeftVoordracht = S.voordrachten.some(v => v.src || v.youtube), heeftFilm = S.gedichten.some(g => g.film);

  /* ───── pagina's ───── */
  function home() {
    const m = S.motto, mg = poemBySlug(m.slug);
    // gedicht van de dag: elke dag een ander, voor iedereen hetzelfde
    const dag = Math.floor(Date.now() / 864e5), keuze = S.gedichten.filter(g => g.slug !== m.slug && g.o);
    const vg = keuze[dag % keuze.length];
    const strofe = t => (t || '').trim().split(/\n\s*\n/)[0].split('\n').slice(0, 7).join('\n');
    // een strook tekeningen die ook per dag verschuift
    const n = S.tekeningen.length, strook = Array.from({ length: Math.min(6, n) }, (_, i) => S.tekeningen[(dag * 5 + i * 7) % n]);
    const pollen = Array.from({ length: 18 }, (_, i) => h('span', { style:
      `left:${(i * 37 + 11) % 100}%;top:${(i * 53 + 7) % 100}%;--d:${14 + (i * 7) % 13}s;--w:${-((i * 3) % 14)}s;--s:${3 + (i % 4) * 2}px` }));
    return h('div', {},
      h('section', { class: 'hero polen' },
        h('div', { class: 'pollen', 'aria-hidden': 'true' }, pollen),
        h('h1', { class: 'sr' }, S.naam),
        h('figure', { class: 'motto' },
          h('blockquote', { class: 'serif', lang: 'es' }, m.o.split(' / ').map((r, i) => h('span', { style: `--i:${i}` }, r))),
          metNL() && h('p', { class: 'serif vert', lang: 'nl' }, m.nl.split(' / ').join(' / ')),
          h('figcaption', {}, h('a', { href: '#/gedicht/' + m.slug }, T.uit, h('i', {}, mg.titel[0])),
            T.mottoCredit && h('span', {}, T.mottoCredit))),
        h('div', { class: 'heroart' }, plate('media/tekeningen/tek-28.webp', T.tekeningVan + S.naam)),
        h('div', { class: 'herofoot' }, h('p', { class: 'serif' }, T.ondertitel), h('a', { class: 'btn', href: '#/gedichten' }, T.lees))),
      vg && h('section', { class: 'vandaag' + (vg.tekening ? '' : ' zonder') },
        h('div', {}, label(T.vandaag), h('h2', { class: 'serif' }, vg.titel[0]), sub(vg) && h('p', { class: 'serif sub' }, sub(vg)),
          h('a', { class: 'btn licht', href: '#/gedicht/' + vg.slug }, T.heleGedicht)),
        h('div', { class: 'strofen' },
          h('p', { class: 'serif', lang: 'es' }, strofe(vg.o)),
          metNL() && vg.nl && h('p', { class: 'serif nl', lang: 'nl' }, strofe(vg.nl))),
        vg.tekening && h('div', { class: 'vtek' }, plate(vg.tekening, ''))),
      h('section', { class: 'strook' },
        h('div', { class: 'strookhead' }, h('h2', { class: 'serif' }, T.beeldend), h('a', { href: '#/tekeningen' }, T.alleWerk)),
        h('div', { class: 'strookrij' }, strook.map(t => h('a', { href: '#/tekeningen', 'aria-label': T.beeldend }, plate(t.src, T.tekeningVan + S.naam))))),
      h('section', { class: 'rooms' },
        room('a', null, T.gedichten, T.gedichtenKamer(S.gedichten.length), '#/gedichten'),
        room('b', null, T.verhaal, T.verhaalKamer, '#/verhaal'),
        room('c', null, T.beeldend, T.beeldendKamer(S.schilderijen.length, S.tekeningen.length), '#/tekeningen'),
        heeftVoordracht && room('d', T.podium, T.voordrachten, T.voordrachtenSub, '#/voordrachten'),
        heeftFilm && room('e', T.droom, T.verbeeld, T.verbeeldKamer, '#/verbeeld')));
  }
  const room = (c, k, t, p, href) => h('a', { class: 'room ' + c, href }, k && label(k), h('div', {}, h('h3', {}, t), h('p', {}, p)));

  const regel = (g, nr, href) => h('a', { href },
    label(String(nr).padStart(2, '0')),
    h('span', { class: 't' }, g.titel[0]),
    h('span', { class: 'n' }, sub(g)),
    h('span', { class: 'marks' }, g.verhaal && h('span', { class: 'mark' }, T.mVerhaal), g.audio && h('span', { class: 'mark' }, T.mStem), g.film && h('span', { class: 'mark' }, T.mFilm)));

  /* een gedrukt boek, in zijn eigen volgorde; de gedichten onthouden dat je uit het boek komt */
  const boekBySlug = s => S.boeken.find(b => b.slug === s);
  const boekSub = b => L === 'nl' ? b.titel[1] : (T.boekTitel || {})[b.slug] || '';
  function boek(slug) {
    const b = boekBySlug(slug);
    if (!b) return gedichten();
    return h('div', { class: 'page' },
      h('a', { class: 'label', href: '#/gedichten' }, T.terug),
      head(T.boek, b.titel[0], [boekSub(b), T.boekSub(b.gedichten.length)].filter(Boolean).join('. ')),
      h('div', { class: 'index' }, b.gedichten.map((s, i) => regel(poemBySlug(s), i + 1, '#/gedicht/' + s + '/' + b.slug))),
      h('p', { class: 'credit' }, T.vertalingUit));
  }

  function gedichten() {
    return h('div', { class: 'page' },
      head(null, T.gedichten),
      h('p', { class: 'vertaler' }, T.vertalerBlok),
      T.context && h('p', { class: 'contextlijst' }, T.context.lijst),
      S.boeken.map(b => h('a', { class: 'boekkaart', href: '#/boek/' + b.slug },
        label(T.boek), h('b', { class: 'serif' }, b.titel[0]), boekSub(b) && h('i', { class: 'serif' }, boekSub(b)), h('span', {}, T.boekOpen + ' →'))),
      S.hoofdstukken.map(d => {
        const lijst = S.gedichten.filter(g => g.deel === d);
        return lijst.length && h('section', { class: 'deel' }, h('h2', {}, hfd(d)),
          h('div', { class: 'index' }, lijst.map(g =>
            regel(g, S.gedichten.indexOf(g) + 1, '#/gedicht/' + g.slug))));
      }),
      h('p', { class: 'credit' }, T.vertalingUit));
  }

  function gedicht(slug, uitBoek) {
    const g = poemBySlug(slug);
    if (!g) return h('div', { class: 'page' }, head(T.nietGevonden, T.bestaatNiet), h('a', { class: 'btn', href: '#/gedichten' }, T.alle));
    const b = boekBySlug(uitBoek), inBoek = b && b.gedichten.includes(slug) ? b : null;
    const reeks = inBoek ? inBoek.gedichten.map(poemBySlug) : S.gedichten, staart = inBoek ? '/' + inBoek.slug : '';
    const i = reeks.indexOf(g), prev = reeks[i - 1], next = reeks[i + 1], eigenBoek = S.boeken.find(b => b.gedichten.includes(slug));
    const herkomst = label([g.bundel && T.bundel(g.bundel), g.jaar].filter(Boolean).join(' · '));
    const body = h('div', {});
    const tabs = { lezen: T.tLezen, ...(g.verhaal ? { verhaal: T.tErachter } : {}), ...(g.audio ? { luisteren: T.tLuisteren } : {}), ...(g.handschrift ? { handschrift: T.tHandschrift } : {}) };
    const pills = {};
    const show = key => {
      for (const k in pills) pills[k].classList.toggle('on', k === key), pills[k].setAttribute('aria-pressed', k === key);
      body.replaceChildren(key === 'lezen' ? lezen(g) : key === 'verhaal' ? erachter(g) : key === 'luisteren' ? luisteren(g) : handschrift(g));
    };
    // de balk verschijnt alleen als er iets te kiezen valt (verhaal, stem, handschrift of film)
    const layerBar = (Object.keys(tabs).length > 1 || g.film) && h('div', { class: 'layers' },
      Object.entries(tabs).map(([k, t]) => pills[k] = h('button', { class: 'pill', onclick: () => show(k) }, t)),
      g.film && h('button', { class: 'pill night', onclick: () => film(g) }, T.tFilm));
    show('lezen');
    return h('div', { class: 'page' },
      h('div', { class: 'poemhead' },
        h('div', {}, h('a', { class: 'label', href: inBoek ? '#/boek/' + inBoek.slug : '#/gedichten' }, inBoek ? T.boekTerug : T.terug),
          h('h1', {}, g.titel[0], sub(g) && h('small', {}, sub(g)))),
        eigenBoek ? h('a', { class: 'herkomst', href: '#/boek/' + eigenBoek.slug, title: T.naarBoek }, herkomst) : herkomst),
      layerBar, body,
      noot(g) && h('p', { class: 'credit' }, noot(g)),
      h('p', { class: 'credit' }, T.vertaling),
      h('nav', { class: 'pn', 'aria-label': T.pnAria },
        prev && h('a', { href: '#/gedicht/' + prev.slug + staart }, label(T.vorige), h('b', {}, prev.titel[0])),
        next && h('a', { href: '#/gedicht/' + next.slug + staart }, label(T.volgende), h('b', {}, next.titel[0]))));
  }
  function lezen(g) {
    const kolom = h('div', {});
    const bouw = view => {
      const naam2 = T.nederlands;
      const verse = h('div', { class: 'verse', 'data-view': view },
        h('div', { class: 'heads' }, h('span', { class: 'o' }, label(T.spaans)), h('span', { class: 'nl' }, label(naam2))),
        g.strofen.map((st, i) => h('div', { class: 'stanza' }, st.map(([o, nl], j) =>
          h('div', { class: 'row' }, h('span', { class: 'o', lang: 'es' }, o), h('span', { class: 'nl', lang: 'nl' }, nl))))));
      const btns = [['beide', T.naast], ['o', T.spaans], ['nl', naam2]].map(([v, t]) =>
        h('button', { class: 'pill quiet' + (v === view ? ' on' : ''), onclick: e => {
          toon(verse); verse.dataset.view = v; btns.forEach(b => b.classList.toggle('on', b === e.currentTarget));
        } }, t));
      const vak = h('div', {}, verse), toon = el => vak.replaceChildren(el);
      if (T.context && (window.SITE_EN || {})[g.slug]) btns.push(h('button', { class: 'pill quiet context', onclick: e => {
        toon(contextTekst(g)); btns.forEach(b => b.classList.toggle('on', b === e.currentTarget));
      } }, T.context.knop));
      kolom.replaceChildren(h('div', { class: 'views' }, btns), vak);
    };
    bouw(T.standaardWeergave);
    return h('div', { class: 'poemgrid' }, kolom,
      g.tekening && h('aside', { class: 'aside' }, plate(g.tekening, T.tekeningVan + S.naam)));
  }
  /* Engels alleen als leeshulp: nooit zonder waarschuwing, en vormgegeven als toelichting, niet als gedicht */
  function contextTekst(g) {
    const C = T.context, en = window.SITE_EN[g.slug].trim().split(/\n\s*\n/).map(s => s.split('\n').map(r => r.trim().replace(/^~$/, '')));
    return h('div', { class: 'contexttekst' },
      h('div', { class: 'waarschuwing', role: 'note' }, h('strong', {}, C.kop), h('p', {}, C.uitleg)),
      h('div', { class: 'crij kop' }, h('span', {}, label(T.spaans)), h('span', {}, label(C.kolom))),
      g.strofen.map((st, i) => h('div', { class: 'cstrofe' }, st.map(([o], j) =>
        h('div', { class: 'crij' }, h('span', { class: 'co', lang: 'es' }, o), h('span', { class: 'cen', lang: 'en' }, (en[i] || [])[j] || ''))))),
      h('p', { class: 'cslot' }, C.slot));
  }
  function erachter(g) {
    const tweede = L === 'es' ? '' : g.verhaal[1];
    return h('div', { class: 'panel erachter' }, label(T.zijVertelt),
      h('p', { class: 'serif', lang: 'es' }, g.verhaal[0]), tweede && h('p', { class: 'nl', lang: 'nl' }, tweede));
  }
  function luisteren(g) {
    return h('div', { class: 'panel' },
      g.audio ? h('audio', { controls: true, src: g.audio, preload: 'metadata' })
              : h('p', { class: 'hint' }, T.stemVolgt),
      g.audio && h('p', { class: 'hint' }, T.zijLeest));
  }
  function handschrift(g) {
    return h('div', { class: 'panel' }, plate(g.handschrift, T.handVan + g.titel[0], T.scan),
      h('p', { class: 'hint' }, T.handHint));
  }

  function verhaal() {
    return h('div', { class: 'page' }, head(null, T.verhaal),
      h('div', { class: 'bio' },
        S.portret && h('figure', { class: 'portret' },
          h('div', { class: 'portret-foto', onclick: e => matchMedia('(hover: none)').matches && e.currentTarget.classList.toggle('kleur') },
            h('img', { src: S.portret, alt: T.portretVan + S.naam, width: 1080, height: 1443 }),
            S.portretKleur && h('img', { src: S.portretKleur, alt: '', 'aria-hidden': 'true', width: 1080, height: 1443 })),
          h('figcaption', { class: 'hint' }, cursief(T.portretBij))),
        h('p', {}, cursief(T.biografie))));
  }


  function tekeningen() {
    const ratios = ['4/5', '1/1', '3/4', '5/4', '4/5', '2/3'];
    const zaal = (lijst, cls, cap) => h('div', { class: 'gallery ' + cls }, lijst.map(t =>
      h('button', { onclick: () => lightbox(t), 'aria-label': T.bekijk + werkTitel(t) }, plate(t.src, werkTitel(t)), cap && h('span', { class: 'cap' }, t.titel))));
    return h('div', { class: 'page' }, head(null, T.beeldend, T.klik),
      h('section', { class: 'deel' }, h('h2', {}, T.schilderijen), zaal(S.schilderijen, 'schilderijen', true)),
      h('section', { class: 'deel' }, h('h2', {}, T.tekeningen),
        h('p', { class: 'hint' }, T.lijnHint),
        h('p', { class: 'hint ai' }, T.levendAI),
        zaal(S.tekeningen, 'lijnen', false)));
  }
  function groot(t) {
    const img = h('img', { src: t.src, alt: werkTitel(t) }), box = h('div', { class: 'groot' }, img);
    leven(box, img, t.src);
    if (box.classList.contains('leeft')) box.append(h('p', { class: 'tikhint' }, tik.matches ? T.tikLeven : T.muisLeven));
    return box;
  }
  function lightbox(t) {
    const lb = document.getElementById('lightbox'), close = () => { lb.hidden = true; lb.replaceChildren(); };
    lb.replaceChildren(h('button', { class: 'x', onclick: close }, T.sluiten),
      h('figure', {}, t.src ? groot(t) : plate('', ''),
        h('figcaption', {}, t.lijn ? '' : [t.titel, t.techniek, t.jaar].filter(Boolean).join(' — '))));
    lb.onclick = e => { if (e.target === lb) close(); };
    lb.hidden = false; lb.querySelector('.x').focus();
  }

  function voordrachten() {
    return h('div', { class: 'page' }, head(T.podium, T.voordrachten, T.voordrachtenSub),
      h('div', { class: 'videos' }, S.voordrachten.filter(v => v.src || v.youtube).map(v => h('div', {},
        h('div', { class: 'frame' },
          v.youtube ? h('iframe', { src: 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.youtube), title: v.titel, allowfullscreen: true, loading: 'lazy' })
          : v.src ? h('video', { src: v.src, poster: v.poster || null, controls: true, preload: 'metadata' })
          : h('div', { class: 'empty' })),
        h('h3', {}, v.titel), label(v.plaats)))));
  }

  function verbeeld() {
    return h('div', { class: 'page nightpage' }, head(T.droom, T.verbeeld, T.verbeeldSub),
      h('div', { class: 'reel' }, S.gedichten.filter(g => g.film).map((g, i) =>
        h('button', { class: 'g' + (i % 4), onclick: () => film(g) }, h('span', {}, T.mFilm), h('b', {}, g.titel[0])))));
  }

  /* ───── filmmodus: het gedicht regel voor regel over beeld ───── */
  let filmRun = 0, lastFocus = null;
  const F = { box: document.getElementById('film'), video: document.getElementById('filmvideo'), lines: document.getElementById('filmlines') };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function film(g) {
    const run = ++filmRun, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    lastFocus = document.activeElement;
    F.box.classList.toggle('hasvideo', !!g.film);
    if (g.film) { F.video.src = g.film; F.video.play().catch(() => {}); } else F.video.removeAttribute('src');
    document.getElementById('filmtitle').textContent = [g.titel[0], sub(g)].filter(Boolean).join(' — ');
    document.getElementById('filmnote').textContent = g.film ? T.filmAI : '';
    F.lines.replaceChildren(); F.box.hidden = false; document.body.style.overflow = 'hidden';
    document.getElementById('filmclose').focus();
    await wait(calm ? 0 : 1400);
    for (const st of g.strofen) {
      if (run !== filmRun) return;
      F.lines.classList.remove('out'); F.lines.replaceChildren();
      const si = g.strofen.indexOf(st);
      for (const [j, [o, nl]] of st.entries()) {
        if (run !== filmRun) return;
        F.lines.append(h('p', { lang: 'es' }, o, metNL() && h('i', { lang: 'nl' }, nl)));
        await wait(calm ? 2200 : 3000);
      }
      await wait(1800);
      if (run !== filmRun) return;
      if (st !== g.strofen[g.strofen.length - 1]) { F.lines.classList.add('out'); await wait(1100); }
    }
  }
  function closeFilm() {
    if (F.box.hidden) return;
    filmRun++; F.box.hidden = true; F.video.pause(); F.video.removeAttribute('src'); F.video.load();
    document.body.style.overflow = ''; if (lastFocus) lastFocus.focus();
  }
  document.getElementById('filmclose').onclick = closeFilm;
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    closeFilm(); const lb = document.getElementById('lightbox'); if (!lb.hidden) { lb.hidden = true; lb.replaceChildren(); }
  });

  /* ───── router ───── */
  const routes = { '': home, gedichten, verhaal, tekeningen, ...(heeftVoordracht ? { voordrachten } : {}), ...(heeftFilm ? { verbeeld } : {}) };
  document.querySelectorAll('.top nav a').forEach(l => { if (!(l.getAttribute('href').slice(2) in routes)) l.remove(); });
  function render() {
    closeFilm();
    const lb = document.getElementById('lightbox'); lb.hidden = true; lb.replaceChildren();
    const [, a = '', b, c] = location.hash.replace(/^#/, '').split('/');
    const view = a === 'gedicht' ? gedicht(decodeURIComponent(b || ''), c) : a === 'boek' ? boek(b) : (routes[a] || home)();
    main.replaceChildren(view);
    const section = a === 'gedicht' || a === 'boek' ? 'gedichten' : a;
    document.querySelectorAll('.top nav a').forEach(l => l.classList.toggle('on', l.getAttribute('href') === '#/' + section));
    const titles = { gedichten: T.gedichten, verhaal: T.verhaal, tekeningen: T.beeldend, voordrachten: T.voordrachten, verbeeld: T.verbeeld };
    const g = a === 'gedicht' ? poemBySlug(b) : a === 'boek' && boekBySlug(b);
    document.title = [g ? g.titel[0] : titles[a], S.naam].filter(Boolean).join(' — ') + (g || titles[a] ? '' : ' — ' + T.titelStart);
    scrollTo(0, 0);
  }
  /* vaste teksten buiten de pagina's: menu, voet, knoppen */
  const navTekst = { gedichten: 'gedichten', verhaal: 'verhaal', tekeningen: 'beeldend', voordrachten: 'voordrachten', verbeeld: 'verbeeld' };
  function vast() {
    document.documentElement.lang = T.html;
    document.querySelectorAll('.top nav a').forEach(l => { l.textContent = T[navTekst[l.getAttribute('href').slice(2)]]; });
    document.querySelector('.top nav').setAttribute('aria-label', T.menuAria);
    document.querySelector('.skip').textContent = T.skip;
    document.getElementById('footvert').textContent = T.voetVertaler;
    document.getElementById('filmclose').textContent = T.sluiten;
    document.getElementById('filmclose').setAttribute('aria-label', T.sluitenAria);
    document.getElementById('film').setAttribute('aria-label', T.filmAria);
    const box = document.getElementById('langs'); box.setAttribute('aria-label', T.taalAria);
    box.replaceChildren(...Object.entries(TALEN).map(([k, v]) =>
      h('button', { class: k === L ? 'on' : '', lang: v.html, title: v.naamTaal, 'aria-pressed': k === L, onclick: () => kies(k) }, v.kort)));
  }
  function kies(k) {
    L = k; T = TALEN[k];
    try { localStorage.setItem('taal', k); } catch (e) {}
    const y = scrollY; vast(); render(); scrollTo(0, y);
  }
  document.getElementById('brand').textContent = S.naam;
  document.getElementById('footname').textContent = '© ' + S.naam;
  vast();
  addEventListener('hashchange', render);
  addEventListener('scroll', () => document.querySelector('.top').classList.toggle('scrolled', scrollY > 8), { passive: true });
  render();
})();
