const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

it('pensées du jour : 365 phrases, aucune en double', () => {
  const { PENSEES } = require('./pensees.js');
  assert.equal(PENSEES.length, 365);
  assert.equal(new Set(PENSEES).size, 365);
});
const {
  stripAccents, trunc,
  normCommune, normalizeCommune,
  normalizeDate, normalizeHoraire, fmtDate, fmtCardDate, todayLocal, addJoursIso,
  normalizeMat, matIncludes,
  escapeICS, foldICSLine, parseHoraireICS, parseDateICS, buildICS,
  resumeLogsTexte,
  suppressionAboutie,
  nouveautesNonVues, luFusion, luFusionDate, luAEnvoyer,
  genererDatesCycle, joursFeries,
  evenementsOutlook, idOutlook,
  anneesListe,
  anneeReference,
  anneeIncluse,
  lsKey, migrerLocalStorage, purgerCacheAteliers,
  comparerHistorique,
  comparerSaisie,
  ampmDepuisHoraire, statutSelonDate,
  kpiHistorique,
} = require('./utils.js');

// ── stripAccents ──────────────────────────────────────────────────────────────
describe('stripAccents', () => {
  it('enlève les accents et met en minuscule', () => assert.equal(stripAccents('Éàüî'), 'eaui'));
  it('chaîne vide → chaîne vide',              () => assert.equal(stripAccents(''), ''));
  it('null → ne plante pas',                   () => assert.equal(stripAccents(null), ''));
});

// ── trunc ─────────────────────────────────────────────────────────────────────
describe('trunc', () => {
  it('tronque à n caractères, « … » compris',  () => assert.equal(trunc('abcdef', 4), 'abc…'));
  it('ne tronque pas si assez court',  () => assert.equal(trunc('abc', 10), 'abc'));
  it('null → chaîne vide',             () => assert.equal(trunc(null, 5), ''));
});

// ── normCommune ───────────────────────────────────────────────────────────────
describe('normCommune', () => {
  it('supprime le code postal entre parenthèses', () => assert.equal(normCommune('Agen (47000)'), 'Agen'));
  it('laisse la commune sans code inchangée',     () => assert.equal(normCommune('Agen'), 'Agen'));
  it('null → chaîne vide',                        () => assert.equal(normCommune(null), ''));
});

// ── normalizeCommune ──────────────────────────────────────────────────────────
describe('normalizeCommune', () => {
  it('applique le COMMUNE_MAP',        () => assert.equal(normalizeCommune('VILLENEUVE-SUR-LOT'), 'VILLENEUVE SUR LOT'));
  it('met en majuscules et retire le code « (47) »', () => assert.equal(normalizeCommune('Agen (47)'), 'AGEN'));
  it('null → chaîne vide',             () => assert.equal(normalizeCommune(null), ''));
});

// ── normalizeDate ─────────────────────────────────────────────────────────────
describe('normalizeDate', () => {
  it('yyyy-MM-dd reste inchangé',         () => assert.equal(normalizeDate('2026-06-16'), '2026-06-16'));
  it('ISO datetime → date seule',         () => assert.equal(normalizeDate('2026-06-16T09:00:00'), '2026-06-16'));
  it('dd/MM/yyyy → yyyy-MM-dd',           () => assert.equal(normalizeDate('16/06/2026'), '2026-06-16'));
  it('vide → chaîne vide',               () => assert.equal(normalizeDate(''), ''));
  it('null → chaîne vide',               () => assert.equal(normalizeDate(null), ''));
});

// ── normalizeHoraire ──────────────────────────────────────────────────────────
describe('normalizeHoraire', () => {
  it('HHhmm → HH:mm',                    () => assert.equal(normalizeHoraire('09H30'), '09:30'));
  it('HH:mm:ss → HH:mm',                 () => assert.equal(normalizeHoraire('14:00:00'), '14:00'));
  it('ISO time → HH:mm',                 () => assert.equal(normalizeHoraire('2026-06-16T09:30:00'), '09:30'));
  it('vide → chaîne vide',               () => assert.equal(normalizeHoraire(''), ''));
  it('null → chaîne vide',               () => assert.equal(normalizeHoraire(null), ''));
});

// ── fmtDate ───────────────────────────────────────────────────────────────────
describe('fmtDate', () => {
  it('retourne jour + date lisible',      () => assert.match(fmtDate('2026-07-09'), /^(Dim|Lun|Mar|Mer|Jeu|Ven|Sam) \d{2}\/\d{2}\/\d{4}$/));
  it('null → chaîne vide',               () => assert.equal(fmtDate(null), ''));
  it('nettoie un datetime ISO complet (colonne Date GAS non formatée)', () => {
    assert.equal(fmtDate('2026-10-04T22:00:00.000Z'), 'Dim 04/10/2026');
  });
});

// ── addJoursIso ──────────────────────────────────────────────────────────────
describe('addJoursIso', () => {
  it('ajoute des jours sans franchir de mois', () => assert.equal(addJoursIso('2026-09-17', 3), '2026-09-20'));
  it('franchit correctement une fin de mois',  () => assert.equal(addJoursIso('2026-09-29', 3), '2026-10-02'));
  it('franchit correctement une fin d\'année', () => assert.equal(addJoursIso('2026-12-30', 3), '2027-01-02'));
  it('n=0 retourne la même date',              () => assert.equal(addJoursIso('2026-09-17', 0), '2026-09-17'));
  it('retourne chaîne vide sur entrée vide',   () => assert.equal(addJoursIso('', 3), ''));
});

// ── fmtCardDate ───────────────────────────────────────────────────────────────
describe('fmtCardDate', () => {
  it('retourne {day, month, jour}',       () => {
    const r = fmtCardDate('2026-07-09');
    assert.equal(typeof r.day,   'string');
    assert.equal(typeof r.month, 'string');
    assert.equal(typeof r.jour,  'string');
  });
  it('null → objet vide',                () => {
    const r = fmtCardDate(null);
    assert.equal(r.day, '');
    assert.equal(r.month, '');
  });
});

// ── todayLocal ────────────────────────────────────────────────────────────────
describe('todayLocal', () => {
  it('retourne yyyy-MM-dd',              () => assert.match(todayLocal(), /^\d{4}-\d{2}-\d{2}$/));
});

// ── normalizeMat ──────────────────────────────────────────────────────────────
describe('normalizeMat', () => {
  it('enlève accents et espaces',         () => assert.equal(normalizeMat('Vidéoprojecteur'), 'videoprojecteur'));
  it('enlève le s final',                () => assert.equal(normalizeMat('tablettes'), 'tablette'));
  it('null → chaîne vide',               () => assert.equal(normalizeMat(null), ''));
});

// ── matIncludes ───────────────────────────────────────────────────────────────
describe('matIncludes', () => {
  it('trouve un item avec accents différents', () => assert.ok(matIncludes(['Vidéoprojecteur'], 'Videoprojecteur')));
  it('retourne false si absent',              () => assert.ok(!matIncludes(['Tablette'], 'Scanner')));
  it('tableau vide → false',                  () => assert.ok(!matIncludes([], 'Tablette')));
  it('null → false',                          () => assert.ok(!matIncludes(null, 'Tablette')));
});

// ── escapeICS ────────────────────────────────────────────────────────────────
describe('escapeICS', () => {
  it('échappe backslash',     () => assert.ok(escapeICS('a\\b').includes('\\\\')));
  it('échappe point-virgule', () => assert.ok(escapeICS('a;b').includes('\\;')));
  it('échappe virgule',       () => assert.ok(escapeICS('a,b').includes('\\,')));
  it('échappe newline',       () => assert.ok(escapeICS('a\nb').includes('\\n')));
  it('null → chaîne vide',    () => assert.equal(escapeICS(null), ''));
});

// ── foldICSLine ───────────────────────────────────────────────────────────────
describe('foldICSLine', () => {
  it('ligne ≤75 chars inchangée',     () => { const l = 'A'.repeat(75); assert.equal(foldICSLine(l), l); });
  it('ligne >75 chars foldée en \\r\\n', () => {
    const l = 'A'.repeat(100);
    assert.ok(foldICSLine(l).includes('\r\n'));
  });
});

// ── parseHoraireICS ───────────────────────────────────────────────────────────
describe('parseHoraireICS', () => {
  it('09H30 → {hh:"09", mm:"30"}', () => assert.deepEqual(parseHoraireICS('09H30'), { hh: '09', mm: '30' }));
  it('null → défaut 09:00',         () => assert.deepEqual(parseHoraireICS(null),   { hh: '09', mm: '00' }));
});

// ── parseDateICS ─────────────────────────────────────────────────────────────
describe('parseDateICS', () => {
  it('date ISO → {y, mo, j}',  () => assert.deepEqual(parseDateICS('2026-06-16'), { y:'2026', mo:'06', j:'16' }));
  it('chaîne vide → null',     () => assert.equal(parseDateICS(''), null));
  it('null → null',            () => assert.equal(parseDateICS(null), null));
});

// ── buildICS ──────────────────────────────────────────────────────────────────
describe('buildICS', () => {
  const evt = { _id: 'test-001', date: '2026-07-09', horaire: '09H00', thematique: 'Atelier', commune: 'Agen', statut: 'Planifié', conseiller: 'Paul' };
  it('produit un fichier ICS valide',    () => {
    const ics = buildICS([evt]);
    assert.ok(ics.startsWith('BEGIN:VCALENDAR'));
    assert.ok(ics.includes('BEGIN:VEVENT'));
    assert.ok(ics.includes('END:VEVENT'));
    // RFC 5545 : chaque ligne se termine par CRLF, la dernière aussi.
    assert.ok(ics.endsWith('END:VCALENDAR\r\n'));
  });
  it('ignore les événements sans date', () => {
    const ics = buildICS([{ _id: 'x', date: '', thematique: 'Test' }]);
    assert.ok(!ics.includes('BEGIN:VEVENT'));
  });
  it('tableau vide → pas de VEVENT',    () => {
    const ics = buildICS([]);
    assert.ok(!ics.includes('BEGIN:VEVENT'));
  });
});

// ── resumeLogsTexte ──────────────────────────────────────────────────────────
// Parsing du format écrit par logGas. Il cassera silencieusement le jour où ce
// format changera : c'est précisément ce que ces deux cas verrouillent.
describe('resumeLogsTexte', () => {
  // Lignes réelles du Journal Admin NextStep, 21/09/2026 — 3 connexions.
  const JOURNAL = [
    ['12:06:52', 'GAS getAll #2 — ok en 1.2 s'],
    ['12:06:50', 'GAS getAll #1 — HTTP 404 en 8.1 s'],
    ['12:06:36', 'GAS checkPassword #2 — ok en 2.1 s'],
    ['12:06:33', 'GAS checkPassword #1 — bloqué — abandonné après 12s en 12.0 s'],
    ['11:51:52', 'GAS logLogin #1 — bloqué — abandonné après 12s en 12.0 s'],
  ].map(([t, msg]) => {
    const [h, m, s] = t.split(':').map(Number);
    return { t, msg, type: 'info', ts: new Date(2026, 8, 21, h, m, s).getTime() };
  });

  it('compte les pertes et le temps passé à attendre des réponses mortes', () => {
    const txt = resumeLogsTexte(JOURNAL, 'NEXTSTEP');
    assert.match(txt, /^JOURNAL NEXTSTEP — 5 appels serveur/);
    assert.match(txt, /perdus : 3\/5 \(60%\)/);
    // 8.1 + 12.0 + 12.0 arrondi
    assert.match(txt, /reponses mortes : 32s/);
    // Un échec dont l'heure locale diffère de l'heure UTC ne doit pas changer
    // de tranche : le journal affiche l'heure locale, le résumé aussi.
    assert.match(txt, /par heure  \(perdus\/total\) : .*11: 1\/1/);
  });

  // Le suffixe « (file N s) » mesure l'attente AVANT le depart du fetch,
  // ajoutee le 22/09/2026 (AG-005). Deux pieges verrouilles ici :
  //  - le motif d'echec contient lui-meme « apres 12s », donc la regex doit
  //    trouver le BON « en N s » et ne pas se laisser prendre par le suffixe ;
  //  - les lignes deja dans le localStorage des conseillers n'ont pas ce
  //    suffixe, et doivent rester lisibles.
  // La file d'attente client a vécu du 22 au 23/09/2026 : ses lignes portent
  // un suffixe « (file N s) » qui ne doit ni les faire ignorer ni amputer le motif.
  it('lit les lignes à suffixe « (file N s) » du 22-23/09/2026', () => {
    const ts = (h, m, sec) => new Date(2026, 8, 22, h, m, sec).getTime();
    const avecFile = [
      { t: '12:19:43', ts: ts(12,19,43), type: 'err',
        msg: 'GAS getAll #1 — bloqué — abandonné après 12s en 12.0 s (file 24.3 s)' },
      { t: '12:19:31', ts: ts(12,19,31), type: 'ok',
        msg: 'GAS saveEntry #2 — ok en 1.4 s (file 12.1 s)' },
    ];
    const txt = resumeLogsTexte(avecFile, 'NEXTSTEP');
    assert.doesNotMatch(txt, /aucune au format attendu/);
    assert.match(txt, /bloqué — abandonné après 12s  12\.0s/);
  });

  // Un refus serveur (ok:false) a ete LIVRE : le compter comme perte ferait
  // monter le taux de pertes a chaque mot de passe errone (AG-004).
  it('compte les refus serveur a part, ni pertes ni durees livrees', () => {
    const avecRefus = [...JOURNAL, { t: '12:07:10', ts: new Date(2026, 8, 21, 12, 7, 10).getTime(), type: 'err',
      msg: 'GAS saveMany #1 — serveur : Écriture concurrente en cours, réessayez en 20.1 s' }];
    const txt = resumeLogsTexte(avecRefus, 'NEXTSTEP');
    assert.match(txt, /perdus : 3\/6/);
    assert.match(txt, /refus serveur \(livres, hors pertes\) : 1 — 12:07:10 saveMany serveur : Écriture concurrente/);
    assert.match(txt, /mediane 2\.1s/);
  });

  // Doublage porté le 23/09/2026. Un doublon annulé (le jumeau a répondu)
  // n'est ni une perte ni une réussite ; un « #Nb ok » est une lecture sauvée.
  it('compte les doublons : annulés hors compte, sauvetages à part', () => {
    const at = (sec) => new Date(2026, 8, 23, 10, 0, sec).getTime();
    const j = [
      { t: '10:00:30', ts: at(30), type: 'info', msg: 'GAS getComptes #1b — annulé — le jumeau a répondu en 2.0 s' },
      { t: '10:00:28', ts: at(28), type: 'ok',   msg: 'GAS getComptes #1 — ok en 9.0 s' },
      { t: '10:00:09', ts: at(9),  type: 'info', msg: 'GAS getAll #1 — annulé — le jumeau a répondu en 9.0 s' },
      { t: '10:00:09', ts: at(9),  type: 'ok',   msg: 'GAS getAll #1b — ok en 1.9 s' },
    ];
    const txt = resumeLogsTexte(j, 'NEXTSTEP');
    assert.match(txt, /perdus : 0\/2 \(0%\)  \[\+2 doublons annules, hors compte\]/);
    assert.match(txt, /doublons non annules : 1 — 1 ont sauve la lecture, 0 en echec  \(\+1 annules/);
  });

  it('lit les lignes « API » (depuis la bascule du 25/09/2026) comme les anciennes « GAS »', () => {
    const logs = [
      { t: '12:26:14', ts: Date.UTC(2026, 8, 25, 10, 26, 14), type: 'ok', msg: 'API getAll #1 — ok en 0.1 s' },
      { t: '12:26:11', ts: Date.UTC(2026, 8, 25, 10, 26, 11), type: 'ok', msg: 'GAS getComptes #1 — ok en 0.2 s' },
    ];
    assert.match(resumeLogsTexte(logs, 'NEXTSTEP'), /— 2 appels serveur/);
  });

  it('ignore les lignes qui ne sont pas des appels serveur, et le journal vide', () => {
    const melange = [...JOURNAL, { t: '12:00:00', msg: '221 ateliers chargés (2026)', type: 'ok', ts: Date.now() }];
    assert.match(resumeLogsTexte(melange, 'NEXTSTEP'), /— 5 appels serveur/);
    assert.equal(resumeLogsTexte([], 'NEWGEN'), 'JOURNAL NEWGEN : aucun appel serveur enregistré.');
  });
});

// ── Cloisonnement du stockage local ──────────────────────────────────────────
// Les deux applis partagent une origine GitHub Pages, donc un localStorage.
// Ces deux cas verrouillent ce qui a coûté cher le 21/09/2026 : des clés
// identiques faisaient écrire chaque appli dans les données de l'autre.
describe('lsKey / migrerLocalStorage', () => {
  // Faux localStorage : même contrat (getItem rend null si absent).
  const faire = (init) => {
    const d = Object.assign({}, init);
    return {
      getItem: (k) => (k in d ? d[k] : null),
      setItem: (k, v) => { d[k] = String(v); },
      removeItem: (k) => { delete d[k]; },
      _d: d,
    };
  };

  it('préfixe chaque clé par l\'appli, sans jamais rendre la clé nue', () => {
    assert.match(lsKey('adm_dark'), /^(nextstep|newgen):adm_dark$/);
    assert.notEqual(lsKey('adm_dark'), 'adm_dark');
  });

  it('migre les anciennes préférences sans écraser un réglage déjà cloisonné', () => {
    const s = faire({ adm_dark: '1', f_annee: '2025', [lsKey('f_annee')]: '2026' });
    const n = migrerLocalStorage(s);
    assert.equal(s.getItem(lsKey('adm_dark')), '1');   // repris
    assert.equal(s.getItem(lsKey('f_annee')), '2026'); // NON écrasé
    assert.equal(n, 1);
    // L'ancienne clé survit : un onglet resté sur la version précédente
    // l'utilise encore, la supprimer lui ferait perdre ses réglages.
    assert.equal(s.getItem('adm_dark'), '1');
    // Rejouer la migration ne change plus rien.
    assert.equal(migrerLocalStorage(s), 0);
  });

  it('ne ressuscite pas une clé que l\'utilisateur vient de supprimer', () => {
    // Régression du 22/09/2026 : « 👤 Changer » vide la clé cloisonnée, mais
    // l'ancienne clé partagée subsiste. La migration, rejouée à chaque
    // chargement de page, la recopiait et faisait revenir l'identité quittée.
    const s = faire({ adm_conseiller: 'Michel Aswad' });
    assert.equal(migrerLocalStorage(s), 1);
    assert.equal(s.getItem(lsKey('adm_conseiller')), 'Michel Aswad');
    s.removeItem(lsKey('adm_conseiller'));        // l'utilisateur change d'identité
    assert.equal(migrerLocalStorage(s), 0);        // rechargement de page
    assert.equal(s.getItem(lsKey('adm_conseiller')), null);
  });
});

// ── suppressionAboutie ──────────────────────────────────────────────────────
// Le piège : « Feuille introuvable » contient aussi « introuvable », et c'est
// une vraie panne. Un test sur le mot seul la ferait passer pour un succès.
describe('suppressionAboutie', () => {
  it('compte « Entrée introuvable » comme une suppression faite, pas les autres refus', () => {
    assert.equal(suppressionAboutie({ ok: true }), true);
    assert.equal(suppressionAboutie({ ok: false, error: 'Entrée introuvable' }), true);
    assert.equal(suppressionAboutie({ ok: false, error: 'Feuille introuvable' }), false);
    assert.equal(suppressionAboutie({ ok: false, error: 'Écriture concurrente en cours, réessayez' }), false);
    assert.equal(suppressionAboutie(undefined), false);
  });
});

// ── Années chargées (AG-007) ──────────────────────────────────────────────
describe('années chargées', () => {
  it('relit l ancien format et le nouveau, normalise et choisit la plus récente', () => {
    assert.deepEqual(anneesListe('2026'), ['2026']);
    assert.deepEqual(anneesListe('2027, 2026,2026,x'), ['2026', '2027']);
    assert.deepEqual(anneesListe(''), [String(new Date().getFullYear())]);
    const c = new Date().getFullYear();
    // L'année en cours si elle est chargée, sinon la plus récente (AG-007).
    assert.equal(anneeReference(`${c+1},${c},${c-1}`), String(c));
    assert.equal(anneeReference(`${c-2},${c-1}`), String(c-1));
    assert.equal(anneeIncluse('2026,2027', '2027-03-15'), true);
    assert.equal(anneeIncluse('2026', '2027-03-15'), false);
  });
});

// ── comparerHistorique ─────────────────────────────────────
describe('comparerHistorique', () => {
  const liste = [
    { _id: 'a', date: '2026-11-02', horaire: '15:00', orienteur: 'Cité Scolaire - Collège Jean Monnet' },
    { _id: 'b', date: '2026-11-02', horaire: '9:30',  orienteur: 'Convergence' },
    { _id: 'c', date: '2026-11-02', horaire: '14:00', orienteur: 'Cité Scolaire - Collège Jean Monnet' },
    { _id: 'd', date: '2026-10-05', horaire: '09:30', orienteur: '' },
  ];
  it('même date : ordre chronologique, quel que soit l\'ordre d\'enregistrement', () => {
    assert.deepEqual([...liste].sort((x, y) => comparerHistorique(x, y, 1)).map(e => e._id), ['d', 'b', 'c', 'a']);
  });
  it('même date et même heure : orienteur départage', () => {
    const x = { date: '2026-11-02', horaire: '14:00', orienteur: 'Convergence' };
    const y = { date: '2026-11-02', horaire: '14:00', orienteur: 'Cité Scolaire' };
    assert.ok(comparerHistorique(y, x, 1) < 0);
  });
  it('date décroissante : les dates s\'inversent, pas l\'ordre à l\'intérieur d\'un jour', () => {
    assert.deepEqual([...liste].sort((x, y) => comparerHistorique(x, y, -1)).map(e => e._id), ['b', 'c', 'a', 'd']);
  });
});

// ── ampmDepuisHoraire ──────────────────────────────────────
describe('ampmDepuisHoraire', () => {
  it('seuil à 12:00 : 11:59 → AM, 12:00 → PM, 9:30 sans zéro → AM', () => {
    assert.deepEqual(['11:59', '12:00', '9:30', '14:30'].map(ampmDepuisHoraire), ['AM', 'PM', 'AM', 'PM']);
  });
  it('horaire vide ou illisible → rien (le champ n\'est pas touché)', () => {
    assert.deepEqual(['', null, 'matin', '25:00'].map(ampmDepuisHoraire), ['', '', '', '']);
  });
});

// ── kpiHistorique ──────────────────────────────────────────
describe('kpiHistorique', () => {
  const liste = [
    { statut: 'Planifié', inscrits: 8 },
    { statut: 'Réalisé', inscrits: 10, presents: 7 },
    { statut: 'Réalisé', inscrits: '6', presents: '5' },
    { statut: 'Annulé', inscrits: 4 },
    { statut: 'Reporté' },
    { statut: 'Non réalisé' },
  ];
  it('le total compte tous les statuts, et les tuiles s\'additionnent au total', () => {
    const k = kpiHistorique(liste);
    assert.equal(k.total, 6);
    assert.equal(k.planifies + k.realises + k.annules + k.autres, k.total);
    assert.deepEqual(k.pct, { planifies: 17, realises: 33, annules: 17, autres: 33 });
  });
  it('inscrits et présents sur les seuls réalisés (taux de présence)', () => {
    const k = kpiHistorique(liste);
    assert.deepEqual([k.inscrits, k.presents, k.tx], [16, 12, 75]);
    assert.equal(kpiHistorique([]).tx, 0);
  });
});

// ── conflitsDeLEntree (panneau latéral, 26/09/2026) ─────────────────────────
describe('conflitsDeLEntree', () => {
  const { conflitsDeLEntree } = require('./utils.js');
  const { findOrdinateursConflicts, findMobileClassConflicts } = require('./logic.js');
  const at = (id, conseiller, date, nb) => ({ _id: id, conseiller, date, horaire: '09:00', ampm: 'AM', statut: 'Planifié', materiel: ['Classe mobile'], nb_ordinateurs: nb });
  const autres = [at('a', 'Alice', '2026-10-05', 8)];
  it('déplacer un atelier sur une date déjà prise : conflit de stock et de Classe mobile signalés', () => {
    const c = conflitsDeLEntree(autres, at('b', 'Bruno', '2026-10-05', 6), findOrdinateursConflicts, findMobileClassConflicts);
    assert.equal(c.ordi.length, 1);
    assert.equal(c.ordi[0].total, 14);
    assert.equal(c.mobile.length, 1);
  });
  it('sur une date libre, ou déjà enregistré ailleurs dans la liste : rien, et pas compté deux fois', () => {
    const libre = conflitsDeLEntree(autres, at('b', 'Bruno', '2026-10-06', 6), findOrdinateursConflicts, findMobileClassConflicts);
    assert.deepEqual([libre.ordi.length, libre.mobile.length], [0, 0]);
    // L'ancienne version de l'atelier (même _id) est remplacée, pas additionnée.
    const deplace = conflitsDeLEntree([...autres, at('b', 'Bruno', '2026-10-05', 6)], at('b', 'Bruno', '2026-10-06', 6), findOrdinateursConflicts, findMobileClassConflicts);
    assert.deepEqual([deplace.ordi.length, deplace.mobile.length], [0, 0]);
  });
});

// ── matierePanneau (case Classe mobile du panneau latéral) ─────────────────
describe('matierePanneau', () => {
  const { matierePanneau } = require('./utils.js');
  it('cocher ajoute la Classe mobile une seule fois, décocher la retire, le reste est gardé', () => {
    assert.deepEqual(matierePanneau({ materiel: ['Ordinateur'] }, true), ['Ordinateur', 'Classe mobile']);
    assert.deepEqual(matierePanneau({ materiel: ['Classe mobile', 'Ordinateur'] }, true), ['Ordinateur', 'Classe mobile']);
    assert.deepEqual(matierePanneau({ materiel: ['classe mobiles', 'Ordinateur'] }, false), ['Ordinateur']);
  });
  it('accepte le texte « a|b » et un matériel absent', () => {
    assert.deepEqual(matierePanneau({ materiel: 'Ordinateur|Classe mobile' }, false), ['Ordinateur']);
    assert.deepEqual(matierePanneau({}, true), ['Classe mobile']);
  });
});

// ── debutApres1530 (onglet Anomalies, 25/10/2026) ─────────────────────────
describe('debutApres1530', () => {
  const { debutApres1530 } = require('./utils.js');
  it('signale un début après 15 h 30, quel que soit le format', () => {
    assert.equal(debutApres1530({ horaire: '15:31', statut: 'Planifié' }), true);
    assert.equal(debutApres1530({ horaire: '16H00', statut: 'Réalisé' }), true);
  });
  it('rien à 15 h 30 pile, avant, sans horaire, ou si annulé', () => {
    assert.equal(debutApres1530({ horaire: '15:30', statut: 'Planifié' }), false);
    assert.equal(debutApres1530({ horaire: '14:30', statut: 'Planifié' }), false);
    assert.equal(debutApres1530({ horaire: '', statut: 'Planifié' }), false);
    assert.equal(debutApres1530({ horaire: '17:00', statut: 'Annulé' }), false);
  });
});

// ── ordiSansClasseMobile (onglet Anomalies) ────────────────────────────────
describe('ordiSansClasseMobile', () => {
  const { ordiSansClasseMobile } = require('./utils.js');
  it('signale un nombre d\'ordinateurs sans la case Classe mobile', () => {
    assert.equal(ordiSansClasseMobile({ nb_ordinateurs: 5, materiel: [] }), true);
    assert.equal(ordiSansClasseMobile({ nb_ordinateurs: '5', materiel: 'Ordinateur' }), true);
  });
  it('rien si la case est cochée ou si le nombre est vide/nul', () => {
    assert.equal(ordiSansClasseMobile({ nb_ordinateurs: 5, materiel: ['Classe mobile'] }), false);
    assert.equal(ordiSansClasseMobile({ nb_ordinateurs: 5, materiel: 'Ordinateur|classe mobiles' }), false);
    assert.equal(ordiSansClasseMobile({ nb_ordinateurs: '', materiel: [] }), false);
    assert.equal(ordiSansClasseMobile({ nb_ordinateurs: 0, materiel: [] }), false);
  });
});

describe('visibiliteEffective', () => {
  it('une clé absente vaut la même chose sur Index et dans l\'Admin (28/09/2026)', () => {
    const { visibiliteEffective } = require('./utils.js');
    const v = visibiliteEffective({ saisie: true });
    assert.equal(v.gestion_ordi, true);
    assert.equal(v.agenda, false);
    assert.equal(visibiliteEffective({ gestion_ordi: false }).gestion_ordi, false);
    assert.equal(visibiliteEffective({ gestion_ordi: 'false' }).gestion_ordi, false);
    assert.equal(visibiliteEffective(null).historique, true);
    assert.equal(visibiliteEffective({}).bilans, true, 'Mes bilans ouvert par défaut, masquable par l\'Admin (04/10/2026)');
    assert.equal(visibiliteEffective({ bilans: false }).bilans, false);
    assert.equal(visibiliteEffective({}).collegues, true, 'Collègues visible par défaut (comme avant), masquable par l\'Admin (08/12/2026)');
    assert.equal(visibiliteEffective({ collegues: false }).collegues, false);
    assert.equal(visibiliteEffective({}).corbeille, false, 'Corbeille fermée sur Index sauf ouverture explicite (comme l\'API)');
  });
});

// ── statutSelonDate (lot 1 UX, 01/10/2026) ──────────────────
describe('statutSelonDate', () => {
  it('date passée → Réalisé, aujourd\'hui ou futur → Planifié', () => {
    assert.equal(statutSelonDate('2026-09-30', '2026-10-01'), 'Réalisé');
    assert.equal(statutSelonDate('2026-10-01', '2026-10-01'), 'Planifié');
    assert.equal(statutSelonDate('2026-12-31', '2026-10-01'), 'Planifié');
  });
  it('date vide ou illisible → rien', () => {
    assert.equal(statutSelonDate('', '2026-10-01'), '');
    assert.equal(statutSelonDate('01/10/2026', '2026-10-01'), '');
  });
});

// ── purgerCacheAteliers (audit du 01/10/2026) ──────────────
describe('purgerCacheAteliers', () => {
  // Faux localStorage avec length/key, comme le vrai.
  const faire = (init) => {
    const d = Object.assign({}, init);
    return {
      get length() { return Object.keys(d).length; },
      key: (i) => Object.keys(d)[i] ?? null,
      removeItem: (k) => { delete d[k]; },
      _d: d,
    };
  };
  it('efface toutes les copies d\'ateliers, et seulement elles', () => {
    const st = faire({ 'newgen:ateliers_cache_2026':'x', 'newgen:ateliers_cache_2025':'x',
      'ateliers_cache_2026':'x', 'newgen:f_dark':'1', 'ess-history':'[]', 'nextstep:f_annee':'2026' });
    assert.equal(purgerCacheAteliers(st), 3);
    assert.deepEqual(Object.keys(st._d).sort(), ['ess-history', 'newgen:f_dark', 'nextstep:f_annee']);
  });
  it('ne fait rien sans stockage', () => {
    assert.equal(purgerCacheAteliers(null), 0);
  });
});

describe('semainesEntre', () => {
  it('compte les semaines du lundi au dimanche, dans les deux sens', () => {
    const { semainesEntre } = require('./utils.js');
    assert.equal(semainesEntre('2026-10-05', '2026-10-11'), 0);   // lundi → dimanche : même semaine
    assert.equal(semainesEntre('2026-10-11', '2026-10-12'), 1);   // dimanche → lundi suivant
    assert.equal(semainesEntre('2026-10-07', '2026-12-25'), 11);
    assert.equal(semainesEntre('2026-10-07', '2026-09-30'), -1);
    assert.equal(semainesEntre('2026-12-30', '2027-01-04'), 1);   // passage d'année
  });
});

describe('nouveautesPourPage', () => {
  it('une annonce « admin » ne s\'affiche que sur la page Admin', () => {
    const { nouveautesPourPage } = require('./utils.js');
    const l = [{ id: 1 }, { id: 2, admin: true }];
    assert.deepEqual(nouveautesPourPage(l, false).map(n => n.id), [1]);
    assert.deepEqual(nouveautesPourPage(l, true).map(n => n.id), [1, 2]);
  });
});

describe('nouveautesNonVues', () => {
  const l = [{ id: 1 }, { id: 2 }, { id: 4 }];
  it('compte les nouveautés plus récentes que la dernière vue', () => {
    assert.equal(nouveautesNonVues(l, 0), 3);
    assert.equal(nouveautesNonVues(l, 2), 1);
    assert.equal(nouveautesNonVues(l, 4), 0);
  });
  it('valeur stockée absente ou illisible = tout est à lire', () => {
    assert.equal(nouveautesNonVues(l, null), 3);
    assert.equal(nouveautesNonVues(l, 'abc'), 3);
  });
});

describe('mémoire « déjà lu » (AG-066)', () => {
  it('annonces : la valeur la plus haute gagne, jamais de recul', () => {
    assert.equal(luFusion(0, 41), 41);   // données du site vidées : le serveur se souvient
    assert.equal(luFusion(41, 0), 41);   // ancien serveur ou getAll pas encore revenu
    assert.equal(luFusion(30, 41), 41);
    assert.equal(luFusion(null, undefined), 0);
    assert.equal(luFusion('abc', '12'), 12);
  });
  it('tickets : la date la plus récente gagne', () => {
    assert.equal(luFusionDate('', '2026-11-20 10:00:00'), '2026-11-20 10:00:00');
    assert.equal(luFusionDate('2026-11-21 09:00:00', '2026-11-20 10:00:00'), '2026-11-21 09:00:00');
    assert.equal(luFusionDate(null, undefined), '');
  });
  it('écriture au serveur seulement si la valeur dépasse celle qu\'il connaît', () => {
    assert.equal(luAEnvoyer(41, 41), false);
    assert.equal(luAEnvoyer(41, 30), true);
    assert.equal(luAEnvoyer(41, undefined), true);
    assert.equal(luAEnvoyer(0, 0), false);
    assert.equal(luAEnvoyer('2026-11-21 09:00:00', '2026-11-21 09:00:00'), false);
    assert.equal(luAEnvoyer('2026-11-21 09:00:00', '2026-11-20 10:00:00'), true);
    assert.equal(luAEnvoyer('', ''), false);
  });
});

describe('genererDatesCycle', () => {
  it('hebdomadaire : chaque mercredi, 4 séances', () => {
    const r = genererDatesCycle({ debut: '2026-10-07', mode: 'hebdo', intervalle: 1, jours: [3], nb: 4 });
    assert.deepEqual(r.dates, ['2026-10-07', '2026-10-14', '2026-10-21', '2026-10-28']);
  });
  it('toutes les 2 semaines, lundi et jeudi, jusqu\'à une date', () => {
    const r = genererDatesCycle({ debut: '2026-10-05', mode: 'hebdo', intervalle: 2, jours: [1, 4], jusquau: '2026-10-22' });
    assert.deepEqual(r.dates, ['2026-10-05', '2026-10-08', '2026-10-19', '2026-10-22']);
  });
  it('un jour coché avant la première date de la semaine n\'est pas pris', () => {
    const r = genererDatesCycle({ debut: '2026-10-07', mode: 'hebdo', jours: [1, 3], nb: 2 });
    assert.deepEqual(r.dates, ['2026-10-07', '2026-10-12']);
  });
  it('fériés sautés sans compter dans les N séances (11/11, Ascension 2027)', () => {
    const r = genererDatesCycle({ debut: '2026-11-04', mode: 'hebdo', jours: [3], nb: 3, sauterFeries: true });
    assert.deepEqual(r.dates, ['2026-11-04', '2026-11-18', '2026-11-25']);
    assert.deepEqual(r.feries, [{ date: '2026-11-11', libelle: 'Armistice' }]);
    assert.equal(joursFeries(2027)['2027-05-06'], 'Ascension');
    assert.equal(joursFeries(2027)['2027-03-29'], 'Lundi de Pâques');
  });
  it('mensuel : 2e mardi et dernier vendredi', () => {
    assert.deepEqual(genererDatesCycle({ debut: '2026-10-01', mode: 'mensuel', rang: 2, jourSemaine: 2, nb: 3 }).dates,
      ['2026-10-13', '2026-11-10', '2026-12-08']);
    assert.deepEqual(genererDatesCycle({ debut: '2026-10-01', mode: 'mensuel', rang: -1, jourSemaine: 5, nb: 2 }).dates,
      ['2026-10-30', '2026-11-27']);
  });
  it('plafond de 52 séances, et rien sans fin ni jour', () => {
    assert.equal(genererDatesCycle({ debut: '2026-01-05', mode: 'hebdo', jours: [1, 2, 3, 4, 5], nb: 200 }).dates.length, 52);
    assert.deepEqual(genererDatesCycle({ debut: '2026-10-07', mode: 'hebdo', jours: [3] }).dates, []);
    assert.deepEqual(genererDatesCycle({ debut: '2026-10-07', mode: 'hebdo', jours: [], nb: 3 }).dates, []);
  });
});

describe('import Outlook (.ics)', () => {
  const ICS = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VTIMEZONE', 'TZID:Romance Standard Time', 'END:VTIMEZONE',
    'BEGIN:VEVENT', 'UID:AAA', 'DTSTART;TZID=Romance Standard Time:20261007T140000',
    'SUMMARY:ATELIER Smartphone', 'LOCATION:Médiathèque\\, Agen', 'BEGIN:VALARM', 'TRIGGER:-PT15M', 'END:VALARM', 'END:VEVENT',
    'BEGIN:VEVENT', 'UID:BBB', 'DTSTART;TZID=Romance Standard Time:20261008T090000', 'SUMMARY:Réunion de service', 'END:VEVENT',
    'BEGIN:VEVENT', 'UID:CCC', 'DTSTART;TZID=Romance Standard Time:20261012T100000',
    'RRULE:FREQ=WEEKLY;COUNT=4;BYDAY=MO', 'EXDATE;TZID=Romance Standard Time:20261019T100000',
    'SUMMARY:Atelier Tablette pour les seniors du quartier du Pin', 'END:VEVENT',
    'BEGIN:VEVENT', 'UID:CCC', 'RECURRENCE-ID;TZID=Romance Standard Time:20261026T100000',
    'DTSTART;TZID=Romance Standard Time:20261027T140000', 'SUMMARY:Atelier Tablette pour les seniors du quartier du Pin', 'END:VEVENT',
    'BEGIN:VEVENT', 'UID:DDD', 'DTSTART:20261110T130000Z', 'SUMMARY:atélier Mail', 'END:VEVENT',
    'BEGIN:VEVENT', 'UID:EEE', 'DTSTART;VALUE=DATE:20261111', 'SUMMARY:ATELIER journée', 'END:VEVENT',
    'BEGIN:VEVENT', 'UID:FFF', 'DTSTART:20261013T080000Z', 'RRULE:FREQ=WEEKLY;BYDAY=TU', 'SUMMARY:Atelier sans fin', 'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const r = evenementsOutlook(ICS, 'atelier', '2026-10-01');
  it('ne garde que les rendez-vous au mot-clé, journées entières exclues', () => {
    assert.ok(!r.occurrences.some(o => /Réunion|journée/.test(o.titre)));
    assert.deepEqual(r.occurrences[0], { cle: 'AAA|2026-10-07', cleStable: 'AAA', date: '2026-10-07', horaire: '14:00', duree: '', titre: 'ATELIER Smartphone', lieu: 'Médiathèque, Agen', ferie: '' });
  });
  it('développe une série : EXDATE retirée, occurrence déplacée prise une seule fois', () => {
    const tab = r.occurrences.filter(o => o.cle.startsWith('CCC')).map(o => o.date + ' ' + o.horaire);
    assert.deepEqual(tab, ['2026-10-12 10:00', '2026-10-27 14:00', '2026-11-02 10:00']);
  });
  it('heure UTC convertie à l\'heure de Paris (après le changement d\'heure)', () => {
    assert.equal(r.occurrences.find(o => o.cle.startsWith('DDD')).horaire, '14:00');
  });
  it('série sans fin signalée, pas importée', () => {
    assert.deepEqual(r.ignores, ['Atelier sans fin']);
  });
  it('identifiant stable et court', () => {
    assert.equal(idOutlook('AAA|2026-10-07'), idOutlook('AAA|2026-10-07'));
    assert.notEqual(idOutlook('AAA|2026-10-07'), idOutlook('AAA|2026-10-14'));
    assert.ok(idOutlook('x'.repeat(300)).length <= 64);
  });
});

describe('import Outlook — jours fériés', () => {
  const ics = ['BEGIN:VCALENDAR', 'BEGIN:VEVENT', 'UID:F', 'DTSTART;TZID="Romance Standard Time":20261104T093000',
    'RRULE:FREQ=WEEKLY;COUNT=3;BYDAY=WE', 'SUMMARY:ATELIER test', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  it('occurrence un jour férié gardée et signalée', () => {
    const o = evenementsOutlook(ics, 'atelier', '').occurrences;
    assert.deepEqual(o.map(x => [x.date, x.ferie]), [['2026-11-04', ''], ['2026-11-11', 'Armistice'], ['2026-11-18', '']]);
  });
});

// ── ateliersPartenaire (Export Partenaire, Admin) ──────────────────────────
describe('ateliersPartenaire', () => {
  const { ateliersPartenaire } = require('./utils.js');
  const E = [
    { _id: 'a', date: '2026-03-10', orienteur: 'CAF ' }, { _id: 'b', date: '2026-01-05', orienteur: 'CAF' },
    { _id: 'c', date: '2026-06-30T00:00:00.000Z', orienteur: 'CAF' }, { _id: 'd', date: '2026-07-01', orienteur: 'MSA' },
    { _id: 'e', date: '', orienteur: 'CAF' },
  ];
  it('bornes incluses, orienteur, tri par date, sans les ateliers non datés', () => {
    assert.deepEqual(ateliersPartenaire(E, 'CAF', '2026-01-05', '2026-06-30').map(e => e._id), ['b', 'a', 'c']);
    assert.deepEqual(ateliersPartenaire(E, 'CAF', '2026-03-11', '').map(e => e._id), ['c']);
  });
  it('statut', () => {
    const S = [{ _id: 'p', date: '2026-02-01', statut: 'Planifié' }, { _id: 'r', date: '2026-01-01', statut: 'Réalisé' }];
    assert.deepEqual(ateliersPartenaire(S, '', '', '', 'Planifié').map(e => e._id), ['p']);
  });
  it('sans filtre : tous les ateliers datés', () => {
    assert.deepEqual(ateliersPartenaire(E, '', '', '').map(e => e._id), ['b', 'a', 'c', 'd']);
  });
});

// ── Durée d'un atelier (AG-017) ─────────────────────────────────────────────
describe('durée', () => {
  const U = require('./utils.js');
  it('arrondi à la demi-heure, bornes 30 min – 8 h, affichage', () => {
    assert.deepEqual([U.dureeArrondie(80), U.dureeArrondie(10), U.dureeArrondie(900), U.dureeArrondie(0)], [90, 30, 480, '']);
    assert.deepEqual([U.fmtDuree(90), U.fmtDuree(120), U.fmtDuree(30), U.fmtDuree('')], ['1 h 30', '2 h', '30 min', '']);
  });
  it('export .ics : fin = début + durée, 1 h 30 si non saisie', () => {
    const e = { _id: 'x', date: '2026-10-05', horaire: '09:30', thematique: 'T' };
    assert.ok(U.buildICS([e]).includes('DTEND:20261005T110000'));
    assert.ok(U.buildICS([{ ...e, duree: 120 }]).includes('DTEND:20261005T113000'));
  });
  it('import Outlook : durée tirée de DTEND ou DURATION', () => {
    const ics = ['BEGIN:VCALENDAR',
      'BEGIN:VEVENT', 'UID:A', 'SUMMARY:Atelier', 'DTSTART;TZID=Romance Standard Time:20261012T140000', 'DTEND;TZID=Romance Standard Time:20261012T160000', 'END:VEVENT',
      'BEGIN:VEVENT', 'UID:B', 'SUMMARY:Atelier', 'DTSTART;TZID=Romance Standard Time:20261013T093000', 'DURATION:PT1H30M', 'END:VEVENT',
      'END:VCALENDAR'].join('\r\n');
    assert.deepEqual(U.evenementsOutlook(ics, 'atelier', '').occurrences.map(o => o.duree), [120, 90]);
  });
});

// ── Planning (frise hebdomadaire) ──────────────────────────────────────────
describe('planning', () => {
  const { minutesHoraire, voiesPlanning } = require('./utils.js');
  it('horaire en minutes', () => {
    assert.deepEqual([minutesHoraire('9:30'), minutesHoraire('14H00'), minutesHoraire('08:05'), minutesHoraire(''), minutesHoraire('25:00')], [570, 840, 485, null, null]);
  });
  it('ateliers qui se chevauchent : voies différentes ; bout à bout : même voie', () => {
    const a = { debut: 540, fin: 630 }, b = { debut: 600, fin: 690 }, c = { debut: 630, fin: 720 };
    assert.equal(voiesPlanning([b, a, c]), 2);
    assert.deepEqual([a.voie, b.voie, c.voie], [0, 1, 0]);
  });
});

// ── Réimport Outlook : modifiés, supprimés ─────────────────────────────────
describe('rapprocherOutlook', () => {
  const { rapprocherOutlook, idOutlook } = require('./utils.js');
  const base = { conseiller: 'Alice', statut: 'Planifié', horaire: '09:30', duree: 90 };
  const E = [
    { ...base, _id: idOutlook('A'), date: '2026-10-05' },                       // déplacé dans Outlook
    { ...base, _id: idOutlook('S|2026-10-06'), date: '2026-10-06' },            // occurrence de série, ancien identifiant
    { ...base, _id: idOutlook('X|2026-10-08'), date: '2026-10-08' },            // supprimé d'Outlook
    { ...base, _id: idOutlook('R'), date: '2026-10-09', statut: 'Réalisé' },    // réalisé : jamais modifié
    { ...base, _id: idOutlook('Y|2026-10-07'), date: '2026-10-07', conseiller: 'Bruno' },  // autre conseiller
    { ...base, _id: 'entry_1', date: '2026-10-07' },                            // saisi à la main
  ];
  const O = [
    { cle: 'A|2026-10-12', cleStable: 'A', date: '2026-10-12', horaire: '10:00', duree: 120 },
    { cle: 'S|2026-10-06', cleStable: 'S|2026-10-06', date: '2026-10-06', horaire: '09:30', duree: '' },
    { cle: 'R|2026-10-09', cleStable: 'R', date: '2026-10-09', horaire: '14:00', duree: 90 },
    { cle: 'N|2026-10-10', cleStable: 'N', date: '2026-10-10', horaire: '09:00', duree: 90 },
  ];
  const r = rapprocherOutlook(O, E, { de: '2026-10-01', a: '2026-10-31' }, '');
  it('déplacé reconnu malgré le changement de date ; ancien identifiant reconnu', () => {
    assert.deepEqual(r.modifies.map(m => [m.e.date, m.ch, m.bloque]), [['2026-10-05', { date: '2026-10-12', horaire: '10:00', duree: 120 }, false], ['2026-10-09', { horaire: '14:00' }, true]]);
    assert.equal(r.identiques.length, 1);
    assert.deepEqual(r.nouveaux.map(n => n.o.cle), ['N|2026-10-10']);
  });
  it('supprimé : seulement un atelier importé, du même conseiller, planifié, dans la période', () => {
    assert.deepEqual(r.supprimes.map(s => s.e.date), ['2026-10-08']);
  });
});

// ── Bac à sable : aiguillage de l'API (AG-019) ─────────────────────────────
describe('urlApiPour', () => {
  const { urlApiPour } = require('./utils.js');
  const PROD = 'https://ateliers-numeriques.alwaysdata.net/api/index.php';
  it('production (GitHub Pages, tests) : jamais l\'API du bac à sable', () => {
    for (const [h, c] of [['maswaddpt47-cmyk.github.io', '/ATELIERS_NEWGEN/sandbox/index.html'], ['maswaddpt47-cmyk.github.io', '/ateliers-cd47_NextStep/'], ['localhost', '/sandbox/'], ['ateliers-numeriques.alwaysdata.net', '/sandboxx/']])
      assert.equal(urlApiPour(h, c), PROD, h + c);
  });
  it('pages du bac à sable : API du bac à sable', () => {
    assert.equal(urlApiPour('ateliers-numeriques.alwaysdata.net', '/sandbox/index.html'), 'https://ateliers-numeriques.alwaysdata.net/api-sandbox/index.php');
  });
  it('bac à sable NextStep (AG-033) : sous /sandbox/, jamais à côté', () => {
    assert.equal(urlApiPour('ateliers-numeriques.alwaysdata.net', '/sandbox/nextstep/admin.html'), 'https://ateliers-numeriques.alwaysdata.net/api-sandbox/index.php');
    assert.equal(urlApiPour('ateliers-numeriques.alwaysdata.net', '/sandbox-nextstep/index.html'), PROD);
  });
});

// ── Fiche bilan : listes identiques à celles de l'API (AG-020) ──────────────
describe('BILAN_CHOIX', () => {
  it('mêmes choix que BILAN_CHOIX de l\'API', () => {
    const fs = require('fs'), path = require('path');
    const php = path.join(__dirname, 'api/lib/ecriture.php');
    if (!fs.existsSync(php)) return;   // NextStep : l'API vit dans NEWGEN
    const { BILAN_CHOIX } = require('./utils.js');
    const bloc = fs.readFileSync(php, 'utf8').match(/const BILAN_CHOIX = \[([\s\S]*?)\];/)[1];
    const api = {};
    for (const m of bloc.matchAll(/'(\w+)' => \[([^\]]*)\]/g)) api[m[1]] = [...m[2].matchAll(/'([^']*)'/g)].map(x => x[1]);
    assert.deepEqual(api, BILAN_CHOIX);
  });
});

// ── Fenêtre « fiche bilan » : le mail de rappel n'est promis que s'il partira (27/10/2026)
describe('rappelFichePrevu', () => {
  const { rappelFichePrevu } = require('./utils.js');
  const info = { depuis: '2026-11-01', conseillers: ['Alice'] };
  it('interrupteur allumé, animateur destinataire, atelier daté après le départ : oui', () => {
    assert.equal(rappelFichePrevu({ date: '2026-11-03', conseiller: 'Alice' }, info), true);
  });
  it('interrupteur éteint, atelier trop ancien ou animateur sans mail : non', () => {
    assert.equal(rappelFichePrevu({ date: '2026-11-03', conseiller: 'Alice' }, null), false);
    assert.equal(rappelFichePrevu({ date: '2026-10-28', conseiller: 'Alice' }, info), false);
    assert.equal(rappelFichePrevu({ date: '2026-11-03', conseiller: 'Bruno' }, info), false);
  });
});

// ── Avis des stagiaires : adresse du QR code (AG-021) ──────────────────────
describe('urlAvisPour', () => {
  const { urlAvisPour } = require('./utils.js');
  it('NEWGEN et NextStep → avis.html de NEWGEN ; bac à sable → le sien', () => {
    const J = '0123456789abcdef0123456789abcdef';
    assert.equal(urlAvisPour('https://maswaddpt47-cmyk.github.io', '/ateliers-cd47_NextStep/index.html', J), 'https://maswaddpt47-cmyk.github.io/ATELIERS_NEWGEN/avis.html#' + J);
    assert.equal(urlAvisPour('https://maswaddpt47-cmyk.github.io', '/ATELIERS_NEWGEN/', J), 'https://maswaddpt47-cmyk.github.io/ATELIERS_NEWGEN/avis.html#' + J);
    assert.equal(urlAvisPour('https://ateliers-numeriques.alwaysdata.net', '/sandbox/admin.html', J), 'https://ateliers-numeriques.alwaysdata.net/sandbox/avis.html#' + J);
    assert.equal(urlAvisPour('https://ateliers-numeriques.alwaysdata.net', '/sandbox/nextstep/admin.html', J), 'https://ateliers-numeriques.alwaysdata.net/sandbox/avis.html#' + J);
    assert.ok(!urlAvisPour('https://maswaddpt47-cmyk.github.io', '/', J).includes('?'), 'jeton jamais dans la partie envoyée au serveur');
  });
});

// ── Fiche bilan : appuis successifs (bug du 04/10/2026 : « Autre » coché
// remplaçait la liste par une chaîne, découpée ensuite en lettres) ──────────
describe('basculerBilan', () => {
  const { basculerBilan } = require('./utils.js');
  it('choix multiples restent des listes, « Autre » compris', () => {
    let b = basculerBilan({}, 'difficultes', 'Autre');
    b = { ...b, difficultes_autre: 'A' };
    b = basculerBilan(b, 'difficultes', 'Niveau hétérogène');
    assert.deepEqual(b, { difficultes: ['Autre', 'Niveau hétérogène'], difficultes_autre: 'A' });
    b = basculerBilan(b, 'difficultes', 'Autre');
    assert.deepEqual(b, { difficultes: ['Niveau hétérogène'] });
    assert.deepEqual(basculerBilan({}, 'supports', 'Vidéo'), { supports: ['Vidéo'] });
  });
  it('choix unique : un second appui retire', () => {
    assert.deepEqual(basculerBilan(basculerBilan({}, 'niveau', 'Avancé'), 'niveau', 'Avancé'), {});
  });
});

// ── Rendez-vous Outlook → demi-journées occupées (12/10/2026) ─────────────────
const {demiJourneesOccupeesICS} = require('./utils.js');
describe('periodeExportICS', () => {
  it('lit X-CLIPSTART/X-CLIPEND en heure de Paris, fin exclue ; absente = null (20/10/2026)', () => {
    const { periodeExportICS } = require('./utils.js');
    // Export Outlook « journée en cours » du 20/10 : un seul jour couvert.
    assert.deepEqual(periodeExportICS('X-CLIPSTART:20261019T220000Z\r\nX-CLIPEND:20261020T220000Z\r\n'), { de: '2026-10-20', a: '2026-10-20' });
    assert.deepEqual(periodeExportICS('X-CLIPSTART:20261019T220000Z\nX-CLIPEND:20261116T230000Z'), { de: '2026-10-20', a: '2026-11-16' });
    assert.equal(periodeExportICS('BEGIN:VCALENDAR\nEND:VCALENDAR'), null);
  });
});
describe('demiJourneesOccupeesICS', () => {
  const ics = (...evts) => 'BEGIN:VCALENDAR\r\n' + evts.map(e => 'BEGIN:VEVENT\r\n' + e.join('\r\n') + '\r\nEND:VEVENT\r\n').join('') + 'END:VCALENDAR';
  it('matin, chevauchement de midi, journée entière de deux jours, libre ignoré', () => {
    const r = demiJourneesOccupeesICS(ics(
      ['UID:a', 'DTSTART:20261013T090000', 'DTEND:20261013T100000'],
      ['UID:b', 'DTSTART:20261014T113000', 'DTEND:20261014T130000'],
      ['UID:c', 'DTSTART;VALUE=DATE:20261019', 'DTEND;VALUE=DATE:20261021'],
      ['UID:d', 'DTSTART:20261015T140000', 'DTEND:20261015T150000', 'TRANSP:TRANSPARENT'],
    ));
    assert.deepEqual(r.occupees, ['2026-10-13|AM', '2026-10-14|AM', '2026-10-14|PM', '2026-10-19|AM', '2026-10-19|PM', '2026-10-20|AM', '2026-10-20|PM']);
  });
  it('journée entière marquée « libre » (congé Outlook par défaut) : bloque quand même', () => {
    const r = demiJourneesOccupeesICS(ics(
      ['UID:ca', 'DTSTART;VALUE=DATE:20261109', 'DTEND;VALUE=DATE:20261114', 'TRANSP:TRANSPARENT', 'X-MICROSOFT-CDO-BUSYSTATUS:FREE'],
      ['UID:ca2', 'DTSTART:20261116T000000', 'DTEND:20261117T000000', 'TRANSP:TRANSPARENT'],
    ));
    assert.ok(['2026-11-09|AM', '2026-11-13|PM', '2026-11-16|AM', '2026-11-16|PM'].every(k => r.occupees.includes(k)));
    assert.ok(!r.occupees.includes('2026-11-14|AM') && !r.occupees.includes('2026-11-17|AM'));
  });
  it('série hebdomadaire sans fin : bornée, exception retirée', () => {
    const r = demiJourneesOccupeesICS(ics(['UID:s', 'DTSTART:20261012T140000', 'DTEND:20261012T160000', 'RRULE:FREQ=WEEKLY;BYDAY=MO', 'EXDATE:20261019T140000']));
    assert.ok(r.occupees.includes('2026-10-12|PM') && r.occupees.includes('2026-10-26|PM'));
    assert.ok(!r.occupees.includes('2026-10-19|PM') && !r.occupees.includes('2026-10-12|AM'));
  });
});

// ── Ateliers exportés depuis l'outil : jamais réimportés (12/10/2026) ─────────
describe('evenementsOutlook ignore les ateliers exportés par l\'outil', () => {
  it('UID …@ateliers-newgen écarté, rendez-vous Outlook gardé', () => {
    const {evenementsOutlook} = require('./utils.js');
    const t = 'BEGIN:VCALENDAR\r\nBEGIN:VEVENT\r\nUID:abc@ateliers-newgen\r\nDTSTART:20261020T090000\r\nDTEND:20261020T103000\r\nSUMMARY:Atelier smartphone\r\nEND:VEVENT\r\n'
      + 'BEGIN:VEVENT\r\nUID:olk-1\r\nDTSTART:20261021T090000\r\nDTEND:20261021T103000\r\nSUMMARY:Atelier tablette\r\nEND:VEVENT\r\nEND:VCALENDAR';
    const r = evenementsOutlook(t, 'atelier', '');
    assert.deepEqual(r.occurrences.map(o => o.date), ['2026-10-21']);
  });
});

// ── Titre du rendez-vous exporté (12/10/2026) ────────────────────────────────
describe('buildICS — titre et corps', () => {
  it('titre « Atelier <partenaire> », thématique et commune dans le corps', () => {
    const ics = buildICS([{_id:'x', date:'2026-10-12', horaire:'09:30', thematique:'TBD', commune:'FUMEL (47500)', lieu:'test', orienteur:'CCAS Démo', conseiller:'Alice Démo'}]);
    assert.ok(ics.includes('SUMMARY:Atelier CCAS Démo'));
    assert.ok(ics.includes('Thématique : TBD') && ics.includes('Commune : FUMEL (47500)'));
  });
  it('sans partenaire : « Atelier » suivi de la thématique', () => {
    assert.ok(buildICS([{_id:'y', date:'2026-10-12', horaire:'09:30', thematique:'Smartphone'}]).includes('SUMMARY:Atelier Smartphone'));
  });
});

// ── Matériel dans le corps du rendez-vous exporté (12/10/2026) ───────────────
describe('buildICS — matériel', () => {
  it('ordinateurs prêtés et dates de prélèvement / retour dans le corps', () => {
    const ics = buildICS([{_id:'m', date:'2026-10-12', horaire:'09:30', orienteur:'CCAS', nb_ordinateurs:'6', date_prelevement_materiel:'2026-10-09', date_retour_materiel:'2026-10-13'}]);
    const desc = ics.replace(/\r\n[ \t]/g, '');
    assert.ok(desc.includes('Ordinateurs prêtés : 6'));
    assert.ok(desc.includes('Prélèvement du matériel : ') && desc.includes('09/10/2026') && desc.includes('Retour du matériel : ') && desc.includes('13/10/2026'));
  });
  it('rien quand aucun ordinateur ni date', () => {
    assert.ok(!buildICS([{_id:'n', date:'2026-10-12', horaire:'09:30'}]).includes('Ordinateurs'));
  });
});

// ── Années chargées par défaut (13/10/2026) ──────────────────────────────────
describe('anneesParDefaut / ajouterAnnee / anneesAjustees', () => {
  const {anneesParDefaut, ajouterAnnee, anneesAjustees, periodeAnnees} = require('./utils.js');
  it('défaut à date figée : N-1 et N jusqu’en septembre, N et N+1 dès octobre', () => {
    assert.equal(anneesParDefaut('2027-01-01'), '2026,2027');
    assert.equal(anneesParDefaut('2027-09-30'), '2026,2027');
    assert.equal(anneesParDefaut('2027-10-01'), '2027,2028');
  });
  it('ajout sans doublon, 6 années au plus', () => {
    assert.equal(ajouterAnnee('2026', 2027), '2026,2027');
    assert.equal(ajouterAnnee('2026,2027', 2027), '2026,2027');
    assert.equal(ajouterAnnee('2020,2021,2022,2023,2025,2026', 2027), '2021,2022,2023,2025,2026,2027');
  });
  it('choix mémorisé au 01/01 et au 30/09 : N+1 retirée, N-1 gardée', () => {
    for (const jour of ['2027-01-01', '2027-09-30']) {
      assert.equal(anneesAjustees('2026,2027,2028', jour), '2026,2027');
      assert.equal(anneesAjustees('2027,2028', jour), '2026,2027');
      assert.equal(anneesAjustees('2028', jour), '2026,2027');
      assert.equal(anneesAjustees('2027', jour), '2027');
      assert.equal(anneesAjustees('2026', jour), '2026,2027');   // année courante ajoutée
    }
  });
  it('choix mémorisé au 01/10 : N+1 ajoutée, N-1 retirée', () => {
    assert.equal(anneesAjustees('2026,2027', '2027-10-01'), '2027,2028');
    assert.equal(anneesAjustees('2026', '2027-10-01'), '2027,2028');
    assert.equal(anneesAjustees('2027', '2028-01-01'), '2027,2028');
    assert.equal(periodeAnnees('2027-09-30'), '2027a');
    assert.equal(periodeAnnees('2027-10-01'), '2027b');
  });
});

// ── tauxPresence (règle arrêtée le 20/10/2026) ────────────────────────────
describe('tauxPresence', () => {
  const { tauxPresence } = require('./utils.js');
  const R = (inscrits, presents, statut = 'Réalisé') => ({ statut, inscrits, presents });
  it('présents / inscrits des seuls réalisés', () => {
    assert.deepEqual(tauxPresence([R(8, 6), R(4, 3), R(9, 9, 'Annulé')]), { inscrits: 12, presents: 9, ateliers: 2, tx: 75 });
  });
  it('présents non saisis : l\'atelier sort du taux', () => {
    assert.equal(tauxPresence([R(8, 6), R(4, '')]).tx, 75);
    assert.equal(tauxPresence([R(8, 6), R(4, null)]).tx, 75);
  });
  it('0 présent saisi est une valeur', () => assert.equal(tauxPresence([R(8, 0)]).tx, 0));
  it('inscrits à 0 ou absents : hors taux', () => {
    assert.equal(tauxPresence([R(0, 3), R('', 3), R(10, 5)]).tx, 50);
  });
  it('liste vide ou nulle → 0', () => {
    assert.equal(tauxPresence([]).tx, 0);
    assert.equal(tauxPresence(null).tx, 0);
  });
  it('kpiHistorique garde les totaux et porte la base du taux', () => {
    const k = kpiHistorique([R(8, 6), R(4, '')]);
    assert.equal(k.inscrits, 12); assert.equal(k.presents, 6);
    assert.equal(k.inscritsTaux, 8); assert.equal(k.presentsTaux, 6); assert.equal(k.tx, 75);
  });
});

// « Ouvert à tous » (AG-047) : le filtre ne garde que le choix demandé ; un
// atelier sans valeur (d'avant le champ) compte « Non » ; les tuiles comptent
// la liste filtrée (AG-048, 04/11/2026).
describe('filtrerOuvertATous', () => {
  const { filtrerOuvertATous, kpiHistorique } = require('./utils.js');
  const liste = [
    { _id: 'a', statut: 'Planifié', ouvert_a_tous: 'Oui' },
    { _id: 'b', statut: 'Réalisé', ouvert_a_tous: 'Non' },
    { _id: 'c', statut: 'Réalisé' },
  ];
  it('Oui, Non, Tous', () => {
    assert.deepEqual(filtrerOuvertATous(liste, 'Oui').map(e => e._id), ['a']);
    assert.deepEqual(filtrerOuvertATous(liste, 'Non').map(e => e._id), ['b', 'c']);
    assert.equal(filtrerOuvertATous(liste, 'Tous'), liste);
  });
  it('tuiles calculées sur la liste filtrée', () => {
    const oui = kpiHistorique(filtrerOuvertATous(liste, 'Oui'));
    assert.equal(oui.total, 1);
    assert.equal(oui.planifies, 1);
    assert.equal(kpiHistorique(filtrerOuvertATous(liste, 'Non')).total, 2);
  });
});

// AG-051 : une demi-journée du Planning ne compte que ses ateliers actifs.
describe('ateliersDemiCase', () => {
  const { ateliersDemiCase } = require('./utils.js');
  it('un annulé à côté d\'un actif ne compte pas', () => {
    const r = ateliersDemiCase([{ _id: 'a', statut: 'Annulé' }, { _id: 'b', statut: 'Planifié' }]);
    assert.deepEqual(r.visibles.map(e => e._id), ['b']);
  });
  it('seulement des inactifs : case vide (décision du 05/11/2026)', () => {
    const r = ateliersDemiCase([{ _id: 'a', statut: 'Annulé' }, { _id: 'c', statut: 'Reporté' }, { _id: 'd', statut: 'Non réalisé' }]);
    assert.equal(r.visibles.length, 0);
  });
});

// Liste à supprimer dans Outlook (05/11/2026) : triée, titre identique au SUMMARY du .ics de création.
describe('listeSuppressionOutlook', () => {
  const { listeSuppressionOutlook, buildICS } = require('./utils.js');
  const a = { _id: 'a', date: '2026-11-19', horaire: '15:00', orienteur: 'Régie', commune: 'Fumel' };
  const b = { _id: 'b', date: '2026-11-19', horaire: '14:00', orienteur: 'Régie', commune: 'Fumel' };
  it('triée par date et heure, même titre que dans Outlook', () => {
    const l = listeSuppressionOutlook([a, b]).split('\n');
    assert.deepEqual(l, ['Jeu 19/11/2026 14:00 — Atelier Régie (Fumel)', 'Jeu 19/11/2026 15:00 — Atelier Régie (Fumel)']);
    assert.ok(buildICS([b]).includes('SUMMARY:Atelier Régie'));
  });
});

describe('Jours fériés contrôlés (AG-054)', () => {
  const { ferieDe, atelierUnJourFerie } = require('./utils.js');
  it('fériés fixes et mobiles, pour les années à venir', () => {
    assert.equal(ferieDe('2026-11-11'), 'Armistice');
    assert.equal(ferieDe('2026-11-12'), '');
    // Pâques 2027 : 28/03 ; 2028 : 16/04 ; 2030 : 21/04 (lundis, Ascension, Pentecôte calculés).
    assert.equal(ferieDe('2027-03-29'), 'Lundi de Pâques');
    assert.equal(ferieDe('2028-05-25'), 'Ascension');
    assert.equal(ferieDe('2030-06-10'), 'Lundi de Pentecôte');
    assert.equal(ferieDe('2031-07-14'), 'Fête nationale');
    assert.equal(ferieDe(''), '');
    assert.equal(ferieDe('n/a'), '');
  });
  it('anomalie : Planifié ou Réalisé un jour férié ; Annulé, Reporté, Non réalisé exclus', () => {
    assert.equal(atelierUnJourFerie({ date: '2026-12-25', statut: 'Planifié' }), true);
    assert.equal(atelierUnJourFerie({ date: '2026-11-11', statut: 'Réalisé' }), true);
    for (const statut of ['Annulé', 'Reporté', 'Non réalisé'])
      assert.equal(atelierUnJourFerie({ date: '2026-12-25', statut }), false, statut);
    assert.equal(atelierUnJourFerie({ date: '2026-12-24', statut: 'Planifié' }), false);
  });
});

describe('Communes comparées sans tirets (AG-056)', () => {
  const { cleCommune } = require('./utils.js');
  it('tirets, apostrophes, accents et casse ignorés', () => {
    assert.equal(cleCommune('VILLENEUVE-SUR-LOT'), cleCommune('Villeneuve sur Lot'));
    assert.equal(cleCommune("Saint-Pardoux-d'Isaac"), cleCommune("SAINT PARDOUX D ISAAC"));
    assert.equal(cleCommune('Nérac'), 'nerac');
    assert.notEqual(cleCommune('Agen'), cleCommune('Agnac'));
  });
});

describe('Vacances scolaires, ateliers de collège (AG-057)', () => {
  const { vacancesDe, atelierCollege, atelierEnVacancesCollege, atelierCollegeHorsCalendrier } = require('./utils.js');
  // Calendrier tel que l'API le transmet (officiel, Bordeaux) : connu du 01/09/2025 au 03/07/2028.
  const P = { du: '2025-09-01', au: '2028-07-03', periodes: [
    { debut: '2026-10-17', fin: '2026-11-01', libelle: 'Vacances de la Toussaint' },
    { debut: '2027-05-07', fin: '2027-05-07', libelle: "Pont de l'Ascension" }] };
  it('période contenant la date, bornes incluses ; reprise exclue', () => {
    assert.equal(vacancesDe('2026-10-17', P), 'Vacances de la Toussaint');
    assert.equal(vacancesDe('2026-11-01', P), 'Vacances de la Toussaint');
    assert.equal(vacancesDe('2026-11-02', P), '');
    assert.equal(vacancesDe('2026-10-16', P), '');
    assert.equal(vacancesDe('2027-05-07', P), "Pont de l'Ascension");
    assert.equal(vacancesDe('2026-10-20', null), null, 'calendrier absent : inconnu, pas « hors vacances »');
    assert.equal(vacancesDe('2028-07-10', P), null, 'au-delà du calendrier publié : inconnu');
    assert.equal(vacancesDe('2025-08-31', P), null, 'avant la couverture : inconnu');
  });
  it('collège : public « Collèges » ou orienteur « Collège … »', () => {
    assert.equal(atelierCollege({ public: 'Collèges', orienteur: 'CAF' }), true);
    assert.equal(atelierCollege({ public: 'Jeunes', orienteur: 'Collège Jasmin' }), true);
    assert.equal(atelierCollege({ public: 'Jeunes', orienteur: 'COLLEGES DU FUMELOIS' }), true);
    assert.equal(atelierCollege({ public: 'Jeunes', orienteur: 'CAF' }), false);
    assert.equal(atelierCollege({ public: 'Jeunes', orienteur: 'Collégiale' }), false);
  });
  it('anomalie : collège, Planifié ou Réalisé, pendant les vacances ; calendrier inconnu = rien', () => {
    const e = { date: '2026-10-20', statut: 'Planifié', public: 'Collèges', orienteur: '' };
    assert.equal(atelierEnVacancesCollege(e, P), true);
    assert.equal(atelierEnVacancesCollege({ ...e, statut: 'Annulé' }, P), false);
    assert.equal(atelierEnVacancesCollege({ ...e, public: 'Séniors' }, P), false);
    assert.equal(atelierEnVacancesCollege({ ...e, date: '2026-11-02' }, P), false);
    assert.equal(atelierEnVacancesCollege(e, null), false);
    assert.equal(atelierCollegeHorsCalendrier({ ...e, date: '2028-07-10' }, P), true);
    assert.equal(atelierCollegeHorsCalendrier(e, P), false);
  });
});

describe('Rendez-vous Outlook envoyés au téléphone (AG-058)', () => {
  const { encoderOlk, decoderOlk, OLK_MAX } = require('./utils.js');
  // Import fictif : export Outlook du 01/11 au 31/12/2026, lu le 12/11.
  const olk = { conseiller: 'Agent fictif', le: '2026-11-12', ignores: 2, couvre: { de: '2026-11-01', a: '2026-12-31' },
    occupees: ['2026-11-05|AM', '2026-11-13|AM', '2026-11-13|PM', '2026-12-31|PM'] };
  it('aller-retour : à venir seulement, couverture recoupée, ni nom ni titre', () => {
    const c = encoderOlk(olk, '2026-11-13');
    assert.ok(!c.includes('Agent'), 'aucun nom dans le lien');
    assert.deepEqual(decoderOlk(c), { le: '2026-11-12', ignores: 2, couvre: { de: '2026-11-13', a: '2026-12-31' },
      occupees: ['2026-11-13|AM', '2026-11-13|PM', '2026-12-31|PM'] });
  });
  it('base absolue : le décodage ne dépend pas du jour où le téléphone ouvre le lien', () => {
    const c = encoderOlk(olk, '2026-11-13');
    assert.equal(decoderOlk(c).occupees[2], '2026-12-31|PM');
  });
  it('couverture inconnue : jamais inventée', () => {
    const d = decoderOlk(encoderOlk({ ...olk, couvre: null }, '2026-11-13'));
    assert.equal(d.couvre, null);
    assert.equal(d.occupees.length, 3);
  });
  it('trop grand : refusé, jamais tronqué', () => {
    const occ = []; for (let i = 0; i <= OLK_MAX; i++) occ.push(new Date(Date.UTC(2026, 10, 13 + Math.floor(i / 2))).toISOString().slice(0, 10) + (i % 2 ? '|PM' : '|AM'));
    assert.equal(encoderOlk({ ...olk, couvre: null, occupees: occ }, '2026-11-13'), null);
    assert.ok(encoderOlk({ ...olk, couvre: null, occupees: occ.slice(0, OLK_MAX) }, '2026-11-13'));
  });
  it('liens abîmés, d\'une autre version, ou avec doublon : refusés', () => {
    const c = encoderOlk(olk, '2026-11-13');
    for (const mauvais of ['', '2' + c.slice(1), c + '~x', c.replace('2026-12-31', '2026-02-31'), c.replace(/0a$/, '0a').replace('~0a', '~0a.0a'), c.replace(/[ap]$/, 'z')])
      assert.equal(decoderOlk(mauvais), null, mauvais);
    assert.equal(decoderOlk('1~2026-11-12~0~2026-11-13~2026-11-20~zz9a'), null, 'occupation hors couverture');
  });
});

// Anomalies de bilan (AG-061, 16/11/2026) : durée vide et « Planifié » à date passée.
describe('dureeVide et planifiePasse (AG-061)', () => {
  const { dureeVide, planifiePasse, jourParis } = require('./utils.js');
  it('durée vide : seulement Planifié et Réalisé, sans entier positif', () => {
    assert.equal(dureeVide({ statut: 'Réalisé', duree: '' }), true);
    assert.equal(dureeVide({ statut: 'Planifié' }), true);
    assert.equal(dureeVide({ statut: 'Réalisé', duree: '0' }), true);
    assert.equal(dureeVide({ statut: 'Réalisé', duree: 90 }), false);
    assert.equal(dureeVide({ statut: 'Réalisé', duree: '120' }), false);
    assert.equal(dureeVide({ statut: 'Annulé', duree: '' }), false);
    assert.equal(dureeVide({ statut: 'Reporté' }), false);
    assert.equal(dureeVide(null), false);
  });
  it('Planifié à date passée : strictement avant aujourd\'hui, comme les rappels du matin', () => {
    assert.equal(planifiePasse({ statut: 'Planifié', date: '2026-11-15' }, '2026-11-16'), true);
    assert.equal(planifiePasse({ statut: 'Planifié', date: '2026-11-16' }, '2026-11-16'), false);
    assert.equal(planifiePasse({ statut: 'Planifié', date: '2026-11-17' }, '2026-11-16'), false);
    assert.equal(planifiePasse({ statut: 'Réalisé', date: '2026-11-15' }, '2026-11-16'), false);
    assert.equal(planifiePasse({ statut: 'Planifié', date: '' }, '2026-11-16'), false, 'date absente = champ manquant');
    assert.equal(planifiePasse({ statut: 'Planifié', date: '15/11/2026' }, '2026-11-16'), true, 'date au format français normalisée');
    assert.equal(planifiePasse({ statut: 'Planifié', date: '20/11/2026' }, '2026-11-16'), false, 'date française à venir : comparée une fois normalisée, pas en texte');
  });
  it('jour de référence : celui de Paris, quel que soit le fuseau de l\'appareil (écart 2 de Codex)', () => {
    assert.equal(jourParis(new Date('2026-11-15T23:30:00Z')), '2026-11-16', 'minuit passé à Paris, pas encore en UTC');
    assert.equal(jourParis(new Date('2026-07-15T22:30:00Z')), '2026-07-16', 'heure d\'été : +2 h');
    assert.equal(jourParis(new Date('2026-11-16T10:00:00Z')), '2026-11-16');
  });
});

// Page périmée (16/11/2026) : la page en cache charge d'anciens scripts.
describe('pagePerimee', () => {
  const { pagePerimee } = require('./utils.js');
  const pub = ['utils.js?v=70', 'shared.js?v=330', 'app.js?v=60'];
  it('vraie dès qu\'un script chargé n\'a pas la version publiée, dans un sens ou l\'autre', () => {
    assert.equal(pagePerimee(['utils.js?v=70', 'shared.js?v=329', 'app.js?v=60'], pub), true);
    assert.equal(pagePerimee(['utils.js?v=70', 'shared.js?v=331', 'app.js?v=60'], pub), true, 'retour en arrière publié');
    assert.equal(pagePerimee(['utils.js?v=70', 'shared.js?v=330', 'app.js?v=60'], pub), false);
  });
  it('un script absent de la liste publiée ou une liste vide ne disent rien', () => {
    assert.equal(pagePerimee(['utils.js?v=70', 'logic.js?v=5'], pub), false);
    assert.equal(pagePerimee(['utils.js?v=1'], []), false);
    assert.equal(pagePerimee(['utils.js?v=1'], undefined), false);
    assert.equal(pagePerimee([], pub), false);
  });
});

// Avis par atelier en graphes (AG-063, 19/11/2026).
describe('resumeAvisAteliers', () => {
  const { resumeAvisAteliers } = require('./utils.js');
  const zero = k => Object.fromEntries(k.map(x => [x, 0]));
  const det = o => ({attentes: {...zero(['1','2','3','4','5']), ...o.attentes}, clarte: {...zero(['1','2','3','4','5']), ...o.clarte},
    rythme: {...zero(['Trop lent','Adapté','Trop rapide']), ...o.rythme}, aise: {...zero(['Non','Un peu','Oui']), ...o.aise},
    autonomie: {...zero(['Oui',"Avec de l'aide",'Non']), ...o.autonomie},
    sujet: {...zero(['Smartphone','Messagerie','Démarches en ligne','Sécurité','Intelligence artificielle','Autre']), ...o.sujet}, sans_sujet: o.sans_sujet || 0, total: o.total});
  const a1 = {n: 3, detail: det({attentes: {'5': 2, '3': 1}, clarte: {'4': 2}, rythme: {'Adapté': 2, 'Trop rapide': 1}, aise: {'Oui': 1, 'Un peu': 1}, autonomie: {'Oui': 3}, sujet: {'Smartphone': 2, 'Sécurité': 2}, sans_sujet: 1, total: 3})};
  const a2 = {n: 2, detail: det({attentes: {'4': 1}, rythme: {'Trop lent': 2}, aise: {'Non': 2}, autonomie: {'Non': 1}, sans_sujet: 2, total: 2})};
  const masque = {n: 2, masque: true, detail: []};
  it('additionne les ateliers, compte les « Sans réponse » et écarte les ateliers masqués', () => {
    const r = resumeAvisAteliers([a1, a2, masque]);
    assert.equal(r.n, 5); assert.equal(r.ateliers, 2);
    assert.deepEqual(r.masques, {ateliers: 1, avis: 2});
    assert.deepEqual(r.questions.attentes.compte, {'1': 0, '2': 0, '3': 1, '4': 1, '5': 2});
    assert.equal(r.questions.attentes.sans, 1, 'a2 : 2 avis, 1 note');
    assert.equal(r.questions.clarte.sans, 3);
    assert.equal(r.questions.aise.sans, 1);
    assert.equal(r.questions.sujet.compte.Sécurité, 2);
    assert.equal(r.questions.sujet.sans, 3, 'sans sujet : 1 + 2');
  });
  it('moyennes sur la répartition, pas sur des moyennes arrondies', () => {
    const r = resumeAvisAteliers([a1, a2]);
    assert.equal(r.questions.attentes.moyenne, 4.3, '(3 + 4 + 5 + 5) / 4 = 4,25');
    assert.equal(r.questions.clarte.moyenne, 4);
    assert.equal(resumeAvisAteliers([a2]).questions.clarte.moyenne, null, 'aucune note : pas de moyenne');
  });
  it('radar : réponses favorables sur les avis qui ont répondu', () => {
    const p = Object.fromEntries(resumeAvisAteliers([a1, a2]).radar.map(x => [x.q, [x.fav, x.rep, x.pct]]));
    assert.deepEqual(p.attentes, [3, 4, 75]);
    assert.deepEqual(p.rythme, [2, 5, 40]);
    assert.deepEqual(p.aise, [1, 4, 25], '« Un peu » n\'est pas favorable');
    assert.deepEqual(p.autonomie, [3, 4, 75]);
    assert.deepEqual(resumeAvisAteliers([a2]).radar.find(x => x.q === 'clarte'), {q: 'clarte', fav: 0, rep: 0, sans: 2, pct: null}, 'aucun répondant : non calculable');
    assert.equal(resumeAvisAteliers([a1, a2]).radar.find(x => x.q === 'aise').sans, 1);
  });
  it('nombre d\'avis : celui de la lecture des répartitions (detail.total), pas la colonne n du tableau', () => {
    const r = resumeAvisAteliers([{...a1, n: 4}]);
    assert.equal(r.n, 3); assert.equal(r.questions.attentes.sans, 0);
  });
  it('détail absent sur un atelier non masqué : erreur de format, pas de faux zéros', () => {
    assert.deepEqual(resumeAvisAteliers([a1, {n: 1, detail: {rythme: {}}}]), {erreur: 'format'});
    const sansTotal = {...a1.detail}; delete sansTotal.total;
    assert.deepEqual(resumeAvisAteliers([{n: 3, detail: sansTotal}]), {erreur: 'format'}, 'pas de total de la même lecture');
    const sansCle = {...a1.detail}; delete sansCle.sans_sujet;
    assert.deepEqual(resumeAvisAteliers([{n: 3, detail: sansCle}]), {erreur: 'format'}, 'API d\'avant AG-063 : pas de compte des avis sans sujet');
    assert.equal(resumeAvisAteliers([]).n, 0);
  });
});

// Liens Partage47 (AG-065, 19/11/2026).
describe('pastille des nouveaux ateliers (maxNAteliers, nouveauxDepuis)', () => {
  const { maxNAteliers, nouveauxDepuis } = require('./utils.js');
  const E = [{ _id: 'a', _n: 3, conseiller: 'Eva' }, { _id: 'b', _n: '7', conseiller: 'Moi' }, { _id: 'c', _n: 9, conseiller: 'Cynthia' }, { _id: 'd', _n: '', conseiller: 'Eva' }];
  it('plus grand numéro, numéros vides ignorés', () => { assert.equal(maxNAteliers(E), 9); assert.equal(maxNAteliers([]), 0); });
  it('retient uniquement les numéros après le dernier vu', () => {
    assert.deepEqual(nouveauxDepuis(E, 3, 'Moi').map(e => e._id), ['b', 'c']);
    assert.deepEqual(nouveauxDepuis(E, 2, '').map(e => e._id), ['a', 'b', 'c']);
    assert.deepEqual(nouveauxDepuis(E, 9, 'Moi'), []);
    assert.deepEqual(nouveauxDepuis(E, null, 'Moi'), [], 'pas de numéro retenu : rien de nouveau');
  });
});
describe('lienPartageValide et liensAtelier', () => {
  const { lienPartageValide, liensAtelier } = require('./utils.js');
  it('accepte les trois formes Partage47, refuse tout le reste', () => {
    for (const u of ['https://partage.lotetgaronne.fr/index.php/s/cTwN2xSwJywsDH4', 'https://partage.lotetgaronne.fr/index.php/s/abc/download?path=/&files=pix.csv', 'https://partage.lotetgaronne.fr/index.php/f/123'])
      assert.equal(lienPartageValide(u), true, u);
    for (const u of ['javascript:alert(1)', 'http://partage.lotetgaronne.fr/s/a', 'https://partage.lotetgaronne.fr.evil.com/s/a', 'https://evil.com/partage.lotetgaronne.fr',
      'https://u:p@partage.lotetgaronne.fr/s/a', 'https://partage.lotetgaronne.fr:8443/s/a', 'https://partage.lotetgaronne.fr/a b', '', null])
      assert.equal(lienPartageValide(u), false, String(u));
  });
  it('accepte Mentimeter (demande de l\'utilisateur, 09/12/2026) sans élargir à ses sosies', () => {
    for (const u of ['https://www.mentimeter.com/app/presentation/abc123', 'https://www.menti.com/alxyz123'])
      assert.equal(lienPartageValide(u), true, u);
    for (const u of ['http://www.mentimeter.com/app/x', 'https://www.mentimeter.com.evil.com/a', 'https://evil.com/www.mentimeter.com', 'https://u:p@www.mentimeter.com/a',
      'https://www.mentimeter.com:8443/a', 'https://mentimeter.evil.com/a', 'https://www.mentimeter.com/a b'])
      assert.equal(lienPartageValide(u), false, u);
  });
  it('refuse les liens /public.php (téléchargement interne qui ne s\'ouvre pas) avec la raison dite', () => {
    const { lienPartageRaison } = require('./utils.js');
    for (const u of ['https://partage.lotetgaronne.fr/public.php/dav/files/cTwN2xSwJywsDH4/?accept=zip&files=Catalogue.pdf',
      'https://partage.lotetgaronne.fr/PUBLIC.PHP/dav/files/a', 'https://partage.lotetgaronne.fr/%70ublic.php/dav/files/a', 'https://partage.lotetgaronne.fr/public.php']) {
      assert.equal(lienPartageValide(u), false, u);
      assert.match(lienPartageRaison(u), /lien interne du fichier/, u);
    }
    assert.equal(lienPartageRaison('https://partage.lotetgaronne.fr/index.php/apps/files/files/533140?dir=/ATELIERS/TSSI&openfile=true'), '', 'lien interne accepté');
    assert.equal(lienPartageRaison('https://partage.lotetgaronne.fr/index.php/s/public.php'), '', 'public.php ailleurs que en tête du chemin : accepté');
    assert.match(lienPartageRaison('https://evil.com/s/a'), /Seules les adresses https/);
  });
  it('ne rend que les liens valides, en tableau, 5 au plus', () => {
    const ok = { titre: ' PIX ', url: 'https://partage.lotetgaronne.fr/index.php/s/a' };
    assert.deepEqual(liensAtelier({ liens: [ok, { titre: 'x', url: 'javascript:alert(1)' }] }), [{ titre: 'PIX', url: ok.url }]);
    assert.deepEqual(liensAtelier({ liens: JSON.stringify([ok]) }), [{ titre: 'PIX', url: ok.url }], 'JSON texte accepté');
    assert.equal(liensAtelier({ liens: Array(7).fill(ok) }).length, 5);
    assert.deepEqual(liensAtelier({}), []); assert.deepEqual(liensAtelier({ liens: '{oups' }), []);
  });
});

describe('comparerSaisie', () => {
  const liste = [
    { _id: 'a', _n: 12, date: '2026-11-02' },
    { _id: 'b', _n: '3', date: '2026-12-10' },
    { _id: 'c', _n: '', date: '2026-10-01' },
    { _id: 'd', _n: 40, date: '2026-10-05' },
    { _id: 'e', date: '2026-09-01' },
  ];
  it('sens 1 : numéros croissants, sans numéro en dernier', () => {
    assert.deepEqual([...liste].sort((x, y) => comparerSaisie(x, y, 1)).map(e => e._id), ['b', 'a', 'd', 'e', 'c']);
  });
  it('sens -1 : numéros décroissants, sans numéro en dernier (entre eux, par date)', () => {
    assert.deepEqual([...liste].sort((x, y) => comparerSaisie(x, y, -1)).map(e => e._id), ['d', 'a', 'b', 'c', 'e']);
  });
});

describe('fmtCardDate — année', () => {
  it('renvoie l\'année de la date (affichée sur les tuiles de l\'Historique)', () => {
    assert.equal(fmtCardDate('2027-03-09').year, '2027');
    assert.equal(fmtCardDate('2026-12-31').year, '2026');
  });
  it('année vide sur date vide', () => {
    assert.equal(fmtCardDate('').year, '');
    assert.equal(fmtCardDate(null).year, '');
  });
});

describe('nouveauxDepuis — cloche au premier chargement', () => {
  const { nouveauxDepuis } = require('./utils.js');
  const ateliers = [
    { _id: 'vu', _n: 1, conseiller: 'Conseiller fictif' },
    { _id: 'anime', _n: 2, conseiller: 'Conseiller fictif' },
    { _id: 'tiers', _n: 3, conseiller: 'Collègue fictif' },
    { _id: 'coanime', _n: 4, conseiller: 'Collègue fictif', co_animateur: 'Conseiller fictif' },
    { _id: 'admin', _n: 5, conseiller: 'Admin fictif' },
  ];
  it('Conseiller : deux nouveaux ateliers, animés ou co-animés par le compte', () => {
    const nouveaux = nouveauxDepuis(ateliers, 1, 'Conseiller fictif', true);
    assert.deepEqual(nouveaux.map(a => a._n), [2, 4]);
  });
  it('Conseiller sans identité connue : aucun atelier', () => {
    assert.deepEqual(nouveauxDepuis(ateliers, 1, '', true), []);
  });
  it('Admin : quatre nouveaux ateliers, y compris celui du compte Admin', () => {
    const nouveaux = nouveauxDepuis(ateliers, 1, 'Admin fictif');
    assert.equal(nouveaux.length, 4);
    assert.deepEqual(nouveaux.map(a => a._n), [2, 3, 4, 5]);
  });
});

describe('alignerInscrits — inscrits portés au nombre de présents', () => {
  const { alignerInscrits } = require('./utils.js');
  it('présents > inscrits : les inscrits prennent la valeur des présents (type gardé)', () => {
    const n = { inscrits: 4, presents: 9 }; assert.equal(alignerInscrits(n), true); assert.deepEqual(n, { inscrits: 9, presents: 9 });
    const s = { inscrits: '4', presents: '9' }; assert.equal(alignerInscrits(s), true); assert.deepEqual(s, { inscrits: '9', presents: '9' });
  });
  it('inscrits à 0 et présents saisis : aligné aussi', () => {
    const e = { inscrits: 0, presents: 3 }; assert.equal(alignerInscrits(e), true); assert.equal(e.inscrits, 3);
  });
  it('présents ≤ inscrits : rien ne change', () => {
    const a = { inscrits: 10, presents: 6 }, b = { inscrits: 5, presents: 5 };
    assert.equal(alignerInscrits(a), false); assert.equal(alignerInscrits(b), false);
    assert.deepEqual(a, { inscrits: 10, presents: 6 });
  });
  it('un champ vide ou non numérique : rien ne change, jamais d\'inscrits inventés', () => {
    const v = { inscrits: '', presents: 7 }, w = { inscrits: 4, presents: '' }, x = { inscrits: 'abc', presents: 7 };
    assert.equal(alignerInscrits(v), false); assert.equal(alignerInscrits(w), false); assert.equal(alignerInscrits(x), false);
    assert.deepEqual(v, { inscrits: '', presents: 7 });
    assert.equal(alignerInscrits(null), false);
  });
});

describe('suivi des collègues — coller la liste des présents (prototype)', () => {
  const { analyserListeCollegues, rapprocherCollegues, outilsPourTheme, cleCollegue } = require('./utils.js');
  it('liste Excel (tabulations) : colonnes nom, prénom, fonction, service, site ; en-tête ignorée', () => {
    const r = analyserListeCollegues('Nom\tPrénom\tFonction\tService\tSite\nDU TEST\tAlice\tAgent\tRH\tAgen\nEXEMPLE\tBob\t\tSocial\t');
    assert.equal(r.length, 2);
    assert.deepEqual(r[0], { nom: 'DU TEST', prenom: 'Alice', fonction: 'Agent', service: 'RH', site: 'Agen' });
    assert.equal(r[1].service, 'Social');
  });
  it('un nom par ligne : « Prénom NOM », « NOM Prénom », puces et numéros retirés', () => {
    const r = analyserListeCollegues('1. Alice DU TEST\n- EXEMPLE Bob\nClaire Fictive\n\n');
    assert.deepEqual(r.map(x => [x.nom, x.prenom]), [['DU TEST', 'Alice'], ['EXEMPLE', 'Bob'], ['Fictive', 'Claire']]);
  });
  it('point-virgule sans prénom : le nom complet de la première colonne est séparé', () => {
    const r = analyserListeCollegues('DU TEST Alice;;Agent;RH');
    assert.deepEqual([r[0].nom, r[0].prenom, r[0].fonction, r[0].service], ['DU TEST', 'Alice', 'Agent', 'RH']);
  });
  it('texte vide : aucune ligne', () => { assert.deepEqual(analyserListeCollegues(''), []); assert.deepEqual(analyserListeCollegues(null), []); });
  it('rapprochement : fiche retrouvée sans tenir compte des accents ni de la casse ; nouveau ; doublon ; incomplet ; même nom', () => {
    const fiches = [{ id: 'f1', nom: 'Fictive', prenom: 'Zoé' }, { id: 'f2', nom: 'Exemple', prenom: 'Bob' }];
    const lignes = analyserListeCollegues('Zoe FICTIVE\nBob EXEMPLE\nbob exemple\nAlice DU TEST\nClaire EXEMPLE\n;;Agent');
    const r = rapprocherCollegues(lignes, fiches);
    assert.deepEqual(r.map(x => x.statut), ['existant', 'existant', 'doublon', 'nouveau', 'nouveau', 'incomplet']);
    assert.equal(r[0].ficheId, 'f1');
    assert.equal(r[4].memeNom, true);   // Claire EXEMPLE : une fiche « Exemple » existe déjà (Bob)
    assert.equal(r[3].memeNom, false);
  });
  it('clé de fiche : accents et casse sans effet', () => { assert.equal(cleCollegue({ nom: 'Éxemple', prenom: 'ZOÉ' }), cleCollegue({ nom: 'exemple', prenom: 'zoe' })); });
  it('outils précochés d\'après le thème de l\'atelier', () => {
    assert.deepEqual(outilsPourTheme('Prise en main de Teams et des mails'), ['Mail pro', 'Teams / visio']);
    assert.deepEqual(outilsPourTheme('Démarches en ligne'), []);
  });
});

describe('suivi des collègues — consulter, modifier, supprimer (prototype)', () => {
  const U = require('./utils.js');
  const base = () => ({
    fiches: [{ id: 'f1', nom: 'Fictive', prenom: 'Zoé', fonction: 'Agent', service: 'Social', site: 'Agen' }, { id: 'f2', nom: 'Exemple', prenom: 'Bob', fonction: '', service: 'RH', site: '' }],
    rattachements: [
      { id: 'r1', ficheId: 'f1', atelierId: 'a1', date: '2026-11-10', outils: ['Mail pro', 'Teams / visio'], nature: 'Prise en main', minutes: 0, resolu: 'Non', suite: 'rappeler jeudi' },
      { id: 'r2', ficheId: 'f1', atelierId: 'a2', date: '2026-11-20', outils: [], nature: 'Prise en main', minutes: 10, resolu: 'Oui', suite: 'fait' },
      { id: 'r3', ficheId: 'f2', atelierId: 'a1', date: '2026-11-10', outils: [], nature: 'Autre', minutes: 0, resolu: 'Sans objet', suite: '' }] });
  it('suite ouverte : écrite et non résolue seulement', () => {
    assert.equal(U.suiviSuiteOuverte({ suite: 'x', resolu: 'Non' }), true);
    assert.equal(U.suiviSuiteOuverte({ suite: 'x', resolu: 'Oui' }), false);
    assert.equal(U.suiviSuiteOuverte({ suite: '  ', resolu: 'Non' }), false);
    assert.equal(U.suiviSuiteOuverte({ suite: 'x', resolu: 'Sans objet' }), true);
    // état propre à la suite, indépendant de « Résolu ? »
    assert.equal(U.suiviSuiteOuverte({ suite: 'x', resolu: 'Non', suiteClose: true }), false);
    assert.equal(U.suiviSuiteOuverte({ suite: 'x', resolu: 'Oui', suiteClose: false }), true);
    assert.equal(U.suiviSuiteOuverte({ suite: '', resolu: 'Non', suiteClose: false }), false);
  });
  it("résumé : une ligne par fiche, triées par nom, avec le nombre d'ateliers et les suites ouvertes", () => {
    const r = U.suiviResume(base());
    assert.deepEqual(r.map(f => [f.nom, f.nbAteliers, f.suites.length]), [['Exemple', 1, 0], ['Fictive', 2, 1]]);
  });
  it('recherche : nom, prénom, service, sans tenir compte des accents ni de la casse ; vide = tout', () => {
    const r = U.suiviResume(base());
    assert.deepEqual(U.suiviChercher(r, 'zoe').map(f => f.id), ['f1']);
    assert.deepEqual(U.suiviChercher(r, 'rh').map(f => f.id), ['f2']);
    assert.equal(U.suiviChercher(r, '').length, 2); assert.equal(U.suiviChercher(r, 'inconnu').length, 0);
  });
  it("supprimer une fiche retire aussi ses rattachements, sans toucher aux autres ni à l'original", () => {
    const d = base(), n = U.suiviSupprimerFiche(d, 'f1');
    assert.deepEqual(n.fiches.map(f => f.id), ['f2']); assert.deepEqual(n.rattachements.map(r => r.id), ['r3']);
    assert.equal(d.fiches.length, 2);
  });
  it('modifier une fiche ou un rattachement : un seul élément change, l\'original reste intact', () => {
    const d = base();
    const f = U.suiviMajFiche(d, 'f2', { service: 'Social' });
    assert.equal(f.fiches[1].service, 'Social'); assert.equal(f.fiches[0].nom, 'Fictive'); assert.equal(d.fiches[1].service, 'RH');
    const m = U.suiviMajRattachement(d, 'r1', { resolu: 'Oui', outils: ['Intranet'] });
    assert.deepEqual([m.rattachements[0].resolu, m.rattachements[0].outils, m.rattachements[1].resolu, m.rattachements[2].resolu], ['Oui', ['Intranet'], 'Oui', 'Sans objet']);
    assert.equal(d.rattachements[0].resolu, 'Non');
    assert.equal(U.suiviRetirerRattachement(d, 'r2').rattachements.length, 2);
  });
  it("identité d'une fiche : refus d'un doublon ou d'un nom vide, avec la raison", () => {
    const d = base();
    assert.match(U.suiviRaisonRefusFiche(d, 'f2', { nom: 'fictive', prenom: 'ZOE' }), /déjà ce nom/);
    assert.match(U.suiviRaisonRefusFiche(d, 'f2', { nom: ' ' }), /obligatoire/);
    assert.equal(U.suiviRaisonRefusFiche(d, 'f2', { fonction: 'Chef' }), '');
    assert.equal(U.suiviRaisonRefusFiche(d, 'f1', { prenom: 'Zoé' }), '');
  });
  it('export CSV : en-tête, une ligne par rattachement, guillemets doublés, atelier retrouvé par son identifiant', () => {
    const d = base(); d.rattachements[0].suite = 'dire "bonjour"';
    const csv = U.suiviCsv(d, [{ _id: 'a1', date: '2026-11-11', thematique: 'Mails' }]).split('\r\n');
    assert.equal(csv.length, 4);
    assert.match(csv[0], /^"Nom";"Prénom"/);
    assert.ok(csv.some(l => l.includes('"dire ""bonjour"""') && l.includes('"2026-11-11"') && l.includes('"Mails"')));
  });
});

describe('import d\'un fichier de liste (prototype)', () => {
  const { decoderFichierListe, analyserListeCollegues } = require('./utils.js');
  it('UTF-8 avec BOM : accents conservés, BOM retiré', () => {
    const t = decoderFichierListe(Buffer.concat([Buffer.from([0xef, 0xbb, 0xbf]), Buffer.from('Nom;Prénom\nEMERY;Éléonore', 'utf8')]));
    assert.equal(t.charCodeAt(0), 78); assert.match(t, /Éléonore/);
  });
  it('Windows-1252 (export Excel) : accents retrouvés', () => {
    const t = decoderFichierListe(Buffer.from('Nom;Prénom\nEMERY;Éléonore', 'latin1'));
    assert.match(t, /Éléonore/);
    assert.equal(analyserListeCollegues(t)[0].prenom, 'Éléonore');
  });
});

describe('statistiques du suivi des collègues — règles validées le 04/12/2026', () => {
  const { suiviStats, suiviPeriode } = require('./utils.js');
  const d = () => ({
    fiches: [{ id: 'f1', service: 'Social' }, { id: 'f2', service: 'RH' }, { id: 'f3', service: 'Social' }],
    rattachements: [
      { id: 'r1', ficheId: 'f1', atelierId: 'a1', date: '2026-11-10', outils: ['Mail pro', 'Teams / visio'], nature: 'Prise en main', minutes: 10, resolu: 'Oui', suite: '' },
      { id: 'r2', ficheId: 'f1', atelierId: 'a2', date: '2026-12-01', outils: ['Mail pro'], nature: 'Prise en main', minutes: 0, resolu: 'Non', suite: 'x' },
      { id: 'r3', ficheId: 'f2', atelierId: 'a1', date: '2026-11-10', outils: [], nature: 'Autre', minutes: 0, resolu: 'Sans objet', suite: '' },
      { id: 'r4', ficheId: 'f3', atelierId: 'a3', date: '2026-12-05', outils: ['Intranet'], nature: 'Accompagnement', minutes: 20, resolu: 'Partiellement', suite: 'y' }] });
  it('toute la période : un collègue venu deux fois compte une fois, deux passages', () => {
    const s = suiviStats(d());
    assert.equal(s.collegues, 3); assert.equal(s.passages, 4); assert.equal(s.ateliers, 3); assert.equal(s.suitesOuvertes, 2);
  });
  it('ateliers concernés : un passage sans atelier compte comme passage et collègue, jamais comme atelier (AG-078)', () => {
    const x = d(); x.rattachements.push({ id: 'r5', ficheId: 'f2', atelierId: '', date: '2026-12-02', outils: [], nature: 'Autre', minutes: 0, resolu: 'Sans objet', suite: '' });
    const s = suiviStats(x);
    assert.equal(s.ateliers, 3); assert.equal(s.passages, 5); assert.equal(s.collegues, 3);
  });
  it('taux de résolution : Oui / (Oui + Partiellement + Non), « Sans objet » exclu et compté à part', () => {
    const r = suiviStats(d()).resolution;
    assert.deepEqual([r.oui, r.partiellement, r.non, r.sansObjet, r.base, r.taux], [1, 1, 1, 1, 3, 33]);
  });
  it('fermer une suite ne change ni le taux ni les passages, seulement les suites ouvertes', () => {
    const x = d(), y = d(); y.rattachements = y.rattachements.map(r => r.suite ? { ...r, suiteClose: true } : r);
    const sx = suiviStats(x), sy = suiviStats(y);
    assert.deepEqual(sy.resolution, sx.resolution); assert.equal(sy.passages, sx.passages);
    assert.equal(sy.suitesOuvertes, 0); assert.ok(sx.suitesOuvertes > 0);
  });
  it('temps : seulement le temps individuel, somme des minutes', () => { assert.equal(suiviStats(d()).minutes, 30); });
  it('par service : collègues distincts et passages ; service vide regroupé', () => {
    const x = d(); x.fiches.push({ id: 'f4', service: ' ' }); x.rattachements.push({ id: 'r5', ficheId: 'f4', atelierId: 'a1', date: '2026-11-10', outils: [], nature: 'Autre', minutes: 0, resolu: 'Sans objet', suite: '' });
    const s = suiviStats(x).parService;
    assert.deepEqual(s.find(g => g.cle === 'Social'), { cle: 'Social', passages: 3, collegues: 2 });
    assert.deepEqual(s.find(g => g.cle === 'RH'), { cle: 'RH', passages: 1, collegues: 1 });
    assert.deepEqual(s.find(g => g.cle === 'Non renseigné'), { cle: 'Non renseigné', passages: 1, collegues: 1 });
  });
  it('par outil : un passage compte pour chacun de ses outils, sans outil regroupé', () => {
    const o = Object.fromEntries(suiviStats(d()).parOutil.map(g => [g.cle, g.passages]));
    assert.deepEqual(o, { 'Mail pro': 2, 'Teams / visio': 1, 'Intranet': 1, 'Aucun outil précisé': 1 });
  });
  it('par mois : ordre chronologique, collègues distincts par mois', () => {
    const m = suiviStats(d()).parMois;
    assert.deepEqual(m.map(g => [g.cle, g.passages, g.collegues]), [['2026-11', 2, 2], ['2026-12', 2, 2]]);
  });
  it('période : un mois ne garde que les passages de ce mois (bornes comprises)', () => {
    const s = suiviStats(d(), suiviPeriode('2026-12'));
    assert.deepEqual([s.passages, s.collegues, s.minutes, s.resolution.oui, s.resolution.base, s.resolution.taux], [2, 2, 20, 0, 2, 0]);
    assert.deepEqual(suiviPeriode('2026-02'), { de: '2026-02-01', a: '2026-02-28' });
    assert.deepEqual(suiviPeriode('2026'), { de: '2026-01-01', a: '2026-12-31' });
    assert.deepEqual(suiviPeriode('tout'), {});
  });
  it('aucune donnée : des zéros, taux non calculable (null), jamais 0 inventé', () => {
    const s = suiviStats({ fiches: [], rattachements: [] });
    assert.deepEqual([s.collegues, s.passages, s.minutes, s.resolution.taux], [0, 0, 0, null]);
  });
});

describe('statistiques du suivi — date de l\'atelier à jour (AG-074, constat de Codex)', () => {
  const { suiviStats, suiviPeriode } = require('./utils.js');
  const d = () => ({ fiches: [{ id: 'f1', service: 'Social' }], rattachements: [{ id: 'r1', ficheId: 'f1', atelierId: 'a1', date: '2026-11-30', outils: [], nature: 'Autre', minutes: 0, resolu: 'Sans objet', suite: '' }] });
  it('un atelier déplacé du 30/11 au 02/12 est compté en décembre, plus en novembre', () => {
    const entries = [{ _id: 'a1', date: '2026-12-02' }];
    assert.equal(suiviStats(d(), suiviPeriode('2026-12'), entries).passages, 1);
    assert.equal(suiviStats(d(), suiviPeriode('2026-11'), entries).passages, 0);
    assert.deepEqual(suiviStats(d(), {}, entries).parMois.map(g => g.cle), ['2026-12']);
  });
  it('atelier absent des années chargées : la date copiée dans le passage sert encore', () => {
    assert.equal(suiviStats(d(), suiviPeriode('2026-11'), []).passages, 1);
    assert.equal(suiviStats(d(), suiviPeriode('2026-11')).passages, 1);
  });
});

describe('suivi des collègues — année de naissance et valeurs suggérées (AG-075)', () => {
  const U = require('./utils.js');
  it('année de naissance : vide permise, 4 chiffres de 1940 à l\'année en cours', () => {
    assert.equal(U.anneeNaissanceValide('', 2026), true); assert.equal(U.anneeNaissanceValide(' 1975 ', 2026), true);
    assert.deepEqual(['1939', '2027', '75', 'abcd', '19750'].map(v => U.anneeNaissanceValide(v, 2026)), [false, false, false, false, false]);
  });
  it('mêmes nom et prénom : conflit sauf si les deux années sont connues et différentes', () => {
    const a = { nom: 'DU TEST', prenom: 'Alice', annee: '1975' };
    assert.equal(U.suiviMemeIdentite(a, { nom: 'du test', prenom: 'alice', annee: '1980' }), false);
    assert.equal(U.suiviMemeIdentite(a, { nom: 'du test', prenom: 'alice', annee: '1975' }), true);
    assert.equal(U.suiviMemeIdentite(a, { nom: 'du test', prenom: 'alice', annee: '' }), true);
    assert.equal(U.suiviMemeIdentite(a, { nom: 'du test', prenom: 'bob', annee: '1975' }), false);
  });
  it('refus d\'une fiche : homonyme sans année refusé, avec années différentes accepté, année invalide refusée', () => {
    const d = { fiches: [{ id: 'f1', nom: 'DU TEST', prenom: 'Alice', annee: '1975' }, { id: 'f2', nom: 'Exemple', prenom: 'Bob' }], rattachements: [] };
    assert.match(U.suiviRaisonRefusFiche(d, 'f2', { nom: 'Du test', prenom: 'Alice', annee: '' }), /même|déjà ce nom/);
    assert.equal(U.suiviRaisonRefusFiche(d, 'f2', { nom: 'Du test', prenom: 'Alice', annee: '1980' }), '');
    assert.match(U.suiviRaisonRefusFiche(d, 'f2', { annee: '19' }), /4 chiffres/);
  });
  it('liste collée : un nom présent deux fois avec des années différentes = « homonyme », jamais rattaché au hasard', () => {
    const fiches = [{ id: 'f1', nom: 'DU TEST', prenom: 'Alice', annee: '1975' }, { id: 'f2', nom: 'DU TEST', prenom: 'Alice', annee: '1980' }, { id: 'f3', nom: 'Exemple', prenom: 'Bob' }];
    const r = U.rapprocherCollegues([{ nom: 'Du Test', prenom: 'alice' }, { nom: 'exemple', prenom: 'Bob' }, { nom: 'Neuf', prenom: 'Zoé' }], fiches);
    assert.deepEqual(r.map(x => [x.statut, x.ficheId]), [['homonyme', null], ['existant', 'f3'], ['nouveau', null]]);
  });
  it('liste collée sans date : une seule fiche datée de ce nom = « a_confirmer », jamais rattachée d\'office (06/12/2026)', () => {
    const fiches = [{ id: 'f1', nom: 'DU TEST', prenom: 'Alice', naissance: '1975-03-05' }, { id: 'f2', nom: 'Exemple', prenom: 'Bob' }, { id: 'f3', nom: 'Fictive', prenom: 'Zoé', annee: '1980' }];
    const r = U.rapprocherCollegues([{ nom: 'Du Test', prenom: 'Alice' }, { nom: 'Exemple', prenom: 'Bob' }, { nom: 'Fictive', prenom: 'Zoe', naissance: '1980-01-02' }, { nom: 'Fictive', prenom: 'Zoe' }], fiches);
    assert.deepEqual(r.map(x => [x.statut, x.ficheId]), [['a_confirmer', 'f1'], ['existant', 'f2'], ['existant', 'f3'], ['a_confirmer', 'f3']]);
  });
  it('suppression multiple : les fiches choisies et leurs rattachements partent, les autres restent', () => {
    const d = { fiches: [{ id: 'f1' }, { id: 'f2' }, { id: 'f3' }], rattachements: [{ id: 'r1', ficheId: 'f1' }, { id: 'r2', ficheId: 'f2' }, { id: 'r3', ficheId: 'f3' }] };
    const x = U.suiviSupprimerFiches(d, ['f1', 'f3']);
    assert.deepEqual([x.fiches.map(f => f.id), x.rattachements.map(r => r.id)], [['f2'], ['r2']]);
    assert.deepEqual(U.suiviDiff(d, x).map(o => o.op + ':' + o.id), ['supprimerFiche:f1', 'supprimerFiche:f3']);
    assert.equal(U.suiviSupprimerFiches(d, []).fiches.length, 3);
  });
  it('valeurs suggérées : sans doublon accent/casse, graphie la plus fréquente, triées ; vides ignorées', () => {
    const f = [{ service: 'RH' }, { service: 'rh' }, { service: 'RH' }, { service: 'Ressources humaines' }, { service: ' ' }, {}];
    assert.deepEqual(U.suiviValeursConnues(f, 'service'), ['Ressources humaines', 'RH']);
    assert.equal(U.suiviCanon(f, 'service', ' rh '), 'RH');
    assert.equal(U.suiviCanon(f, 'service', 'Finances'), 'Finances');
    assert.equal(U.suiviCanon(f, 'service', ''), '');
    // seule la casse et les accents ramènent à la graphie connue : la ponctuation distingue (Codex, 05/12/2026)
    const g = [{ service: 'Pôle A/B' }];
    assert.equal(U.suiviCanon(g, 'service', 'pole a b'), 'pole a b');
    assert.equal(U.suiviCanon(g, 'service', 'POLE A/B'), 'Pôle A/B');
  });
});

describe('suivi des collègues — opérations à envoyer au serveur (AG-076)', () => {
  const U = require('./utils.js');
  const F = (id, nom, extra = {}) => ({ id, nom, prenom: 'Zoé', annee: '', fonction: '', service: '', site: '', cree: '2026-12-05', ...extra });
  const R = (id, fid, extra = {}) => ({ id, ficheId: fid, atelierId: 'a1', date: '2026-12-05', outils: ['Mail pro'], nature: 'Autre', minutes: 0, resolu: 'Sans objet', suite: '', ...extra });
  it('rien ne change : aucune opération', () => {
    const d = { fiches: [F('f1', 'A')], rattachements: [R('r1', 'f1')] };
    assert.deepEqual(U.suiviDiff(d, JSON.parse(JSON.stringify(d))), []);
  });
  it('ajout : la fiche part avant son passage ; modification d\'un champ : une seule opération', () => {
    const av = { fiches: [F('f1', 'A')], rattachements: [] };
    const ap = { fiches: [F('f1', 'A'), F('f2', 'B')], rattachements: [R('r2', 'f2')] };
    assert.deepEqual(U.suiviDiff(av, ap).map(o => o.op + ':' + (o.fiche ? o.fiche.id : o.r.id)), ['fiche:f2', 'rattachement:r2']);
    const ap2 = { fiches: [F('f1', 'A', { annee: '1975' })], rattachements: [] };
    assert.deepEqual(U.suiviDiff(av, ap2).map(o => o.op), ['fiche']);
  });
  it('suiteClose : false et absent sont deux états différents', () => {
    const av = { fiches: [F('f1', 'A')], rattachements: [R('r1', 'f1', { suite: 'x' })] };
    const ap = { fiches: av.fiches, rattachements: [R('r1', 'f1', { suite: 'x', suiteClose: false })] };
    assert.equal(U.suiviDiff(av, ap).length, 1);
  });
  it('suppression d\'une fiche : une opération, sans « retirer » pour ses passages ; retrait d\'un passage seul : « retirer »', () => {
    const av = { fiches: [F('f1', 'A'), F('f2', 'B')], rattachements: [R('r1', 'f1'), R('r2', 'f2')] };
    assert.deepEqual(U.suiviDiff(av, { fiches: [F('f2', 'B')], rattachements: [R('r2', 'f2')] }), [{ op: 'supprimerFiche', id: 'f1' }]);
    assert.deepEqual(U.suiviDiff(av, { fiches: av.fiches, rattachements: [R('r1', 'f1')] }), [{ op: 'retirer', id: 'r2' }]);
  });
});


describe('analyserListeCollegues — virgule', () => {
  it('acceptée comme séparateur (« NOM, Prénom »), sans casser les autres formats', () => {
    const { analyserListeCollegues } = require('./utils.js');
    const r = analyserListeCollegues('DU TEST, Alice, Agent, RH, Agen\nEXEMPLE, Bob');
    assert.deepStrictEqual(r[0], { nom: 'DU TEST', prenom: 'Alice', fonction: 'Agent', service: 'RH', site: 'Agen' });
    assert.deepStrictEqual(r[1], { nom: 'EXEMPLE', prenom: 'Bob', fonction: '', service: '', site: '' });
    assert.strictEqual(analyserListeCollegues('DU TEST; Alice, Agent')[0].prenom, 'Alice, Agent');   // le point-virgule reste prioritaire
  });
});

describe('naissance et identité (AG-077)', () => {
  const { naissanceValide, naissanceDepuisTexte, suiviMemeIdentite, suiviContactRaison, suiviCsvGdin, analyserListeCollegues, rapprocherCollegues, normCollegue, cleCollegue } = require('./utils.js');
  it('naissanceValide : date réelle depuis 1940, pas dans le futur', () => {
    assert.equal(naissanceValide(''), true);
    assert.equal(naissanceValide('1975-03-05'), true);
    assert.equal(naissanceValide('1975-02-30'), false);
    assert.equal(naissanceValide('1930-01-01'), false);
    assert.equal(naissanceValide('2999-01-01'), false);
    assert.equal(naissanceValide('05/03/1975'), false);
  });
  it('naissanceDepuisTexte : JJ/MM/AAAA et variantes → ISO, sinon vide', () => {
    assert.equal(naissanceDepuisTexte('5/3/1980'), '1980-03-05');
    assert.equal(naissanceDepuisTexte('05.03.1980'), '1980-03-05');
    assert.equal(naissanceDepuisTexte('31/02/1980'), '');
    assert.equal(naissanceDepuisTexte('n/a'), '');
  });
  it('suiviMemeIdentite : dates connues et différentes = deux personnes ; date contre année seule : on compare les années', () => {
    const a = { nom: 'DU TEST', prenom: 'Alice', naissance: '1975-03-05' };
    assert.equal(suiviMemeIdentite(a, { nom: 'du test', prenom: 'ALICE', naissance: '1975-03-06' }), false);
    assert.equal(suiviMemeIdentite(a, { nom: 'du test', prenom: 'ALICE', naissance: '1975-03-05' }), true);
    assert.equal(suiviMemeIdentite(a, { nom: 'du test', prenom: 'ALICE', annee: '1975' }), true);
    assert.equal(suiviMemeIdentite(a, { nom: 'du test', prenom: 'ALICE', annee: '1990' }), false);
    assert.equal(suiviMemeIdentite(a, { nom: 'du test', prenom: 'ALICE' }), true);
  });
  it('suiviContactRaison : téléphone et mail contrôlés, adresse libre', () => {
    assert.equal(suiviContactRaison({ telephone: '06 12 34 56 78', mail: 'a@exemple.fr', adresse: 'x' }), '');
    assert.match(suiviContactRaison({ telephone: 'abc' }), /Téléphone/);
    assert.match(suiviContactRaison({ mail: 'pas-un-mail' }), /Mail/);
  });
  it('analyserListeCollegues : colonnes 6 à 9 lues ; rapprocherCollegues sépare deux homonymes de dates différentes', () => {
    const l = analyserListeCollegues('DU TEST;Alice;;;;15/06/1990;0611223344;a@b.fr;1 rue X')[0];
    assert.deepEqual([l.naissance, l.telephone, l.mail, l.adresse], ['1990-06-15', '0611223344', 'a@b.fr', '1 rue X']);
    const r = rapprocherCollegues([l], [{ id: 'f1', nom: 'DU TEST', prenom: 'Alice', naissance: '1975-03-05' }]);
    assert.equal(r[0].statut, 'nouveau');
  });
  it('import : l\'en-tête du masque vierge « Date de naissance (JJ/MM/AAAA) » est reconnu ; un téléphone sans son 0 (Excel) le retrouve (07/12/2026)', () => {
    const [l] = analyserListeCollegues('Nom;Prénom;Fonction;Service;Site;Date de naissance (JJ/MM/AAAA);Téléphone;Mail;Adresse\nDU TEST;Alice;Agent;RH;Agen;15/05/1966;624275828;a@b.fr;1 rue X');
    assert.deepEqual([l.naissance, l.telephone, l.erreur], ['1966-05-15', '0624275828', undefined]);
    const [m, n, o] = analyserListeCollegues('DU TEST;Bob;;;;;0611223344\nDU TEST;Cleo;;;;;+33 6 11 22 33 44\nDU TEST;Dan;;;;;611223344');
    assert.deepEqual([m.telephone, n.telephone, o.telephone], ['0611223344', '+33 6 11 22 33 44', '0611223344']);
  });
  it('suiviCsvGdin : date en JJ/MM/AAAA et contacts de l\'appareil', () => {
    const csv = suiviCsvGdin({ fiches: [{ id: 'f1', nom: 'DU TEST', prenom: 'Alice', naissance: '1975-03-05', fonction: 'Agent', service: 'RH', site: 'Agen' }], rattachements: [] }, { f1: { telephone: '06', mail: 'a@b.fr', adresse: '1 rue X' } });
    assert.equal(csv.split('\r\n')[1], '"DU TEST";"Alice";"05/03/1975";"06";"a@b.fr";"1 rue X";"Agent";"RH";"Agen"');
  });

  it('import : un export GDIN réimporté est lu par en-têtes, jamais par positions (Codex, AG-077)', () => {
    const csv = suiviCsvGdin({ fiches: [{ id: 'f1', nom: 'DU TEST', prenom: 'Alice', naissance: '1975-03-05', fonction: 'Agent', service: 'RH', site: 'Agen' }], rattachements: [] }, { f1: { telephone: '0612345678', mail: 'a@b.fr', adresse: '1 rue X, Agen' } });
    const [l] = analyserListeCollegues(csv);
    assert.deepEqual([l.fonction, l.service, l.site, l.naissance, l.telephone, l.mail, l.adresse, l.erreur], ['Agent', 'RH', 'Agen', '1975-03-05', '0612345678', 'a@b.fr', '1 rue X, Agen', undefined]);
  });
  it('import : un mail ou un numéro dans Service/Site, une date illisible ou un contact invalide refusent la ligne avec un motif', () => {
    const [a, b, c] = analyserListeCollegues('DU TEST;Alice;Agent;0612345678;a@b.fr\nDU TEST;Bob;;;;31/02/1980\nDU TEST;Cleo;;;;;pas-un-tel');
    assert.match(a.erreur, /décalées/); assert.match(b.erreur, /Date/); assert.match(c.erreur, /Téléphone/);
    const r = rapprocherCollegues([a, b, c], []);
    assert.deepEqual(r.map(x => x.statut), ['refuse', 'refuse', 'refuse']);
  });
  it('import : une date illisible est refusée en nommant la valeur lue (07/12/2026)', () => {
    const [a, b] = analyserListeCollegues('DU TEST;Alice;;;;11-08-85\nDU TEST;Bob;;;;03-22-67');
    assert.match(a.erreur, /« 11-08-85 »/); assert.match(b.erreur, /« 03-22-67 »/);
    assert.equal(rapprocherCollegues([a], [])[0].statut, 'refuse');
  });
  it('import : guillemets CSV (séparateur dans une adresse, guillemet doublé)', () => {
    const [l] = analyserListeCollegues('"DU TEST";"Alice";"Agent";"RH";"Agen";"";"";"";"1 rue X; bât ""B"", Agen"');
    assert.equal(l.adresse, '1 rue X; bât "B", Agen');
  });
  it('identité : œ et æ comme côté serveur', () => {
    assert.equal(normCollegue('Cœur'), normCollegue('Coeur'));
    assert.equal(cleCollegue({ nom: 'DU TEST', prenom: 'Cœur' }), cleCollegue({ nom: 'du test', prenom: 'COEUR' }));
  });
});

describe('anneesProposees', () => {
  const {anneesProposees} = require('./utils.js');
  it('années de la base, année en cours et cochées', () => {
    assert.deepEqual(anneesProposees(['2022','2023','2026'], '2026,2027', '2027-01-01'), ['2022','2023','2026','2027']);
    assert.deepEqual(anneesProposees(['2026'], '2026', '2027-09-30'), ['2026','2027']);
  });
  it('année future : proposée à partir d’octobre seulement', () => {
    assert.deepEqual(anneesProposees(['2027','2028','2030'], '2027', '2027-09-30'), ['2027']);
    assert.deepEqual(anneesProposees(['2027'], '2027', '2027-10-01'), ['2027','2028']);
  });
  it('base inconnue : N-1 et N', () => {
    assert.deepEqual(anneesProposees(undefined, '2027', '2027-01-01'), ['2026','2027']);
  });
});

describe('anneesPeriode', () => {
  const {anneesPeriode} = require('./utils.js');
  it('toutes les années de la période, refus au-delà de 6', () => {
    assert.deepEqual(anneesPeriode('2022-01-01', '2027-12-31', 2027), [2022, 2023, 2024, 2025, 2026, 2027]);
    assert.equal(anneesPeriode('2021-01-01', '2027-12-31', 2027), null);
    assert.deepEqual(anneesPeriode('', '', 2027), [2027]);
  });
});

describe('anneesConnues', () => {
  const {anneesConnues} = require('./utils.js');
  it('année sans atelier en base : connue ; avec ateliers non chargés : non', () => {
    assert.deepEqual(anneesConnues('2026,2027', ['2026', '2027'], '2027-12-27', '2028-01-07'), ['2026', '2027', '2028']);
    assert.deepEqual(anneesConnues('2026,2027', ['2027', '2028'], '2027-12-27', '2028-01-07'), ['2026', '2027']);
    assert.deepEqual(anneesConnues('2026,2027', undefined, '2027-12-27', '2028-01-07'), ['2026', '2027']);
  });
});
