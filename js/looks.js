/* Wisselbalk om alternatieve looks te beoordelen.
   Alleen actief op de eigen computer (localhost) of als ?looks in het adres staat; gewone bezoekers zien de standaardlook. */
(() => {
  const lokaal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if (!lokaal && !/[?&]looks\b/.test(location.search)) return;
  const LOOKS = [['', 'Papier (nu)'], ['galerie', 'Galerie'], ['nacht', 'Nacht'], ['editie', 'Editie']];
  document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: 'css/looks.css' }));
  let nu = '';
  try { nu = localStorage.getItem('look') || ''; } catch (e) {}
  const m = location.search.match(/[?&]look=([a-z]+)/); if (m) nu = m[1];
  const bar = document.createElement('div');
  bar.className = 'lookbar'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Look kiezen');
  const zet = k => {
    nu = k; try { localStorage.setItem('look', k); } catch (e) {}
    LOOKS.forEach(([n]) => n && document.documentElement.classList.toggle('look-' + n, n === k));
    bar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.look === k));
  };
  bar.append(Object.assign(document.createElement('span'), { textContent: 'Look' }));
  LOOKS.forEach(([k, naam]) => {
    const b = document.createElement('button'); b.textContent = naam; b.dataset.look = k; b.onclick = () => zet(k); bar.append(b);
  });
  document.body.append(bar);
  zet(LOOKS.some(([k]) => k === nu) ? nu : '');
})();
