// Années chargées selon le mois (01/01/2027) : Index et Admin aux trois dates, API fictive.
const {test,expect}=require('@playwright/test');
const NOM='DU TEST Alice';
const CAS=[['2027-01-01','2026 + 2027'],['2027-09-30','2026 + 2027'],['2027-10-01','2027 + 2028']];

for(const fichier of ['index.html','admin.html']) for(const [jour,attendu] of CAS){
  test(fichier+' au '+jour+' : charge et affiche '+attendu,async({page})=>{
    const demandes=[];
    await page.clock.setFixedTime(new Date(jour+'T10:00:00Z'));
    // Choix mémorisé par l'ancienne règle (N+1 ajoutée d'office).
    await page.addInitScript(()=>{for(const a of ['newgen','nextstep'])
      if(!localStorage.getItem(a+':f_annee'))localStorage.setItem(a+':f_annee','2026,2027,2028');});
    await page.route('**/*',async route=>{
      const url=new URL(route.request().url());
      if(url.hostname==='127.0.0.1'||url.hostname==='localhost')return route.continue();
      if(url.hostname!=='ateliers-numeriques.alwaysdata.net')return route.abort();
      const action=url.searchParams.get('action');
      let rep={ok:true};
      if(action==='getComptes')rep={ok:true,comptes:[{conseiller:NOM,role:'admin',actif:'OUI'}]};
      else if(action==='checkPassword')rep={ok:true,role:'admin',conseiller:NOM,token:'a'.repeat(64)};
      else if(action==='getAll'){
        const years=(url.searchParams.get('years')||new URLSearchParams(route.request().postData()||'').get('years')||'').split(',');
        demandes.push(years.join(','));
        rep={ok:true,years,annees_base:['2023','2026','2028'],entries:[],lists:{statuts:['Planifié'],conseillers:[NOM],publics:['Adultes'],materiels:['Ordinateur']},
          visibility:{saisie:true,historique:true},config:{},conseillers_inactifs:[],conseiller_colors:{},colors:{},emails:{},materiels_masques:[],stockOrdinateurs:10};
      }else if(action==='getConfig')rep={ok:true,config:{},maintenance:false};
      return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(rep)});
    });
    await page.goto('/'+fichier);
    await page.locator('select').first().selectOption(NOM);
    await page.locator('input[type="password"]').first().fill('mot-de-passe-fictif');
    await page.getByRole('button',{name:/Connexion/}).click();
    const bouton=page.getByRole('button',{name:'Années chargées'}).filter({visible:true}).first();
    // Admin ne mémorise rien : défaut. Index : choix mémorisé ajusté (N-1 d'alors conservée avant octobre).
    await expect(bouton).toHaveText(attendu+' ▾');
    await expect.poll(()=>demandes.length).toBeGreaterThan(0);   // l’appel part après l’écran (règle 55)
    await bouton.click();
    const choix=page.getByRole('group',{name:'Années chargées'});
    await expect(choix.getByRole('checkbox',{name:'2028'})).toHaveCount(jour>='2027-10-01'?1:0);
    // Alimenté par la base : 2023 y est, 2022 et 2024 non.
    await expect(choix.getByRole('checkbox',{name:'2023'})).toHaveCount(1);
    await expect(choix.getByRole('checkbox',{name:'2022'})).toHaveCount(0);
    await expect(choix.getByRole('checkbox',{name:'2024'})).toHaveCount(0);
    // Écran bas (téléphone) : la liste tient dans l'écran, OK reste atteignable.
    await page.keyboard.press('Escape');
    await page.setViewportSize({width:390,height:480});
    const b2=page.getByRole('button',{name:'Années chargées'}).filter({visible:true}).first();
    if(await b2.count()){
      await b2.click();
      const ok=page.getByRole('group',{name:'Années chargées'}).getByRole('button',{name:'OK'});
      await ok.scrollIntoViewIfNeeded();
      await expect(ok).toBeInViewport({ratio:1});
    }
  });
}

// Planning sur une année non chargée : un bandeau le dit, sauf si la base n'y a aucun atelier.
for(const [cas,base,attendu] of [['ateliers en base',['2027','2029'],true],['aucun atelier en base',['2027'],false]])
test('admin.html — Planning 2029, '+cas,async({page})=>{
  await page.clock.setFixedTime(new Date('2027-12-15T10:00:00Z'));
  await page.route('**/*',async route=>{
    const url=new URL(route.request().url());
    if(url.hostname==='127.0.0.1'||url.hostname==='localhost')return route.continue();
    if(url.hostname!=='ateliers-numeriques.alwaysdata.net')return route.abort();
    const action=url.searchParams.get('action');
    let rep={ok:true};
    if(action==='getComptes')rep={ok:true,comptes:[{conseiller:NOM,role:'admin',actif:'OUI'}]};
    else if(action==='checkPassword')rep={ok:true,role:'admin',conseiller:NOM,token:'a'.repeat(64)};
    else if(action==='getAll')rep={ok:true,years:['2027','2028'],annees_base:base,entries:[],lists:{statuts:['Planifié'],conseillers:[NOM],publics:[],materiels:[]},
      visibility:{},config:{},conseillers_inactifs:[],conseiller_colors:{},colors:{},emails:{},materiels_masques:[],stockOrdinateurs:10};
    else if(action==='getConfig')rep={ok:true,config:{},maintenance:false};
    return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(rep)});
  });
  await page.goto('/admin.html');
  await page.locator('select').first().selectOption(NOM);
  await page.locator('input[type="password"]').first().fill('mot-de-passe-fictif');
  await page.getByRole('button',{name:/Connexion/}).click();
  await page.getByRole('button',{name:/Planning/}).filter({visible:true}).first().click();
  const bandeau=page.getByText(/Ateliers de 2029 non chargés : les cases vides/);
  await expect(page.getByRole('button',{name:/Suiv/}).filter({visible:true}).first()).toBeVisible();
  await expect(bandeau).toHaveCount(0);
  // La liste des mois couvre l'année précédente.
  await expect(page.getByLabel('Mois affiché').locator('option',{hasText:'janvier 2026'})).toHaveCount(1);
  // Décembre 2027 + 13 mois : janvier 2029.
  for(let i=0;i<13;i++)await page.getByRole('button',{name:/Suiv/}).filter({visible:true}).first().click();
  await expect(page.getByText('janvier 2029').or(page.locator('select option:checked',{hasText:'janvier 2029'})).first()).toBeAttached();
  await expect(bandeau).toHaveCount(attendu?1:0);
});
