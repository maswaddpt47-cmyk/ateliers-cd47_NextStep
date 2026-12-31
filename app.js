// ── App Frontend (conseillers) v11.0 — login par mot de passe ───
// Login par conum (VueLoginIndex), changement de mot de passe obligatoire
// sur mot de passe par défaut, déconnexion — porté depuis ATELIERS_NEWGEN,
// validé en sandbox (index2.html/app2.js, 21/08-15/09/2026) puis promu ici
// en production après briefing de l'équipe. Avant ce changement, Index
// n'avait aucun écran de connexion (VueAccueilStatic — simple choix de nom).
var VIEW_META_F = {
  saisie:     {ico:'✏️',  label:'Nouveau',      group:'Action'},
  historique: {ico:'📋',  label:'Historique',   group:'Voir'},
  dashboard:  {ico:'📊',  label:'Dashboard',    group:'Voir'},
  bilans:     {ico:'📝',  label:'Mes bilans',   group:'Voir'},
  agenda:     {ico:'🗓️', label:'Agenda',        group:'Voir'},
  planning:   {ico:'🧑‍🤝‍🧑', label:'Planning',      group:'Voir'},
  calendrier: {ico:'📅',  label:'Calendrier',   group:'Voir'},
  carte:      {ico:'🗺️', label:'Carte',        group:'Voir'},
  roadmap:    {ico:'🛣️', label:'Roadmap',      group:'Voir'},
  gestion_ordi:{ico:'🖥️', label:'Gestion ordi', group:'Voir'},
  collegues:  {ico:'👥',  label:'Collègues',    group:'Voir'},
  bingo:      {ico:'🎯',  label:'Bingo',        group:'Stats'},
  nouveautes: {ico:'🆕',  label:'Nouveautés',   group:'Info'},
  signaler:   {ico:'💬',  label:'Contribuer',     group:'Info'},
};

function MaintenanceScreen({msg}){
  return CE('div',{style:{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',minHeight:'100vh',background:'var(--bg)',fontFamily:"'Segoe UI',sans-serif",textAlign:'center',gap:12}},
    CE('div',{style:{background:'var(--surface)',borderRadius:14,padding:'40px 48px',boxShadow:'var(--shadow-panel)',maxWidth:420,width:'90%'}},
      CE('div',{style:{fontSize:52,marginBottom:12}},'🔧'),
      CE('div',{style:{fontSize:22,fontWeight:800,color:'var(--info)',marginBottom:8}},'Maintenance en cours'),
      CE('div',{style:{fontSize:13,color:'var(--text-2)',lineHeight:1.6,marginBottom:20}},msg||"L'application est temporairement indisponible. Merci de votre patience."),
      CE('div',{style:{display:'inline-block',background:'#fef9c3',color:'#92400e',fontSize:12,fontWeight:700,padding:'4px 14px',borderRadius:20,border:'1px solid #fcd34d'}},'⏳ Mise à jour en cours'),
      CE('div',{style:{fontSize:12,color:'var(--text-3)',marginTop:16}},'Contactez l\'administrateur pour plus d\'infos.')
    )
  );
}

// ── VueAccueilStatic — dropdown CONUM fixe (landing) ─────────
function VueAccueilStatic({onChoix,conseillers}){
  const CONUM_STATIC = conseillers&&conseillers.length?conseillers:[...CONSEILLERS_DEFAULT];
  const[choix,setChoix]=React.useState('');
  return CE('div',{className:'accueil-wrap'},
    CE('div',{className:'accueil-card'},
      CE('div',{className:'accueil-logo'},'🖥️'),
      CE('div',{className:'accueil-title'},'Ateliers Inclusion Numérique — '+NOM_APPLI),
      CE('div',{className:'accueil-sub'},'Conseil Départemental du Lot-et-Garonne'),
      CE('label',{className:'accueil-label'},'Qui êtes-vous ?'),
      CE('select',{className:'accueil-select',value:choix,onChange:e=>setChoix(e.target.value)},
        CE('option',{value:''},'— Sélectionner votre nom —'),
        CONUM_STATIC.map(c=>CE('option',{key:c,value:c},c))
      ),
      CE('button',{className:'accueil-btn',disabled:!choix,onClick:()=>onChoix(choix)},'📋 Accéder à mes ateliers'),
      CE('button',{className:'accueil-skip',onClick:()=>onChoix(null)},'Voir tous les ateliers')
    )
  );
}


// ── Annonce de la nouvelle version (bascule vers Alwaysdata) ──────────────
// Affichée sur l'écran de connexion jusqu'à ce que le conseiller clique
// « Compris » (mémorisé sur ce poste). Non bloquante : on peut se connecter
// sans la fermer. À retirer quelques semaines après la bascule.
function AnnonceNouvelleVersion(){
  const CLE=lsKey('annonce_alwaysdata_vue');
  const[vue,setVue]=React.useState(()=>{ try{ return localStorage.getItem(CLE)==='1'; }catch(_){ return false; } });
  if(vue) return null;
  const fermer=()=>{ try{ localStorage.setItem(CLE,'1'); }catch(_){} setVue(true); };
  return CE('div',{role:'status',style:{background:'#eff6ff',border:'1px solid #93c5fd',borderRadius:10,padding:'12px 14px',margin:'0 0 14px',fontSize:13,lineHeight:1.45,color:'#1e3a8a',textAlign:'left'}},
    CE('div',{style:{fontWeight:800,fontSize:14,marginBottom:6}},'🚀 Nouvelle version de l\u2019application'),
    CE('div',null,'Les ateliers sont désormais enregistrés sur un nouveau serveur : ',CE('strong',null,'plus rapide et sans échecs d\u2019enregistrement'),'.'),
    CE('ul',{style:{margin:'6px 0 8px',paddingLeft:18}},
      CE('li',null,'Même adresse, mêmes écrans, mêmes ateliers.'),
      CE('li',null,'Connectez-vous comme d\u2019habitude, avec ',CE('strong',null,'votre mot de passe habituel'),'.'),
      CE('li',null,'Mot de passe oublié ? Un lien « Mot de passe oublié ? » est maintenant disponible sous le bouton de connexion.')),
    CE('button',{type:'button',onClick:fermer,style:{background:'#1e3a8a',color:'#fff',border:'none',borderRadius:6,padding:'6px 14px',fontWeight:700,fontSize:12,cursor:'pointer'}},'Compris')
  );
}

// ── VueLoginIndex — gate mot de passe par conum (identification, avant l'accueil) ─
// Porté depuis ATELIERS_NEWGEN app.js (validé en production là-bas). Seul le
// titre et CONSEILLERS_DEFAULT diffèrent — logique inchangée.
function VueLoginIndex({conseillers,onSuccess}){
  const MAX_FAILS=3, LOCK_MS=5*60*1000;
  const base=conseillers&&conseillers.length?conseillers:CONSEILLERS_DEFAULT;

  // Aucun nom présélectionné (demande de l'utilisateur, 25/09/2026) : on se
  // connectait parfois sous le nom proposé sans y prêter attention.
  const[conseiller,setConseiller]=React.useState('');
  const[pwd,setPwd]=React.useState('');
  const[show,setShow]=React.useState(false);
  const[err,setErr]=React.useState('');
  const[loading,setLoading]=React.useState(false);
  const[failCount,setFailCount]=React.useState(0);
  const[lockUntil,setLockUntil]=React.useState(0);
  const[countdown,setCountdown]=React.useState(0);

  // Mot de passe par défaut détecté à la connexion → changement obligatoire
  // avant d'entrer, tant que pendingRes n'est pas encore transmis à onSuccess.
  const[mustChangePwd,setMustChangePwd]=React.useState(false);
  const[pendingRes,setPendingRes]=React.useState(null);
  const[newPwd,setNewPwd]=React.useState('');
  const[newPwd2,setNewPwd2]=React.useState('');
  const[newPwdErr,setNewPwdErr]=React.useState('');
  const[changingPwd,setChangingPwd]=React.useState(false);
  const[showNewPwd,setShowNewPwd]=React.useState(false);

  React.useEffect(()=>{ if(base.length) setConseiller(c=>base.includes(c)?c:''); },[base.join(',')]);

  React.useEffect(()=>{
    if(!lockUntil||lockUntil<=Date.now())return;
    const tick=()=>{
      const left=lockUntil-Date.now();
      if(left<=0){setCountdown(0);setLockUntil(0);setFailCount(0);}
      else setCountdown(Math.ceil(left/1000));
    };
    tick();
    const id=setInterval(tick,1000);
    return()=>clearInterval(id);
  },[lockUntil]);

  const isLocked=lockUntil>Date.now()||countdown>0;

  async function handleSubmit(){
    if(!conseiller){setErr('Choisissez votre nom dans la liste.');return;}
    if(!pwd.trim()||isLocked)return;
    setLoading(true);setErr('');
    try{
      const res=await apiFetch('checkPassword',{conseiller,password:pwd,userAgent:navigator.userAgent,source:'index.html'});
      if(res.ok){
        setFailCount(0);setLockUntil(0);
        if(res.doit_changer){   // posé par le serveur (provisoire, mot de passe hors règle : AG-060)
          setPendingRes(res);
          setMustChangePwd(true);
        }else{
          onSuccess(conseiller,res);
        }
      }else{
        const nf=failCount+1;
        setFailCount(nf);
        const raison=res.error||'Mot de passe incorrect';
        if(nf>=MAX_FAILS){
          setLockUntil(Date.now()+LOCK_MS);
          setErr('🔒 Trop de tentatives — accès bloqué 5 minutes.');
        }else{
          setErr(`${raison} (${nf}/${MAX_FAILS} tentative${nf>1?'s':''})`);
        }
      }
    }catch(e){setErr('Erreur réseau : '+e.message);}
    finally{setLoading(false);}
  }

  async function handleChangePwd(){
    if(!pwdPolicyOk(newPwd)){setNewPwdErr('❌ Règle du mot de passe non respectée.');return;}
    if(newPwd!==newPwd2){setNewPwdErr('Les mots de passe ne correspondent pas');return;}
    setChangingPwd(true);setNewPwdErr('');
    try{
      // currentPwd : le mot de passe saisi à la connexion, exigé par l'API pour
      // tout changement hors mot de passe provisoire (AG-023, 06/10/2026).
      const res2=await apiFetch('selfSetPassword',{password:newPwd,currentPwd:pwd,token:pendingRes.token});
      if(res2&&res2.ok){
        onSuccess(conseiller,pendingRes);
      }else{
        const msg=(res2&&res2.error)||'Erreur';
        if(/token/i.test(msg)){
          // Le token obtenu à la connexion n'est plus valide (session expirée
          // entre-temps) — impossible de continuer avec ce token, on renvoie
          // vers l'écran de connexion plutôt que de laisser réessayer dans le
          // vide avec un token mort.
          setMustChangePwd(false);setPendingRes(null);setPwd('');setNewPwd('');setNewPwd2('');
          setErr('Session expirée pendant le changement de mot de passe — merci de vous reconnecter.');
        }else{
          setNewPwdErr(msg);
        }
      }
    }catch(e){setNewPwdErr('Erreur réseau : '+e.message);}
    finally{setChangingPwd(false);}
  }

  const mins=Math.floor(countdown/60), secs=String(countdown%60).padStart(2,'0');

  return CE('div',{className:'accueil-wrap'},
    CE('div',{className:'accueil-card'},
      CE('div',{className:'accueil-logo'},'🖥️'),
      CE('div',{className:'accueil-title'},'Ateliers Inclusion Numérique — '+NOM_APPLI),
      CE('div',{className:'accueil-sub'},'Conseil Départemental du Lot-et-Garonne'),
      isLocked
        ? CE('div',{style:{textAlign:'center',padding:'28px 0'}},
            CE('div',{style:{fontSize:44,marginBottom:10}},'🔒'),
            CE('div',{style:{fontSize:15,fontWeight:700,color:'#c53030',marginBottom:6}},'Accès temporairement bloqué'),
            CE('div',{style:{fontSize:28,fontWeight:800,color:'#1a202c',fontVariantNumeric:'tabular-nums'}},mins+'m'+secs+'s'),
            CE('div',{style:{fontSize:12,color:'#9ca3af',marginTop:4}},'Trop de tentatives incorrectes')
          )
        : loading
        ? CE(AttenteGAS,{titre:'Connexion en cours…'})
        : mustChangePwd&&changingPwd
        ? CE(AttenteGAS,{titre:'Enregistrement du nouveau mot de passe…'})
        : mustChangePwd
        ? CE(React.Fragment,null,
            CE('div',{style:{textAlign:'center',fontSize:32,marginBottom:8}},'🔑'),
            CE('div',{style:{fontSize:14,fontWeight:700,color:'#1a202c',textAlign:'center',marginBottom:4}},'Mot de passe par défaut détecté'),
            CE('div',{style:{fontSize:12,color:'#718096',textAlign:'center',marginBottom:4}},'Choisissez un nouveau mot de passe personnel pour continuer.'),
            CE('div',{style:{fontSize:11,color:'#a0aec0',textAlign:'center',marginBottom:12}},'12 caractères min. avec majuscule, minuscule, chiffre et caractère spécial.'),
            // Gestionnaire de mots de passe (MD-LIB règle 69, demande du 13/11/2026) : vrai formulaire, identifiant caché = nom choisi, champ nommé, bouton submit.
            CE('form',{autoComplete:'on',action:'#',onSubmit:e=>{e.preventDefault();handleChangePwd();}},
            CE('input',{type:'text',name:'username',autoComplete:'username',value:conseiller,readOnly:true,tabIndex:-1,'aria-hidden':'true',style:{position:'absolute',left:'-9999px'}}),
            CE('div',{style:{position:'relative',margin:'0 0 10px'}},
              CE('input',{
                type:showNewPwd?'text':'password',name:'new-password',id:'mdp-nouveau-index',autoComplete:'new-password',placeholder:'Nouveau mot de passe',value:newPwd,
                onChange:e=>setNewPwd(e.target.value),
                style:{width:'100%',padding:'10px 40px 10px 14px',border:'1px solid var(--border)',borderRadius:8,fontSize:14,outline:'none',boxSizing:'border-box',background:'var(--surface)',color:'var(--text)'}
              }),
              CE('button',{type:'button','aria-label':'Afficher ou masquer le mot de passe',onClick:()=>setShowNewPwd(s=>!s),style:{position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',fontSize:16,color:'#718096',padding:0}},showNewPwd?'🙈':'👁️')
            ),
            CE('div',{style:{position:'relative',margin:'0 0 10px'}},
              CE('input',{
                type:showNewPwd?'text':'password',name:'new-password-confirm',id:'mdp-confirmer-index',autoComplete:'new-password',placeholder:'Confirmer',value:newPwd2,
                onChange:e=>setNewPwd2(e.target.value),
                style:{width:'100%',padding:'10px 40px 10px 14px',border:'1px solid var(--border)',borderRadius:8,fontSize:14,outline:'none',boxSizing:'border-box',background:'var(--surface)',color:'var(--text)'}
              }),
              CE('button',{type:'button','aria-label':'Afficher ou masquer le mot de passe',onClick:()=>setShowNewPwd(s=>!s),style:{position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',fontSize:16,color:'#718096',padding:0}},showNewPwd?'🙈':'👁️')
            ),
            newPwdErr&&CE('p',{style:{color:'#c53030',fontSize:13,marginBottom:8}},newPwdErr),
            CE('button',{type:'submit',className:'accueil-btn',disabled:changingPwd||!newPwd||!newPwd2},changingPwd?'Enregistrement…':'✅ Valider et continuer'))
          )
        : CE(React.Fragment,null,
            CE(AnnonceNouvelleVersion),
            // Gestionnaire de mots de passe (MD-LIB règle 69, demande du 13/11/2026) : vrai formulaire, identifiant caché = nom choisi, champ nommé, bouton submit.
            CE('form',{autoComplete:'on',action:'#',onSubmit:e=>{e.preventDefault();handleSubmit();}},
            CE('input',{type:'text',name:'username',autoComplete:'username',value:conseiller,readOnly:true,tabIndex:-1,'aria-hidden':'true',style:{position:'absolute',left:'-9999px'}}),
            CE('label',{className:'accueil-label'},'Qui êtes-vous ?'),
            CE('select',{className:'accueil-select',value:conseiller,onChange:e=>setConseiller(e.target.value)},
              CE('option',{value:''},'— Choisir votre nom —'),
              base.map(c=>CE('option',{key:c,value:c},c))
            ),
            CE('div',{style:{position:'relative',margin:'10px 0'}},
              CE('input',{
                type:show?'text':'password',name:'password',id:'mdp-connexion-index',autoComplete:'current-password',placeholder:'Mot de passe',value:pwd,
                onChange:e=>setPwd(e.target.value),
                style:{width:'100%',padding:'10px 40px 10px 14px',border:'1px solid var(--border)',borderRadius:8,fontSize:14,outline:'none',boxSizing:'border-box',background:'var(--surface)',color:'var(--text)'}
              }),
              CE('button',{type:'button','aria-label':'Afficher ou masquer le mot de passe',onClick:()=>setShow(s=>!s),style:{position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',fontSize:16,color:'#718096',padding:0}},show?'🙈':'👁️')
            ),
            err&&CE('p',{style:{color:'#c53030',fontSize:13,marginBottom:8}},err),
            CE('button',{type:'submit',className:'accueil-btn',disabled:loading||!conseiller||!pwd.trim()},loading?'Vérification…':'🔓 Connexion')),
            CE(LienMotDePasseOublie,{conseiller}),
            CE(MentionVersion),
            CE('div',{style:{marginTop:14}},CE(PenseeDuJour))
          )
    )
  );
}

function App(){
  const[authed,setAuthed]          = React.useState(()=>!!window.authToken.get());
  const[view,setView]              = React.useState(()=>window.OLK_RECU?'planning':'accueil');   // lien de rendez-vous Outlook reçu (AG-058)
  const controleSaisie=React.useRef(null);
  // Date d'ouverture de Gestion ordi depuis l'alerte d'une tuile (05/10/2026),
  // oubliée dès qu'on quitte l'onglet.
  const[dateGestionOrdi,setDateGestionOrdi]=React.useState(null);
  React.useEffect(()=>{if(view!=='gestion_ordi')setDateGestionOrdi(null);},[view]);
  const[nbNouveautes,marquerNouveautes]=useNouveautes();
  // Signaler (AG-016) : pastille si un de ses tickets a reçu une réponse ;
  // l'onglet d'où l'on vient pré-remplit « onglet concerné ».
  const[nbTickets,marquerTickets]=useTicketsPastille(false);
  const ongletAvantSignaler=React.useRef('');
  React.useEffect(()=>{if(view!=='signaler'&&VIEW_META_F[view])ongletAvantSignaler.current=VIEW_META_F[view].label;},[view]);
  // Usage des onglets : compteur anonyme, envoyé en un lot (shared.js).
  React.useEffect(()=>{ if(authed&&window.compterOnglet) window.compterOnglet('index',view); },[view,authed]);
  const[entries,setEntries]        = React.useState([]);
  const[loading,setLoading]        = React.useState(true);
  const[error,setError]            = React.useState(null);
  const[maintenance,setMaintenance]= React.useState(null); // null=checking, false=off, {msg}=on
  const[newEntries,setNewEntries]   = React.useState([]);
  const[seenIds,setSeenIds]        = React.useState(new Set());
  const[filtreConseiller,setFiltreConseiller] = React.useState(null);
  const lienRappel=React.useRef();
  if(lienRappel.current===undefined)lienRappel.current=lireLienRappel();
  const[ouvertureRappel,setOuvertureRappel]=React.useState(null);
  const[editingId,setEditingId]    = React.useState(null);
  const[prefillData,setPrefillData] = React.useState(null);
  // Années chargées (13/10/2026) : par défaut l'année en cours et la suivante ;
  // un choix déjà enregistré reçoit l'année suivante une seule fois (drapeau
  // par année), le conum peut ensuite la décocher.
  const[annee,setAnneeState]       = React.useState(()=>{
    const c=new Date().getFullYear(),drapeau=lsKey('f_annee_plus_'+(c+1));
    let v=null;try{v=localStorage.getItem(lsKey('f_annee'));}catch(_){}
    try{
      if(!v)v=anneesParDefaut(c);
      else if(!localStorage.getItem(drapeau)){v=ajouterAnnee(v,c+1);localStorage.setItem(lsKey('f_annee'),v);}
      localStorage.setItem(drapeau,'1');
    }catch(_){v=v||anneesParDefaut(c);}
    const anneeRappel=lienRappel.current?.annee;
    // Charger l'année du lien avec getAll, sans changer le choix mémorisé.
    return anneeRappel&&!anneeIncluse(v,anneeRappel)?anneeRappel:v;});
  const[visibility,setVisibility]   = React.useState(visibiliteEffective({}));
  const[lists,setLists]            = React.useState({
    statuts:[...STATUTS_DEFAULT],conseillers:[...CONSEILLERS_DEFAULT],
    publics:[...PUBLICS_DEFAULT],materiels:[...MATERIELS_DEFAULT],structures:[]
  });
  // Superviseurs : ils pilotent, ils n'animent pas — hors des vues d'activité des conums (demande de l'utilisateur, 08/12/2026).
  const[superviseurs,setSuperviseurs]=React.useState([]);
  const conseillersActivite=React.useMemo(()=>(lists.conseillers||[]).filter(c=>!superviseurs.includes(c)),[lists.conseillers,superviseurs]);
  // Les ateliers d'un superviseur sont écartés des vues d'activité (Roadmap, Planning, Dashboard) : décision AG-079 du 08/12/2026, retest du 09/12.
  const entriesActivite=React.useMemo(()=>superviseurs.length?entries.filter(e=>!superviseurs.includes(e.conseiller)):entries,[entries,superviseurs]);
  const[lastSync,setLastSync]      = React.useState(null);
  const[online,setOnline]          = React.useState(navigator.onLine);
  const[showPicker,setShowPicker]   = React.useState(false);
  const[inactifsSet,setInactifsSet] = React.useState(new Set());
  // Mode sombre (26/09/2026, comme l'admin et comme NEWGEN) : même
  // mécanisme que admin_app.js, préférence propre à la page conseillers.
  const[darkMode,setDarkMode]=React.useState(()=>{ try{ return localStorage.getItem(lsKey('f_dark'))==='1'; }catch(_){ return false; } });
  React.useEffect(()=>{
    document.documentElement.setAttribute('data-theme',darkMode?'dark':'light');
    try{ localStorage.setItem(lsKey('f_dark'),darkMode?'1':'0'); }catch(_){}
  },[darkMode]);
  const[materielsMasques,setMaterielsMasques] = React.useState([]);
  // Liste du menu déroulant de connexion. Elle sortait de lists.conseillers,
  // donc du getAll complet : c'est ce qui obligeait l'appel le plus lourd de
  // l'application à partir AVANT la connexion, en concurrence avec
  // checkPassword. La feuille Comptes porte déjà le nom et l'état actif de
  // chacun — même correctif que sur admin.html (voir admin_app.js), qui
  // relevait que « le getAll qui servait à récupérer lists.conseillers
  // coûtait ~20 s pour la même information ».
  const[loginConseillers,setLoginConseillers]=React.useState(CONSEILLERS_DEFAULT);
  // Lien « mot de passe oublié » reçu par mail (?reinit=…).
  const[jetonReinit,setJetonReinit]=React.useState(()=>window.jetonReinitUrl());

  // SEUL appel lancé avant la connexion. Mesuré à 1,8-2,2 s quand il part
  // seul (Journal client, 18/09/2026) — contre des HTTP 404 à 15-34 s quand
  // il partait dans la rafale getComptes + getConfig + getAll.
  React.useEffect(()=>{
    // Labo : getComptes public rend les noms (sans état) et la maintenance.
    apiFetch('getComptes').then(res=>{
      if(!res.ok||!res.comptes) return;
      // Superviseurs absents d'Index : l'API les écarte déjà ; ce filtre couvre
      // le cas d'une session admin encore ouverte (liste complète, avec rôle).
      const noms=res.comptes.filter(c=>c.role!=='superviseur').map(c=>c.conseiller).filter(Boolean);
      if(noms.length>0) setLoginConseillers(noms);
      if(res.maintenance) setMaintenance({msg:res.maintenance_msg||''});
    }).catch(()=>{
      // API coupée (coupure d'urgence : 403 sans en-tête CORS, donc le
      // navigateur ne rend qu'une erreur réseau, sans code HTTP) ou hors
      // service : message par défaut de MaintenanceScreen, pas une liste
      // vide. Un getAll réussi le retire (loadData).
      setMaintenance({msg:''});
    });
  },[]);
  const[sidebarPinned,setSidebarPinned] = React.useState(()=>localStorage.getItem(lsKey('sidebar_pinned'))==='1');

  // Un token peut déjà être présent en sessionStorage au chargement (login
  // précédent dans cet onglet) — sessionStorage survit à un simple
  // rechargement. Dans ce cas authed démarre déjà à true et VueLoginIndex ne
  // s'affiche jamais : sans ce useEffect on retombait sur l'ancien écran
  // "Qui êtes-vous ?" (VueAccueilStatic) au lieu de rester identifié.
  React.useEffect(()=>{
    if(authed&&!filtreConseiller){
      const stored=sessionStorage.getItem('gs_conseiller');
      if(stored) handleChoixConseiller(stored);
    }
  },[]);

  // Ref pour l'event delegation sur les vues avec filtre conseiller
  const viewRef = React.useRef(null);

  // ── Helpers ───────────────────────────────────────────────────
  function setAnnee(v){ localStorage.setItem(lsKey('f_annee'),v); setAnneeState(v); }
  function resetConseiller(){ setFiltreConseiller(null); }
  function retourAccueil(){
    if(controleSaisie.current&&!controleSaisie.current.confirmerSortie())return;
    resetConseiller();setView('accueil');
  }
  function togglePin(){ setSidebarPinned(p=>{ const n=!p; localStorage.setItem(lsKey('sidebar_pinned'),n?'1':'0'); return n; }); }
  // Jeton refusé par l'API (expiré après 6 h) : retour à la connexion.
  React.useEffect(()=>{
    const f=()=>{ window.authToken.clear(); sessionStorage.removeItem('gs_conseiller'); setAuthed(false); setFiltreConseiller(null); setShowPicker(false); setView('accueil'); setError(null); };
    window.addEventListener('ateliers:auth-expiree',f);
    return()=>window.removeEventListener('ateliers:auth-expiree',f);
  },[]);
  // ── Déconnexion automatique après 30 min d'inactivité (24/09/2026) ──────
  // Même règle que l'Admin, pour les postes partagés (médiathèques, lieux
  // d'accueil) : une session oubliée restait ouverte jusqu'à 6 h. Clé propre
  // à Index : l'activité sur l'Admin ne prolonge pas Index. EXCEPTION
  // volontaire : jamais pendant la saisie d'un atelier. La saisie reste en
  // mémoire entre les onglets (25/10/2026), mais pas après fermeture ou
  // rechargement ; le compteur reprend en sortant du formulaire.
  const vueCourante=React.useRef(view);
  vueCourante.current=view;
  React.useEffect(()=>{
    if(!authed) return;
    const CLE=lsKey('idx_derniere_activite'), DELAI=30*60*1000;
    const toucher=()=>{ try{ localStorage.setItem(CLE,String(Date.now())); }catch(_){} };
    const expirer=()=>{
      if(vueCourante.current==='saisie') return false;
      let dernier=0; try{ dernier=parseInt(localStorage.getItem(CLE)||'0',10); }catch(_){}
      if(!(dernier>0&&Date.now()-dernier>DELAI)) return false;
      window.authToken.clear();
      setAuthed(false); setFiltreConseiller(null); setShowPicker(false); setView('accueil');
      showToast('⏱️ Déconnecté après 30 min d’inactivité.',false);
      return true;
    };
    // Page rechargée : l'ancienne activité est regardée avant d'être
    // renouvelée (audit Codex du 06/10/2026). La connexion la pose (onSuccess).
    if(!expirer()) toucher();
    const minuteur=setInterval(expirer,60*1000);
    const auRetour=()=>{ if(!expirer()) toucher(); };
    const activite=()=>{ if(!expirer()) toucher(); };
    window.addEventListener('focus',auRetour);
    ['keydown','mousedown','touchstart'].forEach(t=>window.addEventListener(t,activite,{passive:true}));
    return()=>{
      clearInterval(minuteur);
      window.removeEventListener('focus',auRetour);
      ['keydown','mousedown','touchstart'].forEach(t=>window.removeEventListener(t,activite));
    };
  },[authed]);
  function handleLogout(){
    const saisie=controleSaisie.current;
    if(saisie&&!saisie.confirmerSortie(saisie.modifiee?'Se déconnecter et abandonner la saisie en cours ?':undefined))return;
    if(!saisie?.modifiee&&!window.confirm('Se déconnecter ?'))return;
    window.authToken.clear();
    sessionStorage.removeItem('gs_conseiller');
    setAuthed(false);
    setFiltreConseiller(null);
    setShowPicker(false);
    setView('accueil');
  }

  // ── Sync couleur depuis les selects internes (shared.js) ──────
  // VueHistorique/VueCalendrier gèrent leur propre state interne.
  // On écoute les change events via event delegation : quand la valeur
  // d'un select correspond à un conseiller connu, on met à jour l'identité.
  React.useEffect(()=>{
    if(!viewRef.current) return;
    const handler = e => {
      if(e.target.tagName !== 'SELECT') return;
      // Ne pas intercepter les selects du formulaire de saisie ni ceux du volet d'un atelier (Conseiller,
      // Co-animateur) : y choisir un conseiller changeait le filtre et refermait le volet (constaté le 25/11/2026).
      if(e.target.closest&&e.target.closest('.sf-wrap, .sf-section, [data-saisie], .side-panel')) return;
      const val = e.target.value;
      if(lists.conseillers.includes(val)){
        setFiltreConseiller(val);
      }
    };
    const el = viewRef.current;
    el.addEventListener('change', handler);
    return ()=> el.removeEventListener('change', handler);
  }, [view, lists.conseillers]);

  // ── Chargement ──────────────────────────────────────────────
  // useCache=true : accepte un résultat déjà en cache client (premier
  // chargement). Sinon on force un appel réseau — après une écriture, un
  // rafraîchissement manuel ou la synchro auto, les données doivent être
  // fraîches. Le force:true inconditionnel d'avant annulait le cache de
  // fetchAll à chaque fois, y compris au tout premier affichage.
  async function loadData(attempt=1, silent=false, useCache=false){
    if(!silent) setLoading(true);
    setError(null);
    try{
      // fetchAll porte seul les tentatives (voir GAS_MAX_TENTATIVES).
      const jetonRappel=lienRappel.current&&window.authToken.get();
      const data=await fetchAll(annee,{force:!useCache});
      // Mode maintenance : le serveur le signale dans cette réponse même,
      // sans payload d'ateliers. MaintenanceScreen prend alors le relais.
      if(data.maintenance){
        setMaintenance({msg:data.msg||''});
        setLoading(false);
        return;
      }
      setMaintenance(false);
      const incoming=data.entries||[];
      setEntries(incoming);
      if(data.lists){
        const l=data.lists;
        const nl={
          statuts:(Array.isArray(l.statuts)&&l.statuts.length)?l.statuts:[...STATUTS_DEFAULT],
          conseillers:(Array.isArray(l.conseillers)&&l.conseillers.length)?l.conseillers:[...CONSEILLERS_DEFAULT],
          publics:(Array.isArray(l.publics)&&l.publics.length)?l.publics:[...PUBLICS_DEFAULT],
          materiels:(Array.isArray(l.materiels)&&l.materiels.length)?l.materiels:[...MATERIELS_DEFAULT],
          structures:Array.isArray(l.structures)?l.structures:[]
        };
        if(Array.isArray(data.superviseurs))setSuperviseurs(data.superviseurs);setLists(nl);STATUTS=[...nl.statuts];CONSEILLERS=[...nl.conseillers];PUBLICS=[...nl.publics];MATERIELS=[...nl.materiels];STRUCTURES=[...nl.structures];
      }
      const visibilite=data.visibility?visibiliteEffective(data.visibility):visibility;
      if(data.visibility)setVisibility(visibilite);
      if(lienRappel.current&&jetonRappel&&jetonRappel===window.authToken.get()){
        const rappel=lienRappel.current;
        lienRappel.current=null;
        if(location.hash===rappel.fragment)history.replaceState(history.state,'',location.pathname+location.search);
        const atelier=rappel.id&&incoming.find(e=>e._id===rappel.id);
        if(!rappel.id)showToast('Ce lien de rappel est invalide.',false);
        else if(!atelier||!visibilite.historique)showToast('Cet atelier est introuvable ou inaccessible.',false);
        else{
          setOuvertureRappel({atelier,volet:rappel.volet});
          setView('historique');
        }
      }
      if(data.conseiller_colors)applyColors(data.conseiller_colors);
      // L'API rend la forme NEWGEN (materielsCaches), pas materiels_masques.
      if(Array.isArray(data.materielsCaches)){setMaterielsMasques(data.materielsCaches);MATERIELS_CACHES=data.materielsCaches;}
      if(Array.isArray(data.conseillers_inactifs))setInactifsSet(new Set(data.conseillers_inactifs));
      // Vacances scolaires de Bordeaux (AG-057) : utilisées par la saisie et les Anomalies.
      if(data.vacances)window.VACANCES_SCOLAIRES=data.vacances;
      if(data.stockOrdinateurs)STOCK_ORDINATEURS=parseInt(data.stockOrdinateurs)||STOCK_ORDINATEURS;
      setLastSync(new Date());
      setSeenIds(prev=>{
        if(prev.size===0){const nv=nouveauxAuChargement(incoming,true);setNewEntries(nv);return new Set(incoming.map(e=>e._id));}
        const moiNom=(window.authToken&&window.authToken.getMoi&&window.authToken.getMoi())||'';const nouvs=incoming.filter(e=>!prev.has(e._id)&&!!moiNom&&(e.conseiller===moiNom||e.co_animateur===moiNom));   // Index : seulement ses ateliers (30/11/2026)
        if(nouvs.length>0)setNewEntries(n=>[...nouvs,...n]);
        return new Set(incoming.map(e=>e._id));
      });
      setLoading(false);
    }catch(err){
      // fetchAll a déjà épuisé ses tentatives : on affiche, sans relancer.
      setError('Impossible de charger : '+err.message);
      setLoading(false);
    }
  }


  // ── Application locale après écriture (au lieu d'un rechargement complet) ──
  // Chaque saveEntry/delete était suivi d'un getAll complet. Deux appels en
  // série dont le second tombait systématiquement dans son pire cas : côté
  // GAS, toute écriture purge le cache de réponse, donc le rechargement qui
  // suit immédiatement relit forcément tout le classeur.
  //
  // Relevé du 18/09/2026 (Journal client) : un cycle d'enregistrement
  // contenait un « getAll ok en 11,8 s » juste après le saveEntry ; un autre
  // en contenait quatre (404 en 26,5 s, 33,3 s, 27,3 s, 9,4 s puis ok en
  // 2,3 s), soit l'essentiel des 3 min 30 observées.
  //
  // L'entrée écrite est déjà connue du client : on l'applique en local et on
  // ne redemande rien. Seul _n (numéro de ligne) est attribué côté serveur —
  // il est purement cosmétique (colonne N° de l'export, libellé de la modale
  // de suppression) et le mode lot crée déjà des entrées avec _n:''. La
  // resynchro différée ci-dessous le récupère, avec les écritures des
  // collègues.
  const resyncRef = React.useRef(null);
  function planifierResync(){
    if(resyncRef.current) clearTimeout(resyncRef.current);
    // Différé, et non enchaîné : c'est tout l'intérêt. Repartir tout de suite
    // remettrait le getAll en concurrence avec le saveEntry qui vient de
    // finir — exactement la rafale qu'on cherche à supprimer. Le délai est
    // remis à zéro à chaque écriture, donc une série de saisies ne déclenche
    // qu'une seule resynchro, une fois l'utilisateur au repos.
    resyncRef.current = setTimeout(()=>{ resyncRef.current=null; loadData(1,true); }, 30000);
  }
  React.useEffect(()=>()=>{ if(resyncRef.current) clearTimeout(resyncRef.current); },[]);

  function appliquerEntreeLocale(entry){
    if(!entry||!entry._id) return;
    setEntries(prev=>{
      const i=prev.findIndex(e=>e._id===entry._id);
      // Mise à jour partielle (liens, AG-065) d'un atelier absent : ne crée jamais d'entrée sans date.
      if(i===-1) return entry.date?[...prev, entry]:prev;
      const copie=prev.slice();
      copie[i]={...prev[i], ...entry};
      return copie;
    });
    planifierResync();
  }
  function retirerEntreeLocale(id){
    if(!id) return;
    setEntries(prev=>prev.filter(e=>e._id!==id));
    planifierResync();
  }
  // shared.js (VueSaisie, panneaux d'Historique et de Calendrier) appelle ces
  // deux points d'entrée après une écriture réussie.
  React.useEffect(()=>{
    window.__entreeSauvegardee = appliquerEntreeLocale;
    window.__entreeSupprimee   = retirerEntreeLocale;
    return()=>{ window.__entreeSauvegardee=null; window.__entreeSupprimee=null; };
  },[]);

  const isFirstLoad=React.useRef(true);

  React.useEffect(()=>{
    const on=()=>setOnline(true);
    const off=()=>setOnline(false);
    window.addEventListener('online',on);
    window.addEventListener('offline',off);
    return()=>{ window.removeEventListener('online',on); window.removeEventListener('offline',off); };
  },[]);

  React.useEffect(()=>{
    if(!showPicker)return;
    const close=()=>setShowPicker(false);
    document.addEventListener('mousedown',close);
    return()=>document.removeEventListener('mousedown',close);
  },[showPicker]);

  React.useEffect(()=>{loadCommunes47().catch(()=>{});},[]);

  // L'appel getConfig dédié qui vivait ici est supprimé. Il ne servait qu'à
  // lire le drapeau maintenance, que getAll rapporte déjà : le GAS répond
  // {ok:false, maintenance:true, msg} à tout appelant non-admin quand le mode
  // est actif (voir _getAllFrais). C'était donc un aller-retour de plus à
  // chaque connexion, pour une information qui arrivait de toute façon — et
  // un appel qui, avec la file d'attente de gasUnAppel, retardait le getAll
  // dont l'utilisateur attend réellement le résultat.
  // Correctif porté d'ATELIERS_NEWGEN, qui l'avait supprimé de son côté.
  // La détection se fait maintenant dans loadData.
  React.useEffect(()=>{
    if(!authed) return;
    if(isFirstLoad.current){isFirstLoad.current=false;loadData(1,false,true);}
    else{setSeenIds(new Set());loadData();}
  },[annee,authed]);

  // Une erreur affichée signifie que la lecture précédente n'a pas abouti —
  // très probablement parce que la livraison Apps Script traverse une de ses
  // fenêtres de panne. Relancer dedans toutes les 10 min ne fait qu'ajouter
  // des appels morts pendant que l'utilisateur a déjà le bouton Réessayer
  // sous les yeux. Lu via une ref : la fonction passée à setInterval est
  // créée une fois et ne verrait jamais la valeur à jour de `error`.
  const errorRef = React.useRef(null);
  React.useEffect(()=>{ errorRef.current = error; },[error]);

  // Synchro de fond. Passée de 5 à 10 min et suspendue quand l'onglet n'est
  // pas visible : plusieurs onglets ouverts en permanence sur les postes de
  // l'équipe, chacun avec son propre minuteur, c'est autant d'appels qui
  // partent pendant qu'un collègue enregistre un atelier.
  React.useEffect(()=>{
    if(!authed) return;
    const id=setInterval(()=>{
      if(document.hidden) return;
      if(errorRef.current) return;
      loadData(1,true);
    },10*60*1000);
    return()=>clearInterval(id);
  },[annee,authed]);

  React.useEffect(()=>{
    const label=view==='accueil'?'Accueil':VIEW_META_F[view]?.label||view;
    document.title=`${label} — Ateliers Inclusion Numérique`;
  },[view]);

  // ── Handlers ──────────────────────────────────────────────────
  // logAccesIndex supprimé. Il journalisait dans Logs_Connexion, la feuille
  // qu'alimente déjà logLogin à chaque connexion : sur le chemin du login,
  // c'était un doublon pur, et il repartait en plus à chaque restauration de
  // session (donc à chaque rechargement de page) et à chaque changement de
  // conseiller.
  //
  // Son coût a changé de nature avec la file d'attente de gasUnAppel : un
  // appel « fire-and-forget » ne bloquait rien visuellement tant que tout
  // partait en parallèle, mais il occupe désormais un créneau de la file et
  // retarde d'autant les appels dont l'utilisateur attend le résultat.
  //
  // La traçabilité des connexions reste assurée par logLogin. Ce qui est
  // perdu : la trace des changements de conseiller en cours de session, et
  // celle des restaurations de session. Le paramètre skipLog n'a plus d'objet.
  function handleChoixConseiller(nom, skipLog){
    setFiltreConseiller(nom);
    setShowPicker(false);
    // Lien de rendez-vous Outlook reçu (AG-058) : arrivée sur le Planning, où se trouve la confirmation.
    setView(window.OLK_RECU&&visibility.planning?'planning':visibility.historique?'historique':visibility.calendrier?'calendrier':visibility.saisie?'saisie':'dashboard');
    if(nom){
      sessionStorage.setItem('gs_conseiller', nom);
    }
  }
  function handleEdit(id){if(controleSaisie.current&&!controleSaisie.current.demanderRemplacement())return;setEditingId(id);setPrefillData(null);setView('saisie');}
  // Calendrier / Agenda (08/10/2026) : clic sur une case, import ICS.
  function handleNouveauLe(date,conseiller,demi){if(controleSaisie.current&&!controleSaisie.current.demanderRemplacement())return;setEditingId(null);setPrefillData({_creneau:date,_conseiller:conseiller||'',_demi:demi||''});setView('saisie');}
  function handleCycleCreneaux(liste,conseiller){if(controleSaisie.current&&!controleSaisie.current.demanderRemplacement())return;setEditingId(null);setPrefillData({_cycle:liste,_conseiller:conseiller||''});setView('saisie');}
  function handleImportICS(){if(controleSaisie.current&&!controleSaisie.current.demanderRemplacement())return;setEditingId(null);setPrefillData({_importICS:true});setView('saisie');}
  function handleSaved(){setView('historique');}
  async function handleDelete(id){
    try{const res=await apiFetch('delete',{_id:id});if(!suppressionAboutie(res))throw new Error(res.error);showToast('✅ Atelier supprimé');retirerEntreeLocale(id);}
    catch(err){showToast('❌ '+err.message,false);}
  }
  function handleDuplicate(entry){
    if(controleSaisie.current&&!controleSaisie.current.demanderRemplacement())return;
    const{_id,_n,date,horaire,ampm,inscrits,presents,remarques,...rest}=entry;
    setPrefillData({...rest});setEditingId(null);setView('saisie');
  }

  const conseillerActifs = conseillersActivite.filter(c=>!inactifsSet.has(c));

  // ── Vue Accueil ───────────────────────────────────────────────
  // maintenance===null (getAll pas encore revenu) est traité comme "pas en
  // maintenance" : on affiche la landing tout de suite, sans attendre. Seul
  // un getAll rapportant maintenance:true bascule sur MaintenanceScreen.
  if(maintenance && maintenance!==false) return CE(MaintenanceScreen,{msg:maintenance.msg});

  if(jetonReinit){
    return CE('div',{className:'accueil-wrap'},CE('div',{className:'accueil-card'},
      CE(VueReinitMotDePasse,{jeton:jetonReinit,onFini:()=>setJetonReinit(null)})));
  }

  if(!authed){
    return CE(VueLoginIndex,{
      conseillers:loginConseillers,
      onSuccess:(nom,res)=>{ try{ localStorage.setItem(lsKey('idx_derniere_activite'),String(Date.now())); }catch(_){} window.onLoginSuccess(nom,res); if(res&&res.destination==='admin'){ try{ sessionStorage.setItem('gs_vers_admin','1'); }catch(_){} location.replace('admin.html'); return; } setAuthed(true); handleChoixConseiller(nom, true); }
    });
  }

  if(view==='accueil'){
    const now=new Date();
    const moisKey=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
    // Mois précédent pour la tendance
    const prevDate=new Date(now.getFullYear(),now.getMonth()-1,1);
    const prevKey=`${prevDate.getFullYear()}-${String(prevDate.getMonth()+1).padStart(2,'0')}`;
    const statsMois={};const statsPrev={};const statsRealises={};const statsAnnules={};
    entries.forEach(e=>{
      if(!e.conseiller) return;
      if(e.date&&e.date.startsWith(moisKey)){
        statsMois[e.conseiller]=(statsMois[e.conseiller]||0)+1;
        if(e.statut==='Réalisé') statsRealises[e.conseiller]=(statsRealises[e.conseiller]||0)+1;
        if(e.statut==='Annulé')  statsAnnules[e.conseiller]=(statsAnnules[e.conseiller]||0)+1;
      }
      if(e.date&&e.date.startsWith(prevKey)) statsPrev[e.conseiller]=(statsPrev[e.conseiller]||0)+1;
    });

    return CE('div',null,
      CE('nav',{style:{background:NAV_DEFAULT_COLOR}},
        CE('span',{className:'logo'},'🖥️ Ateliers Inclusion Numérique'),
        loading&&CE('span',{style:{fontSize:11,color:'rgba(255,255,255,.6)',marginLeft:8,display:'flex',alignItems:'center',gap:5}},
          CE('span',{className:'spinner',style:{borderTopColor:'rgba(255,255,255,.8)',borderColor:'rgba(255,255,255,.2)'}}),
          'Chargement…'),
        CE('button',{
          onClick:handleLogout, title:'Déconnexion',
          style:{marginLeft:'auto',background:'none',border:'none',cursor:'pointer',fontSize:16,color:'#fff',padding:'2px 6px'}
        },'🚪')
      ),
      CE('div',{className:'main'},
        error
          ? CE('div',{className:'error-box'},CE('strong',null,'❌ Impossible de charger'),CE('span',null,error),CE('button',{className:'btn btn-primary',onClick:()=>loadData()},'🔄 Réessayer'))
          : CE('div',null,
              // Le seul retour visuel était un « Chargement… » de 11 px dans la
              // barre du haut : la landing semblait figée pendant les ~20 s du
              // getAll. AttenteGAS dit où on en est, avec un compteur.
              loading&&CE(AttenteGAS,null),
              !loading&&entries.length>0&&CE('div',{className:'accueil-stats'},
                conseillersActivite.map(c=>{
                  const n=statsMois[c]||0;
                  const prev=statsPrev[c]||0;
                  const diff=n-prev;
                  const trendIco=diff>0?'↑':diff<0?'↓':'→';
                  const trendColor=diff>0?'#16a34a':diff<0?'#dc2626':'#9ca3af';
                  const color=conseillerColor(c);
                  const realises=statsRealises[c]||0;
                  const annules=statsAnnules[c]||0;
                  const base=n-annules;
                  const taux=base>0?Math.round(realises/base*100):null;
                  const tauxColor=taux===null?'#9ca3af':taux>=75?'#16a34a':taux>=50?'#d97706':'#dc2626';
                  return CE('div',{key:c,className:'accueil-stat-chip',style:{background:color+'12',border:`1px solid ${color}30`,color}},
                    CE('span',{style:{fontWeight:700}},c.split(' ')[0]),
                    CE('span',{className:'accueil-stat-count',style:{background:color}},n),
                    CE('span',{style:{fontSize:10,color:'#9ca3af'}},'ce mois'),
                    taux!==null&&CE('span',{style:{fontSize:10,fontWeight:700,color:tauxColor}},taux+'%'),
                    prev>0&&CE('span',{className:'accueil-stat-trend',style:{color:trendColor}},`${trendIco}${Math.abs(diff)}`)
                  );
                })
              ),
              CE(VueAccueilStatic,{onChoix:handleChoixConseiller,conseillers:lists.conseillers})
            )
      ),
      CE('div',{id:'toast',className:'toast',style:{opacity:0}})
    );
  }

  // ── Vue principale avec sidebar ───────────────────────────────
  const accentColor = filtreConseiller ? conseillerColor(filtreConseiller) : NAV_DEFAULT_COLOR;

  const meta = VIEW_META_F[view]||{ico:'📄',label:view,group:''};

  // Date courante pour la topbar
  const dateLabel = new Date().toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'long'});

  // Keyboard nav helper
  const allerVue=v=>{setView(v);if(v==='saisie')controleSaisie.current?.proposerNouveau?.();};
  const sideBtn=(v,ico,lbl,visible=true)=>visible&&CE('button',{
    key:v,
    className:'sidebar-btn'+(view===v?' active':''),
    title:lbl,
    onClick:()=>allerVue(v),
    tabIndex:0,
    onKeyDown:e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); allerVue(v); } },
    'aria-label':lbl,
    'aria-current':view===v?'page':undefined
  }, CE('span',{className:'sidebar-btn-ico','aria-hidden':'true'},ico), CE('span',{className:'sidebar-btn-lbl'},lbl));

  return CE('div',{className:'app-shell'},

    CE('aside',{
      className:'sidebar'+(sidebarPinned?' pinned':''),
      style:{background:accentColor},
      role:'navigation',
      'aria-label':'Menu principal'
    },
      CE('button',{
        className:'sidebar-pin-btn',
        title:sidebarPinned?'Désépingler la sidebar':'Épingler la sidebar',
        onClick:togglePin,
        'aria-pressed':sidebarPinned,
        'aria-label':sidebarPinned?'Désépingler':'Épingler'
      }, sidebarPinned?'📌':'📍'),
      CE('div',{className:'sidebar-logo','aria-hidden':'true'},'🖥️'),
      entries.length>0&&CE('span',{className:'sidebar-count'},entries.length),

      visibility.saisie&&CE('div',{className:'sidebar-sep'}),
      visibility.saisie&&CE('span',{className:'sidebar-group-label'},'Action'),
      sideBtn('saisie','✏️','Nouveau',visibility.saisie),

      (visibility.historique||visibility.agenda||visibility.planning||visibility.calendrier||visibility.carte||visibility.roadmap||visibility.gestion_ordi||visibility.corbeille)&&CE('div',{className:'sidebar-sep'}),
      (visibility.historique||visibility.agenda||visibility.planning||visibility.calendrier||visibility.carte||visibility.roadmap||visibility.gestion_ordi||visibility.corbeille)&&CE('span',{className:'sidebar-group-label'},'Voir'),
      sideBtn('historique','📋','Historique',visibility.historique),
      sideBtn('agenda','🗓️','Agenda',visibility.agenda),
      sideBtn('planning','🧑‍🤝‍🧑','Planning',visibility.planning),
      sideBtn('calendrier','📅','Calendrier',visibility.calendrier),
      sideBtn('carte','🗺️','Carte',visibility.carte),
      sideBtn('roadmap','🛣️','Roadmap',visibility.roadmap),
      sideBtn('gestion_ordi','🖥️','Gestion ordi',visibility.gestion_ordi),
      sideBtn('collegues','👥','Collègues',visibility.collegues),
      sideBtn('corbeille','🗑️','Corbeille',visibility.corbeille),

      // Titre de groupe masqué quand l'Admin a masqué tous ses onglets
      // (01/10/2026 : « Stats » s'affichait seul, sans bouton dessous).
      (visibility.dashboard||visibility.bingo)&&CE('div',{className:'sidebar-sep'}),
      (visibility.dashboard||visibility.bingo)&&CE('span',{className:'sidebar-group-label'},'Stats'),
      sideBtn('dashboard','📊','Dashboard',visibility.dashboard),
      sideBtn('bingo','🎯','Bingo',visibility.bingo),

      // Mes bilans (04/10/2026) : hors de Stats ; masquable par l'Admin.
      visibility.bilans&&CE('div',{className:'sidebar-sep'}),
      sideBtn('bilans','📝','Mes bilans',visibility.bilans),

      CE('div',{className:'sidebar-sep'}),
      CE('span',{className:'sidebar-group-label'},'Info'),
      CE('div',{style:{position:'relative'}},sideBtn('nouveautes','🆕','Nouveautés'),CE(PastilleNouveautes,{nb:nbNouveautes})),
      CE('div',{style:{position:'relative'}},sideBtn('signaler','💬','Contribuer'),CE(PastilleNouveautes,{nb:nbTickets,libelle:'réponse(s) à vos contributions'})),

      CE('div',{className:'sidebar-bottom'},
        CE(ChoixAnnees,{className:'sidebar-year',value:annee,onChange:setAnnee,title:'Années chargées'}),
        CE('button',{
          className:'sidebar-btn',
          title:darkMode?'Mode clair':'Mode sombre',
          onClick:()=>setDarkMode(d=>!d),
          style:{width:52,height:44,flexShrink:0}
        },
          CE('span',{className:'sidebar-btn-ico'},darkMode?'☀️':'🌙'),
          CE('span',{className:'sidebar-btn-lbl'},darkMode?'Mode clair':'Mode sombre')
        ),
        newEntries.length>0&&CE('button',{
          className:'sidebar-notif-btn',
          title:`${newEntries.length} nouveaux ateliers`,
          onClick:()=>{window._clocheIds=newEntries.map(e=>e._id);setNewEntries([]);noterDernierNVu(entries);setView('historique');try{document.dispatchEvent(new Event('ateliers:cloche'));}catch(_){}}
        }, CE('span',null,'🔔'), CE('span',null,newEntries.length)),
        CE('button',{
          className:'sidebar-accueil-btn', title:'Retour accueil',
          onClick:retourAccueil
        }, CE('span',null,'↩'), CE('span',{className:'sidebar-accueil-lbl'},'Accueil')),
        CE('button',{
          className:'sidebar-accueil-btn', title:'Déconnexion',
          onClick:handleLogout
        }, CE('span',null,'🚪'), CE('span',{className:'sidebar-accueil-lbl'},'Déconnexion'))
      )
    ),

    CE('div',{className:'app-content'},
      CE('div',{className:'app-topbar'},
        CE('span',{style:{fontSize:16},'aria-hidden':'true'},meta.ico),
        CE('span',{className:'app-topbar-title'},meta.label),
        meta.group&&CE('span',{className:'app-topbar-sub'},'— '+meta.group),
        CE('span',{className:'app-topbar-date','aria-label':'Date du jour'},'📅 '+dateLabel),
        CE('div',{className:'app-topbar-right'},
          !online&&CE('span',{className:'offline-badge'},'📡 Hors ligne'),
          !loading&&lastSync&&CE('span',{className:'topbar-sync-info',title:'Sync auto toutes les 5 min'},
            '🔄 ',lastSync.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})
          ),
          loading&&CE('span',{style:{fontSize:11,color:'#9ca3af',display:'flex',alignItems:'center',gap:4}},
            CE('span',{className:'spinner',style:{borderTopColor:'#1e3a8a',borderColor:'#e2e8f0'}}), 'Chargement…'),
          // Contrôles repris de la sidebar. En mobile (≤640px) la sidebar
          // devient la barre de navigation du bas et .sidebar-bottom y est
          // masqué (app.css) : l'année, le retour accueil et la déconnexion
          // n'étaient atteignables par aucun autre chemin. Ces trois-là ne
          // s'affichent qu'en mobile, via .topbar-mobile-only — le desktop
          // garde la sidebar strictement inchangée.
          CE(ChoixAnnees,{className:'topbar-mobile-only topbar-mobile-year',value:annee,onChange:setAnnee,title:'Années chargées'}),
          CE('button',{
            className:'topbar-mobile-only topbar-mobile-btn',
            onClick:retourAccueil,
            title:'Retour accueil',
            'aria-label':'Retour accueil'
          },'↩'),
          CE('button',{
            className:'topbar-mobile-only topbar-mobile-btn',
            onClick:handleLogout,
            title:'Déconnexion',
            'aria-label':'Déconnexion'
          },'🚪'),
          filtreConseiller&&CE('div',{style:{position:'relative'},onMouseDown:e=>e.stopPropagation()},
            CE('button',{
              className:'app-topbar-conseiller',
              style:{background:accentColor},
              onClick:()=>setShowPicker(p=>!p),
              title:'Changer de conseiller'
            },
              filtreConseiller,
              CE('span',{style:{fontSize:10,opacity:.75}},' ▾')
            ),
            showPicker&&CE('div',{className:'conseiller-picker'},
              conseillerActifs.map(c=>CE('div',{
                key:c,
                className:'conseiller-picker-item'+(c===filtreConseiller?' active':''),
                onClick:()=>handleChoixConseiller(c)
              },
                CE('span',{className:'conseiller-picker-dot',style:{background:conseillerColor(c)}}),
                c,
                c===filtreConseiller&&CE('span',{style:{marginLeft:'auto',fontSize:11,color:'#9ca3af'}},'✓')
              ))
            )
          )
        )
      ),

      CE('div',{className:'app-main neon-vue'},
        error&&CE('div',{className:'error-box'},CE('strong',null,'❌ Impossible de charger'),CE('span',null,error),CE('button',{className:'btn btn-primary',onClick:()=>loadData()},'🔄 Réessayer')),
        loading&&!error&&CE('div',null,
          CE(AttenteGAS,null),
          [1,2,3].map(i=>CE('div',{key:i,className:'skeleton skeleton-card'}))
        ),
        visibility.saisie&&CE(SaisiePersistante,{key:'saisie-session',active:!loading&&!error&&view==='saisie'},CE(VueSaisie,{controleSaisie,conseillerDefaut:(()=>{try{return sessionStorage.getItem('gs_conseiller')||'';}catch(_){return '';}})(),entries,onSaved:handleSaved,onNewEntry:e=>{setNewEntries(n=>[e,...n]);setSeenIds(s=>{const ns=new Set(s);ns.add(e._id);return ns;});},lists,editingId,onClearEdit:()=>setEditingId(null),prefillData,onClearPrefill:()=>setPrefillData(null),accentColor:conseillerColor(filtreConseiller||''),materielsMasques})),
        // viewRef sur le wrapper — capte les change events des selects internes
        !loading&&!error&&CE('div',{ref:viewRef,className:'view-anim',key:view+'_'+(filtreConseiller||'all')},
          view==='historique'&&visibility.historique&&CE(VueHistorique,{ouvertureRappel,onRappelOuvert:setOuvertureRappel,onOuvrirGestionOrdi:visibility.gestion_ordi?(d=>{setDateGestionOrdi(d||null);setView('gestion_ordi');}):null,entries,onEdit:handleEdit,onDelete:handleDelete,onRefresh:()=>loadData(),onDuplicate:handleDuplicate,initConseiller:filtreConseiller,onResetConseiller:()=>{},canDelete:true}),
          view==='agenda'&&visibility.agenda&&CE(VueAgendaSemaine,{onNouveau:visibility.saisie?handleNouveauLe:undefined,entries,onEdit:handleEdit,onDelete:handleDelete,onDuplicate:handleDuplicate,canDelete:true,initConseiller:filtreConseiller,accentColor}),
          view==='planning'&&visibility.planning&&CE(VuePlanning,{annees:annee,onCycle:visibility.saisie?handleCycleCreneaux:undefined,onNouveau:visibility.saisie?handleNouveauLe:undefined,conseillerFixe:(()=>{try{return sessionStorage.getItem('gs_conseiller')||'';}catch(_){return '';}})(),entries:entriesActivite,onEdit:handleEdit,onDelete:handleDelete,onDuplicate:handleDuplicate,canDelete:true,accentColor,conseillers:conseillerActifs}),
          view==='calendrier'&&visibility.calendrier&&CE(VueCalendrier,{onNouveau:visibility.saisie?handleNouveauLe:undefined,onImportICS:visibility.saisie?handleImportICS:undefined,entries,onEdit:handleEdit,onDelete:handleDelete,onRefresh:()=>loadData(),onDuplicate:handleDuplicate,initConseiller:filtreConseiller,onResetConseiller:()=>{},canDelete:true}),
          view==='dashboard'&&visibility.dashboard&&CE(VueDashboardTabs,{entries:entriesActivite,anneesChargees:annee,conseillers:conseillersActivite,sansBilans:true}),
          view==='bilans'&&visibility.bilans&&CE(VueMesBilans,{entries,anneesChargees:annee}),
          view==='carte'&&visibility.carte&&CE(VueCarte,{entries,active:view==='carte'}),
          view==='roadmap'&&visibility.roadmap&&CE(VueRoadmap,{entries:entriesActivite,annee:anneeReference(annee),conseillers:conseillersActivite}),
          view==='gestion_ordi'&&visibility.gestion_ordi&&CE(VueGestionOrdi,{key:'go_'+(dateGestionOrdi||''),dateInitiale:dateGestionOrdi,entries,onEdit:handleEdit,onDelete:handleDelete,onDuplicate:handleDuplicate,canDelete:true}),
          view==='collegues'&&visibility.collegues&&CE(VueCollegues,{entries}),
          view==='bingo'&&visibility.bingo&&CE(VueBingo,{entries}),
          view==='corbeille'&&visibility.corbeille&&CE(VueCorbeille,null),
          view==='nouveautes'&&CE(VueNouveautes,{onVu:marquerNouveautes}),
          view==='signaler'&&CE(VueTickets,{admin:false,onVu:marquerTickets,ongletCourant:ongletAvantSignaler.current,onglets:Object.keys(VIEW_META_F).filter(k=>k!=='signaler'&&k!=='nouveautes'&&(visibility[k]||k==='saisie')).map(k=>VIEW_META_F[k].label)})
        )
      )
    ),

    CE('div',{id:'toast',className:'toast',style:{opacity:0}})
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(CE(App));
