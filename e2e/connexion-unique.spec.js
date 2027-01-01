// Page de connexion unique (AG-079, 08/12/2026) : on se connecte toujours sur index.html ; le serveur renvoie la destination
// (rôle ET interrupteur « accès Admin »). Admin reprend la session de l'onglet mais fait confirmer le droit par l'API.
// Serveur simulé, données fictives.
const { test, expect } = require('@playwright/test');
const JETON = 'e'.repeat(64);
async function serveur(page, { destination, droitAdmin = true, role = 'admin', superviseurs = [], visibility = {}, entries = [] } = {}) {
  const etat = { connexions: [], actions: [] };
  await page.route('**/ateliers-numeriques.alwaysdata.net/**', async route => {
    const q = new URLSearchParams(route.request().postData() || ''); const url = route.request().url();
    const action = q.get('action') || new URL(url).searchParams.get('action'); etat.actions.push(action);
    let r = { ok: true };
    if (action === 'checkPassword') { etat.connexions.push(q.get('conseiller')); r = { ok: true, role, token: JETON, ...(destination ? { destination } : {}) }; }
    else if (action === 'getComptes') r = { ok: true, comptes: droitAdmin && q.get('token') === JETON
      ? [{ conseiller: 'Alice Martin', role: 'admin', actif: 'OUI' }, { conseiller: 'Bruno Durand', role: 'user', actif: 'OUI' }]
      : [{ conseiller: 'Alice Martin' }, { conseiller: 'Bruno Durand' }], maintenance: false, maintenance_msg: '' };
    else if (action === 'getAll') r = { ok: true, entries, years: [2026], lists: { statuts: ['Planifié', 'Réalisé'], conseillers: ['Alice Martin', 'Bruno Durand'], publics: [], materiels: [], structures: [] }, config: {}, visibility, role, comptes: [], superviseurs };
    else if (action === 'getUsageOnglets') r = { ok: true, usage: [] };
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(r) });
  });
  return etat;
}
async function seConnecter(page, baseURL, nom = 'Alice Martin') {
  await page.goto(baseURL + '/index.html', { waitUntil: 'networkidle', timeout: 20000 });
  const pwd = page.locator('input[type="password"]').first();
  await pwd.waitFor({ timeout: 10000 });
  await page.locator('select').first().selectOption({ label: nom });
  await pwd.fill('Test-Fictif-47!');
  await page.getByRole('button', { name: /Connexion/ }).click();
}

test('Connexion unique — un compte à accès Admin entre dans Admin sans second formulaire', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  const etat = await serveur(page, { destination: 'admin' });
  await seConnecter(page, baseURL);
  await page.waitForURL(/admin\.html/, { timeout: 15000 });
  await expect(page.getByRole('button', { name: /Planning/ }).first()).toBeVisible({ timeout: 15000 });
  await expect(page.locator('input[type="password"]')).toHaveCount(0);   // aucun second mot de passe demandé
  expect(etat.connexions).toEqual(['Alice Martin']);                      // une seule connexion, sur la page unique
  expect(errs).toEqual([]);
});

test('Connexion unique — sans destination « admin » (conseiller, ou accès Admin coupé), la personne reste sur Index', async ({ page, baseURL }) => {
  const etat = await serveur(page, { destination: 'index', role: 'user' });
  await seConnecter(page, baseURL, 'Bruno Durand');
  await expect(page.getByText('Accéder à mes ateliers').or(page.getByRole('button', { name: /Nouveau/ })).first()).toBeVisible({ timeout: 15000 });
  expect(page.url()).toContain('index.html');
  expect(etat.connexions).toEqual(['Bruno Durand']);
});

test('Connexion unique — Admin refuse la reprise si l\'API ne confirme pas le droit (jeton retiré, formulaire de connexion)', async ({ page, baseURL }) => {
  await serveur(page, { destination: 'admin', droitAdmin: false });   // getComptes ne rend pas les rôles : droit non confirmé
  await seConnecter(page, baseURL);
  await page.waitForURL(/admin\.html/, { timeout: 15000 });
  await expect(page.locator('input[type="password"]').first()).toBeVisible({ timeout: 15000 });
  expect(await page.evaluate(() => sessionStorage.getItem('gs_token'))).toBeNull();
});

test('Admin — l\'onglet « Listes » est réservé à l\'admin : visible pour lui, absent pour un superviseur', async ({ page, baseURL }) => {
  await serveur(page, { destination: 'admin', role: 'admin' });
  await seConnecter(page, baseURL);
  await page.waitForURL(/admin\.html/, { timeout: 15000 });
  await expect(page.getByRole('button', { name: /Planning/ }).first()).toBeVisible({ timeout: 15000 });
  await expect(page.getByRole('button', { name: /Listes/ }).first()).toBeVisible();   // garde : l'écran Admin est bien atteint
  for (const n of [/Sauvegardes/, /Connexions/, /Corbeille/, /Tickets/]) await expect(page.getByRole('button', { name: n }).first()).toBeVisible();
  const page2 = await page.context().newPage();
  await serveur(page2, { destination: 'admin', role: 'superviseur' });
  await seConnecter(page2, baseURL);
  await page2.waitForURL(/admin\.html/, { timeout: 15000 });
  await expect(page2.getByRole('button', { name: /Planning/ }).first()).toBeVisible({ timeout: 15000 });
  await expect(page2.getByRole('button', { name: /Listes/ })).toHaveCount(0);
  // Superviseur : ni Sauvegardes ni Connexions ; Corbeille et Tickets gardés (08/12/2026, demande de l'utilisateur)
  await expect(page2.getByRole('button', { name: /Sauvegardes/ })).toHaveCount(0);
  await expect(page2.getByRole('button', { name: /Connexions/ })).toHaveCount(0);
  for (const n of [/Corbeille/, /Tickets/]) await expect(page2.getByRole('button', { name: n }).first()).toBeVisible();
});

test('Roadmap — les superviseurs ne figurent pas parmi les conseillers dont on suit l\'activité', async ({ page, baseURL }) => {
  await serveur(page, { destination: 'admin', role: 'admin', superviseurs: ['Bruno Durand'] });
  await seConnecter(page, baseURL);
  await page.waitForURL(/admin\.html/, { timeout: 15000 });
  await page.getByRole('button', { name: /Roadmap/ }).first().click();
  await expect(page.getByRole('heading', { name: /Roadmap/ })).toBeVisible({ timeout: 15000 });
  await expect(page.getByText('Alice Martin').first()).toBeVisible();   // garde : la liste est affichée
  await expect(page.getByText('Bruno Durand')).toHaveCount(0);
});

test('Visibilité — « Collègues » s\'affiche par défaut sur Index et disparaît quand l\'Admin le masque', async ({ page, baseURL }) => {
  await serveur(page, { destination: 'index', role: 'user' });
  await seConnecter(page, baseURL, 'Bruno Durand');
  await expect(page.getByRole('button', { name: /Collègues/ }).first()).toBeVisible({ timeout: 15000 });
  const page2 = await page.context().newPage();
  await serveur(page2, { destination: 'index', role: 'user', visibility: { collegues: false } });
  await seConnecter(page2, baseURL, 'Bruno Durand');
  await expect(page2.getByRole('button', { name: /Nouveau|Historique|Planning/ }).first()).toBeVisible({ timeout: 15000 });   // garde : Index est affiché
  await expect(page2.getByRole('button', { name: /Collègues/ })).toHaveCount(0);
});

// Retest Codex du 09/12/2026 (décision AG-079 du 08/12) : les ateliers d'un superviseur sont écartés de TOUTES les vues d'activité
// (Roadmap, Planning, Dashboard), pas seulement de la liste des conseillers. Jeu fictif : 2 participations (Alice), 7 (le superviseur).
// Date figée (règle 64) : jour(-3) changeait d'année début janvier et Roadmap ouvre l'année en cours.
const MAINTENANT = new Date('2026-12-09T10:00:00Z');
const jour = d => new Date(MAINTENANT.getTime() + d * 864e5).toISOString().slice(0, 10);
const ateliersFictifs = () => [
  { _id: 'a1', date: jour(-3), horaire: '09:00', statut: 'Réalisé', thematique: 'THEME-ALICE', commune: 'AGEN', conseiller: 'Alice Martin', inscrits: 2, presents: 2 },
  { _id: 'b1', date: jour(-3), horaire: '14:00', statut: 'Réalisé', thematique: 'THEME-SUPERVISEUR', commune: 'NERAC', conseiller: 'Bruno Durand', inscrits: 7, presents: 7 },
];
for (const [vue, bouton] of [['Roadmap', /Roadmap/], ['Planning', /Planning/], ['Dashboard', /Dashboard|Tableau/]]) {
  test(`${vue} — les ateliers d'un superviseur sont écartés (Admin)`, async ({ page, baseURL }) => {
    await serveur(page, { destination: 'admin', role: 'admin', superviseurs: ['Bruno Durand'], entries: ateliersFictifs() });
    await seConnecter(page, baseURL);
    await page.waitForURL(/admin\.html/, { timeout: 15000 });
    await page.getByRole('button', { name: bouton }).first().click();
    await page.waitForTimeout(1500);
    const texte = await page.locator('body').innerText();
    expect(texte).not.toContain('THEME-SUPERVISEUR');
    expect(texte).not.toContain('NERAC');
    expect(texte).not.toMatch(/Bruno Durand/);
  });
}
test('Roadmap — participations : 2 (Alice), pas 9 (avec le superviseur)', async ({ page, baseURL }) => {
  await page.clock.setFixedTime(MAINTENANT);
  await serveur(page, { destination: 'admin', role: 'admin', superviseurs: ['Bruno Durand'], entries: ateliersFictifs() });
  await seConnecter(page, baseURL);
  await page.waitForURL(/admin\.html/, { timeout: 15000 });
  await page.getByRole('button', { name: /Roadmap/ }).first().click();
  await expect(page.getByRole('heading', { name: /Roadmap/ })).toBeVisible({ timeout: 15000 });
  await page.waitForTimeout(1500);
  const texte = await page.locator('body').innerText();
  expect(texte).toMatch(/(^|\n)2\s*\n\s*Participations/);   // 2 (Alice), pas 9
  expect(texte).toMatch(/(^|\n)1\s*\n\s*Ateliers/);
});
test('Dashboard — chiffres sans le superviseur : 1 atelier réalisé, 2 participations (pas 2 et 9)', async ({ page, baseURL }) => {
  await serveur(page, { destination: 'admin', role: 'admin', superviseurs: ['Bruno Durand'], entries: ateliersFictifs() });
  await seConnecter(page, baseURL);
  await page.waitForURL(/admin\.html/, { timeout: 15000 });
  await page.getByRole('button', { name: /Dashboard/ }).first().click();
  await expect(page.getByText('Participations').first()).toBeVisible({ timeout: 15000 });
  await page.waitForTimeout(1500);   // laisse les chiffres se calculer
  const texte = await page.locator('body').innerText();
  expect(texte).toMatch(/Participations\s*\n\s*2\s*\n/);
  expect(texte).toMatch(/Ateliers réalisés\s*\n\s*1\s*\n/);
});

// L'admin garde son espace Conseiller : un bouton d'Admin ouvre Index avec la même session, sans second mot de passe.
test('Admin — un bouton « Espace conseiller » ouvre Index sans nouvelle connexion', async ({ page, baseURL }) => {
  await serveur(page, { destination: 'admin', role: 'admin' });
  await seConnecter(page, baseURL);
  await page.waitForURL(/admin\.html/, { timeout: 15000 });
  await page.getByRole('link', { name: /Espace conseiller/ }).first().click();
  await page.waitForURL(/index\.html/, { timeout: 15000 });
  await expect(page.getByRole('button', { name: /Nouveau|Historique|Planning/ }).first()).toBeVisible({ timeout: 15000 });
  await expect(page.locator('input[type="password"]')).toHaveCount(0);
  expect(await page.evaluate(() => sessionStorage.getItem('gs_token'))).not.toBeNull();
});
