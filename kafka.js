// Kafka — plateforme d'optimisation de l'organisation des lois et des institutions.
// Routes : #/ page d'entrée, #/fr portail France, #/m/<chapitre>[/c/<partie>|/parcours|/principes|/voix|/lacunes|/sources].
// Un module publié est produit par outils/rapport-vers-module.mjs (voir ce fichier) :
// { id, numero, titre, sousTitre, these, intro: [md], lecture: [md], chiffres, filRouge, ideesForces,
//   chapitres: [{ id, titre, accroche, synthese: [md], ideesForces, sections: [{ titre, blocs: [md] }],
//     citations: [{ texte, source, url, fiabilite, section, type }] }],
//   principesIntro: [md], principes: [{ id, titre, enonce, fondement, reserve, solidite, niveau }], lacunes }
// Les blocs sont du Markdown restreint : paragraphes, listes, tableaux, liens, gras, italique,
// et marqueurs de fiabilité entre crochets ([vérifié], [secondaire]…).
(() => {
  const TYPES = {
    officiel: 'Institution', droit: 'Juridiction', elu: 'Élu', politique: 'Responsable politique',
    fonctionnaire: 'Agents publics', usager: 'Usager', international: 'Europe & international', penseur: 'Penseur',
  };
  const UNNUMBERED = new Set(['conclusion', 'corrections']);
  const NIVEAUX = { solide: 'Solide', intermediaire: 'Intermédiaire', politique: 'Politique' };
  // Kafka est organisé en portails nationaux ; chaque module appartient à un portail (France par défaut).
  // Seul le portail France a des chapitres ; les autres sont prévus (architecture prête, études à venir).
  const PORTAILS = {
    fr: { id: 'fr', nom: 'France', ouvert: true, lead: "Quatre chapitres pour commencer : une étude d'ensemble des procédures françaises, puis trois parcours concrets — l'entreprise, la mairie, le permis de construire." },
    nl: { id: 'nl', nom: 'Pays-Bas' },
    be: { id: 'be', nom: 'Belgique' },
    de: { id: 'de', nom: 'Allemagne' },
    uk: { id: 'uk', nom: 'Royaume-Uni' },
    es: { id: 'es', nom: 'Espagne' },
    it: { id: 'it', nom: 'Italie' },
    pl: { id: 'pl', nom: 'Pologne' },
  };
  // Langues prévues pour la traduction de l'interface ; seul le français est actif.
  const LANGUES = [['fr', 'fr', 'Français'], ['en', 'uk', 'English'], ['es', 'es', 'Español'], ['nl', 'nl', 'Nederlands'], ['de', 'de', 'Deutsch'], ['it', 'it', 'Italiano']];
  // Drapeaux dessinés en SVG (30 × 20).
  const bands = (dir, colors) => colors.map((c, i) => dir === 'v'
    ? `<rect x="${i * 30 / colors.length}" width="${30 / colors.length + 0.1}" height="20" fill="${c}"/>`
    : `<rect y="${i * 20 / colors.length}" width="30" height="${20 / colors.length + 0.1}" fill="${c}"/>`).join('');
  const FLAGS = {
    fr: bands('v', ['#0055a4', '#fff', '#ef4135']),
    nl: bands('h', ['#ae1c28', '#fff', '#21468b']),
    be: bands('v', ['#111', '#fdda24', '#ef3340']),
    de: bands('h', ['#111', '#dd0000', '#ffce00']),
    es: '<rect width="30" height="20" fill="#aa151b"/><rect y="5" width="30" height="10" fill="#f1bf00"/>',
    it: bands('v', ['#009246', '#fff', '#ce2b37']),
    pl: bands('h', ['#fff', '#dc143c']),
    uk: '<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.5"/><path d="M15 0V20M0 10H30" stroke="#fff" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#c8102e" stroke-width="3.5"/>',
  };
  const flagOf = (code, cls = 'flag') => `<svg class="${cls}" viewBox="0 0 30 20" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${FLAGS[code]}</svg>`;
  // Teinte propre à chaque chapitre du portail.
  const TEINTES = { etude: '#c2b6e9', entreprise: '#e6b095', mairies: '#a0cebf', permis: '#a0c5ef' };
  const tint = m => `--c:${TEINTES[m.id] || 'var(--blue)'}`;
  const rang = m => modules().indexOf(m) + 1;
  // Le logo : un grand K dont les bras enserrent une boucle — le nœud administratif que Kafka démêle.
  function kMark() {
    return `<svg class="k-mark" viewBox="0 0 112 120" aria-hidden="true">
      <rect x="4" y="4" width="26" height="112" rx="8" fill="currentColor"/>
      <g fill="none" stroke="currentColor" stroke-linecap="round">
        <path d="M88 10 L46 56" stroke-width="17"/>
        <path class="k-loop" d="M46 56 C62 44 104 50 100 74 C96 96 66 92 62 76 C60 66 72 60 80 66" stroke-width="8"/>
        <path d="M46 62 L92 110" stroke-width="17"/>
      </g>
    </svg>`;
  }
  const brand = () => `${kMark()}<span class="brand-word">afka</span>`;
  document.querySelectorAll('.logo-slot').forEach(slot => { slot.outerHTML = brand(); });
  const $ = selector => document.querySelector(selector);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const normalize = value => String(value ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const link = (url, label) => url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>` : esc(label);
  const modules = () => KAFKA.modules;
  const moduleById = id => modules().find(item => item.id === id);
  const published = () => modules().filter(item => item.statut === 'publie');

  // ---------- Markdown restreint ----------
  const badgeClass = text => /^vérifié/.test(text) ? 'ok' : /^à recontrôler/.test(text) ? 'check' : /^secondaire/.test(text) ? 'second' : /^non vérifié/.test(text) ? 'unverified' : 'analysis';
  function inline(text, { quotes = true } = {}) {
    let html = esc(text);
    html = html.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, (_, label, url) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`);
    html = html.replace(/\[((?:vérifié|à recontrôler|secondaire|non vérifié|analyse)[^\]]*)\](?!\()/g, (_, label) => `<span class="badge ${badgeClass(label)}" title="Fiabilité de l'information">${label}</span>`);
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>');
    if (quotes) html = html.replace(/«\s*([^»]{20,}?)\s*»/g, (m, inner) => inner.split(/\s+/).length >= 6 ? `<q>${inner}</q>` : m);
    return html;
  }
  function md(block) {
    if (block.startsWith('|')) {
      const rows = block.split('\n').filter(row => !/^\|\s*-/.test(row)).map(row => row.replace(/^\||\|$/g, '').split('|').map(cell => cell.trim()));
      const [head, ...body] = rows;
      return `<div class="table-wrap"><table><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
    if (/^\s*(-|\d+\.)\s/.test(block)) {
      const ordered = /^\s*\d+\./.test(block);
      const items = block.split('\n').map(line => line.replace(/^\s*(-|\d+\.)\s/, ''));
      return `<${ordered ? 'ol' : 'ul'}>${items.map(item => `<li>${inline(item)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>`;
    }
    return `<p>${inline(block.replace(/^>\s?/gm, '').replace(/\n/g, ' '))}</p>`;
  }
  const mds = list => (list || []).map(md).join('');
  const plain = text => String(text ?? '').replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '$1').replace(/\*\*?/g, '');

  $('#langs').innerHTML = LANGUES.map(([code, drapeau, nom]) => `<button type="button" ${code === 'fr' ? 'aria-pressed="true"' : 'aria-pressed="false" aria-disabled="true"'} title="${nom}${code === 'fr' ? '' : ' — traduction à venir'}" aria-label="${nom}">${flagOf(drapeau, 'lang-flag')}</button>`).join('');

  const allQuotes = m => m.chapitres.flatMap(ch => (ch.citations || []).map(c => ({ ...c, chapitre: ch })));
  const chapterLinks = (m, ids) => (ids || []).map(id => m.chapitres.find(ch => ch.id === id)).filter(Boolean)
    .map(ch => `<a href="#/m/${m.id}/c/${ch.id}">${esc(ch.titre)}</a>`).join('');
  function sourcesOf(ch) {
    const seen = new Map();
    [...(ch.synthese || []), ...ch.sections.flatMap(s => s.blocs)].forEach(block => {
      for (const match of block.matchAll(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g)) {
        const url = match[2].replace(/#.*$/, '');
        if (!seen.has(url)) seen.set(url, { url: match[2], labels: new Set() });
        seen.get(url).labels.add(match[1]);
      }
    });
    return [...seen.values()];
  }
  const hostOf = url => { try { return new URL(url).hostname.replace(/^www\d?\./, ''); } catch { return url; } };

  function quote(c, extra = '') {
    return `<figure class="quote type-${esc(c.type)}">
      <blockquote>« ${esc(c.texte)} »</blockquote>
      <figcaption>${TYPES[c.type] ? `<span class="chip">${TYPES[c.type]}</span>` : ''}${link(c.url, c.source || hostOf(c.url))}${c.fiabilite ? ` <span class="badge ${badgeClass(c.fiabilite)}">${esc(c.fiabilite)}</span>` : ''}${extra}</figcaption>
    </figure>`;
  }

  // ---------- navigation ----------
  function renderNav(route) {
    const current = (key, value) => route[key] === value ? 'aria-current="page"' : '';
    $('#nav').innerHTML = `<a class="nav-portal" href="#/fr">${flagOf('fr', 'flag small')}Portail France</a>` + modules().map(m => {
      const active = route.module === m.id;
      const sub = m.statut === 'publie' && active ? `<ol class="nav-sub">
        ${m.chapitres.map((ch, i) => `<li><a href="#/m/${m.id}/c/${ch.id}" ${current('chapitre', ch.id)}><span class="n">${UNNUMBERED.has(ch.id) ? '·' : i + 1}</span>${esc(ch.titre)}</a></li>`).join('')}
        ${m.parcours ? `<li class="nav-sep"><a href="#/m/${m.id}/parcours" ${current('vue', 'parcours')}>Le parcours, schématisé</a></li>` : ''}
        <li class="${m.parcours ? '' : 'nav-sep'}"><a href="#/m/${m.id}/principes" ${current('vue', 'principes')}>Principes</a></li>
        <li><a href="#/m/${m.id}/voix" ${current('vue', 'voix')}>Les voix</a></li>
        ${m.lacunes ? `<li><a href="#/m/${m.id}/lacunes" ${current('vue', 'lacunes')}>Lacunes à combler</a></li>` : ''}
        <li><a href="#/m/${m.id}/sources" ${current('vue', 'sources')}>Sources</a></li>
      </ol>` : '';
      return `<div class="nav-module ${active ? 'active' : ''} ${m.statut}" style="${tint(m)}">
        <a class="nav-title" href="#/m/${m.id}" ${active && !route.chapitre && !route.vue ? 'aria-current="page"' : ''}>
          <span class="num">${rang(m)}</span><span><strong>${esc(m.titre)}</strong><small>${m.statut === 'publie' ? esc(m.sousTitre) : `À venir · ${esc(m.sousTitre)}`}</small></span>
        </a>${sub}</div>`;
    }).join('');
  }

  // ---------- vues ----------
  function home() {
    const pubs = published();
    const count = fn => pubs.reduce((n, m) => n + fn(m), 0);
    return `<section class="landing">
      <h1 class="brand-title" aria-label="Kafka">${brand()}</h1>
      <p class="brand-sub">Analyse des lois et des institutions</p>
      <p class="brand-hello">Explorer les démarches administratives, repérer les incohérences et documenter les pistes de simplification à partir des textes et de l’expérience des usagers.</p>
      <a class="primary-action" href="#/fr">Ouvrir le portail France <span aria-hidden="true">→</span></a>
    </section>
    <ol class="method" aria-label="Méthode de travail">
      <li><strong>Observer</strong><span>Les textes et leurs usages</span></li>
      <li><strong>Schématiser</strong><span>Les parcours administratifs</span></li>
      <li><strong>Optimiser</strong><span>Les règles et leur application</span></li>
    </ol>
    <section class="portal-directory" aria-labelledby="portals-title">
      <h2 id="portals-title">Portails nationaux</h2>
      <div class="portals">${Object.values(PORTAILS).map(p => `<a class="portal-card ${p.ouvert ? 'open' : 'soon'}" href="#/${p.id}">
        <h3 class="portal-name">${flagOf(p.id, 'flag small')}<span>${esc(p.nom)}</span></h3>
        <p>${p.ouvert ? `${pubs.length} chapitres · ${count(m => allQuotes(m).length)} citations · ${count(m => m.principes.length)} principes` : 'En préparation'}</p>
      </a>`).join('')}</div>
    </section>`;
  }

  function portal(p) {
    if (!p.ouvert) return `<section class="portal-hero soon">${flagOf(p.id)}
      <p class="crumbs"><a href="#/">Kafka</a><span aria-hidden="true">›</span><span class="here">Portail ${esc(p.nom)}</span></p>
      <h1>Portail ${esc(p.nom)}</h1>
      <p class="lead">Ce portail est prévu. Ses chapitres suivront la même méthode que le Portail France : observer, schématiser, optimiser.</p>
      <div class="stats"><span>En préparation</span></div></section>
      <p><a class="back-link" href="#/">← Tous les portails</a></p>`;
    const pubs = published();
    const count = fn => pubs.reduce((n, m) => n + fn(m), 0);
    return `<section class="portal-hero">${flagOf(p.id)}
      <p class="crumbs"><a href="#/">Kafka</a><span aria-hidden="true">›</span><span class="here">Portail ${esc(p.nom)}</span></p>
      <h1>Portail ${esc(p.nom)}</h1>
      <p class="lead">${esc(p.lead)}</p>
      <div class="stats"><span><strong>${pubs.length}</strong>chapitres publiés</span><span><strong>${count(m => allQuotes(m).length)}</strong>citations sourcées</span><span><strong>${count(m => m.principes.length)}</strong>principes</span><span><strong>${count(m => m.parcours?.boucles.length || 0)}</strong>boucles examinées</span></div>
    </section>
    <div class="chapters-grid">${modules().map(m => {
      const meta = m.statut === 'publie'
        ? [`${m.chapitres.length} parties`, `${allQuotes(m).length} citations`, `${m.principes.length} principes`, m.parcours && 'parcours schématisé'].filter(Boolean)
        : ['En préparation'];
      return `<a class="chapter-tile ${m.statut}" href="#/m/${m.id}" style="${tint(m)}">
        <span class="big-num">${rang(m)}</span><h2>${esc(m.titre)}</h2><p class="sub">${esc(m.sousTitre)}</p><p>${esc(plain(m.these))}</p>
        <span class="meta">${meta.map(x => `<span>${esc(x)}</span>`).join('')}</span></a>`;
    }).join('')}</div>`;
  }

  // Fil d'Ariane et onglets communs à toutes les vues d'un chapitre.
  function crumbs(m, here) {
    return `<p class="crumbs"><a href="#/fr">Portail France</a><span aria-hidden="true">›</span>${here ? `<a href="#/m/${m.id}">${rang(m)}. ${esc(m.titre)}</a><span aria-hidden="true">›</span><span class="here">${esc(here)}</span>` : `<span class="here">Chapitre ${rang(m)}</span>`}</p>`;
  }
  function tabs(m, vue) {
    const items = [['', "L'essentiel"], m.parcours && ['parcours', 'Le parcours'], ['principes', 'Principes', m.principes.length], ['voix', 'Les voix', allQuotes(m).length], m.lacunes && ['lacunes', 'Lacunes'], ['sources', 'Sources']].filter(Boolean);
    return `<nav class="tabs" aria-label="Vues du chapitre">${items.map(([v, label, n]) => `<a href="#/m/${m.id}${v ? '/' + v : ''}" ${(vue || '') === v ? 'aria-current="page"' : ''}>${label}${n ? `<small>${n}</small>` : ''}</a>`).join('')}</nav>`;
  }
  function head(m, title, vue, extra = '') {
    return `<header class="module-hero">${crumbs(m, title)}<h1>${esc(title)}</h1>${extra}${tabs(m, vue)}</header>`;
  }

  function upcoming(m) {
    return `<header class="module-hero">${crumbs(m)}<h1>${esc(m.titre)}</h1><p class="sub">${esc(m.sousTitre)}</p><p class="thesis">${esc(m.these)}</p>
      <div class="tabs"><span class="pill">En préparation</span></div></header>
      ${m.pistes.length ? `<section class="block"><h2>Pistes déjà signalées</h2><ul class="pistes">${m.pistes.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
      <p class="note">Ces pistes viennent de l'expérience de terrain ; chacune sera vérifiée par l'enquête avant d'être retenue.</p></section>` : '<section class="block"><p class="lead">L\'enquête de ce chapitre n\'a pas encore commencé. Elle suivra la même méthode : observer, schématiser, puis optimiser.</p></section>'}`;
  }

  const LOOP_ICON = `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="5" stroke-dasharray="10 7" stroke-linecap="round"/><path d="M46 14 L54 20 L45 25" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  function moduleHome(m) {
    const f = m.filRouge;
    return `<header class="module-hero">${crumbs(m)}
      <h1>${esc(m.titre)}</h1><p class="sub">${esc(m.sousTitre)}</p>
      <p class="thesis">${esc(m.these)}</p>
      ${tabs(m, '')}
    </header>
    ${m.chiffres?.length ? `<section class="figures" aria-label="Chiffres clés">${m.chiffres.map(x => `<div class="figure"><strong>${esc(x.valeur)}</strong><span>${inline(x.libelle)}</span><small>${link(x.url, x.source)}</small></div>`).join('')}</section>` : ''}
    <section class="block"><div class="block-head"><h2>L'essentiel en ${m.ideesForces.length} idées</h2>${m.intro?.length ? `<a href="#/m/${m.id}#synthese">Lire la synthèse complète ↓</a>` : ''}</div>
      <ol class="forces">${m.ideesForces.map(x => `<li><h3>${inline(x.titre)}</h3><p>${inline(x.texte)}</p><p class="refs">${chapterLinks(m, x.chapitres)}</p></li>`).join('')}</ol></section>
    ${m.parcours ? `<a class="journey-teaser" href="#/m/${m.id}/parcours">${LOOP_ICON}<div><span class="kicker">Le schéma</span><strong>Le parcours, étape par étape</strong><span>${m.parcours.etapes.length} étapes · ${m.parcours.boucles.length} boucles examinées, dont ${m.parcours.boucles.filter(b => b.verdict === 'reelle').length} réelles →</span></div></a>` : ''}
    ${f ? `<section class="block fil-rouge"><h2>${esc(f.titre)}</h2><p class="lead">${esc(f.texte)}</p>
      <ol class="capacities">${f.capacites.map(c => `<li><strong>${esc(c.titre)}</strong><span>${esc(c.texte)}</span></li>`).join('')}</ol>
      <p class="refs">${chapterLinks(m, [f.chapitre])}</p></section>` : ''}
    <section class="block"><h2>Les parties de l'enquête</h2><div class="chapter-grid">${m.chapitres.map((ch, i) => `<a class="chapter-card" href="#/m/${m.id}/c/${ch.id}">
      <span class="num">${UNNUMBERED.has(ch.id) ? 'En bref' : `Partie ${i + 1}`}</span><h3>${esc(ch.titre)}</h3><p>${esc(plain(ch.accroche))}</p><span class="more">${ch.sections.length} section${ch.sections.length > 1 ? 's' : ''}${ch.citations.length ? ` · ${ch.citations.length} citations` : ''} →</span></a>`).join('')}</div></section>
    <section class="block"><div class="block-head"><h2>Les principes qui en découlent</h2><a href="#/m/${m.id}/principes">Tous les détails →</a></div><ol class="principles compact">${m.principes.map(p => `<li><a href="#/m/${m.id}/principes#${p.id}"><strong>${esc(p.titre)}</strong> <span class="level ${p.niveau}">${NIVEAUX[p.niveau]}</span></a></li>`).join('')}</ol></section>
    ${m.intro?.length ? `<details class="section overview" id="synthese"><summary><span>La synthèse complète</span></summary><div class="section-body">${mds(m.intro)}</div></details>` : ''}
    ${m.lecture?.length ? `<details class="section legend"><summary><span>Comment lire les marqueurs de fiabilité</span></summary><div class="section-body">${m.lecture.map(b => b.split('\n').map(md).join('')).join('')}</div></details>` : ''}`;
  }

  function chapter(m, ch) {
    const index = m.chapitres.indexOf(ch);
    const prev = m.chapitres[index - 1], next = m.chapitres[index + 1];
    const sources = sourcesOf(ch);
    return `<article class="chapter">
      ${crumbs(m, UNNUMBERED.has(ch.id) ? (ch.id === 'conclusion' ? 'Conclusion' : 'Corrections') : `Partie ${index + 1}`)}
      <h1>${esc(ch.titre)}</h1>
      ${ch.synthese.length ? `<div class="synthese"><h2 class="label">Synthèse</h2>${mds(ch.synthese)}</div>` : ''}
      ${ch.ideesForces?.length ? `<div class="block"><h2 class="label">Idées-forces</h2><ul class="forces-list">${ch.ideesForces.map(t => `<li>${inline(t)}</li>`).join('')}</ul></div>` : ''}
      <div class="block"><div class="details-head"><h2 class="label">Le détail</h2>${ch.sections.length > 1 ? '<button type="button" class="toggle-all">Tout déplier</button>' : ''}</div>
      ${ch.sections.map((s, si) => { const n = ch.citations.filter(c => c.section === si).length; return `<details class="section" ${ch.sections.length === 1 ? 'open' : ''}>
        <summary><span>${esc(s.titre)}</span>${n ? `<small>${n} citation${n > 1 ? 's' : ''}</small>` : ''}</summary>
        <div class="section-body">${mds(s.blocs)}</div></details>`; }).join('')}</div>
      ${sources.length ? `<details class="section sources-box"><summary><span>Sources du chapitre</span><small>${sources.length}</small></summary><div class="section-body"><ol class="sources">${sources.map(s => `<li>${link(s.url, [...s.labels][0])} <span class="meta">— ${esc(hostOf(s.url))}</span></li>`).join('')}</ol></div></details>` : ''}
      <nav class="pager">${prev ? `<a href="#/m/${m.id}/c/${prev.id}">← ${esc(prev.titre)}</a>` : '<span></span>'}${next ? `<a href="#/m/${m.id}/c/${next.id}">${esc(next.titre)} →</a>` : `<a href="#/m/${m.id}/principes">Les principes →</a>`}</nav>
    </article>`;
  }

  // ---------- parcours schématisé ----------
  // parcours = { intro, phases: [{ id, titre, texte }], etapes: [{ id, phase, titre, organisme, base, baseUrl, cout, delai,
  //   fiabilite, depend: [id], note, alerte }], boucles: [{ id, titre, etapes: [id], verdict, explication, source, url }] }
  const VERDICTS = { reelle: 'Boucle réelle', 'de-fait': 'Boucle de fait', mythe: 'Fausse boucle' };
  function loopDiagram(boucle, etapes) {
    const nodes = boucle.etapes.map(id => etapes.find(e => e.id === id)).filter(Boolean);
    const n = nodes.length, W = 360, H = n > 2 ? 250 : 190, cx = W / 2, cy = H / 2, r = n > 2 ? 82 : 0;
    const pos = nodes.map((_, i) => n === 2 ? { x: i ? W - 92 : 92, y: cy } : { x: cx + r * 1.45 * Math.cos(-Math.PI / 2 + i * 2 * Math.PI / n), y: cy + r * Math.sin(-Math.PI / 2 + i * 2 * Math.PI / n) });
    // Each arrow is a quadratic curve whose ends sit on the node boxes (128 × 52), so heads stay visible.
    const edge = (c, toward) => { const dx = toward.x - c.x, dy = toward.y - c.y; const t = Math.min(dx ? 68 / Math.abs(dx) : Infinity, dy ? 30 / Math.abs(dy) : Infinity); return { x: c.x + dx * t, y: c.y + dy * t }; };
    const arrows = pos.map((a, i) => {
      const b = pos[(i + 1) % n];
      const bend = n === 2 ? (i ? 60 : -60) : 0;
      const ctrl = n === 2 ? { x: (a.x + b.x) / 2, y: cy + bend } : { x: (a.x + b.x) / 2 + ((a.x + b.x) / 2 - cx) * 0.35, y: (a.y + b.y) / 2 + ((a.y + b.y) / 2 - cy) * 0.35 };
      const s0 = edge(a, ctrl), s1 = edge(b, ctrl);
      return `<path d="M${s0.x.toFixed(1)},${s0.y.toFixed(1)} Q${ctrl.x.toFixed(1)},${ctrl.y.toFixed(1)} ${s1.x.toFixed(1)},${s1.y.toFixed(1)}" marker-end="url(#arrow-${esc(boucle.id)})"/>`;
    }).join('');
    const label = text => { const words = text.split(' '); const lines = []; words.forEach(w => { if (!lines.length || (lines.at(-1) + ' ' + w).length > 16) lines.push(w); else lines[lines.length - 1] += ' ' + w; }); return lines.slice(0, 3); };
    return `<svg class="loop ${esc(boucle.verdict)}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(nodes.map(x => x.titre).join(' → '))} → ${esc(nodes[0]?.titre || '')}">
      <defs><marker id="arrow-${esc(boucle.id)}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z"/></marker></defs>
      <g class="edges">${arrows}</g>
      ${pos.map((p, i) => `<g class="node"><rect x="${p.x - 64}" y="${p.y - 26}" width="128" height="52" rx="10"/>${label(nodes[i].titre).map((l, k, all) => `<text x="${p.x}" y="${p.y + 4 + (k - (all.length - 1) / 2) * 15}">${esc(l)}</text>`).join('')}</g>`).join('')}
    </svg>`;
  }
  function journey(m) {
    const P = m.parcours;
    const byId = id => P.etapes.find(e => e.id === id);
    const loopsOf = id => P.boucles.filter(b => b.etapes.includes(id));
    return `<article class="chapter wide">${head(m, 'Le parcours, schématisé', 'parcours')}
      <div class="intro lead">${mds(P.intro)}</div>
      <div class="legend-row"><span class="badge-loop reelle">Boucle réelle</span><span class="badge-loop de-fait">Boucle de fait</span><span class="badge-loop mythe">Fausse boucle</span><span class="legend-alert">Point de friction</span></div>
      <section class="block"><h2>Les boucles examinées</h2><div class="loops">${P.boucles.map(b => `<figure class="loop-card ${esc(b.verdict)}" id="${esc(b.id)}">
        ${loopDiagram(b, P.etapes)}
        <figcaption><span class="badge-loop ${esc(b.verdict)}">${VERDICTS[b.verdict] || esc(b.verdict)}</span><strong>${esc(b.titre)}</strong><p>${inline(b.explication)}</p>${b.url ? `<small>${link(b.url, b.source || hostOf(b.url))}</small>` : ''}</figcaption></figure>`).join('')}</div></section>
      ${P.phases.map(ph => { const steps = P.etapes.filter(e => e.phase === ph.id); return `<section class="block phase" id="phase-${esc(ph.id)}"><h2>${esc(ph.titre)}</h2>${ph.texte ? `<p class="lead">${inline(ph.texte)}</p>` : ''}
        <ol class="steps">${steps.map(e => { const loops = loopsOf(e.id); return `<li class="step ${e.alerte ? 'alert' : ''} ${loops.some(b => b.verdict === 'reelle') ? 'in-loop' : ''}" id="etape-${esc(e.id)}">
          <div class="step-head"><h3>${esc(e.titre)}</h3>${e.organisme ? `<span class="org">${esc(e.organisme)}</span>` : ''}</div>
          <dl class="step-facts">${e.cout ? `<div><dt>Coût</dt><dd>${inline(e.cout)}</dd></div>` : ''}${e.delai ? `<div><dt>Délai</dt><dd>${inline(e.delai)}</dd></div>` : ''}${e.base ? `<div><dt>Base</dt><dd>${e.baseUrl ? link(e.baseUrl, e.base) : esc(e.base)}</dd></div>` : ''}</dl>
          ${e.note ? `<p class="step-note">${inline(e.note)}</p>` : ''}
          ${e.alerte ? `<p class="step-alert">${inline(e.alerte)}</p>` : ''}
          ${e.depend?.length || loops.length ? `<p class="step-links">${(e.depend || []).map(byId).filter(Boolean).map(d => `<a href="#/m/${m.id}/parcours#etape-${d.id}">exige : ${esc(d.titre)}</a>`).join('')}${loops.map(b => `<a class="loop-link ${esc(b.verdict)}" href="#/m/${m.id}/parcours#${b.id}">${VERDICTS[b.verdict]}</a>`).join('')}</p>` : ''}
          ${e.fiabilite ? `<span class="badge ${badgeClass(e.fiabilite)}">${esc(e.fiabilite)}</span>` : ''}
        </li>`; }).join('')}</ol></section>`; }).join('')}
    </article>`;
  }

  function principles(m) {
    return `<article class="chapter">${head(m, 'Les principes', 'principes')}
      <p class="lead">Ce que l'enquête permet d'affirmer. Chaque principe devient une règle d'optimisation de la plateforme : une disposition ou une organisation qui le viole sera signalée, avec la piste pour la corriger.</p>
      <div class="intro">${mds(m.principesIntro)}</div>
      <div class="filters" role="group" aria-label="Filtrer par solidité"><button type="button" data-level="" aria-pressed="true">Tous</button>${Object.entries(NIVEAUX).map(([k, v]) => `<button type="button" data-level="${k}" aria-pressed="false">${v} <small>${m.principes.filter(p => p.niveau === k).length}</small></button>`).join('')}</div>
      <ol class="principles">${m.principes.map(p => `<li id="${esc(p.id)}" data-level="${p.niveau}"><h2>${esc(p.titre)} <span class="level ${p.niveau}">${NIVEAUX[p.niveau]}</span></h2>
        <p class="enonce">${inline(p.enonce, { quotes: false })}</p>
        <dl>${p.fondement ? `<dt>Fondement</dt><dd>${inline(p.fondement)}</dd>` : ''}${p.reserve ? `<dt>Réserve</dt><dd>${inline(p.reserve)}</dd>` : ''}${p.solidite ? `<dt>Solidité</dt><dd>${inline(p.solidite)}</dd>` : ''}</dl></li>`).join('')}</ol></article>`;
  }

  function voices(m, filter) {
    const quotes = allQuotes(m);
    const types = Object.keys(TYPES).filter(t => quotes.some(q => q.type === t));
    const shown = filter ? quotes.filter(q => q.type === filter) : quotes;
    return `<article class="chapter wide">${head(m, 'Les voix', 'voix')}
      <p class="lead">${quotes.length} citations exactes et sourcées, des juridictions aux usagers. Chacune renvoie à sa source et à son chapitre.</p>
      <div class="filters"><a href="#/m/${m.id}/voix" ${!filter ? 'aria-current="true"' : ''}>Toutes <small>${quotes.length}</small></a>${types.map(t => `<a href="#/m/${m.id}/voix/${t}" ${filter === t ? 'aria-current="true"' : ''}>${TYPES[t]} <small>${quotes.filter(q => q.type === t).length}</small></a>`).join('')}</div>
      <div class="quote-wall">${shown.map(q => quote(q, ` · <a href="#/m/${m.id}/c/${q.chapitre.id}">${esc(q.chapitre.titre)}</a>`)).join('')}</div></article>`;
  }

  function gaps(m) {
    const l = m.lacunes;
    return `<article class="chapter">${head(m, 'Lacunes à combler', 'lacunes')}
      <p class="lead">Ce que l'enquête n'a pas pu lire, vérifier ou couvrir. La liste sert de feuille de route aux prochaines recherches.</p>
      ${l.sections.map(s => `<section class="gap"><h2 class="label">${esc(s.titre)}</h2>${mds(s.blocs)}</section>`).join('')}</article>`;
  }

  function sources(m) {
    const all = new Set(m.chapitres.flatMap(ch => sourcesOf(ch).map(s => s.url.replace(/#.*$/, ''))));
    return `<article class="chapter">${head(m, 'Sources', 'sources')}
      <p class="lead">${all.size} documents cités, classés par chapitre. Chaque lien ouvre la source.</p>
      ${m.chapitres.map(ch => { const list = sourcesOf(ch); return list.length ? `<h2 class="label"><a href="#/m/${m.id}/c/${ch.id}">${esc(ch.titre)}</a></h2><ol class="sources">${list.map(s => `<li>${link(s.url, [...s.labels][0])} <span class="meta">— ${esc(hostOf(s.url))}</span></li>`).join('')}</ol>` : ''; }).join('')}</article>`;
  }

  function search(query) {
    const q = normalize(query.trim());
    if (q.length < 2) return `<article class="chapter"><h1>Recherche</h1><p class="lead">Tapez au moins deux lettres.</p></article>`;
    const hits = [];
    const test = text => normalize(plain(text)).includes(q);
    published().forEach(m => {
      m.chapitres.forEach(ch => {
        ch.synthese.forEach(t => test(t) && hits.push({ href: `#/m/${m.id}/c/${ch.id}`, ou: `${ch.titre} · Synthèse`, texte: t }));
        ch.sections.forEach(s => s.blocs.forEach(t => test(t) && hits.push({ href: `#/m/${m.id}/c/${ch.id}`, ou: `${ch.titre} · ${s.titre}`, texte: t })));
      });
      m.principes.forEach(p => test(`${p.titre} ${p.enonce} ${p.fondement}`) && hits.push({ href: `#/m/${m.id}/principes#${p.id}`, ou: 'Principe', texte: `**${p.titre}** — ${p.enonce}` }));
    });
    const escaped = esc(query.trim()).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const mark = html => html.replace(new RegExp(`(?![^<]*>)(${escaped})`, 'gi'), '<mark>$1</mark>');
    return `<article class="chapter"><h1>Recherche</h1><p class="lead">${hits.length} passage${hits.length > 1 ? 's' : ''} pour « ${esc(query)} ».</p>
      <ol class="hits">${hits.slice(0, 200).map(h => `<li><a href="${h.href}"><small>${esc(h.ou)}</small><span>${mark(inline(plain(h.texte).slice(0, 420)))}${plain(h.texte).length > 420 ? '…' : ''}</span></a></li>`).join('')}</ol></article>`;
  }

  // ---------- routage ----------
  function parse() {
    const [path, query] = location.hash.slice(1).split('#')[0].split('?');
    const parts = path.split('/').filter(Boolean);
    if (parts[0] === 'recherche') return { vue: 'recherche', q: new URLSearchParams(query).get('q') || '' };
    if (PORTAILS[parts[0]]) return { vue: 'portail', portail: PORTAILS[parts[0]] };
    if (parts[0] !== 'm') return { vue: 'accueil' };
    return { module: parts[1], chapitre: parts[2] === 'c' ? parts[3] : null, vue: parts[2] === 'c' ? null : parts[2] || null, filtre: parts[3] };
  }
  function render() {
    const route = parse();
    const m = route.module && moduleById(route.module);
    let html;
    if (route.vue === 'recherche') html = search(route.q);
    else if (route.vue === 'portail') html = portal(route.portail);
    else if (!m) html = home();
    else if (m.statut !== 'publie') html = upcoming(m);
    else if (route.chapitre) { const ch = m.chapitres.find(item => item.id === route.chapitre); html = ch ? chapter(m, ch) : moduleHome(m); }
    else if (route.vue === 'principes') html = principles(m);
    else if (route.vue === 'parcours' && m.parcours) html = journey(m);
    else if (route.vue === 'voix') html = voices(m, route.filtre);
    else if (route.vue === 'lacunes' && m.lacunes) html = gaps(m);
    else if (route.vue === 'sources') html = sources(m);
    else html = moduleHome(m);
    renderNav(route);
    document.body.classList.toggle('full', !m);
    document.body.style.cssText = m ? tint(m) : '';
    $('#main').innerHTML = html;
    document.body.classList.remove('nav-open');
    $('.menu-toggle').setAttribute('aria-expanded', 'false');
    const anchor = location.hash.split('#')[2];
    const target = anchor && document.getElementById(anchor);
    if (target?.tagName === 'DETAILS') target.open = true;
    if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
    document.title = m ? `Kafka — ${m.titre}` : route.vue === 'portail' ? `Kafka — Portail ${route.portail.nom}` : 'Kafka';
  }

  $('#main').addEventListener('click', event => {
    const toggle = event.target.closest('.toggle-all');
    if (toggle) {
      const sections = [...document.querySelectorAll('.block details.section')];
      const open = !sections.every(d => d.open);
      sections.forEach(d => { d.open = open; });
      toggle.textContent = open ? 'Tout replier' : 'Tout déplier';
    }
    const level = event.target.closest('[data-level]:is(button)');
    if (level) {
      document.querySelectorAll('.filters [data-level]').forEach(b => b.setAttribute('aria-pressed', String(b === level)));
      document.querySelectorAll('.principles > li').forEach(li => { li.hidden = level.dataset.level && li.dataset.level !== level.dataset.level; });
    }
  });
  $('.menu-toggle').addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    $('.menu-toggle').setAttribute('aria-expanded', String(open));
  });
  window.addEventListener('hashchange', render);
  render();
})();
