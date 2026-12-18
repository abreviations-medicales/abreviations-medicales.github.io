/* ==========================================================================
   CE QUI SE PASSE QUAND ON CLIQUE OU QU'ON ÉCRIT
   La page se consulte seulement : rien ici ne modifie les fiches.
   ========================================================================== */

(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const champ = $("recherche"), effacer = $("effacer"), lettres = $("lettres");
  const nombre = $("nombre"), liste = $("liste"), pages = $("pages"), cadre = $("fiche");
  const SYMBOLES = "Symboles";

  /* Pour changer le nombre d'abréviations par page */
  const PAR_PAGE = 20;

  /* Ce qui est choisi en ce moment à l'écran. Lettre vide = toutes les abréviations.
     Pour changer la lettre choisie à l'ouverture : lettre: "A" par exemple */
  const etat = { lettre: "", mot: "", specialite: "", type: "", fiche: null, page: 0 };
  let resultats = [];


  /* ===== 01 — COMPARER DES MOTS =====
     « artere » trouve « Artère », « ACE » trouve « A.C.E. »,
     et « avant bras » ou « avantbras » trouvent « Avant-Bras ». */

  const simplifier = t => t.toLowerCase().replace(/œ/g, "oe").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’‘]/g, "'");
  const sansPoints = t => simplifier(t).replace(/[.\s-]/g, ""); /* enlève aussi les espaces et les traits d'union */

  /* Retient chaque texte déjà comparé : avec des milliers de fiches, la page reste rapide quand on écrit */
  const memoire = new Map();
  function simplifierUneFois(t) {
    if (!memoire.has(t)) memoire.set(t, simplifier(t));
    return memoire.get(t);
  }

  /* Le mot cherché, en acceptant qu'un espace ou un trait d'union soit oublié ou remplacé */
  function motif(mot) {
    const exact = t => t.replace(/[.*+?^${}()|[\]\\\/-]/g, "\\$&");
    const morceaux = simplifier(mot).split(/[\s\-'.,\/]+/).filter(Boolean);
    if (!morceaux.length) return exact(simplifier(mot));
    return morceaux.map(m => [...m].map(exact).join("-?")).join("[\\s\\-'.,\\/]*");
  }

  const proteger = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  /* Surligne le mot cherché, sans changer l'écriture du texte */
  function surligner(texte) {
    const mot = etat.mot.trim();
    if (!mot) return proteger(texte);
    let simple = "", places = [];
    [...texte].forEach((c, i) => { for (const l of simplifier(c)) { simple += l; places.push(i); } });
    const trouve = simple.match(new RegExp(motif(mot)));
    if (!trouve) return proteger(texte);
    const lettresTexte = [...texte], a = places[trouve.index], b = places[trouve.index + trouve[0].length - 1] + 1;
    const morceau = (x, y) => proteger(lettresTexte.slice(x, y).join(""));
    return morceau(0, a) + "<mark>" + morceau(a, b) + "</mark>" + morceau(b);
  }


  /* ===== 02 — RANGER LES FICHES ===== */

  /* Le bouton sous lequel chaque fiche se range. Ce qui ne commence pas par une lettre de A à Z
     (« 5-FU », « 3T », « /PP ») va sous « Symboles », même sans « symbole: true » dans donnees.js.
     Les fins de mots (« -algie », « -tomie ») vont sous la lettre qui suit le trait d'union : -algie sous A. */
  const premiereLettre = f => simplifier(f.abr).replace(/^-(?=[a-z])/, "").replace(/^æ/, "a")[0].toUpperCase();
  const groupes = new Map(FICHES.map(f => [f, f.symbole || !/[A-Z]/.test(premiereLettre(f)) ? SYMBOLES : premiereLettre(f)]));
  const groupeDe = f => groupes.get(f);

  /* Les lettres sont en ordre alphabétique. Sous « Symboles » : d'abord les symboles,
     dans l'ordre de donnees.js, puis les abréviations qui commencent par un chiffre ou un signe. */
  const cles = new Map(FICHES.map(f => [f, sansPoints(f.abr).replace(/æ/g, "ae").replace(/[^a-z0-9]/g, "")]));
  const ordre = new Intl.Collator();
  const enOrdre = fiches => fiches.sort((x, y) => ordre.compare(cles.get(x), cles.get(y)) || x.abr.length - y.abr.length);
  const toutes = [
    ...enOrdre(FICHES.filter(f => groupeDe(f) !== SYMBOLES)),
    ...FICHES.filter(f => f.symbole),
    ...enOrdre(FICHES.filter(f => !f.symbole && groupeDe(f) === SYMBOLES))
  ];

  const sensFiltres = f => f.sens.filter(s => (!etat.specialite || s.specialite === etat.specialite) && (!etat.type || s.type === etat.type));

  /* Le mot cherché, préparé une seule fois pour toutes les fiches */
  function preparerMot() {
    const brut = etat.mot.trim(), mot = motif(brut);
    return { brut, simple: simplifier(brut), motAbr: sansPoints(brut), partout: new RegExp(mot), enDebutDeMot: new RegExp("(^|[^a-z0-9])" + mot) };
  }

  /* Donne les significations à montrer dans la liste, ou rien si la fiche ne correspond pas */
  function correspond(fiche, { brut, simple, motAbr, partout, enDebutDeMot }) {
    const sens = sensFiltres(fiche);
    if (!sens.length) return null;
    if (!brut) return { fiche, sens, rang: 0 };
    const contient = (t, regle) => !!t && regle.test(simplifierUneFois(t));
    const ecritures = [fiche.abr, ...(fiche.aussi || [])];
    /* Symboles : on compare le signe tel quel */
    if (ecritures.includes(brut)) return { fiche, sens, rang: 0 };
    if (motAbr) {
      const abreviations = ecritures.map(e => simplifierUneFois(e).replace(/[.\s-]/g, ""));
      if (abreviations.includes(motAbr)) return { fiche, sens, rang: 1 };
      if (abreviations.some(a => a.startsWith(motAbr))) return { fiche, sens, rang: 2 };
    }
    /* Dans la description, le mot doit commencer comme un mot : « ace » ne trouve pas « placé » */
    const parTexte = s => [s.nom, s.anglais, s.appele, s.appelee].some(t => contient(t, partout)) || contient(s.texte, enDebutDeMot);
    /* Le type se cherche aussi, à partir de 4 lettres : « labo » trouve tout ce qui est « Labos » */
    const parType = s => simple.length >= 4 && simplifierUneFois(s.type).startsWith(simple);
    const trouves = sens.filter(s => parTexte(s) || parType(s));
    if (trouves.some(s => contient(s.nom, partout))) return { fiche, sens: trouves, rang: 3 };
    if (contient(fiche.precision, partout)) return { fiche, sens, rang: 3 };
    if (trouves.length) return { fiche, sens: trouves, rang: trouves.some(parTexte) ? 4 : 5 };
    return null;
  }


  /* ===== 03 — DESSINER LA COLONNE DE GAUCHE ===== */

  function dessinerLettres() {
    const cherche = etat.mot.trim() !== "";
    const remplies = new Set(toutes.filter(f => sensFiltres(f).length).map(groupeDe));
    /* « Tout » a une lettre vide : il montre toutes les abréviations */
    lettres.innerHTML = ["", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ", SYMBOLES].map(l => {
      const texte = l || "Tout";
      const vide = l && !remplies.has(l);
      const choisie = !cherche && l === etat.lettre;
      return `<button type="button" data-lettre="${l}" data-texte="${texte}" class="${texte.length > 1 ? "mot " : ""}${choisie ? "choisie" : ""}" aria-pressed="${choisie}"${vide && !choisie ? " disabled" : ""}>${texte}</button>`;
    }).join("");
  }

  function dessinerMenu(nom, titre, choix, premier) {
    const bouton = $("bouton-" + nom), valeur = etat[nom];
    bouton.innerHTML = `<span>${proteger(valeur || titre)}</span><i aria-hidden="true">▾</i>`;
    bouton.classList.toggle("actif", !!valeur);
    bouton.setAttribute("aria-label", valeur ? `${titre} : ${valeur}` : titre);
    $("menu-" + nom).innerHTML = ["", ...choix].map(c => {
      const vide = c && !toutes.some(f => f.sens.some(s => s[nom] === c));
      return `<button type="button" data-choix="${proteger(c)}" class="${c === valeur ? "choisie" : ""}"${vide ? " disabled" : ""}>${proteger(c || premier)}</button>`;
    }).join("");
  }

  function phraseNombre(n) {
    const ou = [];
    if (etat.specialite) ou.push("en " + etat.specialite);
    if (etat.type) ou.push((ou.length ? "" : "dans ") + "«\u00a0" + etat.type + "\u00a0»");
    if (!etat.mot.trim() && etat.lettre) ou.push(etat.lettre === SYMBOLES ? "parmi les symboles" : "à la lettre " + etat.lettre);
    else if (!ou.length) ou.push("dans toutes les lettres");
    return `${n} résultat${n > 1 ? "s" : ""} ${ou.join(", ")}`;
  }

  /* La ligne « 2 854 abréviations · 3 235 termes · 6 089 au total », au-dessus de la liste.
     Elle se recompte toute seule d'après donnees.js : rien à changer ici après un ajout. */
  const enChiffres = n => n.toLocaleString("fr-CA").replace(/\s/g, "\u00a0");
  const nombreTermes = FICHES.reduce((somme, f) => somme + f.sens.length, 0);
  $("total").textContent = `${enChiffres(FICHES.length)} abréviations · ${enChiffres(nombreTermes)} termes · ${enChiffres(FICHES.length + nombreTermes)} au total`;

  function dessinerTout() {
    const cherche = etat.mot.trim() !== "", mot = preparerMot();
    resultats = toutes.filter(f => cherche || !etat.lettre || groupeDe(f) === etat.lettre).map(f => correspond(f, mot)).filter(Boolean);
    if (cherche) resultats = resultats.map((r, i) => ({ r, i })).sort((x, y) => x.r.rang - y.r.rang || x.i - y.i).map(x => x.r);

    effacer.hidden = champ.value === "";
    dessinerLettres();
    dessinerMenu("specialite", "Spécialité", SPECIALITES, "Toutes");
    dessinerMenu("type", "Type", TYPES, "Tous");
    $("resume").hidden = !(cherche || etat.specialite || etat.type);
    $("total").hidden = !$("resume").hidden;
    nombre.textContent = phraseNombre(resultats.length);

    if (!resultats.some(r => r.fiche === etat.fiche)) etat.fiche = resultats.length ? resultats[0].fiche : null;
    etat.page = 0;
    dessinerListe();
    dessinerFiche();
  }


  /* Les numéros à montrer : tous jusqu'à 11 pages, sinon 1 … 12 13 14 15 16 17 18 … 40 */
  function numerosDePage(total, ici) {
    const suite = (debut, n) => Array.from({ length: n }, (_, i) => debut + i);
    if (total <= 11) return suite(0, total);
    if (ici < 6) return [...suite(0, 9), null, total - 1];
    if (ici > total - 7) return [0, null, ...suite(total - 9, 9)];
    return [0, null, ...suite(ici - 3, 7), null, total - 1];
  }

  function dessinerListe() {
    const total = Math.ceil(resultats.length / PAR_PAGE);
    etat.page = Math.max(0, Math.min(etat.page, total - 1));
    const debut = etat.page * PAR_PAGE;
    liste.innerHTML = resultats.slice(debut, debut + PAR_PAGE).map(r => {
      const choisie = r.fiche === etat.fiche;
      return `<button type="button" class="ligne${choisie ? " choisie" : ""}" data-numero="${toutes.indexOf(r.fiche)}"${choisie ? ' aria-current="true"' : ""}><b>${proteger(r.fiche.abr)}</b><span>${r.sens.map(s => surligner(s.nom)).join(", ")}</span></button>`;
    }).join("");
    liste.parentElement.scrollTop = 0;
    pages.hidden = total < 2;
    const fleche = (signe, page, nom) => `<button type="button" data-page="${page}" aria-label="${nom}"${page < 0 || page >= total ? " disabled" : ""}>${signe}</button>`;
    pages.innerHTML = fleche("‹", etat.page - 1, "Page précédente")
      + numerosDePage(total, etat.page).map(p => p === null ? "<span>…</span>" : `<button type="button" data-page="${p}" aria-label="Page ${p + 1}"${p === etat.page ? ' class="choisie" aria-current="page"' : ""}>${p + 1}</button>`).join("")
      + fleche("›", etat.page + 1, "Page suivante");
  }


  /* ===== 04 — DESSINER LA FICHE ===== */

  const LIEN = '<svg viewBox="0 0 18 18" width="14" height="14" stroke-width="1.8" aria-hidden="true"><path d="M10.5 2.5H15.5V7.5M15.5 2.5L8.5 9.5M7 3.5H4a1.5 1.5 0 0 0-1.5 1.5V14A1.5 1.5 0 0 0 4 15.5H13A1.5 1.5 0 0 0 14.5 14V11"/></svg>';
  const LOUPE = '<svg viewBox="0 0 20 20" width="30" height="30" stroke-width="1.6" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6"/><path d="M13 13l5 5"/></svg>';

  const groupe = (titre, valeur) => valeur ? `<div class="groupe"><dt>${titre}</dt><dd>${surligner(valeur)}</dd></div>` : "";

  function carte(s, i, visee) {
    return `<article class="carte${visee ? " visee" : ""}">
      <span class="numero">${i + 1}</span>
      <div class="contenu${s.texte ? " decrit" : ""}">
        <h3>${surligner(s.nom)}</h3>
        ${s.texte ? `<div class="description"><p>${surligner(s.texte)}${s.verifie ? "" : " <small>(à vérifier)</small>"}</p></div>` : ""}
        <dl class="etiquettes">${groupe("Type", s.type)}${groupe("Spécialité", s.specialite)}${groupe("Langue", s.langue)}${groupe("En anglais", s.anglais)}${groupe("Aussi appelé", s.appele)}${groupe("Aussi appelée", s.appelee)}</dl>
      </div>
      ${s.source ? `<a class="source" href="${proteger(s.source)}" target="_blank" rel="noopener" title="Ouvrir la source" aria-label="Ouvrir la source">${LIEN}</a>` : ""}
    </article>`;
  }

  function dessinerFiche() {
    cadre.scrollTop = 0;
    const f = etat.fiche;
    if (!f) return dessinerRien();
    const aussi = f.aussi ? "crit aussi " + f.aussi.join(", ") : "";
    const petit = f.precision ? f.precision + (aussi ? ", s'é" + aussi : "") : (aussi ? "S'é" + aussi : "");
    /* Avec un filtre, les cartes qui y correspondent sont colorées, sauf si elles y correspondent toutes */
    const visees = sensFiltres(f), distinguer = visees.length < f.sens.length;
    cadre.innerHTML = `<div class="titre"><h2>${proteger(f.abr)}</h2>${petit ? `<span>${proteger(petit)}</span>` : ""}</div>` + f.sens.map((s, i) => carte(s, i, distinguer && visees.includes(s))).join("");
    ajusterNoms();
  }

  function dessinerRien() {
    const mot = etat.mot.trim(), filtres = [etat.specialite, etat.type].filter(Boolean);
    const conseil = filtres.length ? (mot ? "Vérifie l'orthographe, ou cherche sans filtre." : "Essaie avec moins de filtres.") : "Vérifie l'orthographe, ou essaie avec un autre mot.";
    cadre.innerHTML = `<div class="rien"><span class="rond">${LOUPE}</span>
      <h2>${mot ? `Aucun résultat pour « ${proteger(mot)} »` : "Aucun résultat"}</h2><p>${conseil}</p>
      ${filtres.length ? `<button type="button" id="enlever">${filtres.length > 1 ? "Enlever les filtres" : "Enlever le filtre " + proteger(filtres[0])}</button>` : ""}</div>`;
  }

  /* Un nom trop long est écrit un peu plus petit pour tenir sur une ligne.
     Pour changer : 30 = grosseur normale, 24 = la plus petite permise. */
  function ajusterNoms() {
    if (window.innerWidth <= 1000) { cadre.querySelectorAll("h3").forEach(h => h.removeAttribute("style")); return; }
    cadre.querySelectorAll("h3").forEach(h => {
      let taille = 30;
      h.style.fontSize = "";
      h.style.whiteSpace = "nowrap";
      while (h.scrollWidth > h.clientWidth && taille > 24) { taille -= 0.5; h.style.fontSize = taille + "px"; }
      if (h.scrollWidth > h.clientWidth) h.style.whiteSpace = "";
    });
  }


  /* ===== 05 — LES CLICS ET LE CLAVIER ===== */

  function fermerMenus() {
    for (const nom of ["specialite", "type"]) { $("menu-" + nom).hidden = true; $("bouton-" + nom).setAttribute("aria-expanded", "false"); }
  }

  /* Après un choix de filtre, saute à une lettre qui contient quelque chose */
  function choisirFiltre(nom, valeur) {
    etat[nom] = valeur;
    if (etat.lettre && !etat.mot.trim() && !toutes.some(f => groupeDe(f) === etat.lettre && sensFiltres(f).length)) {
      const autre = toutes.find(f => sensFiltres(f).length);
      if (autre) etat.lettre = groupeDe(autre);
    }
    dessinerTout();
  }

  function viderRecherche() { champ.value = ""; etat.mot = ""; }

  champ.addEventListener("input", () => { etat.mot = champ.value; etat.fiche = null; dessinerTout(); });
  effacer.addEventListener("click", () => { viderRecherche(); etat.fiche = null; dessinerTout(); champ.focus(); });

  lettres.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    /* Cliquer sur la lettre déjà choisie l'enlève, et tout réapparaît */
    etat.lettre = !etat.mot.trim() && etat.lettre === b.dataset.lettre ? "" : b.dataset.lettre;
    viderRecherche();
    etat.fiche = null;
    dessinerTout();
  });

  /* « Réinitialiser » remet la page comme à l'ouverture */
  $("reinitialiser").addEventListener("click", () => {
    viderRecherche();
    Object.assign(etat, { lettre: "", specialite: "", type: "", fiche: null });
    dessinerTout();
  });

  for (const nom of ["specialite", "type"]) {
    $("bouton-" + nom).addEventListener("click", () => {
      const ouvrir = $("menu-" + nom).hidden;
      fermerMenus();
      $("menu-" + nom).hidden = !ouvrir;
      $("bouton-" + nom).setAttribute("aria-expanded", String(ouvrir));
    });
    $("menu-" + nom).addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      fermerMenus();
      choisirFiltre(nom, b.dataset.choix);
      $("bouton-" + nom).focus();
    });
  }

  liste.addEventListener("click", e => {
    const b = e.target.closest(".ligne");
    if (!b) return;
    etat.fiche = toutes[Number(b.dataset.numero)];
    liste.querySelectorAll(".ligne").forEach(l => {
      l.classList.toggle("choisie", l === b);
      if (l === b) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current");
    });
    dessinerFiche();
    if (window.innerWidth <= 1000) cadre.scrollIntoView({ behavior: "smooth" });
  });

  pages.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    etat.page = Number(b.dataset.page);
    dessinerListe();
    liste.firstElementChild.focus({ preventScroll: true });
  });

  cadre.addEventListener("click", e => {
    if (e.target.id === "enlever") { etat.specialite = ""; etat.type = ""; dessinerTout(); }
  });

  document.addEventListener("click", e => { if (!e.target.closest(".filtres")) fermerMenus(); });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (!$("menu-specialite").hidden || !$("menu-type").hidden) fermerMenus();
    else if (champ.value) { viderRecherche(); etat.fiche = null; dessinerTout(); champ.focus(); }
  });
  window.addEventListener("resize", ajusterNoms);

  dessinerTout();
})();
