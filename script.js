// =====================================================
// Kata JS 10 — Pilotes, avions et vols
// Les questions du TP 7, en JavaScript.
// Suis les TODO dans l'ordre. pilotes, avions et vols viennent de avion.js.
// Chaque fonction RETOURNE son résultat : les affichages sont en bas du fichier.
// =====================================================

// ---------- Partie 1 — Sur une seule table ----------

// TODO 1 — Question 1
// Les numéros des pilotes en service et les villes de départ de leurs vols.
// Retourne un tableau d'objets { numPil, villeDep }.
function pilotesEtVillesDepart() {
  const tabPilote = vols.map((vol) => {
    return { numPil: vol.numPil, villeDep: vol.villeDep };
  });
  return tabPilote;
}

// TODO 2 — Question 2
// Les vols au départ d'Oslo allant à Paris et décollant avant 18 heures.
// Retourne les vols entiers.
function volsOsloParis() {
  const volsOp = vols.filter((vol) => {
    return (
      vol.villeDep === "Oslo" && vol.villeAr === "Paris" && vol.heureDep < 18
    );
  });

  return volsOp;
}

// ---------- Partie 2 — Jointures et calculs ----------

// TODO 3 — Les jointures
// trouverPilote(3) retourne l'objet du pilote numéro 3.
// trouverAvion(4) retourne l'objet de l'avion numéro 4.
function trouverPilote(numPil) {
  const piloteNum3 = pilotes.find((pilote) => {
    return pilote.numPil === numPil;
  });
  return piloteNum3;
}

function trouverAvion(numAvion) {
  const avionNum4 = avions.find((avion) => {
    return avion.numAvion === numAvion;
  });
  return avionNum4;
}

// TODO 4 — Question 3
// Les villes de départ des vols des pilotes habitant à Nice.
// Retourne un tableau de villes.

function villesDepartPilotesNice() {
  const volsNice = vols.filter((vol) => {
    const pilote = trouverPilote(vol.numPil);
    return pilote.adresse === "Nice";
  });

  const departVols = volsNice.map((vol) => {
    return vol.villeDep;
  });
  return departVols;
}

// TODO 5 — Question 4
// a. dureeVol(vol) retourne la durée d'un vol, en heures.
// b. dureeMoyenneVersParis() retourne le temps moyen d'un vol à destination de Paris.
function dureeVol(vol) {
  const dureeH = vol.heureAr - vol.heureDep;
  return dureeH;
}
function dureeMoyenneVersParis() {
  const volsParis = vols.filter((vol) => {
    return vol.villeAr === "Paris";
  });
  const dureesParis = volsParis.map((vol) => {
    return dureeVol(vol);
  });
  let totalDuree = 0;
  for (const d of dureesParis) {
    totalDuree = totalDuree + d;
  }
  return totalDuree / dureesParis.length;
}

// TODO 6 — Question 5
// Le nombre de vols de chaque pilote.
// Retourne un tableau d'objets { nomPil, nbVols }.
function nombreDeVolsParPilote() {
  const parPilote = pilotes.map((pilote) => {
    const nbVols = vols.filter((vol) => {
      return vol.numPil === pilote.numPil;
    }).length;
    return { nomPil: pilote.nomPil, nbVols: nbVols };
  });
  return parPilote;
}

// TODO 7 — Question 6
// Le nom des pilotes qui ont volé sur un avion localisé à Paris,
// chaque nom une seule fois. Retourne un tableau de noms.
function pilotesAvionsDeParis() {
  let nomsPilotes = [];
  for (const vol of vols) {
    const avion = trouverAvion(vol.numAvion);
    if (avion.loc === "Paris") {
      const pilote = trouverPilote(vol.numPil);
      if (!nomsPilotes.includes(pilote.nomPil)) {
        nomsPilotes.push(pilote.nomPil);
      }
    }
  }
  return nomsPilotes;
}

// TODO 8 — Question 7
// Pour chaque avion, son nom et le nombre de vols effectués,
// y compris les avions qui n'ont fait aucun vol.
// Retourne un tableau d'objets { nomAvion, nbVols }.
function nombreDeVolsParAvion() {
      const parAvion = avions.map((avion) => {
    const nbVols = vols.filter((vol) => {
      return vol.numAvion === avion.numAvion;
    }).length;
    return { nomAvion: avion.nomAvion, nbVols: nbVols };
  });
  return parAvion;
}



// ---------- Affichages (ne pas modifier) ----------

console.log("Question 1");
console.table(pilotesEtVillesDepart());

console.log("Question 2");
console.table(volsOsloParis());

console.log("Question 3");
console.table(villesDepartPilotesNice());

console.log("Question 4");
console.log(dureeMoyenneVersParis());

console.log("Question 5");
console.table(nombreDeVolsParPilote());

console.log("Question 6");
console.table(pilotesAvionsDeParis());

console.log("Question 7");
console.table(nombreDeVolsParAvion());

console.log(trouverPilote(3).nomPil);
console.log(trouverAvion(4).nomAvion);

// =====================================================
// Questions de recul (réponds en commentaire ici)
// 1. Non on n'a pas perdu le Concorde, il apparait toujours dans le tableau de resultats en JS.
// Le .map renvoie déjà un tableau complet de 6 avions (peu importe si le concorde a fait 0 vol).
// Le .filter vient après pour filtrer les vols pour chaque avion et faire le calcul pour chaque ligne du tableau renvoyé au début par le .map

// 
// 2. Pour moi le plus simple a ete la question 1, car il n'y avait qu'un seul tableau à retourner avec les éléments qu'on voulait.
// Il n'y avait pas d'imbrication de fonction les unes dans les autres. C'était pareil pourn le SQL à mon sens, on allait chercher dès le début les informations qu'on voulait,
// qui se trouvait dans la table vol. //
// 3. Il faut aller chercher dans chacun des 9 vols les informations recherchées :  le numero de l'avion, le numero du pilote , puis aller dans le tableau pilotes, et faire encore chacune des ligne,
// trouver le nom du pilote. Mais il faut d'abord faire chacune des lignes du tableau des vols.
// On est dans le cas d'un petit tableau donc .includes fonctionne, mais il faudrait trouver une autre alternative si l'on avait un tableau de millions de lignes.
// =====================================================
