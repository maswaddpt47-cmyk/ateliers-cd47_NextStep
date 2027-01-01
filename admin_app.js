// Libellés du journal (25/11/2026, demande de l'utilisateur) : création et mise à jour d'atelier distinguées depuis ce jour ;
// « saveEntry », plus ancien, ne les distinguait pas.
const LIBELLES_JOURNAL={creerAtelier:'Création',majAtelier:'Mise à jour',saveEntry:'Enregistrement',delete:'Suppression'};
// ════════════════════════════════════════════════════════════
// Stocke le timestamp du dernier geste utilisateur.
// Vérifié à chaque reprise du focus + toutes les minutes.
// Sur expiration : déconnexion propre + toast informatif.
// ════════════════════════════════════════════════════════════
const SESSION_KEY        = lsKey('adm_last_activity');
const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 min

function touchSession(){
  localStorage.setItem(SESSION_KEY, String(Date.now()));
}
function isSessionExpired(){
  const last = parseInt(localStorage.getItem(SESSION_KEY) || '0', 10);
  return last > 0 && (Date.now() - last) > SESSION_TIMEOUT_MS;
}
function clearSession(){
  localStorage.removeItem(SESSION_KEY);
  window.onLogout&&window.onLogout();
}

// ════════════════════════════════════════════════════════════
// 3 échecs → blocage 5 min, countdown visible, reset auto.
// ════════════════════════════════════════════════════════════
function AdminLogin({onLogin,savedName,onResetProfil,conseillers:conseillersProp,indispo}){
  const MAX_FAILS=3, LOCK_MS=5*60*1000;

  const[pwd,setPwd]=React.useState('');
  const[err,setErr]=React.useState('');
  const[loading,setLoading]=React.useState(false);
  const[hint,setHint]=React.useState('');
  const[show,setShow]=React.useState(false);
  const[failCount,setFailCount]=React.useState(0);
  const[lockUntil,setLockUntil]=React.useState(0);
  const[countdown,setCountdown]=React.useState(0);
  const base=conseillersProp&&conseillersProp.length?conseillersProp:CONSEILLERS_DEFAULT;
  // Aucun nom présélectionné, même le dernier utilisé (demande de
  // l'utilisateur, 25/09/2026) : connexions sous un nom pris sans y penser.
  const[conseiller,setConseiller]=React.useState('');
  // Resync quand la liste arrive depuis App (fetch async)
  React.useEffect(()=>{
    if(!base.length)return;
    setConseiller(c=>base.includes(c)?c:'');
  },[base.join(',')]);

  // Rien n'est préchargé avant la connexion : getAll et getConfig exigent un
  // jeton (AG-011).

  // Tick du countdown
  React.useEffect(()=>{
    if(!lockUntil||lockUntil<=Date.now()) return;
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
  // Mot de passe à changer (AG-060, 13/11/2026) : le serveur refuse tout le reste tant qu'il n'est pas changé.
  const[aChanger,setAChanger]=React.useState(null);
  const[mdp1,setMdp1]=React.useState('');
  const[mdp2,setMdp2]=React.useState('');
  const[errMdp,setErrMdp]=React.useState('');
  async function enregistrerMdp(){
    if(!pwdPolicyOk(mdp1)){setErrMdp('❌ '+PWD_POLICY_MSG);return;}
    if(mdp1!==mdp2){setErrMdp('Les deux mots de passe ne correspondent pas.');return;}
    setLoading(true);setErrMdp('');
    try{
      const r2=await apiFetch('selfSetPassword',{password:mdp1,currentPwd:pwd,token:aChanger.token});
      if(r2&&r2.ok){touchSession();window.onLoginSuccess(conseiller,aChanger);onLogin(aChanger.role||'user',conseiller);}
      else if(r2&&r2.auth){setAChanger(null);setMdp1('');setMdp2('');setPwd('');setErr('Session expirée : reconnectez-vous.');}   // AG-060, Codex : retour à la connexion
      else setErrMdp((r2&&r2.error)||'Erreur serveur');
    }catch(e){setErrMdp('Erreur réseau : '+e.message);}
    finally{setLoading(false);}
  }


  async function handleSubmit(){
    if(!conseiller){setErr('Choisissez votre nom dans la liste.');return;}
    if(!pwd.trim()||isLocked) return;
    setLoading(true);setErr('');setHint('');
    const isMobile=/Android|iPhone|iPad/i.test(navigator.userAgent);
    const t1=setTimeout(()=>setHint('Connexion au serveur…'),2000);
    const t2=setTimeout(()=>setHint('Le serveur met plus de temps que d’habitude…'),6000);
    const t3=isMobile?setTimeout(()=>setHint('Réseau mobile détecté, patience…'),12000):null;
    try{
      // Pas de Promise.race ici : apiFetch a déjà son propre plafond + une
      // reprise (gasUnAppel). Un minuteur extérieur plus court abandonnait
      // avant que cette reprise interne aboutisse — l'appel continuait en
      // arrière-plan (rien ne l'annule), son résultat était jeté, le bouton
      // Connexion se réactivait, et un second clic empilait un deuxième
      // checkPassword EN CONCURRENCE avec le premier. Vu en production :
      // "checkPassword #1" et "#2" tournant au même moment, 404 en boucle,
      // jusqu'à ce que l'un des deux passe enfin. attendre apiFetch
      // directement garantit une seule tentative en vol à la fois.
      const res=await apiFetch('checkPassword',{conseiller,password:pwd,userAgent:navigator.userAgent,source:'admin.html'});
      if(res.ok){
        if((res.role||'user')!=='admin'&&(res.role||'user')!=='superviseur'){
          setErr('⛔ Accès refusé — réservé aux administrateurs.');
          setLoading(false);return;
        }
        setFailCount(0);setLockUntil(0);
        if(res.doit_changer){setAChanger(res);return;}   // AG-060 : choisir d'abord un mot de passe conforme
        touchSession();
        window.onLoginSuccess(conseiller, res);
        onLogin(res.role||'user',conseiller);
      }else if(/Admin non autorisé/.test(res.error||'')){
        // Interrupteur « accès Admin » coupé (mode API) : le mot de passe
        // était bon, ce n'est pas une tentative ratée.
        setErr('⛔ '+res.error+'.');
      }else{
        const nf=failCount+1;
        setFailCount(nf);
        if(nf>=MAX_FAILS){
          const until=Date.now()+LOCK_MS;
          setLockUntil(until);
          setErr('🔒 Trop de tentatives — accès bloqué 5 minutes.');
        }else{
          setErr(`Mot de passe incorrect (${nf}/${MAX_FAILS} tentative${nf>1?'s':''})`);
        }
      }
    }catch(e){setErr('Erreur réseau : '+e.message);}
    finally{setLoading(false);setHint('');clearTimeout(t1);clearTimeout(t2);if(t3)clearTimeout(t3);}
  }

  const mins=Math.floor(countdown/60), secs=String(countdown%60).padStart(2,'0');

  if(aChanger)return CE('div',{className:'login-wrap'},
    CE('div',{className:'login-card'},
      CE('h2',null,'🔑 Choisissez votre mot de passe'),
      CE('p',{style:{fontSize:13,color:'var(--text-2)',marginBottom:10,lineHeight:1.5}},'Votre mot de passe actuel ne respecte pas la règle. '+PWD_POLICY_MSG),
      CE('form',{autoComplete:'on',action:'#',onSubmit:e=>{e.preventDefault();enregistrerMdp();}},
        CE('input',{type:'text',name:'username',autoComplete:'username',value:conseiller,readOnly:true,tabIndex:-1,'aria-hidden':'true',style:{position:'absolute',left:'-9999px'}}),
        CE('input',{type:'password',name:'new-password',autoComplete:'new-password',placeholder:'Nouveau mot de passe',value:mdp1,onChange:e=>setMdp1(e.target.value),style:{width:'100%',padding:'10px 14px',border:'1px solid var(--border)',borderRadius:8,fontSize:14,outline:'none',boxSizing:'border-box',background:'var(--surface)',color:'var(--text)',marginBottom:10}}),
        CE('input',{type:'password',name:'new-password-2',autoComplete:'new-password',placeholder:'Confirmer le mot de passe',value:mdp2,onChange:e=>setMdp2(e.target.value),style:{width:'100%',padding:'10px 14px',border:'1px solid var(--border)',borderRadius:8,fontSize:14,outline:'none',boxSizing:'border-box',background:'var(--surface)',color:'var(--text)',marginBottom:10}}),
        errMdp&&CE('p',{style:{color:'#c53030',fontSize:13,marginBottom:8}},errMdp),
        CE('button',{type:'submit',disabled:loading||!mdp1||!mdp2,style:{width:'100%',padding:'11px',background:'#1e3a8a',color:'#fff',border:'none',borderRadius:8,fontSize:14,fontWeight:700,cursor:'pointer'}},loading?'Enregistrement…':'Enregistrer et continuer')
      )
    )
  );

  return CE('div',{className:'login-wrap'},
    CE('div',{className:'login-card'},
      CE('h2',null,'🔐 Accès Admin '+NOM_APPLI),
      indispo&&CE('div',{style:{background:'#fef9c3',color:'#92400e',border:'1px solid #fcd34d',borderRadius:8,padding:'10px 14px',fontSize:13,lineHeight:1.5,marginBottom:12}},'🔧 Service indisponible ou en maintenance : connexion impossible pour le moment. Réessaie plus tard.'),
      isLocked
        ? CE('div',{style:{textAlign:'center',padding:'28px 0'}},
            CE('div',{style:{fontSize:44,marginBottom:10}},'🔒'),
            CE('div',{style:{fontSize:15,fontWeight:700,color:'#c53030',marginBottom:6}},'Accès temporairement bloqué'),
            CE('div',{style:{fontSize:28,fontWeight:800,color:'#1a202c',fontVariantNumeric:'tabular-nums'}},mins+'m'+secs+'s'),
            CE('div',{style:{fontSize:12,color:'#9ca3af',marginTop:4}},'Trop de tentatives incorrectes')
          )
        : CE(React.Fragment,null,
            // Gestionnaire de mots de passe (MD-LIB règle 69, demande du 13/11/2026) : vrai formulaire, identifiant caché = nom choisi, champ nommé, bouton submit.
            CE('form',{autoComplete:'on',action:'#',onSubmit:e=>{e.preventDefault();handleSubmit();}},
            CE('input',{type:'text',name:'username',autoComplete:'username',value:conseiller,readOnly:true,tabIndex:-1,'aria-hidden':'true',style:{position:'absolute',left:'-9999px'}}),
            CE('div',{style:{marginBottom:10}},
              CE('label',{style:{fontSize:12,fontWeight:600,color:'var(--text-2)',display:'block',marginBottom:4}},'Conseiller'),
              CE('select',{value:conseiller,onChange:e=>setConseiller(e.target.value),style:{width:'100%',padding:'10px 14px',border:'1px solid var(--border)',borderRadius:8,fontSize:14,outline:'none',boxSizing:'border-box',background:'var(--surface)',color:'var(--text)'}},
                CE('option',{value:''},'— Choisir votre nom —'),
                base.map(c=>CE('option',{key:c,value:c},c))
              )
            ),
            CE('div',{style:{position:'relative',marginBottom:10}},
              CE('input',{
                type:show?'text':'password',name:'password',id:'mdp-connexion-admin',autoComplete:'current-password',placeholder:'Mot de passe',value:pwd,
                onChange:e=>setPwd(e.target.value),
                style:{width:'100%',padding:'10px 40px 10px 14px',border:'1px solid var(--border)',borderRadius:8,fontSize:14,outline:'none',boxSizing:'border-box',background:'var(--surface)',color:'var(--text)'}
              }),
              CE('button',{type:'button','aria-label':'Afficher ou masquer le mot de passe',onClick:()=>setShow(s=>!s),style:{position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',fontSize:16,color:'#718096',padding:0}},show?'🙈':'👁️')
            ),
            err&&CE('p',{style:{color:'#c53030',fontSize:13,marginBottom:8}},err),
            hint&&!err&&CE('p',{style:{color:'#718096',fontSize:12,marginBottom:8,display:'flex',alignItems:'center',gap:6}},CE('span',{className:'spinner',style:{width:12,height:12,borderWidth:2}}),hint),
            CE('button',{type:'submit',disabled:loading||!conseiller||!pwd.trim(),style:{width:'100%',padding:'11px',background:'#1e3a8a',color:'#fff',border:'none',borderRadius:8,fontSize:14,fontWeight:700,cursor:'pointer'}},loading?'Vérification…':'Connexion')),
            CE(LienMotDePasseOublie,{conseiller}),
            CE(MentionVersion),
            CE('div',{style:{marginTop:14}},CE(PenseeDuJour))
          )
    )
  );
}

var VIEW_META = {
  saisie:     { ico: '✏️',  label: 'Nouveau',        group: 'Action' },
  historique: { ico: '📋',  label: 'Historique',     group: 'Consulter' },
  agenda:     { ico: '🗓️', label: 'Agenda',          group: 'Consulter' },
  planning:   { ico: '🧑‍🤝‍🧑', label: 'Planning',        group: 'Consulter' },
  calendrier: { ico: '📅',  label: 'Calendrier',     group: 'Consulter' },
  carte:      { ico: '🗺️', label: 'Carte',          group: 'Consulter' },
  roadmap:    { ico: '🛣️', label: 'Roadmap',         group: 'Consulter' },
  dashboard:  { ico: '🚀',  label: 'Dashboard',      group: 'Analyser' },
  bingo:      { ico: '🎯',  label: 'Bingo',          group: 'Analyser' },
  anomalies:  { ico: '⚠️',  label: 'Anomalies',      group: 'Analyser' },
  nouveautes: { ico: '🆕',  label: 'Nouveautés',     group: 'Info' },
  gestion_ordi: { ico: '🖥️', label: 'Gestion ordi',  group: 'Analyser' },
  admin:      { ico: '⚙️', label: 'Admin',          group: 'Config' },
  logs:            { ico: '📜',  label: 'Logs',        group: 'Config' },
  logs_connexion:  { ico: '🔐',  label: 'Connexions',  group: 'Config' },
  corbeille:       { ico: '🗑️',  label: 'Corbeille',   group: 'Config' },
  sauvegardes:     { ico: '💾',  label: 'Sauvegardes', group: 'Config' },
  tickets:         { ico: '🎫',  label: 'Tickets',     group: 'Config' },
};

// ── App Admin ──────────────────────────────────────────────
function App(){
  const[auth,setAuth]           = React.useState(false);
  // Lien « mot de passe oublié » reçu par mail (?reinit=…).
  const[jetonReinit,setJetonReinit]= React.useState(()=>window.jetonReinitUrl());
  const[adminConseiller,setAdminConseiller]= React.useState(()=>localStorage.getItem(lsKey('adm_conseiller'))||'');
  const[view,setView]           = React.useState(()=>window.OLK_RECU?'planning':'historique');   // lien de rendez-vous Outlook reçu (AG-058)
  const controleSaisie=React.useRef(null);
  // Date d'ouverture de Gestion ordi depuis l'alerte d'une tuile (05/10/2026),
  // oubliée dès qu'on quitte l'onglet.
  const[dateGestionOrdi,setDateGestionOrdi]=React.useState(null);
  React.useEffect(()=>{if(view!=='gestion_ordi')setDateGestionOrdi(null);},[view]);
  const[nbNouveautes,marquerNouveautes]=useNouveautes();
  const[nbTickets]=useTicketsPastille(true);   // tickets « Nouveau » (AG-016)
  // Usage des onglets : compteur anonyme, envoyé en un lot (shared.js).
  React.useEffect(()=>{ if(auth&&window.compterOnglet) window.compterOnglet('admin',view); },[view,auth]);
  const[entries,setEntries]= React.useState([]);
  const[loading,setLoading]= React.useState(true);
  const[error,setError]    = React.useState(null);
  const[newEntries,setNewEntries]= React.useState([]);
  const[seenIds,setSeenIds]= React.useState(new Set());
  const[showListes,setShowListes]= React.useState(false);
  const[editingId,setEditingId]  = React.useState(null);
  const[prefillData,setPrefillData]= React.useState(null);
  const[annee,setAnnee]    = React.useState(()=>anneesParDefaut()); // selon le mois (01/01/2027, utils.js)
  const[lists,setLists]    = React.useState({
    statuts:[...STATUTS_DEFAULT],conseillers:[...CONSEILLERS_DEFAULT],
    publics:[...PUBLICS_DEFAULT],materiels:[...MATERIELS_DEFAULT],structures:[]
  });
  // Superviseurs : ils pilotent, ils n'animent pas — hors des vues d'activité des conums (demande de l'utilisateur, 08/12/2026).
  const[superviseurs,setSuperviseurs]=React.useState([]);
  const conseillersActivite=React.useMemo(()=>(lists.conseillers||[]).filter(c=>!superviseurs.includes(c)),[lists.conseillers,superviseurs]);
  // Les ateliers d'un superviseur sont écartés des vues d'activité (Roadmap, Planning, Dashboard) : décision AG-079 du 08/12/2026, retest du 09/12.
  const entriesActivite=React.useMemo(()=>superviseurs.length?entries.filter(e=>!superviseurs.includes(e.conseiller)):entries,[entries,superviseurs]);
  // Chargé avant l'auth pour alimenter le dropdown de login
  const[loginConseillers,setLoginConseillers]=React.useState(CONSEILLERS_DEFAULT);
  const[apiIndispo,setApiIndispo]=React.useState(false); // getComptes injoignable (API coupée : erreur réseau côté navigateur, sans code HTTP)
  // Dropdown construit sur getComptes seul : la feuille Comptes porte déjà le
  // nom, le rôle et l'état actif de chacun. Le getAll qui servait à récupérer
  // lists.conseillers coûtait ~20 s pour la même information.
  React.useEffect(()=>{
    apiFetch('getComptes').catch(()=>{ setApiIndispo(true); return null; }).then(res=>{
      const comptes=res?.ok&&res.comptes?res.comptes:[];
      if(comptes.length===0)return; // on garde CONSEILLERS_DEFAULT
      // Labo : l'API filtre déjà (source=admin → interrupteurs activés seuls)
      // et ne rend ni rôle ni état sans connexion.
      // Connecté en admin (bouton « Changer »), l'API rend TOUS les comptes
      // avec leur interrupteur, pour l'onglet Listes : écarter ici les
      // « sans Admin », sinon la liste de connexion les propose (26/09/2026).
      const eligibles=comptes
        .filter(c=>c.actif!=='NON')
        .map(c=>c.conseiller)
        .filter(Boolean);
      setLoginConseillers(eligibles.length>0?eligibles:CONSEILLERS_DEFAULT);
    });
  },[]);
  const[emails,setEmails]  = React.useState({});
  const[materielsMasques,setMaterielsMasques] = React.useState([]);
  const[lastSync,setLastSync]= React.useState(null);
  const[syncing,setSyncing]= React.useState(false);
  const[logFilter,setLogFilter]= React.useState('all');
  const[pinned,setPinned]= React.useState(()=>localStorage.getItem(lsKey('adm_sidebar_pinned'))==='1'); // épingle sidebar
  const[darkMode,setDarkMode]=React.useState(()=>localStorage.getItem(lsKey('adm_dark'))==='1');
  React.useEffect(()=>{
    document.documentElement.setAttribute('data-theme',darkMode?'dark':'light');
    localStorage.setItem(lsKey('adm_dark'),darkMode?'1':'0');
  },[darkMode]);
  const LOGS_PURGE_MS=30*24*60*60*1000;
  const LOGS_MAX=200;

// ⚠️ Les deux applis (NextStep et NEWGEN) sont servies depuis la MÊME origine
// GitHub Pages — maswaddpt47-cmyk.github.io — et localStorage est cloisonné
// par origine, pas par chemin. Une clé identique des deux côtés les fait donc
// écrire l'une sur l'autre. Constaté le 21/09/2026 : « Tout effacer » depuis
// un journal faisait remonter les lignes de l'autre appli, et les deux
// journaux n'en formaient qu'un seul. La pastille NEXTSTEP/NEWGEN ne pouvait
// pas le révéler — elle nomme l'appli qui AFFICHE la liste, pas celle qui a
// émis l'appel, d'où des mesures attribuées au mauvais projet.
// Les préférences (adm_conseiller, adm_dark, f_annee, sidebar…) restent
// partagées à ce jour : même cause, chantier séparé.
const LOGS_KEY = lsKey('adm_logs');
  // ── Journal des opérations, partagé entre onglets ─────────────────────────
  // LOGS_KEY est commun à tous les onglets Admin du même
  // navigateur. La version précédente y recopiait son seul état React en
  // mémoire : deux onglets ouverts, et le dernier à journaliser effaçait les
  // lignes écrites par l'autre. Le journal étant l'outil qui sert à mesurer
  // les appels GAS, des lignes manquantes faussent le diagnostic lui-même.
  //
  // On relit donc le stockage à froid avant chaque écriture, et on fusionne.
  // Chaque entrée porte un id : c'est lui qui permet de dédupliquer sans se
  // fier à l'horodatage, deux lignes pouvant tomber sur la même milliseconde.
  function logId(){ return Date.now()+'_'+Math.random().toString(36).slice(2,8); }

  function lireLogsStockes(){
    try{
      const raw=JSON.parse(localStorage.getItem(LOGS_KEY)||'[]');
      return Array.isArray(raw)?raw:[];
    }catch{ return []; }
  }

  // liste = l'état React courant, éventuellement précédé de la nouvelle
  // entrée. On y ajoute ce que les autres onglets ont écrit entre-temps, on
  // déduplique, on purge au-delà de 30 jours, on plafonne, on réécrit.
  // Le repli ts+'|'+msg couvre les entrées écrites avant l'ajout des id.
  function ecrireLogs(liste){
    const cutoff=Date.now()-LOGS_PURGE_MS;
    const vus=new Set();
    const fusion=[...liste, ...lireLogsStockes()]
      .filter(e=>e&&(!e.ts||e.ts>=cutoff))
      .filter(e=>{
        const cle=e.id||((e.ts||0)+'|'+e.msg);
        if(vus.has(cle)) return false;
        vus.add(cle);
        return true;
      })
      .sort((a,b)=>(b.ts||0)-(a.ts||0))
      .slice(0,LOGS_MAX);
    try{ localStorage.setItem(LOGS_KEY,JSON.stringify(fusion)); }catch{}
    return fusion;
  }

  const[logs,setLogs]=React.useState(()=>{
    const cutoff=Date.now()-LOGS_PURGE_MS;
    return lireLogsStockes().filter(e=>!e.ts||e.ts>=cutoff);
  });
  function addLog(msg,type='info'){
    const entry={id:logId(),msg,type,t:new Date().toLocaleTimeString('fr-FR'),ts:Date.now()};
    setLogs(l=>ecrireLogs([entry,...l]));
  }
  // « Tout effacer » vide réellement le stockage partagé. Limite assumée : un
  // autre onglet gardant ses lignes en mémoire les réécrira à sa prochaine
  // journalisation. Le rafraîchir repart d'un journal vide.
  function clearLogs(){setLogs([]);try{localStorage.removeItem(LOGS_KEY);}catch{}}
  function purgeLogs(){ setLogs(l=>ecrireLogs(l)); }

  // ── Session expirante ──────────────────────────────
  // Déconnexion automatique après 30 min d'inactivité.
  // touchSession() appelé sur chaque interaction clavier/souris.
  function doSessionExpire(){
    clearSession();
    setAuth(false);
    showToast('⏱️ Session expirée — reconnecte-toi.',false);
    addLog('Session expirée (30 min inactivité)','info');
  }
  function handleLogout(){
    const saisie=controleSaisie.current;
    if(saisie&&!saisie.confirmerSortie(saisie.modifiee?'Se déconnecter et abandonner la saisie en cours ?':undefined))return;
    if(!saisie?.modifiee&&!window.confirm('Se déconnecter ?'))return;
    clearSession();
    setAuth(false);
  }
  // Jeton refusé par l'API (expiré, rôle changé) : retour à la connexion.
  React.useEffect(()=>{
    const f=()=>{ window.authToken.clear(); clearSession(); setAuth(false); setError(null); };
    window.addEventListener('ateliers:auth-expiree',f);
    return()=>window.removeEventListener('ateliers:auth-expiree',f);
  },[]);
  React.useEffect(()=>{
    if(!auth) return;
    touchSession();
    // Vérification toutes les 60s
    const interval = setInterval(()=>{
      if(isSessionExpired()) doSessionExpire();
    }, 60*1000);
    // Vérification au retour sur l'onglet
    function onFocus(){ if(isSessionExpired()) doSessionExpire(); else touchSession(); }
    window.addEventListener('focus', onFocus);
    // Touch sur toute interaction utilisateur
    function onActivity(){ touchSession(); }
    window.addEventListener('keydown', onActivity, {passive:true});
    window.addEventListener('mousedown', onActivity, {passive:true});
    window.addEventListener('touchstart', onActivity, {passive:true});
    return ()=>{
      clearInterval(interval);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('keydown', onActivity);
      window.removeEventListener('mousedown', onActivity);
      window.removeEventListener('touchstart', onActivity);
    };
  },[auth]);

  // useCache=true : accepte le résultat du prefetch du login (chargement
  // initial). Sinon on force un appel réseau — après une écriture, un refresh
  // manuel ou la synchro auto, les données doivent être fraîches.
  async function loadData(attempt=1, silent=false, useCache=false){
    setSyncing(true);
    if(!silent) setLoading(true);
    setError(null);
    try{
      // fetchAll porte seul les tentatives (3 essais échelonnés, budget borné).
      // Une échelle de retry supplémentaire ici multipliait les appels : 3 × 3
      // = jusqu'à 9 appels réseau et plus de 2 minutes d'attente.
      const data=await fetchAll(annee,{source:'admin',force:!useCache});
      const incoming=data.entries||[];
      setEntries(incoming);
      if(data.lists){
        const l=data.lists;
        const nl={statuts:Array.isArray(l.statuts)?l.statuts:[...STATUTS_DEFAULT],conseillers:Array.isArray(l.conseillers)?l.conseillers:[...CONSEILLERS_DEFAULT],publics:Array.isArray(l.publics)?l.publics:[...PUBLICS_DEFAULT],materiels:Array.isArray(l.materiels)?l.materiels:[...MATERIELS_DEFAULT],structures:Array.isArray(l.structures)?l.structures:[]};
        if(Array.isArray(data.superviseurs))setSuperviseurs(data.superviseurs);setLists(nl);STATUTS=[...nl.statuts];CONSEILLERS=[...nl.conseillers];PUBLICS=[...nl.publics];MATERIELS=[...nl.materiels];STRUCTURES=[...nl.structures];
        addLog('Listes synchronisées','ok');
      }
      if(data.conseiller_colors){applyColors(data.conseiller_colors);}
      if(data.emails){setEmails(data.emails);addLog('Emails chargés','ok');}
      // L'API rend la forme NEWGEN (materielsCaches), pas materiels_masques.
      if(Array.isArray(data.materielsCaches)){setMaterielsMasques(data.materielsCaches);MATERIELS_CACHES=data.materielsCaches;}
      // Vacances scolaires de Bordeaux (AG-057) : utilisées par la saisie et les Anomalies.
      if(data.vacances)window.VACANCES_SCOLAIRES=data.vacances;
      if(data.stockOrdinateurs){STOCK_ORDINATEURS=parseInt(data.stockOrdinateurs)||STOCK_ORDINATEURS;}
      addLog(`${incoming.length} ateliers chargés (${annee})`,'ok');
      setLastSync(new Date());
      setSeenIds(prev=>{if(prev.size===0){const nv=nouveauxAuChargement(incoming);setNewEntries(nv);return new Set(incoming.map(e=>e._id));}const nouvs=incoming.filter(e=>!prev.has(e._id));if(nouvs.length>0)setNewEntries(n=>[...nouvs,...n]);return new Set(incoming.map(e=>e._id));});
      setLoading(false);setSyncing(false);
    }catch(err){
      // fetchAll a déjà épuisé ses tentatives : on affiche, sans relancer.
      setError('Impossible de charger : '+err.message);
      addLog('Erreur : '+err.message,'err');
      setLoading(false);setSyncing(false);
    }
  }

  // Chaque appel GAS atterrit dans l'onglet Logs avec sa durée et son numéro de
  // tentative : on lit où passe le temps sans ouvrir les DevTools.
  React.useEffect(()=>{
    window.gasLogHook=e=>addLog(
      `API ${e.action} #${e.attempt} — ${e.issue} en ${(e.ms/1000).toFixed(1)} s`
        + (e.file>=100 ? ` (file ${(e.file/1000).toFixed(1)} s)` : ''),
      // 'annulé' n'est ni une réussite ni un échec : l'appel a été arrêté
      // parce que son jumeau avait répondu. Le peindre en rouge ferait croire
      // à une panne.
      e.issue==='ok' ? 'ok' : (e.issue.indexOf('annulé')===0 ? 'info' : 'err')
    );
    return()=>{window.gasLogHook=null;};
  },[]);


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
    noterAnneeBase(entry.date);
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
  React.useEffect(()=>{loadCommunes47().catch(()=>{});},[]);
  // Attendre l'authentification avant de charger : sur l'écran de login, ces
  // hooks tournaient déjà (ils sont déclarés avant le `if(!auth) return`), donc
  // loadData enchaînait ses 3 tentatives en concurrence avec le préchauffage et
  // le chargement du dropdown. Ses 3 timeouts expiraient avant que le mot de
  // passe soit saisi, et l'erreur restée en state s'affichait sur l'onglet
  // Historique juste après une connexion pourtant réussie.
  React.useEffect(()=>{
    if(!auth) return;
    if(isFirstLoad.current){isFirstLoad.current=false;loadData(1,false,true);}
    else{setSeenIds(new Set());loadData();}
  },[annee,auth]);
  // Une erreur affichée signifie que la lecture précédente n'a pas abouti —
  // très probablement parce que la livraison Apps Script traverse une de ses
  // fenêtres de panne. Relancer dedans toutes les 10 min ne fait qu'ajouter
  // des appels morts pendant que l'utilisateur a déjà le bouton Réessayer
  // sous les yeux. Lu via une ref : la fonction passée à setInterval est
  // créée une fois et ne verrait jamais la valeur à jour de `error`.
  const errorRef = React.useRef(null);
  React.useEffect(()=>{ errorRef.current = error; },[error]);

  // Synchro de fond : 10 min au lieu de 5, et suspendue quand l'onglet n'est
  // pas visible. Un onglet Admin laissé ouvert en arrière-plan toute la
  // journée envoyait un getAll complet toutes les 5 minutes, en concurrence
  // avec les enregistrements des conseillers.
  React.useEffect(()=>{
    if(!auth) return;
    const id=setInterval(()=>{
      if(document.hidden) return;
      if(errorRef.current) return;
      loadData(1,true);
    },10*60*1000);
    return()=>clearInterval(id);
  },[annee,auth]);
  async function handleDelete(id){
    try{const res=await apiFetch('delete',{_id:id});if(!suppressionAboutie(res))throw new Error(res.error);showToast('✅ Atelier supprimé');addLog('Suppression '+id,'ok');retirerEntreeLocale(id);}
    catch(err){showToast('❌ '+err.message,false);}
  }

  function handleEdit(id){if(controleSaisie.current&&!controleSaisie.current.demanderRemplacement())return;setEditingId(id);setPrefillData(null);setView('saisie');}
  // Calendrier / Agenda (08/10/2026) : clic sur une case, import ICS.
  function handleNouveauLe(date,conseiller,demi){if(controleSaisie.current&&!controleSaisie.current.demanderRemplacement())return;setEditingId(null);setPrefillData({_creneau:date,_conseiller:conseiller||'',_demi:demi||''});setView('saisie');}
  function handleCycleCreneaux(liste,conseiller){if(controleSaisie.current&&!controleSaisie.current.demanderRemplacement())return;setEditingId(null);setPrefillData({_cycle:liste,_conseiller:conseiller||''});setView('saisie');}
  function handleImportICS(){if(controleSaisie.current&&!controleSaisie.current.demanderRemplacement())return;setEditingId(null);setPrefillData({_importICS:true});setView('saisie');}
  function handleSaved(){setView('historique');}

  function handleDuplicate(entry){
    if(controleSaisie.current&&!controleSaisie.current.demanderRemplacement())return;
    const{_id,_n,date,horaire,ampm,inscrits,presents,remarques,...rest}=entry;
    setPrefillData({...rest});setEditingId(null);setView('saisie');
  }

  function handleSaveLists(newLists){
    setLists(newLists);STATUTS=[...newLists.statuts];CONSEILLERS=[...newLists.conseillers];PUBLICS=[...newLists.publics];MATERIELS=[...newLists.materiels];STRUCTURES=[...(newLists.structures||[])];
  }

  function handleSaveEmails(newEmails){
    setEmails(newEmails);
  }
  const STATUS_PALETTE={'Planifié':'#9683EC','Réalisé':'#70AD47','Annulé':'#FF5050','Non réalisé':'#FFC000','Reporté':'#ED7D31'};
  const statusCounts=React.useMemo(()=>{
    const c={};
    entries.forEach(e=>{const s=e.statut||'?';c[s]=(c[s]||0)+1;});
    return Object.entries(STATUS_PALETTE).filter(([s])=>c[s]>0).map(([s,color])=>({s,v:c[s],color}));
  },[entries]);

  const[role,setRole]=React.useState('');
  // Arrivée depuis la page de connexion unique (AG-079) : la session ouverte dans l'onglet est reprise, mais le droit
  // Admin est confirmé par l'API (getComptes rend le rôle des comptes aux seuls accès Admin) avant d'afficher quoi que ce soit.
  const[arrivee,setArrivee]=React.useState(()=>{try{return sessionStorage.getItem('gs_vers_admin')==='1'&&!!window.authToken.get();}catch(_){return false;}});
  React.useEffect(()=>{
    if(!arrivee)return;
    try{sessionStorage.removeItem('gs_vers_admin');}catch(_){}
    let annule=false;
    const nom=sessionStorage.getItem('gs_moi')||'',r=window.authToken.getRole();
    const refus=()=>{if(annule)return;window.authToken.clear();setArrivee(false);};
    apiFetch('getComptes',{source:'admin'}).then(res=>{
      if(annule)return;
      const ok=res&&res.ok&&Array.isArray(res.comptes)&&res.comptes.some(c=>c&&c.role)&&(r==='admin'||r==='superviseur');
      if(!ok){refus();return;}
      touchSession();setAuth(true);setRole(r);
      const key=r==='superviseur'?'admin':nom;
      if(nom){localStorage.setItem(lsKey('adm_conseiller'),key);setAdminConseiller(key);}
      setArrivee(false);
    }).catch(refus);
    return()=>{annule=true;};
  },[]);
  const veilleKo=etatVeille(useVeille(auth&&role==='admin'))===false;
  if(arrivee)return CE('div',{className:'login-wrap'},CE('div',{className:'login-card'},CE(AttenteGAS,{titre:'Ouverture de l\'Admin…'})));
  if(jetonReinit)return CE('div',{className:'login-wrap'},CE('div',{className:'login-card'},CE(VueReinitMotDePasse,{jeton:jetonReinit,onFini:()=>setJetonReinit(null)})));
  if(!auth)return CE(AdminLogin,{onLogin:(r,nom)=>{setAuth(true);setRole(r||'user');const key=r==='superviseur'?'admin':nom;if(nom){localStorage.setItem(lsKey('adm_conseiller'),key);setAdminConseiller(key);}},savedName:adminConseiller,onResetProfil:()=>{localStorage.removeItem(lsKey('adm_conseiller'));setAdminConseiller('');},conseillers:loginConseillers,indispo:apiIndispo})

  if(!adminConseiller)return CE('div',{className:'login-wrap'},
    CE('div',{className:'login-card'},
      CE('h2',null,'👤 Qui êtes-vous ?'),
      loading
        ? CE(AttenteGAS,null)
        : CE(React.Fragment,null,
            CE('p',{style:{fontSize:13,color:'#718096',margin:'8px 0 20px'}},'Pour personnaliser votre interface'),
            (lists.conseillers||CONSEILLERS_DEFAULT).map(c=>
              CE('button',{key:c,onClick:()=>{localStorage.setItem(lsKey('adm_conseiller'),c);setAdminConseiller(c);},
                style:{display:'block',width:'100%',marginBottom:10,padding:'11px 16px',border:`2px solid ${conseillerColor(c)}22`,borderRadius:10,background:`${conseillerColor(c)}11`,color:conseillerColor(c),fontSize:14,fontWeight:700,cursor:'pointer',textAlign:'left',transition:'all .15s'}},
                CE('span',{style:{display:'inline-block',width:10,height:10,borderRadius:'50%',background:conseillerColor(c),marginRight:8}}),c)
            ),
            CE('button',{onClick:()=>{localStorage.setItem(lsKey('adm_conseiller'),'admin');setAdminConseiller('admin');},style:{display:'block',width:'100%',padding:'11px 16px',border:'2px solid #e2e8f0',borderRadius:10,background:'#f8fafc',color:'#718096',fontSize:13,cursor:'pointer',marginTop:4}},'Continuer sans personnalisation')
          )
    )
  );

  const allerVue=v=>{setView(v);if(v==='saisie')controleSaisie.current?.proposerNouveau?.();};
  const sideBtn=(v,ico,lbl,extraClass)=>CE('button',{
    key:v,
    className:'sidebar-btn'+(view===v?' active':'')+(extraClass?' '+extraClass:''),
    title:lbl,
    onClick:()=>allerVue(v)
  },
    CE('span',{className:'sidebar-btn-ico'},ico),
    CE('span',{className:'sidebar-btn-lbl'},lbl)
  );

  const accentColor = conseillerColor(adminConseiller)||NAV_DEFAULT_COLOR;
  const meta = VIEW_META[view]||{ico:'📄',label:view,group:''};

  return CE('div',{className:'app-shell'},

    CE('aside',{className:'sidebar'+(pinned?' sidebar--pinned':''),style:{background:accentColor}},

      CE('button',{
        className:'sidebar-pin-btn'+(pinned?' pinned':''),
        title:pinned?'Désépingler le menu':'Épingler le menu',
        onClick:()=>setPinned(p=>{const n=!p;localStorage.setItem(lsKey('adm_sidebar_pinned'),n?'1':'0');return n;})
      },pinned?'📌':'📍'),

      CE('div',{className:'sidebar-logo'},'🖥️'),
      CE('span',{className:'sidebar-count'},entries.length),
      CE('span',{className:'sidebar-admin-badge'},'ADMIN'),

      // Groupe : Action
      CE('div',{className:'sidebar-sep'}),
      CE('span',{className:'sidebar-group-label'},'Action'),
      sideBtn('saisie','✏️','Nouveau'),

      // Groupe : Voir
      CE('div',{className:'sidebar-sep'}),
      CE('span',{className:'sidebar-group-label'},'Voir'),
      sideBtn('historique','📋','Historique'),
      sideBtn('agenda','🗓️','Agenda'),
      sideBtn('planning','🧑‍🤝‍🧑','Planning'),
      sideBtn('calendrier','📅','Calendrier'),
      sideBtn('carte','🗺️','Carte'),
      sideBtn('roadmap','🛣️','Roadmap'),

      // Groupe : Stats
      CE('div',{className:'sidebar-sep'}),
      CE('span',{className:'sidebar-group-label'},'Analyser'),
      sideBtn('dashboard','📊','Dashboard'),
      sideBtn('bingo','🎯','Bingo'),
      sideBtn('anomalies','⚠️','Anomalies'),
      sideBtn('gestion_ordi','🖥️','Gestion ordi'),

      // Groupe : Config — Listes ICI (remonté v9.3b)
      CE('div',{className:'sidebar-sep'}),
      CE('span',{className:'sidebar-group-label'},'Config'),
      role==='admin'&&CE('button',{
        className:'sidebar-btn sidebar-btn-listes',
        title:'Gérer les listes déroulantes',
        onClick:()=>setShowListes(true)
      },
        CE('span',{className:'sidebar-btn-ico'},'📋'),
        CE('span',{className:'sidebar-btn-lbl'},'Listes')
      ),
      sideBtn('logs','📜','Logs'),
      CE('div',{style:{position:'relative'}},sideBtn('nouveautes','🆕','Nouveautés'),CE(PastilleNouveautes,{nb:nbNouveautes})),
      role==='admin'&&sideBtn('admin','⚙️','Admin'),
      role==='admin'&&sideBtn('logs_connexion','🔐','Connexions'),
      (role==='admin'||role==='superviseur')&&sideBtn('corbeille','🗑️','Corbeille'),
      role==='admin'&&CE('div',{style:{position:'relative'}},sideBtn('sauvegardes','💾','Sauvegardes'),veilleKo&&CE(PastilleAlerte,{titre:'Surveillance du serveur interrompue'})),
      (role==='admin'||role==='superviseur')&&CE('div',{style:{position:'relative'}},sideBtn('tickets','🎫','Tickets'),CE(PastilleNouveautes,{nb:nbTickets,libelle:'nouveau(x) ticket(s)'})),

      // Bas : sélecteur année + notifs
      CE('div',{className:'sidebar-bottom'},
        CE('span',{title:window.VERSION_APPLI,style:{fontSize:10,fontWeight:700,color:'rgba(255,255,255,.55)',letterSpacing:'.04em'}},'v2'),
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
        role==='admin'&&CE('div',{title:'Diagnostic de la cloche « nouveaux ateliers » (temporaire)',style:{fontSize:9,lineHeight:1.3,color:'rgba(255,255,255,.65)',padding:'2px 4px',textAlign:'center',wordBreak:'break-word'}},diagCloche()),
        newEntries.length>0&&CE('button',{
          className:'sidebar-notif-btn',
          title:`${newEntries.length} nouveaux ateliers`,
          onClick:()=>{window._clocheIds=newEntries.map(e=>e._id);setNewEntries([]);noterDernierNVu(entries);setView('historique');try{document.dispatchEvent(new Event('ateliers:cloche'));}catch(_){}}
        },
          CE('span',null,'🔔'),
          CE('span',null,newEntries.length)
        )
      )
    ),

    CE('div',{className:'app-content'+(pinned?' app-content--pinned':'')},

      CE('div',{className:'app-topbar'},
        CE('span',{className:'topbar-onglet',style:{fontSize:16}},meta.ico),
        CE('span',{className:'app-topbar-title'},meta.label),
        meta.group&&CE('span',{className:'app-topbar-sub'},'— '+meta.group),
        CE('div',{className:'app-topbar-right'},
          syncing&&!loading&&CE('span',{className:'topbar-syncing',title:'Synchronisation en cours'},'🔄 Sync'),
          lastSync&&!syncing&&CE('span',{
            className:'topbar-sync-info',
            title:'Sync auto toutes les 5 min'
          },'🔄 '+lastSync.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})),
          adminConseiller&&adminConseiller!=='admin'&&CE('span',{
            className:'app-topbar-conseiller',
            style:{background:accentColor}
          },adminConseiller),
          CE('button',{
            onClick:()=>{if(controleSaisie.current&&!controleSaisie.current.confirmerSortie())return;localStorage.removeItem(lsKey('adm_conseiller'));setAdminConseiller('');},
            title:'Changer d\'identité',
            style:{background:'none',border:'1px solid #e2e8f0',borderRadius:6,padding:'3px 8px',fontSize:11,color:'#718096',cursor:'pointer'}
          },'👤',CE('span',{className:'topbar-lbl'},' Changer')),
          CE('a',{href:'index.html',title:'Ouvrir mon espace conseiller (Index), sans nouvelle connexion',style:{background:'none',border:'1px solid #e2e8f0',borderRadius:6,padding:'3px 8px',fontSize:11,color:'#718096',cursor:'pointer',textDecoration:'none'}},'🏠',CE('span',{className:'topbar-lbl'},' Espace conseiller')),
          CE('button',{
            onClick:handleLogout,
            title:'Déconnexion',
            style:{background:'none',border:'1px solid #e2e8f0',borderRadius:6,padding:'3px 8px',fontSize:11,color:'#718096',cursor:'pointer'}
          },'🚪',CE('span',{className:'topbar-lbl'},' Déconnexion'))
        )
      ),

      CE('div',{className:'app-main neon-vue'},
        loading&&CE(AttenteGAS,{titre:'Chargement des ateliers'}),
        error&&CE('div',{className:'error-box'},CE('strong',null,'❌ Impossible de charger'),CE('span',null,error),CE('button',{className:'btn btn-primary',onClick:()=>loadData()},'🔄 Réessayer')),
        CE(SaisiePersistante,{key:'saisie-session',active:!loading&&!error&&view==='saisie'},CE(VueSaisie,{controleSaisie,entries,onSaved:handleSaved,onNewEntry:e=>{setNewEntries(n=>[e,...n]);setSeenIds(s=>{const ns=new Set(s);ns.add(e._id);return ns;});},lists,editingId,onClearEdit:()=>setEditingId(null),prefillData,onClearPrefill:()=>setPrefillData(null),accentColor:conseillerColor(adminConseiller),materielsMasques})),
        !loading&&!error&&CE('div',{key:view,className:'view-anim'},
          view==='historique'&&CE(VueHistorique,{key:'hist_'+adminConseiller,onOuvrirGestionOrdi:d=>{setDateGestionOrdi(d||null);setView('gestion_ordi');},entries,onEdit:handleEdit,onDelete:handleDelete,onRefresh:()=>loadData(),onDuplicate:handleDuplicate,canDelete:true,initConseiller:adminConseiller&&adminConseiller!=='admin'?adminConseiller:null,onResetConseiller:()=>{},onChangeConseiller:(c)=>{const nom=c==='Tous'?'admin':c;localStorage.setItem(lsKey('adm_conseiller'),nom);setAdminConseiller(nom);}}),
          view==='agenda'&&CE(VueAgendaSemaine,{onNouveau:handleNouveauLe,key:'agenda_'+adminConseiller,entries,onEdit:handleEdit,onDelete:handleDelete,onDuplicate:handleDuplicate,canDelete:true,initConseiller:adminConseiller&&adminConseiller!=='admin'?adminConseiller:null,accentColor}),
          view==='planning'&&CE(VuePlanning,{annees:annee,onCycle:handleCycleCreneaux,onNouveau:handleNouveauLe,entries:entriesActivite,onEdit:handleEdit,onDelete:handleDelete,onDuplicate:handleDuplicate,canDelete:true,accentColor,conseillers:conseillersActivite}),
          view==='calendrier'&&CE(VueCalendrier,{onNouveau:handleNouveauLe,onImportICS:handleImportICS,key:'cal_'+adminConseiller,entries,onEdit:handleEdit,onDelete:handleDelete,onRefresh:()=>loadData(),onDuplicate:handleDuplicate,canDelete:true,initConseiller:adminConseiller&&adminConseiller!=='admin'?adminConseiller:null,onResetConseiller:()=>{},onChangeConseiller:(c)=>{const nom=c==='Tous'?'admin':c;localStorage.setItem(lsKey('adm_conseiller'),nom);setAdminConseiller(nom);}}),
          view==='dashboard'&&CE(VueDashboardTabs,{entries:entriesActivite,anneesChargees:annee,conseillers:conseillersActivite}),
          view==='carte'&&CE(VueCarte,{entries,active:view==='carte'}),
          view==='roadmap'&&CE(VueRoadmap,{entries:entriesActivite,annee:anneeReference(annee),conseillers:conseillersActivite}),
          view==='bingo'&&CE(VueBingo,{entries}),
          view==='nouveautes'&&CE(VueNouveautes,{onVu:marquerNouveautes}),
          view==='anomalies'&&CE(VueAnomalies,{entries,onEdit:handleEdit,communes:window.COMMUNES_47_CACHE||[],apiFetch,showToast,addLog}),
          view==='gestion_ordi'&&CE(VueGestionOrdi,{key:'go_'+(dateGestionOrdi||''),dateInitiale:dateGestionOrdi,entries,onEdit:handleEdit,onDelete:handleDelete,onDuplicate:handleDuplicate,canDelete:true}),

          view==='admin'&&role==='admin'&&CE(VueAdmin,{entries,onRefresh:()=>loadData(),addLog,conseillersList:lists.conseillers,onSaveColors:(c)=>{applyColors(c);},annee:anneeReference(annee),adminConseiller}),
          view==='logs_connexion'&&role==='admin'&&CE(VueConnexions,null),
          view==='corbeille'&&(role==='admin'||role==='superviseur')&&CE(VueCorbeille,{peutPurger:role==='admin'}),
          view==='sauvegardes'&&role==='admin'&&CE(VueSauvegardes,null),
          view==='tickets'&&(role==='admin'||role==='superviseur')&&CE(VueTickets,{admin:true,onglets:Object.values(VIEW_META).map(m=>m.label)}),
          view==='logs'&&CE('div',{className:'card'},
            CE('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:14,flexWrap:'wrap',gap:8}},
              CE('h2',{style:{margin:0}},'📜 Journal des opérations'),
              // Les deux applis sont visuellement identiques (même nav, même
              // sidebar) : sans cette étiquette, impossible de savoir de
              // laquelle vient une capture d'écran du journal — ce qui a
              // déjà fait attribuer des mesures au mauvais projet.
              CE('span',{style:{fontSize:11,fontWeight:700,letterSpacing:'.08em',textTransform:'uppercase',color:'#fff',background:'#7c3aed',borderRadius:6,padding:'3px 8px',marginLeft:10,verticalAlign:'middle'}},'NEXTSTEP'),
              CE('div',{style:{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}},
                CE('div',{style:{display:'flex',gap:4}},
                  ['all','ok','err','info'].map(f=>CE('button',{key:f,
                    onClick:()=>setLogFilter(f),
                    style:{fontSize:11,padding:'3px 9px',borderRadius:6,cursor:'pointer',fontWeight:logFilter===f?700:400,
                      border:logFilter===f?'1.5px solid #1e3a8a':'1px solid #e2e8f0',
                      background:logFilter===f?'#eff6ff':'#f8fafc',
                      color:logFilter===f?'#1e3a8a':f==='ok'?'#16a34a':f==='err'?'#dc2626':'#718096'}
                  },{all:'Tous',ok:'✅ OK',err:'❌ Erreurs',info:'ℹ️ Info'}[f]))
                ),
                CE('span',{style:{fontSize:11,color:'#9ca3af'}},
                  (logFilter==='all'?logs:logs.filter(l=>l.type===logFilter)).length+' / '+logs.length
                ),
                (()=>{
                  const cutoff=Date.now()-30*24*60*60*1000;
                  const old30=logs.filter(e=>!e.ts||e.ts<cutoff).length;
                  return old30>0&&CE('button',{
                    onClick:purgeLogs,
                    title:'Supprimer les '+old30+' entrée'+(old30>1?'s':'')+' de plus de 30 jours',
                    style:{fontSize:11,padding:'3px 10px',border:'1px solid #fbd38d',borderRadius:6,background:'#fffbeb',cursor:'pointer',color:'#b45309'}
                  },'🕐 +30j ('+old30+')');
                })(),
                logs.length>0&&CE('button',{
                  onClick:()=>{
                    const txt=window.resumeLogsTexte(logs,'NEXTSTEP');
                    const fini=(ok)=>{ if(!ok) console.log(txt); alert(ok?'Résumé copié — colle-le dans la conversation.':'Copie refusée par le navigateur : le résumé est dans la console (F12).'); };
                    if(navigator.clipboard&&navigator.clipboard.writeText){
                      navigator.clipboard.writeText(txt).then(()=>fini(true),()=>fini(false));
                    } else fini(false);
                  },
                  title:'Copier un résumé exploitable du journal (taux de perte, durées, répartition horaire)',
                  style:{fontSize:11,padding:'3px 10px',border:'1px solid #c4b5fd',borderRadius:6,background:'#f5f3ff',cursor:'pointer',color:'#6d28d9',fontWeight:600}
                },'📋 Copier pour Claude'),
                logs.length>0&&CE('button',{
                  onClick:()=>{clearLogs();setLogFilter('all');},
                  style:{fontSize:11,padding:'3px 10px',border:'1px solid #e2e8f0',borderRadius:6,background:'#f8fafc',cursor:'pointer',color:'#718096'}
                },'🗑️ Tout effacer')
              )
            ),
            (()=>{
              const filtered=logFilter==='all'?logs:logs.filter(l=>l.type===logFilter);
              return filtered.length===0
                ?CE('p',{style:{color:'#718096',fontSize:13}},logFilter==='all'?'Aucune opération enregistrée.':'Aucune entrée de ce type.')
                :filtered.map((l,i)=>{
                  const dateStr=l.ts?new Date(l.ts).toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'}):'';
                  return CE('div',{key:i,className:'log-entry log-'+l.type},
                    CE('span',{className:'log-time'},dateStr&&(dateStr+' '),l.t),
                    CE('span',null,l.msg));
                });
            })()
          )
        )
      )
    ),

    // Modale listes — avec emails v9.3
    showListes&&role==='admin'&&CE(VueListes,{
      lists,
      onSave:handleSaveLists,
      onClose:()=>setShowListes(false),
      emails,
      onSaveEmails:handleSaveEmails,
      materielsMasques,
      onSaveMasques:setMaterielsMasques
    }),

    CE('div',{id:'toast',className:'toast',style:{opacity:0}})
  );
}

// ════════════════════════════════════════════════════════════
// Pages : Général · Conseillers · Territoire
// Filtres croisés : mois, conseiller, statut
// Données réelles issues de Google Sheets
// ════════════════════════════════════════════════════════════
// Ménage du 25/09/2026 (demande de l'utilisateur) : import CSV/XLSX,
// vérification cohérence, « réinitialiser la BDD » et panneau KPI retirés
// de l'onglet Admin.

function ChangerMotDePasse({adminConseiller}){
  const[currentPwd,setCurrentPwd]=React.useState('');
  const[pwd,setPwd]=React.useState('');
  const[pwd2,setPwd2]=React.useState('');
  const[show,setShow]=React.useState(false);
  const[saving,setSaving]=React.useState(false);
  const[msg,setMsg]=React.useState(null);

  async function handleSave(){
    if(!currentPwd){setMsg({ok:false,txt:'Mot de passe actuel requis'});return;}
    if(!pwdPolicyOk(pwd)){setMsg({ok:false,txt:'❌ Règle du mot de passe non respectée.'});return;}
    if(pwd!==pwd2){setMsg({ok:false,txt:'Les mots de passe ne correspondent pas'});return;}
    setSaving(true);setMsg(null);
    try{
      const res=await apiFetch('setPassword',{conseiller:adminConseiller,currentPwd,password:pwd});
      if(res.ok){setMsg({ok:true,txt:'✅ Mot de passe mis à jour'});setCurrentPwd('');setPwd('');setPwd2('');}
      else setMsg({ok:false,txt:res.error||'Erreur'});
    }catch(e){setMsg({ok:false,txt:'Erreur réseau'});}
    finally{setSaving(false);}
  }

  const inputStyle={marginTop:4,display:'block',padding:'8px 36px 8px 12px',border:'1px solid #e2e8f0',borderRadius:6,fontSize:13,boxSizing:'border-box',width:'100%'};
  const eyeStyle={position:'absolute',right:8,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',fontSize:14,color:'#718096',padding:0};

  return CE('div',{className:'admin-section'},
    CE('h3',null,'🔑 Changer le mot de passe'),
    CE('div',{style:{display:'flex',gap:10,flexWrap:'wrap',alignItems:'flex-end'}},
      CE('div',null,
        CE('label',null,'Mot de passe actuel'),
        CE('div',{style:{position:'relative'}},
          CE('input',{type:show?'text':'password',value:currentPwd,onChange:e=>setCurrentPwd(e.target.value),placeholder:'Mot de passe actuel',style:inputStyle}),
          CE('button',{onClick:()=>setShow(s=>!s),style:eyeStyle},show?'🙈':'👁️')
        )
      ),
      CE('div',null,
        CE('label',null,'Nouveau mot de passe'),
        CE('div',{style:{position:'relative'}},
          CE('input',{type:show?'text':'password',value:pwd,onChange:e=>setPwd(e.target.value),placeholder:'Nouveau mot de passe',style:inputStyle}),
          CE('button',{onClick:()=>setShow(s=>!s),style:eyeStyle},show?'🙈':'👁️')
        )
      ),
      CE('div',null,
        CE('label',null,'Confirmer'),
        CE('div',{style:{position:'relative'}},
          CE('input',{type:show?'text':'password',value:pwd2,onChange:e=>setPwd2(e.target.value),placeholder:'Répéter',style:inputStyle}),
          CE('button',{onClick:()=>setShow(s=>!s),style:eyeStyle},show?'🙈':'👁️')
        )
      ),
      CE('button',{className:'btn btn-primary',disabled:saving||!currentPwd||!pwd||!pwd2,onClick:handleSave,style:{alignSelf:'flex-end'}},saving?'Sauvegarde…':'💾 Sauvegarder')
    ),
    CE('p',{style:{marginTop:8,fontSize:11,color:'#a0aec0'}},'12 caractères min. avec majuscule, minuscule, chiffre et caractère spécial.'),
    msg&&CE('p',{style:{marginTop:4,fontSize:13,color:msg.ok?'#276749':'#c53030'}},msg.txt)
  );
}

function ReinitialiserMotDePasseCollegue({conseillers}){
  const[cible,setCible]=React.useState('');
  const[saving,setSaving]=React.useState(false);
  const[result,setResult]=React.useState(null); // {ok, newPassword} | {ok:false, txt}
  const[copied,setCopied]=React.useState(false);

  // Lien par mail (06/10/2026) : le collègue choisit lui-même son mot de
  // passe, que personne d'autre ne connaît. Le provisoire reste en secours
  // (pas d'adresse, mail qui n'arrive pas).
  async function handleLien(){
    if(!cible)return;
    setSaving(true);setResult(null);setCopied(false);
    try{
      const retour=location.origin+location.pathname.replace(/[^/]*$/,'index.html');
      const res=await apiFetch('envoyerLienReinit',{conseiller:cible,retour});
      if(res&&res.ok)setResult({ok:true,lien:true,txt:res.message||'Lien envoyé.'});
      else setResult({ok:false,txt:res&&res.error||'Erreur serveur'});
    }catch(_){setResult({ok:false,txt:'Hors-ligne'});}
    finally{setSaving(false);}
  }

  async function handleReset(){
    if(!cible)return;
    if(!window.confirm('Donner un mot de passe provisoire à '+cible+' ?\n\nCette action est immédiate et remplace son mot de passe actuel.'))return;
    setSaving(true);setResult(null);setCopied(false);
    try{
      const res=await apiFetch('resetPassword',{conseiller:cible});
      if(res&&res.ok)setResult({ok:true,newPassword:res.newPassword});
      else setResult({ok:false,txt:res&&res.error||'Erreur serveur'});
    }catch(_){setResult({ok:false,txt:'Hors-ligne'});}
    finally{setSaving(false);}
  }

  return CE('div',{className:'admin-section'},
    CE('h3',null,'🔑 Mot de passe oublié — aider un collègue'),
    CE('p',{style:{fontSize:12,color:'#4a5568',marginBottom:8}},'« Envoyer un lien » : le conseiller reçoit un mail et choisit lui-même son mot de passe (lien valable 30 min). Le mot de passe provisoire ne sert qu\'en secours : pas d\'adresse mail, ou mail qui n\'arrive pas.'),
    CE('div',{style:{display:'flex',gap:10,flexWrap:'wrap',alignItems:'flex-end'}},
      CE('div',null,
        CE('label',null,'Conseiller'),
        CE('select',{value:cible,onChange:e=>{setCible(e.target.value);setResult(null);},style:{marginTop:4,display:'block',padding:'8px 12px',border:'1px solid #e2e8f0',borderRadius:6,fontSize:13,minWidth:200}},
          CE('option',{value:''},'— Sélectionner —'),
          (conseillers||[]).map(c=>CE('option',{key:c,value:c},c))
        )
      ),
      CE('button',{className:'btn btn-primary',disabled:!cible||saving,onClick:handleLien},saving?'Envoi…':'📧 Envoyer un lien par mail'),
      CE('button',{className:'btn btn-secondary',disabled:!cible||saving,onClick:handleReset},'🔑 Mot de passe provisoire')
    ),
    result&&result.ok&&result.lien&&CE('p',{style:{marginTop:8,fontSize:13,color:'#276749'}},'✅ '+result.txt),
    result&&result.ok&&!result.lien&&CE('div',{style:{marginTop:12,padding:'12px 14px',background:'#f0fff4',border:'1.5px solid #9ae6b4',borderRadius:8}},
      CE('div',{style:{fontSize:12,color:'#276749',fontWeight:700,marginBottom:6}},'✅ Nouveau mot de passe de '+cible+' :'),
      CE('div',{style:{display:'flex',alignItems:'center',gap:10}},
        CE('code',{style:{fontFamily:"'SF Mono',Consolas,monospace",fontSize:14,color:'#22543d',background:'#fff',border:'1px solid #9ae6b4',borderRadius:6,padding:'4px 10px'}},result.newPassword),
        CE('button',{className:'btn btn-sm btn-secondary',onClick:()=>{navigator.clipboard.writeText(result.newPassword).then(()=>{setCopied(true);setTimeout(()=>setCopied(false),1200);});}},copied?'✅ Copié':'📋 Copier')
      )
    ),
    result&&!result.ok&&CE('p',{style:{marginTop:8,fontSize:13,color:'#c53030'}},'❌ '+result.txt)
  );
}

// ── Accès travailleurs sociaux (AG-042, 04/11/2026) ───────────────────────
// Demandes déposées sur ts.html et comptes TS (table à part, jamais dans
// Comptes). Le mot de passe provisoire n'est montré qu'une fois : l'Admin le
// transmet, le TS le change à sa première connexion.
function VueAccesTS(){
  const[data,setData]=React.useState(null);
  const[erreur,setErreur]=React.useState('');
  const[saisie,setSaisie]=React.useState('');
  const[enCours,setEnCours]=React.useState('');
  const[mdp,setMdp]=React.useState(null);   // {email, newPassword}
  const[copie,setCopie]=React.useState(false);
  async function charger(){
    try{const r=await apiFetch('tsListe');if(r&&r.ok){setData({demandes:Array.isArray(r.demandes)?r.demandes:[],comptes:Array.isArray(r.comptes)?r.comptes:[],demandesMax:r.demandesMax||30});setErreur('');}else setErreur(r&&r.error||'Erreur serveur');}
    catch(_){setErreur('Hors-ligne');}
  }
  React.useEffect(()=>{charger();},[]);
  async function agir(action,email,extra,question){
    if(question&&!window.confirm(question))return;
    setEnCours(email+action);setMdp(null);setCopie(false);
    try{
      const r=await apiFetch(action,{email,...(extra||{})});
      if(r&&r.ok){
        // AG-050 : le provisoire part par mail ; affiché seulement si le mail n'a pas pu partir.
        if(r.newPassword)setMdp({email:r.email||email,newPassword:r.newPassword,nonEnvoye:r.mailEnvoye===false});
        if(action==='tsCreerCompte')setSaisie('');
        showToast(r.mailEnvoye?'✅ Mot de passe provisoire envoyé par mail à '+(r.email||email):r.newPassword?'⚠️ Mail non parti : transmettez le mot de passe affiché':'✅ Fait',!(r.mailEnvoye===false));
        await charger();}
      else showToast('❌ '+(r&&r.error||'Erreur serveur'),false);
    }catch(_){
      // AG-050 : jamais rejoué automatiquement ; le mail est peut-être parti.
      showToast(action==='tsCreerCompte'||action==='tsReinitMdp'
        ?'⚠️ Pas de réponse du serveur : le mail est peut-être déjà parti. Demandez à l\'agent s\'il l\'a reçu avant de recliquer.'
        :'❌ Hors-ligne',false);
      if(action==='tsCreerCompte'||action==='tsReinitMdp')charger();
    }
    finally{setEnCours('');}
  }
  const page=location.origin+location.pathname.replace(/[^/]*$/,'ts.html');
  const ligne={display:'flex',alignItems:'center',gap:8,flexWrap:'wrap',padding:'8px 0',borderBottom:'1px solid #edf2f7',fontSize:13};
  const fmt=d=>{const m=String(d||'').match(/^(\d{4})-(\d{2})-(\d{2})/);return m?m[3]+'/'+m[2]+'/'+m[1]:'';};
  return CE('div',{className:'admin-section'},
    CE('h3',null,'🤝 Accès travailleurs sociaux'),
    CE('p',{style:{fontSize:12,color:'#4a5568',marginBottom:8}},'Page de consultation (ateliers planifiés à venir, sans menu, lecture seule) : ',CE('a',{href:page,target:'_blank',rel:'noopener'},page),'. Seules les adresses @lotetgaronne.fr sont acceptées. Le compte se crée tout seul à la demande : le mot de passe provisoire part par mail à l\'agent (à changer à la première connexion, supprimé au bout de 30 jours s\'il n\'est jamais changé). « Mot de passe oublié » marche de même, par mail. Vous pouvez aussi créer un compte ici : le mot de passe provisoire part par mail à l\'agent, comme avec « Provisoire ». Vous pouvez vous connecter avec vos propres accès.'),
    erreur&&CE('p',{style:{fontSize:13,color:'#c53030'}},'❌ '+erreur),
    mdp&&CE('div',{style:{margin:'8px 0 12px',padding:'12px 14px',background:'#f0fff4',border:'1.5px solid #9ae6b4',borderRadius:8}},
      CE('div',{style:{fontSize:12,color:mdp.nonEnvoye?'#c05621':'#276749',fontWeight:700,marginBottom:6}},(mdp.nonEnvoye?'⚠️ Le mail n\'a pas pu partir. Transmettez vous-même le mot de passe provisoire de ':'✅ Mot de passe provisoire de ')+mdp.email+' (affiché une seule fois) :'),
      CE('div',{style:{display:'flex',alignItems:'center',gap:10}},
        CE('code',{style:{fontFamily:"'SF Mono',Consolas,monospace",fontSize:14,color:'#22543d',background:'#fff',border:'1px solid #9ae6b4',borderRadius:6,padding:'4px 10px'}},mdp.newPassword),
        CE('button',{className:'btn btn-sm btn-secondary',onClick:()=>{navigator.clipboard.writeText(mdp.newPassword).then(()=>{setCopie(true);setTimeout(()=>setCopie(false),1200);});}},copie?'✅ Copié':'📋 Copier')
      )
    ),
    data&&CE('div',null,
      CE('h4',{style:{fontSize:13,margin:'10px 0 4px'}},'Comptes ('+data.comptes.length+')'),
      data.comptes.length===0&&CE('p',{style:{fontSize:12,color:'#718096'}},'Aucun compte.'),
      data.comptes.map(c=>CE('div',{key:'c'+c.email,style:{...ligne,opacity:c.actif?1:.55}},
        CE('span',{style:{flex:'1 1 200px',fontWeight:600,overflowWrap:'anywhere'}},c.email),
        CE('span',{style:{color:'#718096'}},(c.actif?'':'désactivé · ')+(c.doit_changer?'provisoire non changé · ':'')+'créé le '+fmt(c.cree_le)),
        CE('button',{className:'btn btn-sm btn-secondary',disabled:!!enCours,onClick:()=>agir('tsReinitMdp',c.email,null,'Donner un nouveau mot de passe provisoire à '+c.email+' ? Son mot de passe actuel ne marchera plus.')},'🔑 Provisoire'),
        CE('button',{className:'btn btn-sm btn-secondary',disabled:!!enCours,onClick:()=>agir('tsActiver',c.email,{actif:c.actif?'0':'1'})},c.actif?'⏸ Désactiver':'▶ Réactiver'),
        CE('button',{className:'btn btn-sm btn-danger',disabled:!!enCours,onClick:()=>agir('tsSupprimer',c.email,null,'Supprimer définitivement le compte de '+c.email+' ?')},'🗑 Supprimer')
      )),
      CE('div',{style:{display:'flex',gap:8,flexWrap:'wrap',alignItems:'flex-end',marginTop:12}},
        CE('div',{style:{flex:'1 1 220px'}},CE('label',{style:{fontSize:12}},'Créer un compte à la main (e-mail @lotetgaronne.fr, mot de passe provisoire envoyé par mail)'),
          CE('input',{type:'email',value:saisie,onChange:e=>setSaisie(e.target.value),placeholder:'prenom.nom@lotetgaronne.fr',style:{display:'block',width:'100%',marginTop:4,padding:'8px 12px',border:'1px solid #e2e8f0',borderRadius:6,fontSize:13}})),
        CE('button',{className:'btn btn-primary',disabled:!saisie.trim()||!!enCours,onClick:()=>agir('tsCreerCompte',saisie.trim())},'➕ Créer')
      )
    )
  );
}

// ── Connexions à la page TS (AG-043, 04/11/2026) ──────────────────────────
// Lecture du journal existant, 30 jours : connexions réussies par compte et par
// jour, échecs, comptes créés par demande. Rien n'est journalisé par cette lecture.
function VueConnexionsTS(){
  const[st,setSt]=React.useState(null);
  const[erreur,setErreur]=React.useState('');
  async function charger(){
    try{const r=await apiFetch('tsStats');if(r&&r.ok){const t=r.total||{};setSt({depuis:r.depuis||'',comptes:Array.isArray(r.comptes)?r.comptes:[],jours:Array.isArray(r.jours)?r.jours:[],total:{connexions:+t.connexions||0,echecs:+t.echecs||0}});setErreur('');}else setErreur(r&&r.error||'Erreur serveur');}
    catch(_){setErreur('Hors-ligne');}
  }
  React.useEffect(()=>{charger();},[]);
  const fmtJour=d=>{const m=String(d||'').match(/^(\d{4})-(\d{2})-(\d{2})/);return m?m[3]+'/'+m[2]+'/'+m[1]:'';};
  const fmtHeure=d=>{const m=String(d||'').match(/^(\d{4})-(\d{2})-(\d{2}) (\d{2}:\d{2})/);return m?m[3]+'/'+m[2]+' '+m[4]:'—';};
  const cell={padding:'4px 8px',borderBottom:'1px solid #edf2f7',fontSize:13,textAlign:'left'};
  return CE('div',{className:'admin-section'},
    CE('h3',null,'📊 Connexions à la page des travailleurs sociaux'),
    CE('p',{style:{fontSize:12,color:'#4a5568',marginBottom:8}},'30 derniers jours'+(st?' (depuis le '+fmtJour(st.depuis)+')':'')+', d\'après le journal. Une connexion = un mot de passe accepté ; les échecs comptent aussi les adresses sans compte.',' ',CE('button',{className:'btn btn-sm btn-secondary',onClick:charger},'↻ Actualiser')),
    erreur&&CE('p',{style:{fontSize:13,color:'#c53030'}},'❌ '+erreur),
    st&&CE('div',null,
      CE('p',{style:{fontSize:13,fontWeight:700,margin:'6px 0'}},st.total.connexions+' connexion'+(st.total.connexions>1?'s':'')+' · '+st.total.echecs+' échec'+(st.total.echecs>1?'s':'')),
      CE('div',{style:{overflowX:'auto'}},
        CE('table',{style:{borderCollapse:'collapse',width:'100%',maxWidth:640}},
          CE('thead',null,CE('tr',null,['Compte','Type','Connexions','Dernière','Échecs'].map(t=>CE('th',{key:t,style:{...cell,color:'#718096',fontWeight:600}},t)))),
          CE('tbody',null,st.comptes.length===0?CE('tr',null,CE('td',{colSpan:5,style:{...cell,color:'#718096'}},'Aucune connexion sur la période.')):st.comptes.map(c=>CE('tr',{key:c.compte},
            CE('td',{style:{...cell,overflowWrap:'anywhere'}},c.compte),CE('td',{style:cell},c.type),CE('td',{style:cell},c.connexions),CE('td',{style:cell},fmtHeure(c.derniere)),CE('td',{style:cell},c.echecs)))))),
      CE('h4',{style:{fontSize:13,margin:'12px 0 4px'}},'Par jour'),
      CE('div',{style:{overflowX:'auto'}},
        CE('table',{style:{borderCollapse:'collapse',width:'100%',maxWidth:480}},
          CE('thead',null,CE('tr',null,['Jour','Connexions','Échecs','Créations par demande'].map(t=>CE('th',{key:t,style:{...cell,color:'#718096',fontWeight:600}},t)))),
          CE('tbody',null,st.jours.length===0?CE('tr',null,CE('td',{colSpan:4,style:{...cell,color:'#718096'}},'Aucune activité sur la période.')):st.jours.map(j=>CE('tr',{key:j.jour},
            CE('td',{style:cell},fmtJour(j.jour)),CE('td',{style:cell},j.connexions),CE('td',{style:cell},j.echecs),CE('td',{style:cell},j.creations))))))
    )
  );
}

// Onglet « Connexions » : le journal des connexions des applications et, dans un onglet à part,
// les connexions à la page des travailleurs sociaux (demande de l'utilisateur, 04/11/2026).
function VueConnexions(){
  const[onglet,setOnglet]=React.useState('journal');
  const bouton=(id,label)=>CE('button',{className:'btn btn-sm '+(onglet===id?'btn-primary':'btn-secondary'),onClick:()=>setOnglet(id)},label);
  return CE(React.Fragment,null,
    CE('div',{style:{display:'flex',gap:8,margin:'0 0 12px',flexWrap:'wrap'}},bouton('journal','📜 Journal des connexions'),bouton('ts','🤝 Page travailleurs sociaux')),
    onglet==='journal'?CE(React.Fragment,null,CE(VueUsageOnglets,null),CE(VueLogs,null)):CE(VueConnexionsTS,null)
  );
}

// ── VueLogs : audit des connexions (admin seulement) ─────────
const LOGS_COLONNES=[
  {label:'Horodatage',key:'timestamp'},
  {label:'Action',key:'action'},
  {label:'Conseiller',key:'conseiller'},
  {label:'Rôle',key:'role'},
  {label:'Via',key:'source'},
  {label:'Site',key:'site'},
  {label:'Résultat',key:'success'},
  {label:'Tentatives',key:'tentatives'},
  {label:'Appareil',key:'user_agent'}
];
let logsCache=null; // {sansAdmin, data:[...], nbMasques, ts} — survit aux démontages du composant
window.addEventListener('ateliers:deconnexion',()=>{ logsCache=null; });   // pas lisible après déconnexion
// ── Sauvegardes (AG-014, 25/09/2026) ───────────────────────────────────────
// Lecture seule + copie à la demande. Pas de restauration complète ici, par
// choix : une session Admin volée ne doit pas pouvoir effacer la base.
// Veilleur du contrôle d'intégrité (AG-028) : lu sur l'API publique de GitHub,
// sans jeton. Une lecture partagée par la pastille de 💾 Sauvegardes (lue à
// l'ouverture de l'Admin, 24/10/2026) et la tuile de l'onglet, refaite au plus
// toutes les 10 min. Le contrôle tourne dans ATELIERS_NEWGEN pour les deux sites.
let veilleCache=null;
function lireVeille(){
  if(veilleCache&&Date.now()-veilleCache.ts<10*60000) return veilleCache.p;
  const gh=w=>fetch('https://api.github.com/repos/maswaddpt47-cmyk/ATELIERS_NEWGEN/actions/workflows/'+w)
    .then(r=>{ if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); });
  const p=Promise.all([gh('integrite-api.yml/runs?status=success&per_page=1'),gh('veilleur.yml/runs?per_page=5')])
    .then(([c,v])=>({
      dernier:(c.workflow_runs&&c.workflow_runs[0]&&c.workflow_runs[0].run_started_at)||'',
      // Relève : le successeur attend en file, pas encore « en cours ».
      actif:(v.workflow_runs||[]).some(x=>x.status!=='completed')}))
    .catch(()=>({erreur:true}));
  veilleCache={ts:Date.now(),p};
  return p;
}
// null : pas encore lu ; {erreur:true} : GitHub injoignable ; {dernier,actif}.
function useVeille(actif){
  const[v,setV]=React.useState(null);
  React.useEffect(()=>{
    if(!actif) return;
    let vivant=true;
    lireVeille().then(r=>{ if(vivant) setV(r); });
    return()=>{ vivant=false; };
  },[actif]);
  return v;
}
// true / false / null (inconnu). Même seuil que le veilleur : 125 min sans
// contrôle réussi = surveillance interrompue.
const etatVeille=v=>(!v||v.erreur)?null:(v.actif&&Date.now()-new Date(v.dernier).getTime()<125*60000);
const PastilleAlerte=({titre})=>CE('span',{title:titre,'aria-label':titre,style:{position:'absolute',top:2,right:2,width:16,height:16,borderRadius:8,background:'#dc2626',color:'#fff',fontSize:11,fontWeight:800,lineHeight:'16px',textAlign:'center',boxShadow:'0 0 0 2px rgba(255,255,255,.85)',pointerEvents:'none'}},'!');

function VueSauvegardes(){
  const[etat,setEtat]=React.useState(null);
  const[err,setErr]=React.useState('');
  const[copie,setCopie]=React.useState(false);
  function charger(){
    setErr('');
    window.apiFetch('etatSauvegardes')
      .then(r=>{ if(r&&r.ok) setEtat(r); else setErr((r&&r.error)||'Erreur'); })
      .catch(e=>setErr(e.message||'Erreur réseau'));
  }
  React.useEffect(charger,[]);
  const veille=useVeille(true);
  async function copierMaintenant(){
    setCopie(true);
    try{
      const r=await window.apiFetch('copieMaintenant');
      if(r&&r.ok){ showToast('✅ Copie faite : '+r.fichier); charger(); }
      else showToast('❌ '+((r&&r.error)||'Erreur'),false);
    }catch(e){ showToast('❌ '+(e.message||'Erreur réseau'),false); }
    finally{ setCopie(false); }
  }
  // Une copie de plus de 26 h veut dire que la tâche de nuit n'a pas tourné.
  // Dates du serveur en heure de Paris, lues comme telles (AG-052, amendement de Codex).
  const age=s=>ageHeuresParis(s,Date.now());
  const affDate=s=>s?fmtDate(String(s).slice(0,10))+' à '+String(s).slice(11,16):'jamais';
  // AG-052 : la tuile de nuit ne prend que les copies de 02:00 à 04:59 ; la
  // plus récente des autres (déploiement, bouton) est dite à part.
  const derniere=etat&&derniereCopieNuit(etat.copies);
  const autre=etat&&(etat.copies||[]).find(c=>c!==derniere&&(!derniere||String(c.date)>String(derniere.date)));
  const p2=n=>String(n).padStart(2,'0');
  const affIso=s=>{ const d=new Date(s); return isNaN(d)?'jamais':affDate(d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())+' '+p2(d.getHours())+':'+p2(d.getMinutes())); };
  const veilleOk=etatVeille(veille);
  // ok === null : état inconnu (GitHub injoignable), ni vert ni rouge.
  // bleu : la surveillance, en bleu quand tout va bien pour ne pas se
  // confondre avec les deux copies (demande du 24/10/2026).
  const tuile=(titre,ok,ligne,detail,bleu)=>CE('div',{style:{flex:'1 1 240px',padding:'12px 14px',borderRadius:10,border:'1px solid '+(ok===null?'#e5e7eb':ok?(bleu?'#bfdbfe':'#bbf7d0'):'#fecaca'),background:ok===null?'#f9fafb':ok?(bleu?'#eff6ff':'#f0fdf4'):'#fef2f2'}},
    CE('div',{style:{fontSize:12,fontWeight:700,color:'#374151'}},titre),
    CE('div',{style:{fontSize:15,fontWeight:800,margin:'4px 0',color:ok===null?'#4b5563':ok?(bleu?'#1e40af':'#166534'):'#991b1b'}},(ok===null?'❔ ':ok?(bleu?'🛡️ ':'✅ '):'⚠️ ')+ligne),
    CE('div',{style:{fontSize:11,color:'#6b7280'}},detail));
  const td={padding:'4px 10px',fontSize:12,borderBottom:'1px solid var(--border,#f0f0f0)'};
  return CE('div',{className:'card'},
    CE('h2',{style:{marginTop:0}},'💾 Sauvegardes'),
    err&&CE('p',{style:{color:'#c53030',fontSize:13}},err),
    etat===null&&!err&&CE('p',{style:{fontSize:13}},'Chargement…'),
    etat&&CE(React.Fragment,null,
      CE('div',{style:{display:'flex',gap:12,flexWrap:'wrap',marginBottom:14}},
        tuile('Copie de nuit (Alwaysdata, 03:00)',age(derniere&&derniere.date)<26,affDate(derniere&&derniere.date),
          CE(React.Fragment,null,(etat.copies||[]).length+' copie(s) gardée(s), '+etat.jours+' jours',
            autre&&CE(React.Fragment,null,CE('br'),'Copie plus récente, hors nuit (déploiement ou bouton) : '+affDate(autre.date)))),
        tuile('Copie chiffrée hors site (chaque matin)',age(etat.chiffree)<26,affDate(etat.chiffree),
          CE(React.Fragment,null,'Dépôt GitHub privé, lisible avec la clé privée seulement',CE('br'),
            // Consigne visible seulement quand il faut agir (26/09/2026).
            age(etat.chiffree)>=26&&CE('div',{style:{marginTop:8,padding:'6px 8px',borderRadius:6,background:'#fff',border:'1px solid #fecaca',color:'#991b1b',fontSize:12,lineHeight:1.4}},
              '⚠️ Pas de copie chiffrée depuis plus de 26 h. Touchez « Relancer sur GitHub », puis sur la page ouverte « Run workflow » et le bouton vert « Run workflow ». Revenez ici après 1 minute et rechargez : la tuile doit repasser au vert.'),
            // Relance à la main si GitHub a pris du retard (26/09/2026) : sur la
            // page ouverte, « Run workflow ». Un lien, pas d'appel : aucun jeton
            // GitHub à stocker sur le serveur (choix de l'utilisateur).
            CE('a',{href:'https://github.com/maswaddpt47-cmyk/ateliers-backups/actions/workflows/copie.yml',target:'_blank',rel:'noopener',
              style:{display:'inline-block',marginTop:8,padding:'4px 10px',fontSize:12,fontWeight:700,borderRadius:6,textDecoration:'none',
                     border:'1px solid '+(age(etat.chiffree)<26?'#166534':'#991b1b'),color:age(etat.chiffree)<26?'#166534':'#fff',background:age(etat.chiffree)<26?'transparent':'#991b1b'}},
              '▶ Relancer sur GitHub'))),
        tuile('Contrôle d\'intégrité (toutes les heures)',veilleOk,
          veille===null?'Lecture…':veille.erreur?'GitHub injoignable':affIso(veille.dernier),
          CE(React.Fragment,null,
            veille===null||veille.erreur?'Dernier contrôle réussi : non lu':
              !veille.actif?'⚠️ Aucun veilleur en cours : la surveillance horaire est arrêtée':
              age(veille.dernier)<125/60?'Veilleur en service':'⚠️ Veilleur en service, mais aucun contrôle réussi depuis plus de 2 h : voir son dernier rapport',
            // Consigne visible seulement quand il faut agir (24/10/2026).
            veilleOk===false&&CE('div',{style:{marginTop:8,padding:'6px 8px',borderRadius:6,background:'#fff',border:'1px solid #fecaca',color:'#991b1b',fontSize:12,lineHeight:1.4}},
              !veille.actif
                ?'⚠️ Le serveur n\'est plus contrôlé toutes les heures (ce n\'est pas une panne du serveur). Touchez « Voir le veilleur sur GitHub », puis « Run workflow » et le bouton vert « Run workflow ». Un mail « Run failed » suit : normal, c\'est l\'alerte de reprise. Rechargez ici après quelques minutes : la tuile doit repasser au vert.'
                :'⚠️ Les contrôles du serveur échouent. Sur GitHub, ouvrez le dernier « Intégrité API Alwaysdata » en rouge et lisez son rapport. Lignes IMPOSSIBLE : contrôle non fait (serveur ou connexion en panne), vérifiez que les sites répondent puis relancez-le. Lignes ALERTE : intrusion possible, appliquez la procédure d\'incident du registre de sécurité (§6.7), coupure d\'urgence de l\'API si le doute est sérieux ; ne relancez pas les contrôles en boucle.'),
            CE('br'),
            CE('a',{href:'https://github.com/maswaddpt47-cmyk/ATELIERS_NEWGEN/actions/workflows/veilleur.yml',target:'_blank',rel:'noopener',
              style:{display:'inline-block',marginTop:8,padding:'4px 10px',fontSize:12,fontWeight:700,borderRadius:6,textDecoration:'none',border:'1px solid #374151',color:'#374151'}},
              '▶ Voir le veilleur sur GitHub')),true)
      ),
      CE('button',{disabled:copie,onClick:copierMaintenant,style:{padding:'8px 16px',fontSize:13,fontWeight:700,background:'#1e3a8a',color:'#fff',border:'none',borderRadius:8,cursor:copie?'progress':'pointer'}},
        copie?'Copie en cours…':'💾 Faire une copie maintenant'),
      CE('p',{style:{fontSize:11,color:'var(--text-2,#718096)'}},'À faire avant une grosse manipulation. Une copie toutes les 5 minutes au plus.'),
      (etat.copies||[]).length>0&&CE('details',{style:{marginTop:10}},
        CE('summary',{style:{fontSize:12,cursor:'pointer'}},'Voir les copies disponibles'),
        CE('table',{style:{borderCollapse:'collapse',marginTop:6}},CE('tbody',null,
          etat.copies.map(c=>CE('tr',{key:c.nom},CE('td',{style:td},affDate(c.date)),CE('td',{style:td},c.ko+' Ko'))))))
      ,
      CE('p',{style:{fontSize:12,color:'var(--text-2,#718096)',marginTop:14}},
        '🔒 Restaurer toute la base n\'est pas possible depuis l\'Admin, volontairement : suivre la procédure de restauration (PDF). Pour un atelier supprimé par erreur, utiliser la Corbeille.')
    )
  );
}

function VueLogs(){
  const[logs,setLogs]=React.useState([]);
  const[loading,setLoading]=React.useState(true);
  const[err,setErr]=React.useState('');
  const[filter,setFilter]=React.useState('all');
  const[conseillerFilter,setConseillerFilter]=React.useState('all');
  // Les passages réussis de l'Admin noyaient ceux des conseillers (26/10/2026) :
  // masqués par défaut. Les échecs restent toujours visibles (essais de mot de passe).
  // Écartés par l'API avant la limite de 500 (AG-036, 28/10/2026) : 418 des 500
  // lignes chargées étaient Admin, l'équipe ne remontait qu'à 13 jours.
  const[masquerAdmin,setMasquerAdmin]=React.useState(true);
  const[nbMasques,setNbMasques]=React.useState(null);
  const[toutJournal,setToutJournal]=React.useState(false);
  // Seul le dernier chargement compte (AG-036, Codex n° 3) : une réponse en
  // retard, ou arrivée après démontage, est ignorée.
  const dernierRef=React.useRef(0);
  React.useEffect(()=>()=>{dernierRef.current++;},[]);
  const[sortKey,setSortKey]=React.useState(null);
  const[sortDir,setSortDir]=React.useState('asc');
  function fetchLogs(force){
    const id=++dernierRef.current;
    // Cache valide : l'erreur d'un autre mode ne doit pas masquer le tableau (Codex n° 4).
    if(!force&&logsCache&&logsCache.sansAdmin===masquerAdmin&&Date.now()-logsCache.ts<2*60*1000){setErr('');setLogs(logsCache.data);setNbMasques(logsCache.nbMasques);setToutJournal(!!logsCache.toutJournal);setLoading(false);return;}
    setLoading(true);setErr('');
    const sansAdmin=masquerAdmin;
    const actuel=()=>id===dernierRef.current;
    apiFetch('getLogs',sansAdmin?{n:500,sansAdmin:1}:{n:500})   // 100 ne suffisaient plus (26/10/2026) ; l'API plafonne à 1000
      .then(res=>{if(!actuel())return;if(res.ok){
        const data=res.logs||[];
        // API pas encore déployée : pas de nbMasques, on compte sur ce qui est chargé.
        const nb=typeof res.nbMasques==='number'?res.nbMasques:data.filter(l=>l.role==='admin'&&l.success).length;
        const tout=!!res.toutJournal;
        logsCache={sansAdmin,data,nbMasques:nb,toutJournal:tout,ts:Date.now()};setLogs(data);setNbMasques(nb);setToutJournal(tout);
      }else setErr(res.error||'Erreur');})
      .catch(e=>{if(actuel())setErr('Erreur réseau : '+e.message);})
      .finally(()=>{if(actuel())setLoading(false);});
  }
  React.useEffect(()=>{fetchLogs(false);},[masquerAdmin]);
  function toggleSort(key){
    if(sortKey===key) setSortDir(d=>d==='asc'?'desc':'asc');
    else{ setSortKey(key); setSortDir('asc'); }
  }
  const filtered=React.useMemo(()=>{
    let out=filter==='all'?logs:filter==='ok'?logs.filter(l=>l.success):logs.filter(l=>!l.success);
    if(conseillerFilter!=='all') out=out.filter(l=>l.conseiller===conseillerFilter);
    if(masquerAdmin) out=out.filter(l=>!(l.role==='admin'&&l.success));
    if(sortKey){
      out=[...out].sort((a,b)=>{
        let va=a[sortKey],vb=b[sortKey];
        if(sortKey==='timestamp'){va=va?new Date(va).getTime():0;vb=vb?new Date(vb).getTime():0;}
        else if(sortKey==='success'){va=va?1:0;vb=vb?1:0;}
        else if(sortKey==='tentatives'){va=va||0;vb=vb||0;}
        else{va=String(va||'').toLowerCase();vb=String(vb||'').toLowerCase();}
        if(va<vb)return sortDir==='asc'?-1:1;
        if(va>vb)return sortDir==='asc'?1:-1;
        return 0;
      });
    }
    return out;
  },[logs,filter,conseillerFilter,masquerAdmin,sortKey,sortDir]);
  // Période du compteur : la plus ancienne ligne chargée (nbMasques est compté depuis elle).
  const depuis=React.useMemo(()=>{
    const t=logs.reduce((m,l)=>{const v=l.timestamp?new Date(l.timestamp).getTime():NaN;return v<m?v:m;},Infinity);
    return isFinite(t)?new Date(t).toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit',year:'numeric'}):'';
  },[logs]);
  function formatTs(ts){if(!ts)return'—';try{return new Date(ts).toLocaleString('fr-FR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});}catch{return ts;}}
  return CE('div',{className:'card'},
    CE('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:16,flexWrap:'wrap',gap:8}},
      CE('h2',{style:{margin:0}},'🔐 Logs de connexion'),
      CE('div',{style:{display:'flex',gap:6,alignItems:'center',flexWrap:'wrap'}},
        CE('button',{onClick:()=>fetchLogs(true),disabled:loading,style:{fontSize:11,padding:'3px 10px',borderRadius:6,cursor:'pointer',border:'1px solid #e2e8f0',background:'#f8fafc',color:'#4a5568'}},loading?'…':'🔄 Actualiser'),
        CE('button',{onClick:()=>setMasquerAdmin(m=>!m),title:'Passages réussis du rôle Admin ; les échecs restent toujours affichés',style:{fontSize:11,padding:'3px 10px',borderRadius:6,cursor:'pointer',fontWeight:masquerAdmin?700:400,border:masquerAdmin?'1.5px solid #7c3aed':'1px solid #e2e8f0',background:masquerAdmin?'#ede9fe':'#f8fafc',color:masquerAdmin?'#5b21b6':'#4a5568'}},
          masquerAdmin?'🙈 Admin masqué'+(nbMasques==null?'':' ('+nbMasques+(toutJournal?' sur tout le journal':depuis?' depuis le '+depuis:'')+')'):'👁 500 dernières entrées, Admin inclus'),
        CE('select',{value:conseillerFilter,onChange:e=>setConseillerFilter(e.target.value),style:{fontSize:11,padding:'3px 8px',borderRadius:6,cursor:'pointer',border:'1px solid #e2e8f0',background:'#f8fafc',color:'#4a5568'}},
          CE('option',{value:'all'},'Tous les conseillers'),
          CONSEILLERS.map(c=>CE('option',{key:c,value:c},c))
        ),
        ['all','ok','err'].map(f=>CE('button',{key:f,onClick:()=>setFilter(f),style:{fontSize:11,padding:'3px 10px',borderRadius:6,cursor:'pointer',fontWeight:filter===f?700:400,border:filter===f?'1.5px solid #1e3a8a':'1px solid #e2e8f0',background:filter===f?'#eff6ff':'#f8fafc',color:filter===f?'#1e3a8a':f==='ok'?'#16a34a':f==='err'?'#dc2626':'#718096'}},{all:'Tous',ok:'✅ Succès',err:'❌ Échecs'}[f]))
      )
    ),
    loading&&CE('div',{style:{color:'#9ca3af',padding:'20px 0',display:'flex',gap:10,alignItems:'center'}},CE('span',{className:'spinner',style:{width:18,height:18,borderWidth:2}}),'Chargement…'),
    err&&CE('p',{style:{color:'#dc2626',fontSize:13}},err),
    !loading&&!err&&CE(React.Fragment,null,
      CE('p',{style:{fontSize:12,color:'#9ca3af',marginBottom:12}},filtered.length+' entrée'+(filtered.length>1?'s':'')),
      filtered.length===0
        ?CE('p',{style:{color:'#718096',fontSize:13}},'Aucune entrée.')
        :CE('div',{style:{overflowX:'auto'}},
          CE('table',{style:{width:'100%',borderCollapse:'collapse',fontSize:12}},
            CE('thead',null,CE('tr',null,LOGS_COLONNES.map(({label,key})=>CE('th',{key:label,onClick:()=>toggleSort(key),style:{padding:'8px 10px',textAlign:'left',fontWeight:700,color:'#4a5568',borderBottom:'2px solid #e2e8f0',background:'#f7fafc',whiteSpace:'nowrap',cursor:'pointer',userSelect:'none'}},label+(sortKey===key?(sortDir==='asc'?' ▲':' ▼'):''))))),
            CE('tbody',null,filtered.map((l,i)=>CE('tr',{key:i,style:{background:l.success?(i%2===0?'#f0fdf4':'#fff'):(i%2===0?'#fff5f5':'#fff')}},
              CE('td',{style:{padding:'6px 10px',borderBottom:'1px solid #f0f0f0',whiteSpace:'nowrap',color:'#4a5568'}},formatTs(l.timestamp)),
              CE('td',{style:{padding:'6px 10px',borderBottom:'1px solid #f0f0f0'}},CE('span',{style:{display:'inline-block',padding:'2px 8px',borderRadius:10,fontSize:11,fontWeight:600,background:'#f1f5f9',color:'#475569',fontFamily:'monospace'}},LIBELLES_JOURNAL[l.action]||l.action||'—')),
              CE('td',{style:{padding:'6px 10px',borderBottom:'1px solid #f0f0f0',fontWeight:600}},l.conseiller?(c=>CE('span',{style:{display:'inline-flex',alignItems:'center',gap:6,padding:'2px 9px',borderRadius:10,background:/^#[0-9a-f]{6}$/i.test(c)?c+'22':'#f1f5f9',border:'1px solid '+c,color:'#1f2937',whiteSpace:'nowrap'}},CE('span',{style:{width:8,height:8,borderRadius:'50%',background:c,flexShrink:0}}),l.conseiller))(conseillerColor(l.conseiller)):'—'),
              CE('td',{style:{padding:'6px 10px',borderBottom:'1px solid #f0f0f0'}},CE('span',{style:{display:'inline-block',padding:'2px 8px',borderRadius:10,fontSize:11,fontWeight:700,background:l.role==='admin'?'#ede9fe':l.role==='superviseur'?'#fef3c7':l.role?'#dbeafe':'#f3f4f6',color:l.role==='admin'?'#6d28d9':l.role==='superviseur'?'#92400e':l.role?'#1d4ed8':'#9ca3af'}},({admin:'Admin',superviseur:'Superviseur',user:'Conseiller'})[l.role]||l.role||'—')),
              CE('td',{style:{padding:'6px 10px',borderBottom:'1px solid #f0f0f0'}},CE('span',{style:{display:'inline-block',padding:'2px 8px',borderRadius:10,fontSize:11,fontWeight:600,background:l.source==='admin.html'?'#fef3c7':l.source?'#dbeafe':'#f1f5f9',color:l.source==='admin.html'?'#92400e':l.source?'#1d4ed8':'#94a3b8'}},l.source||'—')),
              CE('td',{style:{padding:'6px 10px',borderBottom:'1px solid #f0f0f0'}},CE('span',{style:{display:'inline-block',padding:'2px 8px',borderRadius:10,fontSize:11,fontWeight:600,background:l.site==='nextstep'?'#e0f2fe':l.site==='newgen'?'#f3e8ff':'#f1f5f9',color:l.site==='nextstep'?'#0369a1':l.site==='newgen'?'#7e22ce':'#94a3b8'}},({nextstep:'NextStep',newgen:'NEWGEN'})[l.site]||'—')),
              CE('td',{style:{padding:'6px 10px',borderBottom:'1px solid #f0f0f0'}},CE('span',{style:{display:'inline-block',padding:'2px 8px',borderRadius:10,fontSize:11,fontWeight:700,background:l.success?'#dcfce7':'#fee2e2',color:l.success?'#166534':'#991b1b'}},l.success?'✅ Succès':'❌ Échec')),
              CE('td',{style:{padding:'6px 10px',borderBottom:'1px solid #f0f0f0',textAlign:'center',color:l.tentatives>0?'#dc2626':'#9ca3af',fontWeight:l.tentatives>0?700:400}},l.tentatives||0),
              CE('td',{style:{padding:'6px 10px',borderBottom:'1px solid #f0f0f0',fontSize:10,color:'#9ca3af',maxWidth:200,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}},l.user_agent||'—')
            )))
          )
        )
    )
  );
}

// ── VueAdmin override ──────────────────────────────────────
function VueAdminV10({entries,onRefresh,addLog,conseillersList,onSaveColors,annee,adminConseiller,initialVisibility}){
  const adminRef=React.useRef(null);
  React.useEffect(()=>{
    if(!adminRef.current)return;
    const sections=adminRef.current.querySelectorAll('.admin-section');
    sections.forEach((el,i)=>{
      el.style.opacity='0';el.style.transform='translateY(12px)';el.style.transition='opacity .5s ease,transform .5s ease';
      setTimeout(()=>{el.style.opacity='1';el.style.transform='translateY(0)';},i*100+30);
    });
  },[]);
  const[visibility,setVisibility]=React.useState(initialVisibility?visibiliteEffective(initialVisibility):null);
  const[visSaving,setVisSaving]=React.useState(false);
  const[colorDraft,setColorDraft]=React.useState({...CONSEILLER_COLORS});
  const[colorSaving,setColorSaving]=React.useState(false);
  const MOIS_CAL=['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];
  const MOIS_SHORT_CAL=['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc'];
  const[moisDeb,setMoisDeb]=React.useState(()=>parseInt(localStorage.getItem(lsKey('cal_moisDeb'))||'1'));
  const[moisFin,setMoisFin]=React.useState(()=>parseInt(localStorage.getItem(lsKey('cal_moisFin'))||'12'));
  const[tlRunning,setTlRunning]=React.useState(false);
  const[tlLogs,setTlLogs]=React.useState([]);
  const[lastExport,setLastExport]=React.useState(null);
  const[icsOrienteur,setIcsOrienteur]=React.useState('');
  const[pdfOrienteur,setPdfOrienteur]=React.useState('');
  // Période des exports partenaire (02/10/2026) : vide = sans borne.
  const[icsDu,setIcsDu]=React.useState('');const[icsAu,setIcsAu]=React.useState('');
  const[pdfDu,setPdfDu]=React.useState('');const[pdfAu,setPdfAu]=React.useState('');
  const[icsStatut,setIcsStatut]=React.useState('');const[pdfStatut,setPdfStatut]=React.useState('');
  function addTlLog(msg,type='info'){setTlLogs(l=>[...l,{msg,type,t:new Date().toLocaleTimeString('fr-FR')}]);}
  function changeMoisDeb(v){localStorage.setItem(lsKey('cal_moisDeb'),v);setMoisDeb(v);setLastExport(null);}
  function changeMoisFin(v){localStorage.setItem(lsKey('cal_moisFin'),v);setMoisFin(v);setLastExport(null);}
  const VIS_ITEMS=[{key:'saisie',label:'✏️ Saisie',sub:'Formulaire de saisie'},{key:'historique',label:'📋 Historique',sub:'Liste des ateliers'},{key:'planning',label:'📊 Planning',sub:'Frise de la semaine par conseiller'},{key:'agenda',label:'🗓️ Agenda',sub:'Planning hebdo AM/PM'},{key:'calendrier',label:'📅 Calendrier',sub:'Vue calendrier mensuelle'},{key:'dashboard',label:'📊 Dashboard',sub:'Synthèse · Graphiques · Territoire'},{key:'carte',label:'🗺️ Carte',sub:'Carte des communes'},{key:'bingo',label:'🎯 Bingo',sub:'Vue par commune'},{key:'roadmap',label:'🛣️ Roadmap',sub:'Timeline & densité'},{key:'gestion_ordi',label:'🖥️ Gestion ordi',sub:'Conflits Classe mobile & stock ordinateurs'},{key:'anomalies',label:'⚠️ Anomalies',sub:'Champs manquants & communes invalides'},{key:'bilans',label:'📝 Mes bilans',sub:'Avis par atelier, bilan mensuel et trimestriel de ses propres ateliers'},{key:'corbeille',label:'🗑️ Corbeille',sub:'Ateliers supprimés depuis moins de 30 jours : consulter et restaurer'},{key:'collegues',label:'👥 Collègues',sub:'Suivi des collègues accompagnés : fiches et rattachement aux ateliers'}];

  React.useEffect(()=>{if(initialVisibility)return;apiFetch('getVisibility').then(res=>{if(res.ok)setVisibility(visibiliteEffective(res.visibility));}).catch(()=>{});},[]);
  React.useEffect(()=>{setColorDraft(d=>{const draft={...CONSEILLER_COLORS,...d};(conseillersList||[]).forEach(c=>{if(!draft[c])draft[c]='#6B7280';});return draft;});},[conseillersList]);

  async function handleSaveColors(){
    setColorSaving(true);
    try{const res=await apiFetch('saveColors',{colors:JSON.stringify(colorDraft)});if(!res.ok)throw new Error(res.error);applyColors(colorDraft);if(onSaveColors)onSaveColors(colorDraft);showToast('✅ Couleurs sauvegardées');addLog('Couleurs conseillers mises à jour','ok');}
    catch(err){showToast('❌ '+err.message,false);}
    finally{setColorSaving(false);}
  }

  async function handleSaveVisibility(){
    setVisSaving(true);
    try{const res=await apiFetch('saveVisibility',{visibility:JSON.stringify(visibility)});if(res.ok){showToast('✅ Visibilité sauvegardée');addLog('Visibilité frontend mise à jour','ok');}else throw new Error(res.error);}
    catch(err){showToast('❌ '+err.message,false);}
    finally{setVisSaving(false);}
  }

  // ── Export Timeline ────────────────────────────────
  // Années de début et de fin (02/10/2026) : la période peut chevaucher deux
  // années (sept. 2026 → juin 2027) ; les années autres que celle de l'Admin
  // sont chargées au clic seulement. 24 mois au plus.
  const[anDeb,setAnDeb]=React.useState(()=>parseInt(annee)||new Date().getFullYear());
  const[anFin,setAnFin]=React.useState(()=>parseInt(annee)||new Date().getFullYear());
  React.useEffect(()=>{const a=parseInt(annee);if(a){setAnDeb(a);setAnFin(a);}},[annee]);
  const tlAnnees=[];for(let a=(parseInt(annee)||new Date().getFullYear())-3;a<=(parseInt(annee)||new Date().getFullYear())+2;a++)tlAnnees.push(a);
  const tlInvalide=anDeb*12+moisDeb>anFin*12+moisFin;
  const tlMois=React.useMemo(()=>{const l=[];let y=anDeb,m=moisDeb;while((y<anFin||(y===anFin&&m<=moisFin))&&l.length<=24){l.push({y,m});m++;if(m>12){m=1;y++;}}return l;},[anDeb,moisDeb,anFin,moisFin]);
  const tlTropLong=tlMois.length>24;
  const tlAutres=[...new Set(tlMois.map(x=>x.y))].filter(a=>String(a)!==String(annee));
  async function handleExport(){
    setTlRunning(true);setTlLogs([]);setLastExport(null);
    try{
      if(tlInvalide)throw new Error('Début postérieur à la fin.');
      if(tlTropLong)throw new Error('24 mois au plus.');
      const annees=[...new Set(tlMois.map(x=>x.y))];
      let source=entries;
      if(tlAutres.length){addTlLog(`Chargement des ateliers ${annees.join(', ')}…`);const data=await fetchAll(annees.join(','),{source:'admin'});source=(data&&data.entries)||[];}
      const cles=new Set(tlMois.map(x=>x.y+'-'+x.m));
      addTlLog(`Traitement de ${source.length} ateliers pour ${annees.join(', ')}…`);
      const df=[];
      for(const e of source){
        if(!e.date||!e.conseiller)continue;
        const s=String(e.date).trim();let d=null;
        const mFr=s.match(/^(?:\w+\s+)?(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
        if(mFr)d=new Date(Date.UTC(parseInt(mFr[3]),parseInt(mFr[2])-1,parseInt(mFr[1])));
        if(!d){const mIso=s.match(/^(\d{4})-(\d{2})-(\d{2})/);if(mIso)d=new Date(Date.UTC(+mIso[1],+mIso[2]-1,+mIso[3]));}
        if(!d||isNaN(d.getTime()))continue;
        if(!cles.has(d.getUTCFullYear()+'-'+(d.getUTCMonth()+1)))continue;
        df.push({date:d,horaire:e.horaire||'9H00',ampm:'',conseiller:String(e.conseiller).trim(),orienteur:String(e.orienteur||'').trim()||'—',statut:String(e.statut||'').trim()});
      }
      addTlLog(`✓ ${df.length} ateliers valides`,'ok');
      const cons=conseillersList||[];
      addTlLog(`→ ${cons.length} conseillers : ${cons.join(', ')}`);
      if(df.length===0)throw new Error('Aucun atelier trouvé pour cette période. Vérifiez l\'année et les mois sélectionnés.');
      // xlsxstyle.js (414 Ko) n'est plus dans le <head> d'admin.html : il ne
      // sert qu'ici et à l'import, deux actions sur clic. Le charger à la
      // demande rend l'ouverture d'Admin plus légère pour tout le monde.
      await window.chargerScriptUneFois('xlsxstyle.js?v=1');
      const wb=window.generateCalendrier(df,tlMois[0].y,tlMois,cons,addTlLog);
      const outData=XLSX.write(wb,{type:'base64',bookType:'xlsx'});
      const p2=n=>String(n).padStart(2,'0'),dern=tlMois[tlMois.length-1];
      const fileName=annees.length>1?`Calendrier_ateliers_${tlMois[0].y}-${p2(tlMois[0].m)}_${dern.y}-${p2(dern.m)}.xlsx`:`Calendrier_ateliers_${annees[0]}.xlsx`;
      const dataUrl='data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,'+outData;
      setLastExport({url:dataUrl,name:fileName});
      const a=document.createElement('a');a.href=dataUrl;a.download=fileName;document.body.appendChild(a);a.click();document.body.removeChild(a);
      addTlLog(`✓ "${fileName}" téléchargé`,'ok');
    }catch(err){addTlLog('✗ '+err.message,'err');console.error(err);}
    finally{setTlRunning(false);}
  }

  // ── Export PDF partenaire ─────────────────────────────────
  // Ateliers des années touchées par la période Du / Au (02/10/2026) :
  // l'Admin ne garde que l'année affichée, les autres sont chargées au clic.
  async function ateliersDesAnnees(du,au){
    const a0=parseInt(annee)||new Date().getFullYear();
    const annees=anneesPeriode(du,au,a0);
    if(!annees)throw new Error('Période trop longue : '+ANNEES_MAX+' années au plus');
    if(annees.length===1&&annees[0]===a0)return entries;
    const data=await fetchAll(annees.join(','),{source:'admin'});
    return (data&&data.entries)||[];
  }

  async function handlePrintPDF(){
    // Fenêtre ouverte avant l'attente du chargement : sinon le navigateur la bloque.
    const w=window.open('','_blank');if(!w){showToast('Autorisez les popups pour ce site',false);return;}
    let source;
    try{source=await ateliersDesAnnees(pdfDu,pdfAu);}catch(e){w.close();showToast('❌ '+(e.message||'Erreur réseau'),false);return;}
    const filtered=ateliersPartenaire(source,pdfOrienteur,pdfDu,pdfAu,pdfStatut);
    if(!filtered.length){w.close();showToast('Aucun atelier trouvé pour ce partenaire, ce statut et cette période',false);return;}
    const periode=pdfDu||pdfAu?(pdfDu?'du '+fmtDate(pdfDu):'')+(pdfDu&&pdfAu?' ':'')+(pdfAu?'au '+fmtDate(pdfAu):''):'';
    const title=(pdfOrienteur?'Ateliers — '+pdfOrienteur:'Ateliers numériques — Tous partenaires')+(pdfStatut?' — '+pdfStatut:'')+(periode?' — '+periode:'');
    const rows=filtered.map(e=>`<tr><td>${htmlEsc(fmtDate(e.date))}</td><td>${htmlEsc(e.horaire)}</td><td>${htmlEsc(e.statut)}</td><td>${htmlEsc(e.thematique)}</td><td>${htmlEsc(e.commune)}</td><td>${htmlEsc(e.lieu)}</td><td>${htmlEsc(e.orienteur)}</td><td>${htmlEsc(e.conseiller)}</td><td>${htmlEsc(String(e.inscrits??''))}</td><td>${htmlEsc(String(e.presents??''))}</td></tr>`).join('');
    const html=`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><title>${htmlEsc(title)}</title><style>body{font-family:Arial,sans-serif;font-size:10px;margin:20px;}h2{font-size:14px;color:#1e3a8a;margin-bottom:4px;}p.sub{color:#718096;font-size:9px;margin-bottom:12px;}table{width:100%;border-collapse:collapse;}th{background:#1e3a8a;color:#fff;padding:5px 7px;text-align:left;font-size:9px;}td{border:1px solid #e2e8f0;padding:4px 7px;vertical-align:top;}tr:nth-child(even) td{background:#f7fafc;}@page{margin:15mm;}</style></head><body><h2>${htmlEsc(title)}</h2><p class="sub">${filtered.length} ateliers — Imprimé le ${new Date().toLocaleDateString('fr-FR')}</p><table><thead><tr><th>Date</th><th>Horaire</th><th>Statut</th><th>Thématique</th><th>Commune</th><th>Lieu</th><th>Orienteur</th><th>Conseiller</th><th>Inscrits</th><th>Présents</th></tr></thead><tbody>${rows}</tbody></table><script>window.print();<\/script></body></html>`;
    w.document.write(html);w.document.close();
    addLog('Export PDF partenaire "'+(pdfOrienteur||'Tous')+'" — '+filtered.length+' ateliers','ok');
  }

  // ── Export ICS partenaire ─────────────────────────────────
  const allOrienteurs=React.useMemo(()=>[...new Set(entries.map(e=>(e.orienteur||'').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b)),[entries]);

  async function handleExportICS(){
    let source;
    try{source=await ateliersDesAnnees(icsDu,icsAu);}catch(e){showToast('❌ '+(e.message||'Erreur réseau'),false);return;}
    const filtered=ateliersPartenaire(source,icsOrienteur,icsDu,icsAu,icsStatut);
    if(!filtered.length){showToast('Aucun atelier trouvé pour ce partenaire, ce statut et cette période',false);return;}
    const icsContent=buildICS(filtered);
    const blob=new Blob([icsContent],{type:'text/calendar;charset=utf-8'});
    const url=URL.createObjectURL(blob);
    const safeName=(icsOrienteur||'Tous_partenaires').replace(/[^a-zA-Z0-9_\-]/g,'_');
    const a=document.createElement('a');a.href=url;a.download='Ateliers_'+safeName+'.ics';document.body.appendChild(a);a.click();document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('✅ Calendrier "'+(icsOrienteur||'tous partenaires')+'" téléchargé ('+filtered.length+' ateliers)');
    addLog('Export ICS partenaire "'+(icsOrienteur||'Tous')+'" — '+filtered.length+' ateliers','ok');
  }

  const[maintenanceOn,setMaintenanceOn]=React.useState(false);
  const[maintenanceMsg,setMaintenanceMsg]=React.useState('');
  const[maintenanceSaving,setMaintenanceSaving]=React.useState(false);
  const[maintenanceLoaded,setMaintenanceLoaded]=React.useState(false);
  const[stockOrdiDraft,setStockOrdiDraft]=React.useState(STOCK_ORDINATEURS);
  const[stockOrdiSaving,setStockOrdiSaving]=React.useState(false);
  React.useEffect(()=>{
    fetchConfig().then(res=>{
      if(res.ok&&res.config){
        setMaintenanceOn(res.config['maintenance']==='true');setMaintenanceMsg(res.config['maintenance_msg']||'');
        if(res.config['stock_ordinateurs'])setStockOrdiDraft(parseInt(res.config['stock_ordinateurs'])||STOCK_ORDINATEURS);
      }
      setMaintenanceLoaded(true);
    }).catch(()=>setMaintenanceLoaded(true));
  },[]);
  async function handleSaveStockOrdi(){
    const n=parseInt(stockOrdiDraft);
    if(!n||n<1){showToast('⚠️ Nombre invalide',false);return;}
    setStockOrdiSaving(true);
    try{
      await apiFetch('setConfig',{key:'stock_ordinateurs',value:String(n)});
      STOCK_ORDINATEURS=n;setStockOrdiDraft(n);
      showToast('✅ Stock ordinateurs mis à jour ('+n+')');
      addLog('Stock ordinateurs → '+n,'ok');
    }catch(err){showToast('❌ '+err.message,false);}
    finally{setStockOrdiSaving(false);}
  }
  async function handleSaveMaintenance(newState){
    setMaintenanceSaving(true);
    try{
      await apiFetch('setConfig',{key:'maintenance',value:String(newState)});
      await apiFetch('setConfig',{key:'maintenance_msg',value:maintenanceMsg});
      setMaintenanceOn(newState);
      showToast(newState?'🔧 Maintenance activée':'✅ Application remise en ligne');
      addLog('Maintenance '+(newState?'activée':'désactivée'),'ok');
    }catch(err){showToast('❌ '+err.message,false);}
    finally{setMaintenanceSaving(false);}
  }
  const STATUT_COLOR={'Planifié':'#9683EC','Réalisé':'#70AD47','Annulé':'#FF5050','Non réalisé':'#FFC000','Reporté':'#ED7D31'};

  // Sections repliables (demande du 05/11/2026) : un clic sur le titre ouvre ou ferme ;
  // fermées à l'arrivée, celles ouvertes restent ouvertes dans ce navigateur.
  const LS_SECTIONS=lsKey('admin_sections_ouvertes');
  const lireOuvertes=()=>{try{const v=JSON.parse(localStorage.getItem(LS_SECTIONS)||'[]');return Array.isArray(v)?v:[];}catch(_){return [];}};
  const titreSection=s=>{const h=s.querySelector(':scope>h3');return h?h.textContent.trim():'';};
  React.useEffect(()=>{
    if(!adminRef.current)return;
    const ouv=lireOuvertes();
    adminRef.current.querySelectorAll('.admin-section').forEach(s=>{if(ouv.includes(titreSection(s)))s.setAttribute('data-ouvert','1');else s.removeAttribute('data-ouvert');});
  });
  function basculerSection(ev){
    const h=ev.target.closest('h3');const s=h&&h.parentElement;
    if(!s||!s.classList.contains('admin-section')||!adminRef.current||!adminRef.current.contains(s))return;
    const t=titreSection(s);const ouv=lireOuvertes().filter(x=>x!==t);
    if(s.getAttribute('data-ouvert')==='1')s.removeAttribute('data-ouvert');else{s.setAttribute('data-ouvert','1');ouv.push(t);}
    try{localStorage.setItem(LS_SECTIONS,JSON.stringify(ouv));}catch(_){}
  }
  return CE(React.Fragment,null,
    CE('style',null,'.admin-replie .admin-section:has(>h3):not([data-ouvert="1"])>*:not(h3){display:none!important}'
      +'.admin-replie .admin-section:has(>h3):not([data-ouvert="1"])>h3{margin-bottom:0}'
      +'.admin-replie .admin-section>h3{cursor:pointer;user-select:none}'
      +'.admin-replie .admin-section>h3::after{content:"▾";margin-left:auto;font-size:13px;color:#94a3b8;transition:transform .2s}'
      +'.admin-replie .admin-section:not([data-ouvert="1"])>h3::after{transform:rotate(-90deg)}'),
    CE('div',{ref:adminRef,className:'admin-replie',onClick:basculerSection},

      CE('div',{className:'admin-section'},
        CE('h3',null,'🎨 Couleurs des conseillers'),
        CE('p',{style:{fontSize:12,color:'#4a5568',marginBottom:16}},"Personnalisez la couleur de chaque conseiller numérique. S'applique au bandeau, au formulaire et aux cartes."),
        CE('div',{style:{display:'flex',flexDirection:'column',gap:10}},
          (conseillersList||Object.keys(CONSEILLER_COLORS)).map(c=>{
            const hexVal=(colorDraft[c]||'#6B7280').toUpperCase();
            return CE('div',{key:c,style:{display:'flex',alignItems:'center',gap:12,padding:'10px 14px',background:'#f8fafc',borderRadius:10,border:'1.5px solid #e2e8f0'}},
              CE('input',{type:'color',value:(colorDraft[c]||'#6B7280').toLowerCase(),onChange:e=>setColorDraft(d=>({...d,[c]:e.target.value.toUpperCase()})),style:{width:44,height:44,borderRadius:8,border:'none',cursor:'pointer',padding:2,background:'none',flexShrink:0}}),
              CE('div',{style:{width:36,height:36,borderRadius:8,background:colorDraft[c]||'#6B7280',flexShrink:0,boxShadow:'0 2px 6px rgba(0,0,0,.15)'}}),
              CE('span',{style:{flex:1,fontWeight:700,fontSize:14,color:'#1a202c'}},c),
              CE('input',{type:'text',value:hexVal,maxLength:7,onChange:e=>setColorDraft(d=>({...d,[c]:e.target.value.toUpperCase()})),onBlur:e=>{const v=e.target.value;if(/^#[0-9A-Fa-f]{6}$/.test(v))setColorDraft(d=>({...d,[c]:v.toUpperCase()}));else setColorDraft(d=>({...d,[c]:colorDraft[c]||'#6B7280'}));},style:{width:88,fontFamily:'monospace',fontSize:13,fontWeight:700,color:'#1a202c',padding:'6px 10px',border:'1.5px solid #e2e8f0',borderRadius:8,background:'#fff',textAlign:'center'}}),
              CE('button',{onClick:()=>{const orig=CONSEILLER_COLORS[c]||'#6B7280';setColorDraft(d=>({...d,[c]:orig}));},style:{padding:'4px 10px',border:'1px solid #e2e8f0',borderRadius:6,fontSize:11,color:'#718096',cursor:'pointer',background:'#fff',flexShrink:0}},'↩ Reset')
            );
          })
        ),
        CE('button',{className:'btn btn-primary',style:{marginTop:16},onClick:handleSaveColors,disabled:colorSaving},colorSaving?'…':'💾 Sauvegarder les couleurs')
      ),

      visibility&&CE('div',{className:'admin-section'},
        CE('h3',null,'👁️ Visibilité — Frontend conseillers'),
        CE('p',{style:{fontSize:12,color:'#4a5568',marginBottom:12}},"Choisissez les onglets visibles dans l'interface conseiller."),
        VIS_ITEMS.map(item=>CE('div',{key:item.key,className:'toggle-row'},
          CE('div',null,CE('div',{className:'toggle-label'},item.label),CE('div',{className:'toggle-sub'},item.sub)),
          CE('label',{className:'tgl'},CE('input',{type:'checkbox',checked:!!visibility[item.key],onChange:()=>setVisibility(v=>({...v,[item.key]:!v[item.key]}))}),CE('span',{className:'tgl-track'}))
        )),
        CE('button',{className:'btn btn-primary',style:{marginTop:16},onClick:handleSaveVisibility,disabled:visSaving},visSaving?'…':'💾 Enregistrer la visibilité')
      ),

      // Page des travailleurs sociaux (AG-042) : un interrupteur par type de
      // public (Listes → Types de public), décision du 04/11/2026. Éteint = ses
      // ateliers ne partent pas vers la page (tri fait par l'API). Clés à plat
      // « ts_public:<type> » de la config « visibility », même enregistrement
      // que la visibilité d'Index. Absent = allumé.
      visibility&&CE('div',{className:'admin-section'},
        CE('h3',null,'👁️ Visibilité — Page travailleurs sociaux'),
        CE('p',{style:{fontSize:12,color:'#4a5568',marginBottom:12}},"Choisissez les types de public dont les ateliers s'affichent sur la page des travailleurs sociaux. Un type éteint : ses ateliers n'y apparaissent pas. Même règle pour « Ouvert à tous » : seuls les ateliers des interrupteurs allumés leur parviennent. Les travailleurs sociaux filtrent par période et par commune."),
        [...new Set([...(PUBLICS||[]),...Object.keys(visibility).filter(k=>k.indexOf('ts_public:')===0).map(k=>k.slice(10))])].filter(p=>String(p).trim()).map(p=>{const k='ts_public:'+p;return CE('div',{key:k,className:'toggle-row'},
          CE('div',null,CE('div',{className:'toggle-label'},'👥 '+p),CE('div',{className:'toggle-sub'},visibility[k]===false?'Ateliers cachés aux travailleurs sociaux':'Ateliers visibles par les travailleurs sociaux')),
          CE('label',{className:'tgl'},CE('input',{type:'checkbox',checked:visibility[k]!==false,onChange:()=>setVisibility(v=>({...v,[k]:v[k]===false}))}),CE('span',{className:'tgl-track'}))
        );}),
        // « Ouvert à tous » choisi par l'Admin, plus par le TS (AG-053, demande de
        // l'utilisateur du 06/11/2026), sur le modèle des types de public. Clés
        // absentes : Oui visibles, Non cachés (option a) — même lecture que l'API.
        ['Oui','Non'].map((o,n)=>{const k='ts_ouvert:'+o;const on=o==='Oui'?visibility[k]!==false:visibility[k]===true;return CE('div',{key:k,className:'toggle-row',style:n===0?{marginTop:12,borderTop:'1px solid #e2e8f0',paddingTop:12}:undefined},
          CE('div',null,CE('div',{className:'toggle-label'},'🔓 Ouvert à tous : '+o),CE('div',{className:'toggle-sub'},on?'Ateliers visibles par les travailleurs sociaux':'Ateliers cachés aux travailleurs sociaux')),
          CE('label',{className:'tgl'},CE('input',{type:'checkbox',checked:on,onChange:()=>setVisibility(v=>({...v,[k]:!on}))}),CE('span',{className:'tgl-track'}))
        );}),
        CE('button',{className:'btn btn-primary',style:{marginTop:16},onClick:handleSaveVisibility,disabled:visSaving},visSaving?'…':'💾 Enregistrer la visibilité')
      ),
      CE(VueAccesTS,null),

      // Coupée : liseré et fond du thème, comme les autres sections (clair et sombre) ; active : rouge vif.
      CE('div',{className:'admin-section',style:maintenanceOn?{border:'2px solid #dc2626',background:'rgba(220,38,38,.08)'}:undefined},
        CE('h3',null,'🔧 Mode Maintenance'),
        CE('p',{style:{fontSize:12,color:'#4a5568',marginBottom:16}},"Activez pour bloquer l'accès à l'interface conseiller."),
        maintenanceLoaded&&CE('div',null,
          CE('div',{style:{display:'flex',alignItems:'center',gap:16,marginBottom:14,padding:'12px 16px',background:maintenanceOn?'rgba(220,38,38,.10)':'rgba(22,163,74,.10)',borderRadius:10,border:'1px solid '+(maintenanceOn?'#fca5a5':'#86efac')}},
            CE('div',{style:{flex:1}},
              CE('div',{style:{fontWeight:700,fontSize:14,color:maintenanceOn?'#dc2626':'#16a34a'}},maintenanceOn?'🔴 Maintenance ACTIVE':'🟢 Application en ligne'),
              CE('div',{style:{fontSize:12,color:'#718096',marginTop:2}},maintenanceOn?'Les conseillers voient l\'écran de maintenance.':'Les conseillers ont accès normalement.')
            ),
            CE('label',{className:'tgl',style:{flexShrink:0}},
              CE('input',{type:'checkbox',checked:maintenanceOn,disabled:maintenanceSaving,onChange:e=>handleSaveMaintenance(e.target.checked)}),
              CE('span',{className:'tgl-track'})
            )
          ),
          CE('div',null,
            CE('label',{style:{fontSize:12,fontWeight:600,color:'#4a5568',display:'block',marginBottom:6}},'Message (optionnel)'),
            CE('input',{type:'text',value:maintenanceMsg,onChange:e=>setMaintenanceMsg(e.target.value),placeholder:'Ex: Retour dans 10 minutes.',style:{width:'100%',padding:'8px 12px',border:'1.5px solid #e2e8f0',borderRadius:8,fontSize:13,boxSizing:'border-box'}}),
            CE('button',{onClick:()=>handleSaveMaintenance(maintenanceOn),disabled:maintenanceSaving,style:{marginTop:8,padding:'6px 16px',background:'#1e3a8a',color:'#fff',border:'none',borderRadius:6,fontSize:12,fontWeight:600,cursor:'pointer'}},maintenanceSaving?'…':'💾 Sauver le message')
          )
        )
      ),

      CE('div',{className:'admin-section'},
        CE('h3',null,'🖥️ Stock ordinateurs'),
        CE('p',{style:{fontSize:12,color:'#4a5568',marginBottom:16}},"Nombre d'ordinateurs disponibles pour le prêt aux participants — utilisé par l'onglet Gestion ordi pour détecter les dépassements de stock."),
        CE('div',{style:{display:'flex',alignItems:'center',gap:10}},
          CE('input',{type:'number',min:1,value:stockOrdiDraft,onChange:e=>setStockOrdiDraft(e.target.value),style:{width:90,padding:'8px 12px',border:'1.5px solid #e2e8f0',borderRadius:8,fontSize:14,fontWeight:700,textAlign:'center'}}),
          CE('button',{onClick:handleSaveStockOrdi,disabled:stockOrdiSaving,style:{padding:'8px 16px',background:'#1e3a8a',color:'#fff',border:'none',borderRadius:6,fontSize:12,fontWeight:600,cursor:'pointer'}},stockOrdiSaving?'…':'💾 Enregistrer')
        )
      ),
      CE('div',{className:'admin-section'},
        CE('h3',null,'📅 Export Timeline Ateliers'),
        CE('p',{style:{fontSize:12,color:'#4a5568',marginBottom:14}},'Génère le planning timeline des mois choisis, sur une ou deux années. Conseillers pris depuis la sidebar.'),
        CE('div',{style:{display:'flex',gap:12,alignItems:'flex-end',flexWrap:'wrap',marginBottom:tlInvalide||tlTropLong?6:10}},
          CE('div',null,CE('label',null,'Début'),CE('div',{style:{display:'flex',gap:6,marginTop:4}},
            CE('select',{value:moisDeb,onChange:e=>changeMoisDeb(+e.target.value)},MOIS_CAL.map((m,i)=>CE('option',{key:i,value:i+1},m))),
            CE('select',{value:anDeb,onChange:e=>{setAnDeb(+e.target.value);setLastExport(null);}},tlAnnees.map(a=>CE('option',{key:a,value:a},a))))),
          CE('div',null,CE('label',null,'Fin'),CE('div',{style:{display:'flex',gap:6,marginTop:4}},
            CE('select',{value:moisFin,onChange:e=>changeMoisFin(+e.target.value)},MOIS_CAL.map((m,i)=>CE('option',{key:i,value:i+1},m))),
            CE('select',{value:anFin,onChange:e=>{setAnFin(+e.target.value);setLastExport(null);}},tlAnnees.map(a=>CE('option',{key:a,value:a},a))))),
          CE('button',{className:'btn btn-success',style:{alignSelf:'flex-end'},disabled:tlRunning||tlInvalide||tlTropLong,onClick:handleExport},
            tlRunning?CE('span',null,CE('span',{className:'spinner'}),'Génération…'):'📥 Générer & Télécharger')
        ),
        (tlInvalide||tlTropLong)&&CE('p',{style:{fontSize:12,color:'#c53030',marginBottom:10}},tlInvalide?'⚠️ Le début doit être antérieur ou égal à la fin.':'⚠️ 24 mois au plus.'),
        !(tlInvalide||tlTropLong)&&CE('div',{style:{display:'flex',gap:8,marginBottom:12,flexWrap:'wrap'}},
          CE('span',{style:{fontSize:12,background:'#ebf8ff',border:'1px solid #bee3f8',color:'#2b6cb0',borderRadius:6,padding:'3px 10px'}},
            tlAutres.length?`📊 ${conseillersList?conseillersList.length:0} conseillers · ateliers ${tlAutres.join(', ')} chargés au clic`
              :`📊 ${entries.filter(e=>{if(!e.date||!e.conseiller)return false;const m=String(e.date).match(/^(\d{4})-(\d{2})/);return m&&tlMois.some(x=>x.y===parseInt(m[1])&&x.m===parseInt(m[2]));}).length} ateliers · ${conseillersList?conseillersList.length:0} conseillers`),
          CE('span',{style:{fontSize:12,background:'#f0fff4',border:'1px solid #9ae6b4',color:'#276749',borderRadius:6,padding:'3px 10px'}},
            `📅 ${MOIS_SHORT_CAL[moisDeb-1]} ${anDeb} → ${MOIS_SHORT_CAL[moisFin-1]} ${anFin}`)
        ),
        tlLogs.length>0&&CE('div',{style:{background:'#f8fafc',border:'1px solid #e2e8f0',borderRadius:8,padding:'10px 14px',maxHeight:160,overflowY:'auto',fontSize:12}},
          tlLogs.map((l,i)=>CE('div',{key:i,className:'log-entry log-'+l.type,style:{marginBottom:4}},CE('span',{className:'log-time'},l.t+' '),CE('span',null,l.msg)))
        ),
        lastExport&&CE('div',{style:{marginTop:10,padding:'10px 14px',background:'#f0fff4',border:'1px solid #9ae6b4',borderRadius:8,display:'flex',alignItems:'center',gap:10,fontSize:13}},
          CE('span',null,'📎 Si le téléchargement ne s\'est pas lancé :'),
          CE('a',{href:lastExport.url,download:lastExport.name,style:{color:'#276749',fontWeight:700,textDecoration:'underline'}},lastExport.name)
        )
      ),
      CE('div',{className:'admin-section'},
        CE('h3',null,'📆 Export Partenaire (.ics)'),
        CE('p',{style:{fontSize:12,color:'#4a5568',marginBottom:14}},'Génère un fichier calendrier (.ics) importable dans Google Calendar, Outlook ou Apple Calendar.'),
        CE('div',{style:{display:'flex',gap:12,alignItems:'flex-end',flexWrap:'wrap',marginBottom:12}},
          CE('div',{style:{flex:1,minWidth:200}},
            CE('label',{style:{display:'block',fontSize:12,fontWeight:600,color:'#4a5568',marginBottom:4}},'Partenaire (orienteur)'),
            CE('select',{value:icsOrienteur,onChange:e=>setIcsOrienteur(e.target.value),style:{width:'100%',padding:'8px 10px',border:'1.5px solid #e2e8f0',borderRadius:8,fontSize:13}},
              CE('option',{value:''},'— Tous les partenaires —'),
              allOrienteurs.map(o=>CE('option',{key:o,value:o},o))
            )
          ),
          CE('div',null,CE('label',{style:{display:'block',fontSize:12,fontWeight:600,color:'#4a5568',marginBottom:4}},'Du'),
            CE('input',{type:'date',value:icsDu,max:icsAu||undefined,onChange:e=>setIcsDu(e.target.value),style:{padding:'7px 8px',border:'1.5px solid #e2e8f0',borderRadius:8,fontSize:13}})),
          CE('div',null,CE('label',{style:{display:'block',fontSize:12,fontWeight:600,color:'#4a5568',marginBottom:4}},'Au'),
            CE('input',{type:'date',value:icsAu,min:icsDu||undefined,onChange:e=>setIcsAu(e.target.value),style:{padding:'7px 8px',border:'1.5px solid #e2e8f0',borderRadius:8,fontSize:13}})),
          CE('div',null,CE('label',{style:{display:'block',fontSize:12,fontWeight:600,color:'#4a5568',marginBottom:4}},'Statut'),
            CE('select',{value:icsStatut,onChange:e=>setIcsStatut(e.target.value),style:{padding:'8px 10px',border:'1.5px solid #e2e8f0',borderRadius:8,fontSize:13}},
              CE('option',{value:''},'Tous'),
              STATUTS.map(x=>CE('option',{key:x,value:x},x)))),
          CE('button',{className:'btn btn-primary',onClick:handleExportICS,disabled:!entries.filter(e=>e.date).length,style:{whiteSpace:'nowrap'}},'📥 Télécharger .ics')
        ),
        CE('div',{style:{fontSize:12,color:'#718096',background:'#f7fafc',border:'1px solid #e2e8f0',borderRadius:8,padding:'8px 12px'}},
          CE('span',{style:{fontWeight:600}},'Comment utiliser : '),
          'Google Calendar → Autres agendas → Importer. Outlook → Fichier → Ouvrir. Apple Calendar → double-clic sur le fichier.'
        )
      ),
      CE('div',{className:'admin-section'},
        CE('h3',null,'🖨️ Export Partenaire (PDF)'),
        CE('p',{style:{fontSize:12,color:'#4a5568',marginBottom:14}},'Génère une fiche imprimable avec le listing des ateliers par partenaire. Ouvre une fenêtre d\'impression.'),
        CE('div',{style:{display:'flex',gap:12,alignItems:'flex-end',flexWrap:'wrap',marginBottom:12}},
          CE('div',{style:{flex:1,minWidth:200}},
            CE('label',{style:{display:'block',fontSize:12,fontWeight:600,color:'#4a5568',marginBottom:4}},'Partenaire (orienteur)'),
            CE('select',{value:pdfOrienteur,onChange:e=>setPdfOrienteur(e.target.value),style:{width:'100%',padding:'8px 10px',border:'1.5px solid #e2e8f0',borderRadius:8,fontSize:13}},
              CE('option',{value:''},'— Tous les partenaires —'),
              allOrienteurs.map(o=>CE('option',{key:o,value:o},o))
            )
          ),
          CE('div',null,CE('label',{style:{display:'block',fontSize:12,fontWeight:600,color:'#4a5568',marginBottom:4}},'Du'),
            CE('input',{type:'date',value:pdfDu,max:pdfAu||undefined,onChange:e=>setPdfDu(e.target.value),style:{padding:'7px 8px',border:'1.5px solid #e2e8f0',borderRadius:8,fontSize:13}})),
          CE('div',null,CE('label',{style:{display:'block',fontSize:12,fontWeight:600,color:'#4a5568',marginBottom:4}},'Au'),
            CE('input',{type:'date',value:pdfAu,min:pdfDu||undefined,onChange:e=>setPdfAu(e.target.value),style:{padding:'7px 8px',border:'1.5px solid #e2e8f0',borderRadius:8,fontSize:13}})),
          CE('div',null,CE('label',{style:{display:'block',fontSize:12,fontWeight:600,color:'#4a5568',marginBottom:4}},'Statut'),
            CE('select',{value:pdfStatut,onChange:e=>setPdfStatut(e.target.value),style:{padding:'8px 10px',border:'1.5px solid #e2e8f0',borderRadius:8,fontSize:13}},
              CE('option',{value:''},'Tous'),
              STATUTS.map(x=>CE('option',{key:x,value:x},x)))),
          CE('button',{className:'btn btn-danger',onClick:handlePrintPDF,disabled:!entries.filter(e=>e.date).length,style:{whiteSpace:'nowrap'}},'🖨️ Imprimer / PDF')
        )
      ),
      CE(ChangerMotDePasse,{adminConseiller}),
      CE(ReinitialiserMotDePasseCollegue,{conseillers:conseillersList})
    )
  );
}


// (évite les conflits de hoisting inter-scripts)
window.VueAdmin = VueAdminV10;

ReactDOM.createRoot(document.getElementById('root')).render(CE(App));
