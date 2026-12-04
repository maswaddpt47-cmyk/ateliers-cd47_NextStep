// Inscrits alignés sur les présents (04/12/2026) : ce que l'écran envoie à l'API et le message affiché.
// Serveur simulé de forme complète (règle 74) ; l'enregistrement passe par apiFetch, entonnoir de tous les écrans.
const { test, expect } = require('@playwright/test');

const T1 = { id: 'tk_a', cree_le: '2026-11-24 09:00:00', auteur: 'Alice Martin', site: 'nextstep', version: '', appareil: 'PC', type: 'Question', onglet: '', gene: '', titre: 'Où voir mes ateliers ?', description: 'Je ne les trouve pas.', statut: 'En cours', reponse: 'Regardez dans Historique.', repondu_le: '2026-11-24 10:00:00', repondu_par: 'Michel Aswad', doublon_de: '', clos_le: null };
const T2 = { ...T1, id: 'tk_b', auteur: 'Bruno Durand', titre: 'Un bug de date', description: 'La date saute.', statut: 'Vu', reponse: '', repondu_le: null, repondu_par: '' };
const FIL_A = [
  { id: 'm1', cree_le: '2026-11-24 10:00:00', auteur: 'Michel Aswad', par_admin: 1, texte: 'Regardez dans Historique.' },
  { id: 'm2', cree_le: '2026-11-24 11:30:00', auteur: 'Alice Martin', par_admin: 0, texte: 'Je ne vois toujours rien.' },
];

// role : 'admin' (page Admin) ou 'user' (page Index) ; moi : personne connectée.
async function serveur(page, { moi, role, tickets = [T1, T2], messages = { tk_a: FIL_A, tk_b: [] } } = {}) {
  const etat = { ecritures: [], commentaires: [], reponses: [], messages: JSON.parse(JSON.stringify(messages)) };
  await page.route('**/ateliers-numeriques.alwaysdata.net/**', async route => {
    const q = new URLSearchParams(route.request().postData() || ''); const url = route.request().url();
    const action = q.get('action') || new URL(url).searchParams.get('action');
    let r = { ok: true };
    if (action === 'checkPassword') r = { ok: true, role, token: 'd'.repeat(64) };
    else if (action === 'getComptes') r = { ok: true, comptes: [{ conseiller: moi, role: role === 'admin' ? 'admin' : 'user', actif: 'OUI' }], maintenance: false, maintenance_msg: '' };
    else if (action === 'getAll') r = { ok: true, years: [2026], entries: [], lists: { statuts: ['Réalisé'], conseillers: [moi], publics: [], materiels: [], structures: [] }, visibility: { saisie: true, historique: true, dashboard: true, carte: true, bingo: true, calendrier: true, agenda: true, roadmap: true, gestion_ordi: true }, conseiller_colors: {}, conseillers_inactifs: [], stockOrdinateurs: 10, materielsCaches: [], tickets: { nouveaux: 0, derniere_reponse: '' } };
    else if (action === 'saveEntry') { etat.ecritures.push({ action, entry: JSON.parse(q.get('entry')) }); r = { ok: true, _id: JSON.parse(q.get('entry'))._id || 'x' }; }
    else if (action === 'saveMany') { etat.ecritures.push({ action, entries: JSON.parse(q.get('entries')) }); r = { ok: true, ids: [] }; }
    else if (action === 'getTickets') r = { ok: true, tickets, moi, nouveaux: 0, messages: etat.messages, ...(role === 'admin' ? { mail_demandeur: true } : {}) };
    else if (action === 'commenterTicket') {
      const e = { _id: q.get('_id'), _mid: q.get('_mid'), texte: q.get('texte') }; etat.commentaires.push(e);
      const par_admin = role === 'admin' ? 1 : 0;
      (etat.messages[e._id] = etat.messages[e._id] || []).push({ id: e._mid, cree_le: '2026-11-25 16:00:00', auteur: moi, par_admin, texte: e.texte });
      r = { ok: true, nouveau: true, mail: role === 'admin' ? 'envoye' : 'envoye', nouveaux: 0, ticket: tickets.find(t => t.id === e._id), messages: etat.messages[e._id] };
    } else if (action === 'repondreTicket') { etat.reponses.push({ statut: q.get('statut'), reponse: q.get('reponse') }); r = { ok: true, ticket: { ...tickets[0], statut: q.get('statut') }, mail: 'inchange', mail_a: '', nouveaux: 0, messages: etat.messages.tk_a }; }
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(r) });
  });
  return etat;
}

async function ouvrirAdmin(page, baseURL) {
  await page.goto(baseURL + '/admin.html', { waitUntil: 'networkidle', timeout: 20000 });
  const pwd = page.locator('input[type="password"]').first();
  await pwd.waitFor({ timeout: 10000 });
  await page.locator('select').first().selectOption({ index: 1 }).catch(() => {});
  await pwd.fill('test'); await page.getByRole('button', { name: 'Connexion' }).click();
  await page.getByRole('button', { name: /Tickets/ }).first().click();
}
async function ouvrirIndex(page, baseURL) {
  await page.goto(baseURL + '/index.html', { waitUntil: 'networkidle', timeout: 20000 });
  const pwd = page.locator('input[type="password"]').first();
  if (await pwd.isVisible({ timeout: 4000 }).catch(() => false)) {
    await page.locator('select').first().selectOption({ index: 1 }).catch(() => {});
    await pwd.fill('test'); await page.getByRole('button', { name: /Connexion/ }).click(); await page.waitForTimeout(1200);
  }
  const acces = page.getByText('Accéder à mes ateliers');
  if (await acces.isVisible({ timeout: 2000 }).catch(() => false)) { await page.locator('select.accueil-select').selectOption({ index: 1 }); await acces.click(); await page.waitForTimeout(600); }
}

test('Écran — présents > inscrits : les inscrits envoyés valent les présents, et le message le dit', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  const etat = await serveur(page, { moi: 'Alice Martin', role: 'user' });
  await ouvrirIndex(page, baseURL);
  const entry = { _id: 'e_a1', statut: 'Réalisé', date: '2026-11-03', conseiller: 'Alice Martin', inscrits: 4, presents: 9 };
  await page.evaluate(e => window.apiFetch('saveEntry', { entry: e }), entry);
  await expect.poll(() => etat.ecritures.length).toBe(1);
  expect(etat.ecritures[0].entry.inscrits).toBe(9);
  expect(etat.ecritures[0].entry.presents).toBe(9);
  await expect(page.getByText('Inscrits portés à 9 pour égaler les présents')).toBeVisible();
  expect(errs).toEqual([]);
});

test('Écran — rien à aligner : l\'envoi est inchangé, aucun message ; lot : chaque atelier concerné', async ({ page, baseURL }) => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  const etat = await serveur(page, { moi: 'Alice Martin', role: 'user' });
  await ouvrirIndex(page, baseURL);
  await page.evaluate(() => window.apiFetch('saveEntry', { entry: { _id: 'e_b1', statut: 'Réalisé', date: '2026-11-03', conseiller: 'Alice Martin', inscrits: 10, presents: 6 } }));
  await expect.poll(() => etat.ecritures.length).toBe(1);
  expect(etat.ecritures[0].entry.inscrits).toBe(10);
  await expect(page.getByText(/Inscrits portés/)).toHaveCount(0);
  await page.evaluate(() => window.apiFetch('saveMany', { entries: [
    { _id: 'e_c1', statut: 'Réalisé', date: '2026-11-04', conseiller: 'Alice Martin', inscrits: 2, presents: 8 },
    { _id: 'e_c2', statut: 'Réalisé', date: '2026-11-05', conseiller: 'Alice Martin', inscrits: 12, presents: 1 }] }));
  await expect.poll(() => etat.ecritures.length).toBe(2);
  expect(etat.ecritures[1].entries.map(x => x.inscrits)).toEqual([8, 12]);
  await expect(page.getByText('Inscrits portés à 8 pour égaler les présents')).toBeVisible();
  expect(errs).toEqual([]);
});
