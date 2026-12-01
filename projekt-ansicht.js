// Projektansicht für beide Entwürfe: Klick auf ein Bild öffnet die Serie.
// Weitere Bilder der Serie sind Platzhalter — Philipp füllt sie später in WordPress.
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
  ov.innerHTML = `
    <button class="pz-zu" data-zu aria-label="Schließen">Schließen ✕</button>
    <div class="pz-inhalt">
      <header class="pz-kopf">
        <p class="pz-jahr">${p.jahr}</p>
        <h2 class="pz-titel">${p.t}</h2>
        <p class="platzhalter pz-text">Platzhalter: zwei, drei Sätze zur Serie — für wen, wo, was war besonders. Schreibt Philipp selbst.</p>
        <a class="pz-alt" href="${p.href}" target="_blank" rel="noopener">Ganze Serie auf der jetzigen Seite ↗</a>
      </header>
      <figure class="pz-bild">${(p.big || p.mid)
        ? `<img src="${p.big || p.mid}" alt="${p.t}" style="aspect-ratio:${p.r}">`
        : `<div class="platzhalter pz-leer" style="aspect-ratio:${p.r}">Titelbild</div>`}</figure>
      <div class="pz-weitere">
        ${[1, 2, 3, 4].map(n => `<div class="platzhalter pz-leer" style="aspect-ratio:${n % 2 ? 0.75 : 1.5}">weiteres Bild ${n}</div>`).join('')}
      </div>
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
