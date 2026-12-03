// Traduction à l'affichage des textes créés par les scripts (formulaires, carte, fenêtres).
// Le dictionnaire de la langue est dans window.NAPO_I18N (fichier i18n-xx.js).
(() => {
  const D = window.NAPO_I18N; if (!D) return;
  const exact = D.exact, regles = D.re.map(([m, r]) => [new RegExp(m), r]), subs = D.subs;
  const norm = (s) => s.replace(/\s+/g, ' ').trim();
  const tr = (s) => {
    const k = norm(s); if (!k) return null;
    let v = exact[k];
    if (v === undefined) for (const [re, r] of regles) { if (re.test(k)) { v = k.replace(re, r); break; } }
    if (v === undefined) { let t = k; for (const [a, b] of subs) t = t.split(a).join(b); if (t !== k) v = t; }
    if (v === undefined || v === k) return null;
    const avant = s.match(/^\s*/)[0], apres = s.match(/\s*$/)[0];
    return avant + v + apres;
  };
  const ATTRS = ['alt', 'aria-label', 'placeholder', 'title'];
  const texte = (n) => { if (n.parentNode && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName)) return; const v = tr(n.nodeValue); if (v !== null && v !== n.nodeValue) n.nodeValue = v; };
  const element = (el) => {
    for (const a of ATTRS) if (el.hasAttribute && el.hasAttribute(a)) { const v = tr(el.getAttribute(a)); if (v !== null) el.setAttribute(a, v); }
    if (el.tagName === 'INPUT' && (el.type === 'button' || el.type === 'submit') && el.value) { const v = tr(el.value); if (v !== null) el.value = v; }
  };
  const parcourir = (racine) => {
    if (racine.nodeType === 3) return texte(racine);
    if (racine.nodeType !== 1) return;
    element(racine);
    const w = document.createTreeWalker(racine, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let n; while ((n = w.nextNode())) n.nodeType === 3 ? texte(n) : element(n);
  };
  new MutationObserver((ms) => { for (const m of ms) {
    if (m.type === 'characterData') texte(m.target);
    else if (m.type === 'attributes') element(m.target);
    else m.addedNodes.forEach(parcourir);
  } }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  document.addEventListener('DOMContentLoaded', () => parcourir(document.body));
})();
