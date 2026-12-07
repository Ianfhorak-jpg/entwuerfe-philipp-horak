// Dezente Animationen für beide Entwürfe.
// - Name/Titel gleitet beim Laden herein
// - Bilder und Abschnitte tauchen beim Scrollen weich auf
// - Fotos blenden ein, sobald sie vom Server da sind (statt hart aufzuploppen)
// - Serienansicht öffnet mit einer kleinen Aufwärtsbewegung
// Wer im System „Bewegung reduzieren" eingestellt hat, bekommt nichts davon.
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  const SANFT = 'cubic-bezier(.2,.7,.2,1)';
  const css = `
    html.bewegt .bw { opacity: 0; transform: translateY(28px); transition: opacity .9s ${SANFT}, transform 1.1s ${SANFT}; transition-delay: var(--bw-verz, 0s); }
    html.bewegt .bw.da { opacity: 1; transform: none; }
    html.bewegt img.bw-laedt { opacity: 0; }
    html.bewegt .bw-intro { display: block; animation: bw-intro 1.2s ${SANFT} both; animation-delay: var(--bw-verz, 0s); }
    @keyframes bw-intro { from { opacity: 0; transform: translateY(.18em); } to { opacity: 1; transform: none; } }
    html.bewegt #projekt .pz-inhalt { transition: transform .7s ${SANFT}; transform: translateY(24px); }
    html.bewegt #projekt.offen .pz-inhalt { transform: none; }
  `;
  document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);
  document.documentElement.classList.add('bewegt');

  // 1. Name beim Laden: jede Zeile etwas später
  document.querySelectorAll('.riesig span, .titel, .titel em').forEach((el, n) => {
    el.classList.add('bw-intro');
    el.style.setProperty('--bw-verz', (n * 0.12) + 's');
  });

  // 2. Auftauchen beim Scrollen
  const AUFTAUCHEN = '.bild, .werk, .kapitel, .mehr, .ueber-text, .ueber-bild, .kunden, .kontakt, .kachel, .eroeffnung figure, .held figure, .held-text, .mehr-mitte, .text-mitte > *, .pz-bild, .pz-spalte > *';
  const beobachter = new IntersectionObserver(eintraege => {
    eintraege.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('da');
      beobachter.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });

  // 3. Fotos erst zeigen, wenn sie geladen sind
  function bildEinblenden(img) {
    if (img.dataset.bw) return;
    img.dataset.bw = '1';
    if (img.complete && img.naturalWidth) return;
    img.classList.add('bw-laedt');
    const fertig = () => {
      img.style.transition = 'opacity .7s ease';      // nur kurz, damit vorhandene Hover-Effekte bleiben
      img.classList.remove('bw-laedt');
      setTimeout(() => { img.style.transition = ''; }, 800);
    };
    img.addEventListener('load', fertig, { once: true });
    img.addEventListener('error', fertig, { once: true });
  }

  function anmelden(wurzel) {
    if (wurzel.nodeType !== 1) return;
    const treffer = wurzel.matches(AUFTAUCHEN) ? [wurzel] : [];
    treffer.push(...wurzel.querySelectorAll(AUFTAUCHEN));
    // Nebeneinander auftauchende Elemente leicht versetzt starten
    let letzteZeile = null, inZeile = 0;
    treffer.forEach(el => {
      if (el.classList.contains('bw')) return;
      const oben = Math.round(el.getBoundingClientRect().top / 40);
      inZeile = (oben === letzteZeile) ? inZeile + 1 : 0;
      letzteZeile = oben;
      el.style.setProperty('--bw-verz', Math.min(inZeile, 4) * 0.08 + 's');
      el.classList.add('bw');
      beobachter.observe(el);
    });
    if (wurzel.tagName === 'IMG') bildEinblenden(wurzel);
    wurzel.querySelectorAll('img').forEach(bildEinblenden);
  }

  // Alles, was die Seiten später per Skript einfügen (Raster, Serienansicht, „mehr laden"), auch erfassen
  new MutationObserver(liste => liste.forEach(m => m.addedNodes.forEach(anmelden)))
    .observe(document.body, { childList: true, subtree: true });
  anmelden(document.body);
})();
