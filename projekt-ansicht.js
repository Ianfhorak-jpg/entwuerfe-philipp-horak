// Projektansicht für beide Entwürfe: Klick auf ein Bild öffnet die Serie.
// Die Bilder kommen direkt von philipphorak.com (aus daten.js, gebaut von analyse/serien_holen.py).
// Text gibt es auf seiner Seite noch keinen — dafür bleibt ein Platzhalter, den Philipp füllt.
function oeffneProjekt(p) {
  let ov = document.getElementById('projekt');
  if (!ov) {
    ov = document.createElement('div');
    ov.id = 'projekt';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    document.body.appendChild(ov);
    ov.addEventListener('click', e => { if (e.target.closest('[data-zu]')) schliesseProjekt(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') schliesseProjekt(); });
  }
  const bilder = p.bilder || [];
  const text = (p.text && p.text.length)
    ? p.text.map(t => `<p class="pz-text">${t}</p>`).join('')
    : `<p class="platzhalter pz-text">Platzhalter: zwei, drei Sätze zur Serie — für wen, wo, was war besonders. Schreibt Philipp selbst.</p>`;

  // Zwei Spalten: jedes Bild kommt in die gerade kürzere — Reihenfolge bleibt, keine Lücken.
  const spalten = [[], []], hoehe = [0, 0];
  bilder.forEach(b => {
    const k = hoehe[0] <= hoehe[1] ? 0 : 1;
    spalten[k].push(`<img src="${b.src}" alt="${p.t}" loading="lazy" style="aspect-ratio:${b.r}">`);
    hoehe[k] += 1 / (b.r || 0.75);
  });
  const weitere = bilder.length
    ? spalten.map(s => `<div class="pz-spalte">${s.join('')}</div>`).join('')
    : [1, 2].map(n => `<div class="pz-spalte"><div class="platzhalter pz-leer" style="aspect-ratio:${n % 2 ? 0.75 : 1.5}">weiteres Bild</div></div>`).join('');

  ov.innerHTML = `
    <button class="pz-zu" data-zu aria-label="Schließen">Schließen ✕</button>
    <div class="pz-inhalt">
      <header class="pz-kopf">
        <p class="pz-jahr">${p.jahr}${bilder.length ? ` · ${bilder.length + 1} Bilder` : ''}</p>
        <h2 class="pz-titel">${p.t}</h2>
        ${text}
        <a class="pz-alt" href="${p.href}" target="_blank" rel="noopener">Serie auf der jetzigen Seite ↗</a>
      </header>
      <figure class="pz-bild">${(p.big || p.mid)
        ? `<img src="${p.big || p.mid}" alt="${p.t}" style="aspect-ratio:${p.r};--r:${p.r}">`
        : `<div class="platzhalter pz-leer" style="aspect-ratio:${p.r};--r:${p.r}">Titelbild</div>`}</figure>
      <div class="pz-weitere">${weitere}</div>
    </div>`;
  ov.classList.add('offen');
  document.documentElement.style.overflow = 'hidden';
  ov.scrollTop = 0;
}
function schliesseProjekt() {
  const ov = document.getElementById('projekt');
  if (!ov) return;
  ov.classList.remove('offen');
  document.documentElement.style.overflow = '';
}
