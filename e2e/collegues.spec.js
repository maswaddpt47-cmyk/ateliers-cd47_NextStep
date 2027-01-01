// Suivi des collègues (prototype du bac à sable, 04/12/2026) : coller la liste des présents, rapprocher des fiches connues,
// rattacher le groupe. Noms fictifs ; les fiches restent dans le navigateur (aucune écriture au serveur). Serveur simulé.
const { test, expect } = require('@playwright/test');

const ENTREE = { _id: 'e1', _n: 1, statut: 'Planifié', date: '2026-12-01', horaire: '09:00', ampm: 'AM', orienteur: 'CCAS', commune: 'AGEN (47000)', lieu: 'Mairie', thematique: 'Démarches en ligne', inscrits: 8, presents: 0, public: 'Séniors', conseiller: 'Alice Martin', co_animateur: '', structure_partenaire: '', residence: '', remarques: '', materiel: [], nb_ordinateurs: '', ouvert_a_tous: 'Non' };
const STRUCTURES = ['France Services Santé', 'Mission locale'];

async function serveur(page, { role = 'user', entree = ENTREE, collegues = null, panne = false } = {}) {
  // collegues : état du serveur (fiches, rattachements) ; null = ancienne API sans suivi (réponse vide, la copie du navigateur sert)
  const etat = { ecritures: [], listes: [], ops: [], lectures: 0, srv: collegues, panne, refusRestauration: null, restaurations: [] };
  await page.route('**/ateliers-numeriques.alwaysdata.net/**', async route => {
    const q = new URLSearchParams(route.request().postData() || ''); const url = route.request().url();
    const action = q.get('action') || new URL(url).searchParams.get('action');
    let r = { ok: true };
    if (action === 'checkPassword') r = { ok: true, role, token: 'c'.repeat(64) };
    else if (action === 'getComptes') r = { ok: true, comptes: [{ conseiller: 'Alice Martin', role: 'admin', actif: 'OUI' }, { conseiller: 'Bruno Durand', role: 'user', actif: 'OUI' }], maintenance: false, maintenance_msg: '' };
    else if (action === 'getAll') r = { ok: true, years: [2026], entries: [entree], lists: { statuts: ['Planifié', 'Réalisé'], conseillers: ['Alice Martin', 'Bruno Durand', 'Claire Petit'], publics: ['Séniors'], materiels: [], structures: STRUCTURES }, visibility: { saisie: true, historique: true, dashboard: true, carte: true, bingo: true, calendrier: true, agenda: true, roadmap: true, gestion_ordi: true, corbeille: true }, conseiller_colors: {}, conseillers_inactifs: [], stockOrdinateurs: 10, materielsCaches: [], tickets: { nouveaux: 0, derniere_reponse: '' } };
    else if (action === 'saveEntry') { const e = JSON.parse(q.get('entry') || '{}'); etat.ecritures.push(e); r = { ok: true, _id: e._id }; }
    else if (action === 'saveLists') { etat.listes.push(JSON.parse(q.get('lists') || '{}')); }
    else if (action === 'getCollegues' && etat.srv && ++etat.lectures) r = { ok: true, fiches: etat.srv.fiches, rattachements: etat.srv.rattachements, corbeille: etat.srv.corbeille || [] };
    else if (action === 'ecrireCollegues') {
      if (etat.panne) { await route.fulfill({ status: 500, contentType: 'application/json', body: '{"ok":false,"error":"Panne simulée"}' }); return; }
      const ops = JSON.parse(q.get('ops') || '[]'); etat.ops.push(...ops);
      if (etat.srv) {
        ops.forEach(o => {
          if (o.op === 'fiche') etat.srv.fiches = etat.srv.fiches.filter(f => f.id !== o.fiche.id).concat([o.fiche]);
          else if (o.op === 'rattachement') etat.srv.rattachements = etat.srv.rattachements.filter(x => x.id !== o.r.id).concat([o.r]);
          else if (o.op === 'supprimerFiche') { const f = etat.srv.fiches.find(x => x.id === o.id); if (f) { etat.srv.corbeille = (etat.srv.corbeille || []).concat([{ id: f.id, nom: f.nom, prenom: f.prenom, annee: f.annee || '', nbPassages: etat.srv.rattachements.filter(x => x.ficheId === o.id).length, supprimeLe: '2026-12-05 10:00:00', supprimePar: 'Alice Martin', _passages: etat.srv.rattachements.filter(x => x.ficheId === o.id), _fiche: f }]); } etat.srv.fiches = etat.srv.fiches.filter(f => f.id !== o.id); etat.srv.rattachements = etat.srv.rattachements.filter(x => x.ficheId !== o.id); }
          else if (o.op === 'retirer') etat.srv.rattachements = etat.srv.rattachements.filter(x => x.id !== o.id);
        });
        r = { ok: true, refus: [], fiches: etat.srv.fiches, rattachements: etat.srv.rattachements, corbeille: etat.srv.corbeille || [] };
      }
    }
    else if (action === 'restaurerCollegue' && etat.srv) {
      etat.restaurations = (etat.restaurations || []).concat([q.get('id')]);
      const c = (etat.srv.corbeille || []).find(x => x.id === q.get('id'));
      if (etat.refusRestauration || !c) r = { ok: false, error: etat.refusRestauration || 'Fiche absente de la corbeille (déjà restaurée ou purgée)' };
      else {
        etat.srv.fiches = etat.srv.fiches.concat([c._fiche]); etat.srv.rattachements = etat.srv.rattachements.concat(c._passages);
        etat.srv.corbeille = etat.srv.corbeille.filter(x => x.id !== c.id);
        r = { ok: true, passagesPerdus: etat.passagesPerdus || 0, fiches: etat.srv.fiches, rattachements: etat.srv.rattachements, corbeille: etat.srv.corbeille };
      }
    }
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(r) });
  });
  return etat;
}

async function connecter(page, baseURL, pageHtml = 'index.html') {
  await page.goto(baseURL + '/' + pageHtml, { waitUntil: 'networkidle', timeout: 20000 });
  const pwd = page.locator('input[type="password"]').first();
  if (await pwd.isVisible({ timeout: 4000 }).catch(() => false)) {
    await page.locator('select').first().selectOption({ label: 'Alice Martin' }).catch(() => {});   // l'animatrice de l'atelier témoin
    await pwd.fill('test');
    await page.getByRole('button', { name: /Connexion/ }).click();
    await page.waitForTimeout(1200);
  }
  const acces = page.getByText('Accéder à mes ateliers');
  if (await acces.isVisible({ timeout: 2000 }).catch(() => false)) {
    await page.locator('select.accueil-select').selectOption({ index: 1 });
    await acces.click();
    await page.waitForTimeout(600);
  }
}


const CLE_ANCIENNE = 'suivi_collegues_proto_v1';   // avant la séparation par compte (05/12/2026)
const CLE = CLE_ANCIENNE + ':alice martin';   // copie du compte connecté par les tests
const CLE_FILE = 'suivi_collegues_file_v1:alice martin';
const DEJA = { fiches: [{ id: 'sf_zoe', nom: 'Fictive', prenom: 'Zoé', fonction: 'Agent', service: 'Social', site: 'Agen', cree: '2026-11-10' }],
  rattachements: [{ id: 'sr_1', ficheId: 'sf_zoe', atelierId: 'e0', date: '2026-11-10', outils: ['Mail pro'], nature: 'Prise en main', minutes: 0, resolu: 'Non', suite: 'rappeler jeudi' }] };

async function ouvrirCorbeille(page) {
  await page.getByRole('button', { name: /Corbeille/ }).first().dispatchEvent('click');   // le toast de suppression recouvre la barre du bas
  await expect(page.getByText('Aucun atelier supprimé.')).toBeVisible();
  await page.mouse.move(900, 500); await page.waitForTimeout(600);   // la barre latérale survolée se replie : sinon elle recouvre le bouton
}

async function ouvrirOnglet(page, baseURL, initial) {
  if (initial) await page.addInitScript(([cle, v]) => { try { if (!sessionStorage.getItem('init-suivi')) { localStorage.setItem(cle, JSON.stringify(v)); sessionStorage.setItem('init-suivi', '1'); } } catch (_) {} }, [CLE, initial]);
  await connecter(page, baseURL);
  await page.getByText('Démarches en ligne').first().click();
  const volet = page.locator('.side-panel.open');
  await volet.getByRole('tab', { name: /Collègues/ }).click();
  return volet;
}

const DEUX = { fiches: [{ id: 'sf_alice', nom: 'DU TEST', prenom: 'Alice', fonction: 'Agent', service: 'RH', site: 'Agen', cree: '2026-11-10' }, { id: 'sf_bob', nom: 'EXEMPLE', prenom: 'Bob', fonction: '', service: 'Social', site: '', cree: '2026-11-12' }], rattachements: [] };
test('Volet — Collègues : une fiche datée de même nom, ligne sans date : à confirmer, décochée, rattachée seulement si cochée', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page);
  const volet = await ouvrirOnglet(page, baseURL, { fiches: [{ id: 'sf_alice', nom: 'DU TEST', prenom: 'Alice', naissance: '1975-03-05', annee: '1975', fonction: '', service: 'RH', site: 'Agen', cree: '2026-11-10' }], rattachements: [] });
  await volet.getByRole('button', { name: /Coller la liste des présents/ }).click();
  await volet.getByLabel('Liste des présents').fill('DU TEST Alice');
  await volet.getByRole('button', { name: 'Analyser la liste' }).click();
  await expect(volet.getByLabel('Importer un fichier de liste')).toHaveCount(0);   // le volet ne rattache que : pas d'import de fichier ici
  const ligne = volet.locator('[data-ligne="a_confirmer"]');
  await expect(ligne).toContainText('coche si c\'est la même personne');
  await expect(ligne.locator('input')).not.toBeChecked();
  await expect(ligne.locator('input')).toBeEnabled();
  await ligne.locator('input').check();
  await volet.getByRole('button', { name: /Rattacher 1 collègue/ }).click();
  await expect(volet.locator('[data-rattache="sf_alice"]')).toHaveCount(1);
  expect(errs).toEqual([]);
});
test('Volet — Collègues : liste collée, fiches retrouvées et rattachées en un geste ; un nom inconnu n\'est jamais créé', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  const etat = await serveur(page);
  const volet = await ouvrirOnglet(page, baseURL, DEUX);
  await expect(volet.getByText('Aucun pour l\'instant.')).toBeVisible();
  await volet.getByRole('button', { name: /Coller la liste des présents/ }).click();
  await volet.getByLabel('Liste des présents').fill('Nom\tPrénom\nDU TEST\tAlice\nbob exemple\nbob exemple\nInconnu NOUVEAU');
  await volet.getByRole('button', { name: 'Analyser la liste' }).click();
  await expect(volet.getByText('Temps individuel hors séance (min)')).toHaveCount(0);   // renseigné ensuite, par passage
  await expect(volet.locator('[data-ligne="existant"]')).toHaveCount(2);
  await expect(volet.locator('[data-ligne="doublon"]')).toHaveCount(1);
  await expect(volet.locator('[data-ligne="absente"]')).toContainText('à créer dans l\'onglet Collègues');
  await expect(volet.locator('[data-ligne="absente"] input')).toBeDisabled();
  await volet.getByRole('button', { name: /Rattacher 2 collègue/ }).click();
  await expect(volet.locator('[data-rattache]')).toHaveCount(2);
  const stock = await page.evaluate(c => JSON.parse(localStorage.getItem(c)), CLE);
  expect(stock.fiches.length).toBe(2); expect(stock.rattachements.length).toBe(2);   // aucune fiche créée
  expect(stock.rattachements[0].resolu).toBe('Sans objet'); expect(stock.rattachements[0].minutes).toBe(0);
  expect(etat.ecritures).toEqual([]);
  expect(errs).toEqual([]);
});

test('Volet — Collègues : rattacher un par un par la recherche ; une fiche déjà rattachée n\'est plus proposée', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page);
  const volet = await ouvrirOnglet(page, baseURL, DEUX);
  await volet.getByLabel('Rechercher un collègue à rattacher').fill('exemple');
  await expect(volet.locator('[data-propose]')).toHaveCount(1);
  await volet.locator('[data-propose="sf_bob"]').click();
  await expect(volet.locator('[data-rattache="sf_bob"]')).toHaveCount(1);
  await volet.getByLabel('Rechercher un collègue à rattacher').fill('exemple');
  await expect(volet.locator('[data-propose]')).toHaveCount(0);                       // déjà rattaché
  await expect(volet.getByText(/Pour créer un collègue : onglet/)).toBeVisible();     // et la voie de création est indiquée
  const stock = await page.evaluate(c => JSON.parse(localStorage.getItem(c)), CLE);
  expect(stock.fiches.length).toBe(2); expect(stock.rattachements.length).toBe(1);
  expect(errs).toEqual([]);
});

test('Volet — Collègues : cocher « Autre » avant de rattacher ouvre un champ « Précise » obligatoire, recopié sur les rattachements', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page);
  const volet = await ouvrirOnglet(page, baseURL, DEUX);
  await expect(volet.getByLabel('Autre', { exact: true })).toHaveCount(0);   // les outils n'apparaissent qu'avec la recherche ou le collage
  await volet.getByLabel('Rechercher un collègue à rattacher').fill('exemple');
  await expect(volet.locator('[data-autre-groupe]')).toHaveCount(0);
  await volet.getByLabel('Autre', { exact: true }).check();
  await expect(volet.locator('[data-autre-groupe]')).toHaveCount(1);
  await volet.locator('[data-propose="sf_bob"]').click();
  await expect(volet.locator('[data-rattache="sf_bob"]')).toHaveCount(0);   // précision vide : refus
  await volet.locator('[data-autre-groupe]').fill('Imprimante');
  await volet.locator('[data-propose="sf_bob"]').click();
  await expect(volet.locator('[data-rattache="sf_bob"]')).toHaveCount(1);
  const stock = await page.evaluate(c => JSON.parse(localStorage.getItem(c)), CLE);
  expect(stock.rattachements.find(r => r.ficheId === 'sf_bob').autre).toBe('Imprimante');
  expect(errs).toEqual([]);
});

test('Volet — Collègues : un collègue déjà suivi est retrouvé avec sa suite ouverte, sans doublon de fiche', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page);
  const volet = await ouvrirOnglet(page, baseURL, DEJA);
  await volet.getByRole('button', { name: /Coller la liste des présents/ }).click();
  await volet.getByLabel('Liste des présents').fill('Zoe FICTIVE\nClaire FICTIVE');
  await volet.getByRole('button', { name: 'Analyser la liste' }).click();
  await expect(volet.locator('[data-ligne="existant"]')).toContainText('Fiche trouvée (1 autre atelier)');
  await expect(volet.locator('[data-ligne="absente"]')).toContainText('même nom qu\'une autre fiche');
  await volet.getByRole('button', { name: /Rattacher 1 collègue/ }).click();
  await expect(volet.getByText('Suite déjà ouverte : rappeler jeudi')).toBeVisible();
  const stock = await page.evaluate(c => JSON.parse(localStorage.getItem(c)), CLE);
  expect(stock.fiches.length).toBe(1);   // Zoé réutilisée, Claire (inconnue) n'est pas créée
  expect(stock.rattachements.length).toBe(2);
  expect(errs).toEqual([]);
});

test('Volet — Collègues : outils précochés d\'après le thème, un seul choix pour le groupe, suite saisie par collègue', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page, { entree: { ...ENTREE, thematique: 'Teams et messagerie' } });
  await page.addInitScript(([c, v]) => { try { if (!sessionStorage.getItem('init-suivi')) { localStorage.setItem(c, JSON.stringify(v)); sessionStorage.setItem('init-suivi', '1'); } } catch (_) {} }, [CLE, DEUX]);
  await connecter(page, baseURL);
  await page.getByText('Teams et messagerie').first().click();
  const volet = page.locator('.side-panel.open');
  await volet.getByRole('tab', { name: /Collègues/ }).click();
  await expect(volet.getByLabel('Mail pro')).toHaveCount(0);   // caché tant que « Coller la liste » n'est pas activé
  await volet.getByRole('button', { name: /Coller la liste des présents/ }).click();
  await expect(volet.getByLabel('Teams / visio')).toBeChecked();
  await expect(volet.getByLabel('Mail pro')).toBeChecked();
  await expect(volet.getByLabel('Intranet')).not.toBeChecked();
  await volet.getByLabel('Intranet').check();
  await volet.getByLabel('Rechercher un collègue à rattacher').fill('du test');
  await volet.locator('[data-propose="sf_alice"]').click();
  await expect(volet.getByText(/Outils : .*Intranet/)).toBeVisible();
  await expect(volet.getByLabel('Suite à donner pour DU TEST')).toHaveCount(0);   // champ caché dans la tuile : il se saisit en dépliant la ligne
  await volet.getByRole('button', { name: /Modifier DU TEST/ }).click();
  await volet.getByLabel('Suite à donner').fill('revoir la messagerie');
  await volet.getByRole('button', { name: /^Enregistrer/ }).click();
  await expect(volet.getByText(/suite : revoir la messagerie/)).toBeVisible();
  const stock = await page.evaluate(c => JSON.parse(localStorage.getItem(c)), CLE);
  expect(stock.rattachements[0].suite).toBe('revoir la messagerie');
  expect(errs).toEqual([]);
});

// ── Consulter, modifier, supprimer : page « Collègues » et éditeur du volet ──
const DONNEES = {
  fiches: [
    { id: 'sf_zoe', nom: 'Fictive', prenom: 'Zoé', fonction: 'Agent', service: 'Social', site: 'Agen', cree: '2026-11-10' },
    { id: 'sf_bob', nom: 'Exemple', prenom: 'Bob', fonction: '', service: 'RH', site: '', cree: '2026-11-12' }],
  rattachements: [
    { id: 'sr_1', ficheId: 'sf_zoe', atelierId: 'e1', date: '2026-12-01', outils: ['Mail pro'], nature: 'Prise en main', minutes: 0, resolu: 'Non', suite: 'rappeler jeudi' },
    { id: 'sr_2', ficheId: 'sf_zoe', atelierId: 'e0', date: '2026-11-10', outils: [], nature: 'Prise en main', minutes: 5, resolu: 'Oui', suite: '' },
    { id: 'sr_3', ficheId: 'sf_bob', atelierId: 'e0', date: '2026-11-10', outils: [], nature: 'Autre', minutes: 0, resolu: 'Sans objet', suite: '' }] };
async function ouvrirPage(page, baseURL, initial = DONNEES, cleInit = CLE) {
  await page.addInitScript(([cle, v]) => { try { if (!sessionStorage.getItem('init-suivi')) { localStorage.setItem(cle, JSON.stringify(v)); sessionStorage.setItem('init-suivi', '1'); } } catch (_) {} }, [cleInit, initial]);
  await connecter(page, baseURL);
  await page.getByRole('button', { name: /Collègues/ }).first().click();
}
const lire = page => page.evaluate(c => JSON.parse(localStorage.getItem(c)), CLE);

test('Page Collègues : vue d\'ensemble, recherche, suites ouvertes comptées', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page);
  await ouvrirPage(page, baseURL);
  await expect(page.getByText('2', { exact: true }).first()).toBeVisible();
  await expect(page.locator('[data-fiche]')).toHaveCount(2);
  await expect(page.locator('[data-fiche="sf_zoe"]')).toContainText('2 ateliers');
  await expect(page.locator('[data-fiche="sf_zoe"]')).toContainText('1 suite ouverte');
  await expect(page.locator('[data-dernieres-dates="sf_zoe"]')).toContainText('01/12/2026');
  await expect(page.locator('[data-dernieres-dates="sf_zoe"] > div')).toHaveCount(2);
  await expect(page.locator('[data-fiche="sf_bob"]')).toContainText('1 atelier');
  await page.getByLabel('Rechercher un collègue').fill('rh');
  await expect(page.locator('[data-fiche]')).toHaveCount(1);
  await page.getByLabel('Rechercher un collègue').fill('zzz');
  await expect(page.getByText('Aucun collègue ne correspond')).toBeVisible();
  expect(errs).toEqual([]);
});

test('Serveur — une modification part au serveur sous forme d\'opérations, et un autre navigateur retrouve les fiches', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  const etat = await serveur(page, { collegues: { fiches: JSON.parse(JSON.stringify(DONNEES.fiches)), rattachements: JSON.parse(JSON.stringify(DONNEES.rattachements)) } });
  await ouvrirPage(page, baseURL, { fiches: [], rattachements: [] });
  // la copie du navigateur est vide : les fiches viennent du serveur
  await expect(page.locator('[data-fiche]')).toHaveCount(2);
  const bob = page.locator('[data-fiche="sf_bob"]');
  await bob.getByRole('button').first().click();
  await bob.getByLabel('Service de la fiche').fill('Direction');
  await bob.getByRole('button', { name: 'Enregistrer la fiche' }).click();
  await expect.poll(() => etat.ops.length).toBe(1);
  expect(etat.ops[0].op).toBe('fiche'); expect(etat.ops[0].fiche.service).toBe('Direction');
  expect(etat.srv.fiches.find(f => f.id === 'sf_bob').service).toBe('Direction');
  expect(errs).toEqual([]);
});

test('Serveur — la reprise de la copie du navigateur n\'ajoute que les fiches absentes, sans remplacer celles du serveur', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  const srv = { fiches: [{ ...DONNEES.fiches[1], service: 'Récent' }], rattachements: [] };
  const etat = await serveur(page, { collegues: srv });
  // copie locale ancienne : même fiche (autre service) + une fiche que le serveur ne connaît pas
  await ouvrirPage(page, baseURL, { fiches: [{ ...DONNEES.fiches[1], service: 'Ancien' }, { ...DONNEES.fiches[0] }], rattachements: [] }, CLE_ANCIENNE);   // clé sans compte, d'avant la séparation
  await expect.poll(() => etat.ops.length).toBe(1);
  expect(etat.ops[0].op).toBe('fiche'); expect(etat.ops[0].fiche.id).toBe('sf_zoe');
  expect(etat.srv.fiches.find(f => f.id === 'sf_bob').service).toBe('Récent');   // jamais remplacée par l'ancienne copie
  await expect(page.locator('[data-fiche]')).toHaveCount(2);
  expect(errs).toEqual([]);
});

test('Serveur — panne : l\'écriture reste en file, la copie locale est à jour, puis rejouée au chargement suivant', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  const etat = await serveur(page, { collegues: { fiches: JSON.parse(JSON.stringify(DONNEES.fiches)), rattachements: JSON.parse(JSON.stringify(DONNEES.rattachements)) }, panne: true });
  await ouvrirPage(page, baseURL);
  const bob = page.locator('[data-fiche="sf_bob"]');
  await bob.getByRole('button').first().click();
  await bob.getByLabel('Site de la fiche').fill('Villeneuve');
  await bob.getByRole('button', { name: 'Enregistrer la fiche' }).click();
  await expect(page.getByText(/enregistrement serveur différé/)).toBeVisible();
  expect((await lire(page)).fiches.find(f => f.id === 'sf_bob').site).toBe('Villeneuve');   // la copie locale est à jour
  const file = await page.evaluate(() => JSON.parse(localStorage.getItem('suivi_collegues_file_v1:alice martin')));
  expect(file.length).toBe(1);
  expect(etat.srv.fiches.find(f => f.id === 'sf_bob').site).toBe('');   // le serveur n'a rien reçu
  // la panne dure : au rechargement, la copie locale non envoyée n'est pas écrasée par l'état (ancien) du serveur
  await page.reload({ waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Collègues/ }).first().click();
  await page.waitForTimeout(1200);   // laisse au chargement le temps de lire le serveur, s'il le faisait (sa réponse, ancienne, écraserait la copie)
  await expect(page.locator('[data-fiche="sf_bob"]')).toBeVisible();
  expect((await lire(page)).fiches.find(f => f.id === 'sf_bob').site).toBe('Villeneuve');
  expect((await page.evaluate(() => JSON.parse(localStorage.getItem('suivi_collegues_file_v1:alice martin')))).length).toBe(1);
  etat.panne = false;   // le serveur revient : la file est rejouée au prochain chargement de l'écran
  await page.reload({ waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Collègues/ }).first().click();
  await expect.poll(() => etat.srv.fiches.find(f => f.id === 'sf_bob').site).toBe('Villeneuve');
  // La file se vide après la réponse du serveur : attendre (règle 55).
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('suivi_collegues_file_v1:alice martin')))).toEqual([]);
  expect(errs).toEqual([]);
});

test('Page Collègues : date de naissance (homonymes), contacts gardés sur l\'appareil seulement, graphies suggérées pour le service', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  const etat = await serveur(page);
  await ouvrirPage(page, baseURL);
  const bob = page.locator('[data-fiche="sf_bob"]');
  await bob.getByRole('button').first().click();
  // la liste de suggestions reprend les services déjà saisis
  await expect(page.locator('datalist#suivi-service option[value="Social"]')).toHaveCount(1);
  // le service saisi à la main est ramené à la graphie connue (casse et accents ignorés)
  await bob.getByLabel('Service de la fiche').fill('social');
  await bob.getByLabel('Date de naissance de la fiche').fill('1930-01-01');
  await bob.getByRole('button', { name: 'Enregistrer la fiche' }).click();
  await expect(bob.getByRole('alert')).toContainText('date de naissance');
  await bob.getByLabel('Date de naissance de la fiche').fill('1975-03-05');
  await bob.getByLabel('Mail de la fiche').fill('pas-un-mail');
  await bob.getByRole('button', { name: 'Enregistrer la fiche' }).click();
  await expect(bob.getByRole('alert')).toContainText('Mail');
  await bob.getByLabel('Mail de la fiche').fill('bob@exemple.fr');
  await bob.getByLabel('Téléphone de la fiche').fill('06 12 34 56 78');
  await bob.getByLabel('Adresse de la fiche').fill('1 rue Fictive, 47000 Agen');
  await bob.getByRole('button', { name: 'Enregistrer la fiche' }).click();
  const f = (await lire(page)).fiches.find(x => x.id === 'sf_bob');
  expect([f.service, f.annee, f.naissance]).toEqual(['Social', '1975', '1975-03-05']);
  // contacts : sur l'appareil, jamais dans les opérations envoyées au serveur ni dans la fiche synchronisée
  const contacts = await page.evaluate(() => JSON.parse(localStorage.getItem('suivi_contacts_v1:alice martin') || '{}'));
  expect(contacts.sf_bob).toEqual({ telephone: '06 12 34 56 78', mail: 'bob@exemple.fr', adresse: '1 rue Fictive, 47000 Agen' });
  expect(JSON.stringify(f)).not.toContain('bob@exemple.fr');
  expect(JSON.stringify(etat.ops)).not.toMatch(/bob@exemple|06 12 34|rue Fictive/);
  // un homonyme exact : refusé sans date, accepté avec une autre date que celle de l'autre fiche
  const zoe = page.locator('[data-fiche="sf_zoe"]');
  await zoe.getByRole('button').first().click();
  await zoe.getByLabel('Date de naissance de la fiche').fill('1980-06-15');
  await zoe.getByRole('button', { name: 'Enregistrer la fiche' }).click();
  await bob.getByRole('button').first().click();
  await bob.getByLabel('Nom de la fiche', { exact: true }).fill('Fictive');
  await bob.getByLabel('Prénom de la fiche').fill('Zoé');
  await bob.getByLabel('Date de naissance de la fiche').fill('');
  await bob.getByRole('button', { name: 'Enregistrer la fiche' }).click();
  await expect(bob.getByRole('alert')).toContainText('date de naissance');
  await bob.getByLabel('Date de naissance de la fiche').fill('1980-06-15');
  await bob.getByRole('button', { name: 'Enregistrer la fiche' }).click();
  await expect(bob.getByRole('alert')).toContainText('déjà ce nom');          // même date : même personne
  await bob.getByLabel('Date de naissance de la fiche').fill('1975-03-05');
  await bob.getByRole('button', { name: 'Enregistrer la fiche' }).click();
  expect((await lire(page)).fiches.filter(x => x.nom === 'Fictive' && x.prenom === 'Zoé').map(x => x.naissance).sort()).toEqual(['1975-03-05', '1980-06-15']);
  expect(errs).toEqual([]);
});

test('Page Collègues : modifier l\'identité, refus d\'un doublon avec sa raison, modifier un rattachement', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page);
  await ouvrirPage(page, baseURL);
  const fiche = page.locator('[data-fiche="sf_bob"]');
  await fiche.getByRole('button').first().click();
  await fiche.getByLabel('Service de la fiche').fill('Direction');
  await fiche.getByRole('button', { name: 'Enregistrer la fiche' }).click();
  expect((await lire(page)).fiches.find(f => f.id === 'sf_bob').service).toBe('Direction');
  await fiche.getByLabel('Nom de la fiche', { exact: true }).fill('Fictive');
  await fiche.getByLabel('Prénom de la fiche').fill('Zoé');
  await fiche.getByRole('button', { name: 'Enregistrer la fiche' }).click();
  await expect(fiche.getByRole('alert')).toContainText('déjà ce nom');
  expect((await lire(page)).fiches.find(f => f.id === 'sf_bob').nom).toBe('Exemple');   // refus : rien n'a changé
  // rattachement de Zoé : suite ouverte, passe à résolu
  const zoe = page.locator('[data-fiche="sf_zoe"]');
  await zoe.getByRole('button').first().click();
  await expect(zoe.getByText('Suite ouverte : rappeler jeudi')).toBeVisible();
  await expect(zoe.getByText('✏️')).toHaveCount(0);
  await zoe.getByRole('button', { name: /Modifier le rattachement du 2026-12-01/ }).click();
  const ed = zoe.locator('[data-editeur="sr_1"]');
  await ed.getByLabel('Résolu ?').selectOption('Oui');
  await ed.getByLabel('Teams / visio').check();
  await ed.getByRole('button', { name: 'Enregistrer' }).click();
  const r1 = (await lire(page)).rattachements.find(r => r.id === 'sr_1');
  expect(r1.resolu).toBe('Oui'); expect(r1.outils).toEqual(['Mail pro', 'Teams / visio']); expect(r1.suite).toBe('rappeler jeudi');
  await expect(zoe.getByText('Suite ouverte : rappeler jeudi')).toBeVisible();   // « Résolu : Oui » ne ferme plus la suite
  await zoe.getByRole('button', { name: /Modifier le rattachement du 2026-12-01/ }).click();
  await zoe.locator('[data-editeur="sr_1"]').getByLabel(/Suite terminée/).check();
  await zoe.locator('[data-editeur="sr_1"]').getByRole('button', { name: 'Enregistrer' }).click();
  expect((await lire(page)).rattachements.find(r => r.id === 'sr_1').suiteClose).toBe(true);
  await expect(zoe.getByText('Suite terminée : rappeler jeudi')).toBeVisible();
  expect(errs).toEqual([]);
});

test('Page Collègues : retirer un rattachement et supprimer une fiche demandent confirmation', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  const messages = []; page.on('dialog', d => { messages.push(d.message()); d.accept(); });
  await serveur(page);
  await ouvrirPage(page, baseURL);
  const zoe = page.locator('[data-fiche="sf_zoe"]');
  await zoe.getByRole('button').first().click();
  await zoe.getByRole('button', { name: /Retirer le rattachement du 2026-11-10/ }).click();
  expect((await lire(page)).rattachements.map(r => r.id).sort()).toEqual(['sr_1', 'sr_3']);
  await zoe.getByRole('button', { name: /Supprimer la fiche/ }).click();
  expect(messages.some(m => /Supprimer la fiche de Zoé Fictive/.test(m) && /30 jours/.test(m) && !/définitive/.test(m))).toBe(true);
  const stock = await lire(page);
  expect(stock.fiches.map(f => f.id)).toEqual(['sf_bob']);
  expect(stock.rattachements.map(r => r.id)).toEqual(['sr_3']);   // les rattachements de la fiche supprimée partent avec elle
  await expect(page.locator('[data-fiche]')).toHaveCount(1);
  expect(errs).toEqual([]);
});

test('Page Collègues : export CSV téléchargé, avec les ateliers retrouvés', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page);
  await ouvrirPage(page, baseURL);
  await page.mouse.move(900, 500); await page.waitForTimeout(600);   // la barre latérale (survolée au clic sur Collègues) se replie : sinon elle recouvre le bouton
  const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: /Exporter \(CSV\)/ }).click()]);
  expect(dl.suggestedFilename()).toMatch(/^suivi-collegues-\d{4}-\d{2}-\d{2}\.csv$/);
  const fs = require('fs'); const txt = fs.readFileSync(await dl.path(), 'utf8');
  expect(txt).toContain('"Nom";"Prénom"'); expect(txt).toContain('"Démarches en ligne"');   // l'atelier e1 est retrouvé par son identifiant
  expect(txt.split('\r\n').length).toBe(4);
  expect(errs).toEqual([]);
});

test('Volet — Collègues : modifier un rattaché depuis l\'atelier (outils, résolu, suite)', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page);
  const volet = await ouvrirOnglet(page, baseURL, DONNEES);
  await expect(volet.locator('[data-rattache="sf_zoe"]')).toContainText('Outils : Mail pro');
  await expect(volet.getByText('✏️')).toHaveCount(0);   // plus de crayon : on touche l'en-tête du nom
  await volet.getByRole('button', { name: 'Modifier Fictive' }).click();
  const ed = volet.locator('[data-editeur="sr_1"]');
  await ed.getByLabel('Résolu ?').selectOption('Partiellement');
  await ed.getByLabel('Intranet').check();
  await ed.getByRole('button', { name: 'Enregistrer' }).click();
  const r1 = (await lire(page)).rattachements.find(r => r.id === 'sr_1');
  expect(r1.resolu).toBe('Partiellement'); expect(r1.outils).toContain('Intranet');
  await expect(volet.getByText(/résolu : Partiellement/)).toBeVisible();
  expect(errs).toEqual([]);
});

test('Page Collègues — import d\'un fichier CSV (UTF-8, puis Excel) : les fiches absentes sont créées, les existantes jamais modifiées', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page);
  await ouvrirPage(page, baseURL, DEUX);
  await page.getByRole('button', { name: /Importer masque de saisie/ }).click();
  const zone = page.getByLabel('Liste des collègues');
  const csv = 'Nom;Prénom;Fonction;Service;Site\nDU TEST;Alice;Assistante;RH;Agen\nEMERY;Éléonore;Gestionnaire;Finances;Nérac\n;Julie;Agent;Routes;Agen\n';
  await page.getByLabel('Importer un fichier de liste').setInputFiles({ name: 'liste.csv', mimeType: 'text/csv', buffer: Buffer.concat([Buffer.from([0xef, 0xbb, 0xbf]), Buffer.from(csv, 'utf8')]) });
  await expect(zone).toHaveValue(/Éléonore/);
  await page.getByRole('button', { name: 'Analyser la liste' }).click();
  await expect(page.locator('[data-import-collegues] [data-ligne="nouveau"]')).toHaveCount(1);
  await expect(page.locator('[data-import-collegues] [data-ligne="existant"]')).toHaveCount(1);     // Alice DU TEST : déjà une fiche, rien à créer
  await expect(page.locator('[data-import-collegues] [data-ligne="incomplet"]')).toHaveCount(1);
  await expect(page.locator('[data-import-collegues] [data-ligne="nouveau"]')).toContainText('Éléonore');
  // export Excel français (Windows-1252) : les accents doivent survivre
  await page.getByLabel('Importer un fichier de liste').setInputFiles({ name: 'excel.csv', mimeType: 'text/csv', buffer: Buffer.from('Nom;Prénom\nEMERY;Éléonore\n', 'latin1') });
  await expect(zone).toHaveValue(/Éléonore/);
  await page.getByRole('button', { name: 'Analyser la liste' }).click();
  await page.getByRole('button', { name: /Créer 1 fiche/ }).click();
  const stock = await lire(page);
  expect(stock.fiches.length).toBe(3);
  expect(stock.fiches.find(f => f.nom === 'EMERY').prenom).toBe('Éléonore');
  expect(stock.fiches.find(f => f.nom === 'DU TEST').fonction).toBe('Agent');   // l'existante n'a pas été touchée par la ligne du fichier
  expect(errs).toEqual([]);
});

test('Page Collègues — créer un collègue un par un : contrôle de doublon avec sa raison, année pour deux homonymes', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page);
  await ouvrirPage(page, baseURL, DEUX);
  await page.getByRole('button', { name: /Nouveau collègue/ }).click();
  const form = page.locator('[data-nouveau-collegue]');
  await form.getByLabel('Nom du nouveau collègue', { exact: true }).fill('du test');
  await form.getByLabel('Prénom du nouveau collègue', { exact: true }).fill('ALICE');
  await form.getByRole('button', { name: 'Créer la fiche' }).click();
  await expect(form.getByRole('alert')).toContainText('déjà ce nom');          // doublon refusé
  expect((await lire(page)).fiches.length).toBe(2);
  await form.getByLabel('Date de naissance du nouveau collègue').fill('1975-03-05');
  await form.getByRole('button', { name: 'Créer la fiche' }).click();
  await expect(form.getByRole('alert')).toContainText('déjà ce nom');          // l'existante n'a pas d'année : toujours un doublon
  await form.getByLabel('Prénom du nouveau collègue', { exact: true }).fill('Alicia');
  await form.getByRole('button', { name: 'Créer la fiche' }).click();
  await expect(page.locator('[data-nouveau-collegue]')).toHaveCount(0);
  const stock = await lire(page);
  expect(stock.fiches.length).toBe(3); expect(stock.fiches.find(f => f.prenom === 'Alicia').naissance).toBe('1975-03-05');
  expect(errs).toEqual([]);
});

// ── Statistiques : onglet « Collègues » du Dashboard ──
const STATS = {
  fiches: [{ id: 'f1', nom: 'Fictive', prenom: 'Zoé', service: 'Social' }, { id: 'f2', nom: 'Exemple', prenom: 'Bob', service: 'RH' }, { id: 'f3', nom: 'Modele', prenom: 'Emma', service: 'Social' }],
  rattachements: [
    { id: 'r1', ficheId: 'f1', atelierId: 'a1', date: '2026-11-10', outils: ['Mail pro', 'Teams / visio'], nature: 'Prise en main', minutes: 10, resolu: 'Oui', suite: '' },
    { id: 'r2', ficheId: 'f1', atelierId: 'a2', date: '2026-12-01', outils: ['Mail pro'], nature: 'Prise en main', minutes: 0, resolu: 'Non', suite: 'x' },
    { id: 'r3', ficheId: 'f2', atelierId: 'a1', date: '2026-11-10', outils: [], nature: 'Autre', minutes: 0, resolu: 'Sans objet', suite: '' },
    { id: 'r4', ficheId: 'f3', atelierId: 'a3', date: '2026-12-05', outils: ['Intranet'], nature: 'Accompagnement', minutes: 20, resolu: 'Partiellement', suite: 'y' }] };
async function ouvrirStats(page, baseURL, initial = STATS) {
  await page.addInitScript(([cle, v]) => { try { if (!sessionStorage.getItem('init-suivi')) { localStorage.setItem(cle, JSON.stringify(v)); sessionStorage.setItem('init-suivi', '1'); } } catch (_) {} }, [CLE, initial]);
  await connecter(page, baseURL);
  await page.getByRole('button', { name: /Dashboard/ }).first().click();
  await page.getByRole('button', { name: /^👥 Collègues$/ }).click();
}

test('Dashboard — onglet Collègues : les chiffres suivent les règles validées', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page);
  await ouvrirStats(page, baseURL);
  await expect(page.getByText('Collègues suivis', { exact: true })).toBeVisible();
  const texte = await page.locator('body').innerText();
  const ligne = lib => { const i = texte.indexOf(lib); return texte.slice(Math.max(0, i - 12), i).trim(); };
  expect(ligne('Collègues suivis')).toMatch(/3$/);      // 3 fiches, bien que 4 passages
  expect(ligne('Passages')).toMatch(/4$/);
  expect(ligne('Suites ouvertes')).toMatch(/2$/);
  expect(texte).toContain('33 %');                      // 1 Oui sur 3 (Oui + Partiellement + Non), « sans objet » exclu
  expect(texte).toContain('hors « sans objet » : 1');
  expect(texte).toContain('30 min');                    // temps individuel seulement : 10 + 0 + 0 + 20
  await expect(page.locator('table').first()).toContainText('Social');
  expect(errs).toEqual([]);
});

test('Dashboard — onglet Collègues : choisir un mois ne garde que ses passages', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page);
  await ouvrirStats(page, baseURL);
  await page.getByLabel('Période des statistiques collègues').selectOption('2026-12');
  const texte = await page.locator('body').innerText();
  const avant = lib => { const i = texte.indexOf(lib); return texte.slice(Math.max(0, i - 12), i).trim(); };
  expect(avant('Passages')).toMatch(/2$/);              // r2 et r4 seulement
  expect(texte).toContain('0 %');                       // 0 Oui sur 2 (Non, Partiellement)
  expect(texte).toContain('20 min');
  await page.getByLabel('Période des statistiques collègues').selectOption('2026-11');
  expect(await page.locator('body').innerText()).toContain('100 %');   // 1 Oui sur 1 évaluable ; « Sans objet » exclu
  expect(errs).toEqual([]);
});

test('Dashboard — onglet Collègues : sans fiche, un message clair et aucun chiffre inventé', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page);
  await ouvrirStats(page, baseURL, { fiches: [], rattachements: [] });
  await expect(page.getByText('Aucune fiche pour l\'instant')).toBeVisible();
  await expect(page.getByText('Taux de résolution')).toHaveCount(0);
  expect(errs).toEqual([]);
});

test('Dashboard — onglet Collègues : un atelier déplacé est compté dans son nouveau mois', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page);   // l'atelier e1 est au 2026-12-01 ; le passage a copié 2026-11-30 avant son déplacement
  const deplace = { fiches: [{ id: 'f1', nom: 'Fictive', prenom: 'Zoé', service: 'Social' }],
    rattachements: [{ id: 'r1', ficheId: 'f1', atelierId: 'e1', date: '2026-11-30', outils: [], nature: 'Autre', minutes: 0, resolu: 'Sans objet', suite: '' }] };
  await ouvrirStats(page, baseURL, deplace);
  const choix = page.getByLabel('Période des statistiques collègues');
  await expect(choix.locator('option')).toHaveText(['Toute la période', 'Année 2026', '2026-12']);   // pas de « 2026-11 » : le passage est rattaché au mois actuel de l'atelier
  await choix.selectOption('2026-12');
  const texte = await page.locator('body').innerText();
  const i = texte.indexOf('Passages'); expect(texte.slice(Math.max(0, i - 12), i).trim()).toMatch(/1$/);
  expect(errs).toEqual([]);
});

test('Page Collègues : suppression multiple — cocher, « tout sélectionner », confirmation avec le nombre, Corbeille 30 jours', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  const messages = []; page.on('dialog', d => { messages.push(d.message()); d.accept(); });
  await serveur(page, { collegues: { fiches: JSON.parse(JSON.stringify(DONNEES.fiches)), rattachements: JSON.parse(JSON.stringify(DONNEES.rattachements)) } });
  await ouvrirPage(page, baseURL, { fiches: [], rattachements: [] });
  await expect(page.locator('[data-fiche]')).toHaveCount(2);
  await expect(page.locator('[data-suppr-selection]')).toHaveCount(0);   // rien de coché : pas de bouton
  await page.mouse.move(900, 400);   // la barre latérale ouverte par le menu recouvre la case (piège connu)
  await page.getByLabel('Sélectionner Zoé Fictive').check();
  await expect(page.locator('[data-fiche="sf_zoe"]').getByRole('button', { name: /Supprimer la fiche/ })).toHaveCount(0);   // cocher n'ouvre pas la fiche
  await page.getByRole('button', { name: 'Supprimer la sélection (1)' }).click();
  expect(messages.some(m => /Supprimer 1 fiche et leurs 2 rattachement/.test(m) && /30 jours/.test(m))).toBe(true);
  await expect(page.locator('[data-fiche]')).toHaveCount(1);
  await expect(page.locator('[data-corbeille]')).toHaveCount(0);   // la Corbeille est dans son propre onglet, plus au bas de la page
  await page.getByLabel('Sélectionner toutes les fiches affichées').check();
  await page.getByRole('button', { name: 'Supprimer la sélection (1)' }).click();
  await expect(page.locator('[data-fiche]')).toHaveCount(0);
  expect((await lire(page)).fiches).toEqual([]);
  await ouvrirCorbeille(page);
  await expect(page.locator('[data-corbeille-fiche]')).toHaveCount(2);
  expect(errs).toEqual([]);
});

test('Serveur — Corbeille : une fiche supprimée reste 30 jours, se restaure avec ses rattachements, un refus du serveur est dit', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  page.on('dialog', d => d.accept());
  const etat = await serveur(page, { collegues: { fiches: JSON.parse(JSON.stringify(DONNEES.fiches)), rattachements: JSON.parse(JSON.stringify(DONNEES.rattachements)) } });
  await ouvrirPage(page, baseURL, { fiches: [], rattachements: [] });
  await expect(page.locator('[data-fiche]')).toHaveCount(2);
  await expect(page.locator('[data-corbeille]')).toHaveCount(0);   // rien de supprimé : pas de section
  const zoe = page.locator('[data-fiche="sf_zoe"]');
  await zoe.getByRole('button').first().click();
  await zoe.getByRole('button', { name: /Supprimer la fiche/ }).click();
  await expect(page.locator('[data-fiche]')).toHaveCount(1);
  await ouvrirCorbeille(page);
  const ligne = page.locator('[data-corbeille-fiche="sf_zoe"]');
  await expect(ligne).toContainText('Zoé Fictive');
  await expect(ligne).toContainText('2 rattachements');
  await expect(ligne).toContainText('par Alice Martin');
  // refus du serveur : la raison est affichée, la fiche reste en Corbeille
  etat.refusRestauration = 'Une autre fiche porte déjà ce nom et ce prénom';
  await ligne.getByRole('button', { name: /Restaurer/ }).click();
  await expect(page.getByText('Une autre fiche porte déjà ce nom et ce prénom')).toBeVisible();
  await expect(ligne).toHaveCount(1);
  // restauration réussie : fiche et rattachements reviennent, la section disparaît
  etat.refusRestauration = null;
  await ligne.getByRole('button', { name: /Restaurer/ }).click();
  await expect(page.locator('[data-corbeille]')).toHaveCount(0);
  expect(etat.restaurations).toEqual(['sf_zoe', 'sf_zoe']);
  await page.getByRole('button', { name: /Collègues/ }).first().click();
  await expect(page.locator('[data-fiche]')).toHaveCount(2);
  expect((await lire(page)).rattachements.filter(r => r.ficheId === 'sf_zoe').length).toBe(2);
  expect(errs).toEqual([]);
});

test('Serveur — Corbeille : pas de restauration tant que des modifications attendent leur envoi', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  page.on('dialog', d => d.accept());
  const ancienne = { id: 'sf_ancienne', nom: 'Ancienne', prenom: 'Léa', fonction: '', service: '', site: '', cree: '2026-11-01' };
  const etat = await serveur(page, { collegues: { fiches: JSON.parse(JSON.stringify(DONNEES.fiches)), rattachements: JSON.parse(JSON.stringify(DONNEES.rattachements)),
    corbeille: [{ id: 'sf_ancienne', nom: 'Ancienne', prenom: 'Léa', annee: '', nbPassages: 0, supprimeLe: '2026-12-01 09:00:00', supprimePar: 'Bruno Durand', _fiche: ancienne, _passages: [] }] } });
  await ouvrirPage(page, baseURL, { fiches: [], rattachements: [] });
  etat.panne = true;   // le serveur refuse les écritures : la suppression reste en file
  const bob = page.locator('[data-fiche="sf_bob"]');
  await bob.getByRole('button').first().click();
  await bob.getByRole('button', { name: /Supprimer la fiche/ }).click();
  await ouvrirCorbeille(page);
  await expect(page.locator('[data-corbeille-fiche="sf_ancienne"]')).toHaveCount(1);
  await page.locator('[data-corbeille-fiche="sf_ancienne"]').getByRole('button', { name: /Restaurer/ }).click();
  await expect(page.getByText(/attendent encore leur envoi/)).toBeVisible();
  expect(etat.restaurations).toEqual([]);   // rien n'est parti : une suppression en attente ne doit pas passer après une restauration
  expect(errs).toEqual([]);
});

const DEJA_VOLET = { fiches: DEJA.fiches, rattachements: [{ ...DEJA.rattachements[0], atelierId: 'e1' }] };
test('Volet — Collègues : la ✕ d\'un rattaché demande confirmation, et seul ce rattachement part (la fiche reste)', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  const messages = []; let reponse = false; page.on('dialog', d => { messages.push(d.message()); reponse ? d.accept() : d.dismiss(); });
  await serveur(page);
  const volet = await ouvrirOnglet(page, baseURL, DEJA_VOLET);
  await volet.getByRole('button', { name: 'Retirer Fictive' }).click();
  expect(messages.length).toBe(1); expect(messages[0]).toMatch(/Retirer Zoé Fictive de cet atelier/); expect(messages[0]).toMatch(/fiche est conservée/);
  expect((await page.evaluate(c => JSON.parse(localStorage.getItem(c)), CLE)).rattachements.length).toBe(1);   // refusé : rien retiré
  reponse = true;
  await volet.getByRole('button', { name: 'Retirer Fictive' }).click();
  await expect.poll(async () => (await page.evaluate(c => JSON.parse(localStorage.getItem(c)), CLE)).rattachements.length).toBe(0);
  expect((await page.evaluate(c => JSON.parse(localStorage.getItem(c)), CLE)).fiches.length).toBe(1);   // la fiche est conservée
  expect(errs).toEqual([]);
});

test('Serveur — Corbeille : une fiche supprimée se restaure aussi depuis l\'onglet 🗑️ Corbeille', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  page.on('dialog', d => d.accept());
  const etat = await serveur(page, { collegues: { fiches: JSON.parse(JSON.stringify(DONNEES.fiches)), rattachements: JSON.parse(JSON.stringify(DONNEES.rattachements)) } });
  await ouvrirPage(page, baseURL, { fiches: [], rattachements: [] });
  const zoe = page.locator('[data-fiche="sf_zoe"]');
  await zoe.getByRole('button').first().click();
  await zoe.getByRole('button', { name: /Supprimer la fiche/ }).click();
  await expect(page.locator('[data-corbeille]')).toHaveCount(0);   // plus de liste au bas de la page Collègues
  await ouvrirCorbeille(page);
  const ligne = page.locator('[data-corbeille-fiche="sf_zoe"]');
  await expect(ligne).toContainText('Zoé Fictive');
  await ligne.getByRole('button', { name: /Restaurer/ }).click();
  await expect(page.locator('[data-corbeille]')).toHaveCount(0);
  expect(etat.restaurations).toEqual(['sf_zoe']);
  await page.getByRole('button', { name: /Collègues/ }).first().click();
  await expect(page.locator('[data-fiche]')).toHaveCount(2);
  expect(errs).toEqual([]);
});

test('Compte — la copie et la file sont propres à chaque compte ; l\'ancienne copie est reprise puis retirée', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  const etat = await serveur(page, { collegues: { fiches: [], rattachements: [] } });
  // copie d'un AUTRE compte sur le même appareil, et ancienne file sans compte avec une opération en attente
  const autre = { fiches: [{ id: 'sf_autre', nom: 'Autre', prenom: 'Compte', fonction: '', service: '', site: '', cree: '2026-12-01' }], rattachements: [] };
  const opEnAttente = { op: 'fiche', k: 'ancienne1', fiche: { id: 'sf_attente', nom: 'Enattente', prenom: 'Zoé', annee: '', fonction: '', service: '', site: '', cree: '2026-12-02' } };
  await page.addInitScript(([a, o]) => { try { if (!sessionStorage.getItem('init-suivi')) {
    localStorage.setItem('suivi_collegues_proto_v1:bruno durand', JSON.stringify(a));
    localStorage.setItem('suivi_collegues_file_v1', JSON.stringify([o]));
    sessionStorage.setItem('init-suivi', '1'); } } catch (_) {} }, [autre, opEnAttente]);
  await connecter(page, baseURL);
  await page.getByRole('button', { name: /Collègues/ }).first().click();
  await expect(page.locator('[data-fiche="sf_attente"]')).toHaveCount(1);   // l'opération de l'ancienne file est partie au serveur
  await expect(page.locator('[data-fiche="sf_autre"]')).toHaveCount(0);     // la copie de Bruno n'est pas celle d'Alice
  expect(etat.ops.map(o => o.fiche && o.fiche.id)).toEqual(['sf_attente']);
  const cles = await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('suivi_collegues')).sort());
  expect(cles).toEqual(['suivi_collegues_file_v1:alice martin', 'suivi_collegues_proto_v1:alice martin', 'suivi_collegues_proto_v1:bruno durand', 'suivi_collegues_repris_v1']);   // anciennes clés retirées
  expect((await page.evaluate(() => JSON.parse(localStorage.getItem('suivi_collegues_proto_v1:bruno durand')))).fiches.map(f => f.id)).toEqual(['sf_autre']);   // copie de Bruno intacte
  expect(errs).toEqual([]);
});

test('Page Collègues : consigne « pas de donnée de santé » affichée, boutons Enregistrer et Supprimer au-dessus des champs', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page);
  await ouvrirPage(page, baseURL);
  await expect(page.getByText(/Aucune donnée de santé ni appréciation/)).toBeVisible();
  const zoe = page.locator('[data-fiche="sf_zoe"]');
  await zoe.getByRole('button').first().click();
  const haut = async loc => (await loc.boundingBox()).y;
  const supprimer = await haut(zoe.getByRole('button', { name: /Supprimer la fiche/ }));
  const enregistrer = await haut(zoe.getByRole('button', { name: 'Enregistrer la fiche' }));
  const champNom = await haut(zoe.getByLabel('Nom de la fiche').or(zoe.getByLabel('Nom', { exact: true })).first());
  expect(supprimer).toBeLessThan(champNom); expect(enregistrer).toBeLessThan(champNom);
  expect(errs).toEqual([]);
});

test('Reprise — première ouverture hors réseau : l\'ancienne copie reste ; ensuite seuls les ajouts sont repris (jamais une suppression historique)', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  const fiche = (id, nom) => ({ id, nom, prenom: 'Fictif', annee: '', fonction: '', service: '', site: '', cree: '2026-12-01' });
  const etat = await serveur(page, { collegues: null });   // lecture serveur impossible
  await page.addInitScript(([a, f]) => { try { if (!sessionStorage.getItem('init-suivi')) {
    localStorage.setItem('suivi_collegues_proto_v1', JSON.stringify({ fiches: [a], rattachements: [] }));
    localStorage.setItem('suivi_collegues_file_v1', JSON.stringify([{ op: 'supprimerFiche', id: 'sf_srv', k: 'h1' }, f]));
    sessionStorage.setItem('init-suivi', '1'); } } catch (_) {} }, [fiche('sf_local', 'Localseule'), { op: 'fiche', k: 'h2', fiche: fiche('sf_hist', 'Historique') }]);
  await connecter(page, baseURL);
  await page.getByRole('button', { name: /Collègues/ }).first().click();
  await page.waitForTimeout(800);
  const gardees = await page.evaluate(() => [localStorage.getItem('suivi_collegues_proto_v1') !== null, localStorage.getItem('suivi_collegues_file_v1') !== null]);
  expect(gardees).toEqual([true, true]);   // rien n'est retiré tant que le serveur n'a pas répondu
  // le serveur répond : la suppression historique n'est pas rejouée, les ajouts partent
  etat.srv = { fiches: [fiche('sf_srv', 'Serveur')], rattachements: [] };
  await page.evaluate(() => suiviCharger());
  expect(etat.ops.map(o => o.op + ':' + (o.fiche ? o.fiche.id : o.id)).sort()).toEqual(['fiche:sf_hist', 'fiche:sf_local']);
  expect(etat.srv.fiches.map(f => f.id).sort()).toEqual(['sf_hist', 'sf_local', 'sf_srv']);
  expect(errs).toEqual([]);
});

test('Session — un changement de compte pendant un envoi ne déplace ni la file ni la copie vers l\'autre compte', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page, { collegues: { fiches: [], rattachements: [] } });
  await connecter(page, baseURL);
  const res = await page.evaluate(async () => {
    const op = { op: 'fiche', k: 'kA', fiche: { id: 'sf_a', nom: 'Alicien', prenom: 'Fictif', annee: '', fonction: '', service: '', site: '', cree: '2026-12-01' } };
    const moiA = suiviMoi();
    localStorage.setItem(suiviCle('suivi_collegues_file_v1', moiA), JSON.stringify([op]));
    const vrai = window.apiFetch, getMoi = window.authToken.getMoi;
    window.apiFetch = async (...a) => { window.authToken.getMoi = () => 'Bruno Durand'; return { ok: true, refus: [], fiches: [op.fiche], rattachements: [], corbeille: [] }; };
    await suiviVider();
    window.apiFetch = vrai; window.authToken.getMoi = getMoi;
    return { fileA: JSON.parse(localStorage.getItem('suivi_collegues_file_v1:' + moiA) || '[]').length, copieA: JSON.parse(localStorage.getItem('suivi_collegues_proto_v1:' + moiA) || '{}').fiches, copieB: localStorage.getItem('suivi_collegues_proto_v1:bruno durand') };
  });
  expect(res.fileA).toBe(0);                          // opération d'A acquittée dans la file d'A
  expect(res.copieA || []).toEqual([]);                // A n'est plus connecté : la réponse ne recrée pas sa copie nominative (Codex, AG-077)
  expect(res.copieB).toBeNull();                      // rien chez B
  expect(errs).toEqual([]);
});

test('Déconnexion — la copie nominative du compte est effacée de l\'appareil ; la file n\'est gardée que si elle contient des opérations non parties', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page, { collegues: { fiches: [], rattachements: [] } });
  await connecter(page, baseURL);
  const r = await page.evaluate(() => {
    const m = suiviMoi(), lire = k => localStorage.getItem(suiviCle(k, m)) !== null;
    suiviEcrireCopie({ fiches: [{ id: 'sf_x', nom: 'Fictif' }], rattachements: [], corbeille: [] });
    const apres = [];
    window.authToken.set('t'); window.authToken.clear();
    sessionStorage.setItem('gs_moi', m);
    apres.push([lire(SUIVI_CLE_LOCALE), lire(SUIVI_CLE_FILE)]);   // file vide : tout est effacé
    suiviEcrireCopie({ fiches: [{ id: 'sf_x', nom: 'Fictif' }], rattachements: [], corbeille: [] });
    suiviEcrireFile([{ op: 'supprimerFiche', id: 'sf_x', k: 'kk' }]);
    window.authToken.clear();
    sessionStorage.setItem('gs_moi', m);
    apres.push([lire(SUIVI_CLE_LOCALE), lire(SUIVI_CLE_FILE)]);   // opérations en attente : la file reste, pas la copie
    return apres;
  });
  expect(r).toEqual([[false, false], [false, true]]);
  expect(errs).toEqual([]);
});

test('Passage — cocher « Autre » ouvre un champ « Précise » obligatoire ; le commentaire est enregistré et affiché', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page);
  await ouvrirPage(page, baseURL);
  const zoe = page.locator('[data-fiche="sf_zoe"]');
  await zoe.getByRole('button').first().click();
  await zoe.getByRole('button', { name: /Modifier le rattachement du 2026-12-01/ }).click();
  const ed = zoe.locator('[data-editeur="sr_1"]');
  await expect(ed.locator('[data-autre]')).toHaveCount(0);             // pas d'« Autre » : pas de champ
  await ed.getByLabel('Autre', { exact: true }).check();
  await expect(ed.locator('[data-autre]')).toHaveCount(1);             // « Autre » coché : le champ s'ouvre
  await ed.locator('[data-commentaire]').fill('Passé au bureau, à revoir');
  await ed.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(ed).toHaveCount(1);                                      // précision vide : refus, l'éditeur reste ouvert
  expect((await lire(page)).rattachements.find(r => r.id === 'sr_1').autre || '').toBe('');
  await ed.locator('[data-autre]').fill('Imprimante');
  await ed.getByRole('button', { name: 'Enregistrer' }).click();
  const r1 = (await lire(page)).rattachements.find(r => r.id === 'sr_1');
  expect(r1.autre).toBe('Imprimante'); expect(r1.commentaire).toBe('Passé au bureau, à revoir');
  await expect(zoe.getByText('Autre (Imprimante)')).toBeVisible();
  await expect(zoe.getByText('Passé au bureau, à revoir')).toBeVisible();
  expect(errs).toEqual([]);
});

test('Import — l\'ordre des colonnes reste affiché pendant la saisie ; la virgule est acceptée', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page);
  await ouvrirPage(page, baseURL, { fiches: [], rattachements: [] });
  await page.getByRole('button', { name: /Importer masque de saisie/ }).click();
  const zone = page.getByLabel('Liste des collègues');
  await zone.click(); await zone.fill('DU TEST, Alice, Agent');
  await expect(page.locator('[data-aide-import]')).toContainText('Nom ; Prénom ; Fonction ; Service ; Site');   // l'aide ne disparaît pas à la saisie
  await page.getByRole('button', { name: 'Analyser la liste' }).click();
  await expect(page.locator('[data-ligne="nouveau"]')).toHaveCount(1);
  await expect(page.locator('[data-ligne="nouveau"]')).toContainText('DU TEST');
  expect(errs).toEqual([]);
});

test('Page Collègues — le modèle CSV vierge se télécharge, avec les colonnes dans l\'ordre de saisie', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page);
  await ouvrirPage(page, baseURL, { fiches: [], rattachements: [] });
  await page.mouse.move(900, 500); await page.waitForTimeout(600);   // la barre latérale se replie : sinon elle recouvre le bouton
  const [dl] = await Promise.all([page.waitForEvent('download'), page.locator('[data-modele-page]').click()]);   // visible sans ouvrir l'import
  expect(dl.suggestedFilename()).toBe('masque-de-saisie-vierge.csv');
  const contenu = require('fs').readFileSync(await dl.path(), 'utf8');
  expect(contenu.replace(/^\ufeff/, '')).toBe('Nom;Prénom;Fonction;Service;Site;Date de naissance (JJ/MM/AAAA);Téléphone;Mail;Adresse\r\n');
  expect(errs).toEqual([]);
});

const AVEC_DATE = { fiches: [{ id: 'sf_alice', nom: 'DU TEST', prenom: 'Alice', annee: '1975', naissance: '1975-03-05', fonction: 'Agent', service: 'RH', site: 'Agen', cree: '2026-11-10' }], rattachements: [] };
test('Import — date de naissance, téléphone, mail, adresse : la date départage les homonymes ; les contacts restent sur l\'appareil', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  const etat = await serveur(page);
  await ouvrirPage(page, baseURL, AVEC_DATE);
  await page.getByRole('button', { name: /Importer masque de saisie/ }).click();
  await page.getByLabel('Liste des collègues').fill('DU TEST;Alice;;;;05/03/1975;0600000000;a1@exemple.fr;1 rue A\nDU TEST;Alice;Agent;;;15/06/1990;0611223344;alice2@exemple.fr;2 rue Fictive, Agen\nFICTIF;Claire;;;;;;mauvais-mail;');
  await page.getByRole('button', { name: 'Analyser la liste' }).click();
  await expect(page.locator('[data-import-collegues] [data-ligne="existant"]')).toHaveCount(1);   // même date : même personne
  await expect(page.locator('[data-import-collegues] [data-ligne="nouveau"]')).toHaveCount(1);    // autre date : nouvelle fiche
  await expect(page.locator('[data-import-collegues] [data-ligne="refuse"]')).toContainText('Mail');   // Claire : mail invalide, ligne refusée avec son motif
  await page.getByRole('button', { name: /Créer 1 fiche/ }).click();
  const stock = await lire(page);
  expect(stock.fiches.length).toBe(2);
  const alice2 = stock.fiches.find(f => f.naissance === '1990-06-15');
  expect(alice2.nom).toBe('DU TEST'); expect(alice2.annee).toBe('1990');
  const contacts = await page.evaluate(() => JSON.parse(localStorage.getItem('suivi_contacts_v1:alice martin') || '{}'));
  expect(contacts[alice2.id]).toEqual({ telephone: '0611223344', mail: 'alice2@exemple.fr', adresse: '2 rue Fictive, Agen' });
  expect(stock.fiches.find(f => f.prenom === 'Claire')).toBeUndefined();   // refusée, jamais créée sans son mail
  expect(JSON.stringify(etat.ops)).not.toMatch(/alice2@exemple|0611223344|rue Fictive/);
  expect(errs).toEqual([]);
});

test('Import — un export GDIN réimporté est lu par ses en-têtes : rien de personnel ne part dans Service ou Site ; une ligne décalée est refusée avec son motif', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  const etat = await serveur(page);
  await ouvrirPage(page, baseURL, AVEC_DATE);
  await page.getByRole('button', { name: /Importer masque de saisie/ }).click();
  const gdin = '"Nom";"Prénom";"Date de naissance";"Téléphone";"Mail";"Adresse";"Fonction";"Service";"Site"\r\n"DU TEST";"Bruno";"01/02/1985";"0655443322";"bruno@exemple.fr";"3 rue Fictive; bât ""B"", Agen";"Agent";"RH";"Agen"';
  await page.getByLabel('Liste des collègues').fill(gdin + '\nDU TEST;Cleo;;;;;Agent;0655443322;cleo@exemple.fr');
  await page.getByRole('button', { name: 'Analyser la liste' }).click();
  await expect(page.locator('[data-import-collegues] [data-ligne="nouveau"]')).toHaveCount(1);
  await expect(page.locator('[data-import-collegues] [data-ligne="refuse"]')).toContainText('Colonnes décalées');
  await page.getByRole('button', { name: /Créer 1 fiche/ }).click();
  const stock = await lire(page);
  const bruno = stock.fiches.find(f => f.prenom === 'Bruno');
  expect([bruno.fonction, bruno.service, bruno.site, bruno.naissance]).toEqual(['Agent', 'RH', 'Agen', '1985-02-01']);
  const contacts = await page.evaluate(() => JSON.parse(localStorage.getItem('suivi_contacts_v1:alice martin') || '{}'));
  expect(contacts[bruno.id]).toEqual({ telephone: '0655443322', mail: 'bruno@exemple.fr', adresse: '3 rue Fictive; bât "B", Agen' });
  expect(JSON.stringify(etat.ops)).not.toMatch(/0655443322|bruno@exemple|rue Fictive/);
  expect(errs).toEqual([]);
});

test('Déconnexion — la réponse d\'une écriture retardée ne recrée ni copie ni file après la fermeture de la session', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await serveur(page, { collegues: { fiches: [], rattachements: [] } });
  await connecter(page, baseURL);
  const r = await page.evaluate(async () => {
    const m = suiviMoi(), op = { op: 'fiche', k: 'kR', fiche: { id: 'sf_r', nom: 'Retard', prenom: 'Fictif', annee: '1975', naissance: '1975-03-05', fonction: '', service: '', site: '', cree: '2026-12-01' } };
    suiviEcrireFile([op], m);
    const vrai = window.apiFetch;
    window.apiFetch = async () => { window.authToken.clear(); sessionStorage.setItem('gs_moi', ''); return { ok: true, refus: [], fiches: [op.fiche], rattachements: [], corbeille: [] }; };
    await suiviVider();
    window.apiFetch = vrai;
    return { copie: localStorage.getItem(suiviCle('suivi_collegues_proto_v1', m)), file: localStorage.getItem(suiviCle('suivi_collegues_file_v1', m)) };
  });
  expect(r.copie).toBeNull();
  expect(r.file === null || r.file === '[]').toBe(true);
  expect(r.copie === null || !String(r.copie).includes('1975')).toBe(true);
  expect(errs).toEqual([]);
});
