// Fonctions pures extraites de shared.js — testables avec Node.js (node --test)
// Ces fonctions ne dépendent ni du DOM, ni de React, ni d'un état mutable.

// ── Constantes partagées ───────────────────────────────────
const MOIS  = ['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc'];
const JOURS = ['Dim','Lun','Mar','Mer','Jeu','Ven','Sam'];
const COMMUNE_MAP = {
  'TEMPLE SUR LOT':'LE TEMPLE SUR LOT',
  'VILLENEUVE-SUR-LOT':'VILLENEUVE SUR LOT',
};

// ── Communes ───────────────────────────────────────────────
function normCommune(s){
  if(!s)return'';
  return s.replace(/\s*\(\d+\)\s*/g,'').trim();
}
function normalizeCommune(c){
  const stripped=normCommune(String(c||'').toUpperCase());
  return COMMUNE_MAP[stripped]||stripped||String(c||'').trim();
}

// ── Texte ──────────────────────────────────────────────────
function stripAccents(str){
  return String(str||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
}
// Libellés de graphiques : n caractères au plus, « … » compris.
function trunc(s,n){
  s=String(s||'');
  return s.length>n?s.slice(0,n-1)+'…':s;
}
function htmlEsc(s){
  return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ── Dates ──────────────────────────────────────────────────
function todayLocal(){
  const d=new Date();
  return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function normalizeDate(val){
  if(!val)return'';
  const s=String(val).trim();
  if(/^\d{4}-\d{2}-\d{2}$/.test(s))return s;
  if(/^\d{4}-\d{2}-\d{2}T/.test(s))return s.split('T')[0];
  const m=s.match(/^(\d{2})\/(\d{2})\/(\d{4})/);
  if(m)return`${m[3]}-${m[2]}-${m[1]}`;
  return s;
}
function normalizeHoraire(val){
  if(!val)return'';
  const s=String(val).trim();
  const iso=s.match(/T(\d{2}:\d{2})/);
  if(iso)return iso[1];
  if(/^\d{1,2}[Hh]\d{2}$/.test(s))return s.replace(/[Hh]/,':');
  if(/^\d{1,2}:\d{2}(:\d{2})?$/.test(s))return s.slice(0,5);
  return s;
}
function fmtDate(d){
  if(!d)return'';
  // normalizeDate tronque un éventuel suffixe ISO datetime (T10:00:00.000Z) —
  // GAS peut renvoyer ce format pour une colonne Date non explicitement
  // formatée côté serveur (v11.33 : date_retour_materiel notamment).
  d=normalizeDate(d);
  const[y,m,j]=d.split('-');
  const jour=JOURS[new Date(parseInt(y,10),parseInt(m,10)-1,parseInt(j,10)).getDay()];
  return`${jour} ${j}/${m}/${y}`;
}
function addJoursIso(d,n){
  if(!d)return'';
  const[y,m,j]=d.split('-').map(Number);
  const dt=new Date(y,m-1,j+n);
  return`${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`;
}
function fmtCardDate(d){
  if(!d)return{day:'',month:'',jour:'',year:''};
  const[y,m,j]=d.split('-');
  const jour=JOURS[new Date(parseInt(y,10),parseInt(m,10)-1,parseInt(j,10)).getDay()];
  return{day:j,month:MOIS[parseInt(m,10)-1],jour,year:y};
}

// ── Export ICS ─────────────────────────────────────────────
function escapeICS(s){
  return String(s||'').replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');
}
function foldICSLine(line){
  if(line.length<=75)return line;
  const c=[];
  c.push(line.slice(0,75));
  let i=75;
  while(i<line.length){c.push(' '+line.slice(i,i+74));i+=74;}
  return c.join('\r\n');
}
function parseHoraireICS(h){
  const s=String(h||'09H00').toUpperCase().replace('H',':');
  const p=s.split(':');
  return{hh:String(parseInt(p[0]||9,10)).padStart(2,'0'),mm:String(parseInt(p[1]||0,10)).padStart(2,'0')};
}
function parseDateICS(d){
  const m=String(d||'').match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m?{y:m[1],mo:m[2],j:m[3]}:null;
}
// Durée d'un atelier en minutes (AG-017, 03/10/2026) : par demi-heure, de
// 30 min à 8 h ; 1 h 30 par défaut, et pour un atelier saisi avant (vide).
const DUREE_DEFAUT=90;
// « Ouvert à tous » (AG-047, 04/11/2026) : Oui / Non, obligatoire à la
// création ; les ateliers d'avant valent « Non ». Filtre : 'Tous', 'Oui' ou
// 'Non' ; appliqué comme les autres filtres de l'Historique, tuiles comprises (AG-048).
const OUVERT_A_TOUS_CHOIX=['Oui','Non'];
// Planning, vue Mois (AG-051, 05/11/2026) : une demi-journée ne montre que ses ateliers actifs ;
// les inactifs (annulé, non réalisé, reporté) n'y apparaissent jamais — seuls, la case reste vide
// (décision de l'utilisateur). Ils restent dans l'Historique et la vue Semaine.
const STATUTS_INACTIFS=['Annulé','Non réalisé','Reporté'];
function ateliersDemiCase(liste){
  const l=liste||[];
  const actifs=l.filter(e=>!STATUTS_INACTIFS.includes(e&&e.statut));
  return {visibles:actifs};
}
function filtrerOuvertATous(liste,choix){
  if(!OUVERT_A_TOUS_CHOIX.includes(choix))return liste;
  return (liste||[]).filter(e=>(e&&e.ouvert_a_tous==='Oui'?'Oui':'Non')===choix);
}
const DUREES_ATELIER=Array.from({length:16},(_,i)=>(i+1)*30);
function dureeArrondie(min){
  const v=parseFloat(min);
  return v>0?Math.min(Math.max(Math.round(v/30)*30,30),480):'';
}
function fmtDuree(min){
  const n=parseInt(min,10);if(!(n>0))return '';
  const h=Math.floor(n/60),m=n%60;
  return h?(h+' h'+(m?' '+String(m).padStart(2,'0'):'')):(m+' min');
}
// Titre du rendez-vous dans l'agenda : « Atelier <partenaire> » (12/10/2026), sinon la thématique.
function titreAgenda(e){
  return 'Atelier'+(e.orienteur&&String(e.orienteur).trim()?' '+String(e.orienteur).trim():(e.thematique?' '+e.thematique:''));
}
// Ateliers annulés à retirer d'Outlook (05/11/2026) : l'essai d'un .ics d'annulation a créé « Annulé : … »
// à côté du rendez-vous au lieu de le retirer (Outlook classique). Cause non établie : rendez-vous peut-être
// créés dans Outlook puis importés (UID différent), ou annulation ignorée pour un rendez-vous importé.
// Liste à copier : date, heure et titre exact, triés, pour les retrouver et les supprimer à la main.
function listeSuppressionOutlook(evts){
  return (evts||[]).filter(e=>e&&e.date)
    .slice().sort((a,b)=>String(a.date+(a.horaire||'')).localeCompare(String(b.date+(b.horaire||''))))
    .map(e=>fmtDate(e.date)+(e.horaire?' '+e.horaire:'')+' — '+titreAgenda(e)+(e.commune?' ('+e.commune+')':''))
    .join('\n');
}
function buildICS(evts){
  const out=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Ateliers Numerique 47//FR','CALSCALE:GREGORIAN','METHOD:PUBLISH'];
  for(const e of evts){
    const pd=parseDateICS(e.date);if(!pd)continue;
    const{hh,mm}=parseHoraireICS(e.horaire);
    const dts=`${pd.y}${pd.mo}${pd.j}T${hh}${mm}00`;
    // Fin = début + durée (1 h 30 si non saisie), calculée en UTC pour
    // franchir minuit sans dépendre du fuseau de l'appareil.
    const f=new Date(Date.UTC(+pd.y,+pd.mo-1,+pd.j,+hh,+mm)+(parseInt(e.duree,10)>0?parseInt(e.duree,10):DUREE_DEFAUT)*60000);
    const p2=n=>String(n).padStart(2,'0');
    const dte=`${f.getUTCFullYear()}${p2(f.getUTCMonth()+1)}${p2(f.getUTCDate())}T${p2(f.getUTCHours())}${p2(f.getUTCMinutes())}00`;
    // Titre « Atelier <partenaire> » (12/10/2026, demande de l'utilisateur) ;
    // thématique, commune et le reste dans le corps.
    const summary=escapeICS(titreAgenda(e));
    const location=escapeICS([e.lieu,e.commune].filter(Boolean).join(', '));
    const descParts=[
      e.thematique&&'Thématique : '+e.thematique,
      e.commune&&'Commune : '+e.commune,
      e.conseiller&&'Conseiller : '+e.conseiller,
      e.orienteur&&'Orienteur : '+e.orienteur,
      e.statut&&'Statut : '+e.statut,
      e.public&&'Public : '+e.public,
      (e.inscrits!==''&&e.inscrits!=null)&&'Inscrits : '+e.inscrits,
      (e.presents!==''&&e.presents!=null)&&'Présents : '+e.presents,
      // Matériel (12/10/2026) : ordinateurs prêtés, dates de prélèvement et de retour.
      parseInt(e.nb_ordinateurs,10)>0&&'Ordinateurs prêtés : '+parseInt(e.nb_ordinateurs,10),
      e.date_prelevement_materiel&&'Prélèvement du matériel : '+fmtDate(e.date_prelevement_materiel),
      e.date_retour_materiel&&'Retour du matériel : '+fmtDate(e.date_retour_materiel),
      e.remarques&&'Remarques : '+e.remarques,
    ].filter(Boolean);
    out.push('BEGIN:VEVENT','DTSTART:'+dts,'DTEND:'+dte,'SUMMARY:'+summary);
    if(location)out.push('LOCATION:'+location);
    if(descParts.length)out.push('DESCRIPTION:'+escapeICS(descParts.join('\n')));
    out.push('UID:'+e._id+'@ateliers-newgen','END:VEVENT');
  }
  out.push('END:VCALENDAR');
  return out.map(foldICSLine).join('\r\n') + '\r\n';
}

// Sortie compacte du Journal, à coller dans une conversation avec Claude.
// Coller 200 lignes brutes coûte cher et noie l'information : ce qui sert au
// diagnostic, c'est le taux de perte, le temps réellement passé à attendre
// des réponses mortes, et SURTOUT la répartition dans le temps — la panne de
// livraison Apps Script frappe par fenêtres (mesuré le 18/09/2026), pas par
// appel. L'appli est nommée dans l'en-tête : les deux journaux sont
// identiques à l'écran, et des mesures ont déjà été attribuées au mauvais
// projet le 19/09/2026.
function resumeLogsTexte(logs, appli){
  var gas = (logs||[]).filter(function(l){ return l && typeof l.msg === 'string' && /^(GAS|API) /.test(l.msg); });
  if(!gas.length) return 'JOURNAL ' + appli + ' : aucun appel serveur enregistré.';
  var lus = [];
  gas.forEach(function(l){
    // Suffixe « (file N s) » toléré : lignes journalisées du 22 au 23/09/2026.
    var m = l.msg.match(/^(?:GAS|API) (\S+) #(\S+) — (.+) en ([\d.]+) s(?: \(file [\d.]+ s\))?$/);
    if(!m) return;
    var d = l.ts ? new Date(l.ts) : null;
    lus.push({
      action: m[1], essai: m[2], motif: m[3], sec: parseFloat(m[4]),
      // 'annulé' : le jumeau a repondu, l'appel a ete arrete. Ni reussite ni
      // perte — il sort des deux comptes (AG-006).
      annule: m[3].indexOf('annulé') === 0,
      ko: m[3].indexOf('ok') !== 0 && m[3].indexOf('annulé') !== 0 && m[3].indexOf('serveur') !== 0,
      // Refus serveur (ok:false, motif « serveur : ») : livre, donc ni une
      // perte ni un succes — compte a part (AG-004, 22/09/2026).
      refus: m[3].indexOf('serveur') === 0,
      // Le doublon d'une lecture porte le numero de son jumeau suivi de 'b'
      // (gasLectureDoublee, shared.js). C'est la seule trace du doublage dans
      // le journal, et elle suffit a le mesurer — voir plus bas.
      doublon: /b$/.test(m[2]),
      heure: l.t || (d ? d.toLocaleTimeString('fr-FR') : '?'),
      h: d ? ('0' + d.getHours()).slice(-2) : '??',
      jour: d ? d.toLocaleDateString('fr-FR', {day:'2-digit', month:'2-digit'}) : ''
    });
  });
  if(!lus.length) return 'JOURNAL ' + appli + ' : ' + gas.length + ' lignes d\'appel, aucune au format attendu.';
  var ko = lus.filter(function(x){ return x.ko; });
  var refus = lus.filter(function(x){ return x.refus; });
  var okSec = lus.filter(function(x){ return !x.ko && !x.annule && !x.refus; }).map(function(x){ return x.sec; }).sort(function(a,b){ return a-b; });
  var med = okSec.length ? okSec[Math.floor(okSec.length/2)] : 0;
  var p90 = okSec.length ? okSec[Math.min(okSec.length-1, Math.floor(okSec.length*0.9))] : 0;
  var perdu = ko.reduce(function(a,x){ return a + x.sec; }, 0);
  var grouper = function(cle){
    var g = {};
    lus.forEach(function(x){ g[x[cle]] = g[x[cle]] || {ko:0, n:0}; g[x[cle]].n++; if(x.ko) g[x[cle]].ko++; });
    return Object.keys(g).sort().map(function(k){ return k + ': ' + g[k].ko + '/' + g[k].n; }).join('  ');
  };
  var prem = lus[lus.length-1], der = lus[0];
  var l = [];
  l.push('JOURNAL ' + appli + ' — ' + lus.length + ' appels serveur');
  l.push('periode (heure locale) : ' + prem.jour + ' ' + prem.heure + ' -> ' + der.jour + ' ' + der.heure);
  var reels = lus.filter(function(x){ return !x.annule; });
  l.push('perdus : ' + ko.length + '/' + reels.length + ' (' + Math.round(ko.length/reels.length*100) + '%)'
    + (reels.length !== lus.length ? '  [+' + (lus.length-reels.length) + ' doublons annules, hors compte]' : ''));
  if(refus.length) l.push('refus serveur (livres, hors pertes) : ' + refus.length + ' — '
    + refus.slice(0, 5).map(function(x){ return x.heure + ' ' + x.action + ' ' + x.motif; }).join(' | '));
  l.push('durees livrees : mediane ' + med.toFixed(1) + 's | p90 ' + p90.toFixed(1) + 's');
  l.push('temps passe a attendre des reponses mortes : ' + Math.round(perdu) + 's');
  // ── Ce que rapporte le doublage, et pourquoi le taux ci-dessus trompe ──
  // Quand l'un des deux appels aboutit, gasLectureDoublee ANNULE l'autre, et
  // un appel annule n'est pas journalise (shared.js, branche ctrl.inutile).
  // Consequence, relevee le 22/09/2026 : si le doublon gagne, l'original
  // perdu DISPARAIT du journal. Le taux de pertes affiche ci-dessus est donc
  // SOUS-ESTIME ici, alors qu'il est complet sur ateliers-cd47_NextStep, qui
  // ne double pas. Ne jamais comparer les deux taux directement.
  // En contrepartie, chaque ligne « #Nb ok » est une lecture que le doublage a
  // sauvee : le doublon n'est lance qu'au bout de GAS_HEDGE_MS, et s'il gagne
  // c'est que l'original n'avait toujours pas repondu.
  var doublons = lus.filter(function(x){ return x.doublon; });
  if(doublons.length){
    var sauves = doublons.filter(function(x){ return !x.ko && !x.annule && !x.refus; }).length;
    var dAnnules = doublons.filter(function(x){ return x.annule; }).length;
    // « non annules » et non « partis » : un doublon annule par un original
    // tardif ne comptait pas, ce qui rendait ce taux incomparable a celui du
    // banc, calcule lui sur ok/(ok+ko+annules) — AG-006, amendements 2 et 3.
    l.push('doublons non annules : ' + (doublons.length - dAnnules)
      + ' — ' + sauves + ' ont sauve la lecture, '
      + (doublons.length - dAnnules - sauves) + ' en echec'
      + (dAnnules ? '  (+' + dAnnules + ' annules, le jumeau avait repondu)' : ''));
    // Le taux de sauvetage n'est pas une constante de la strategie : si les
    // pertes etaient independantes, un doublon reussirait avec la probabilite
    // 1 - p. Le rapport des deux dit lequel des deux modeles colle :
    // proche de 1 = pertes independantes, nettement < 1 = pertes correlees
    // dans le temps, et c'est la que le doublage rapporte le moins.
    var base = doublons.length - dAnnules;
    if(base){
      var tauxSauv = sauves / base;
      var attendu = 1 - (ko.length / reels.length);
      l.push('  taux de sauvetage ' + Math.round(tauxSauv*100) + '%'
        + ' vs ' + Math.round(attendu*100) + '% attendu si les pertes etaient independantes'
        + (attendu > 0 ? '  (rapport ' + (tauxSauv/attendu).toFixed(2) + ')' : ''));
      l.push('  a lire avec le taux de pertes du meme releve, jamais seul :'
        + ' il suit 1 - pertes, ce n est pas une constante du doublage');
    }
  }else{
    l.push('doublons non annules : aucun — toutes les lectures ont repondu avant le doublage');
  }
  l.push('');
  l.push('par action (perdus/total) : ' + grouper('action'));
  l.push('par heure  (perdus/total) : ' + grouper('h'));
  if(ko.length){
    l.push('');
    l.push('echecs' + (ko.length > 25 ? ' (25 derniers sur ' + ko.length + ')' : '') + ' :');
    ko.slice(0, 25).forEach(function(x){
      l.push('  ' + x.jour + ' ' + x.heure + '  ' + x.action + ' #' + x.essai + '  ' + x.motif + '  ' + x.sec.toFixed(1) + 's');
    });
  }
  return l.join('\n');
}

// admin_app.js l'appelle via window ; les tests Node via module.exports.
if (typeof window !== 'undefined') window.resumeLogsTexte = resumeLogsTexte;

// ── Années chargées (AG-007, 23/09/2026) ────────────────────────────────────
// La valeur d'année est une chaîne « 2026 » ou « 2026,2027 » (plusieurs années
// chargées en un seul appel getAll?years=). Stockée telle quelle dans f_annee :
// une ancienne valeur « 2026 » se relit sans migration.
function anneesListe(s) {
  var vues = {}, l = [];
  String(s || '').split(',').forEach(function (x) {
    x = String(x).trim();
    if (/^\d{4}$/.test(x) && !vues[x]) { vues[x] = true; l.push(x); }
  });
  l.sort();
  return l.length ? l : [String(new Date().getFullYear())];
}
// Année de référence des vues qui n'en gèrent qu'une (Roadmap, Admin) :
// l'année EN COURS si elle est chargée, sinon la plus récente. « La plus
// récente » seule ouvrait Roadmap sur 2027 en septembre 2026, activité réelle
// hors plage (AG-007, amendement de la session B, point 3).
function anneeReference(s) {
  var l = anneesListe(s), c = jourParis().slice(0, 4);   // heure de Paris (AG-081)
  return l.indexOf(c) >= 0 ? c : l[l.length - 1];
}
function anneeIncluse(s, date) { return anneesListe(s).indexOf(String(date || '').slice(0, 4)) >= 0; }
// Années chargées par défaut (01/01/2027) : de janvier à septembre N-1 et N ;
// d'octobre à décembre N et N+1 (sans N+1, Disponibilités affichait libres des
// jours de janvier déjà pris, 13/10/2026). jour = 'AAAA-MM-JJ', heure de Paris.
function anneesParDefaut(jour) {
  jour = jour || jourParis();
  var c = +jour.slice(0, 4);
  return +jour.slice(5, 7) >= 10 ? c + ',' + (c + 1) : (c - 1) + ',' + c;
}
// ANNEES_MAX : la limite de getAll (api_annees) ; au-delà, les plus récentes sont gardées.
const ANNEES_MAX = 6;
function ajouterAnnee(s, a) { return anneesListe(s + ',' + a).slice(-ANNEES_MAX).join(','); }
// Années à charger pour un export du … au … (bornes vides : année a0). null si
// la période dépasse ANNEES_MAX : on refuse, jamais de coupe silencieuse.
function anneesPeriode(du, au, a0) {
  var de = du ? +du.slice(0, 4) : a0, a = au ? +au.slice(0, 4) : a0, l = [];
  if (!(de <= a)) return [a0];
  if (a - de + 1 > ANNEES_MAX) return null;
  for (var y = de; y <= a; y++) l.push(y);
  return l;
}
// Choix mémorisé (Index) : ajusté UNE fois par période (periodeAnnees), ensuite
// le choix du conum est respecté. Janv.-sept. : N+1 (ajoutée d'office par
// l'ancienne règle) est retirée et N-1 reprise ; oct.-déc. : N+1 ajoutée, N-1 retirée.
function periodeAnnees(jour) { return jour.slice(0, 4) + (+jour.slice(5, 7) >= 10 ? 'b' : 'a'); }
function anneesAjustees(v, jour) {
  var c = +jour.slice(0, 4), l = anneesListe(v);
  if (+jour.slice(5, 7) >= 10) {
    var sans = l.filter(function (a) { return a !== String(c - 1); });
    return ajouterAnnee(sans.concat(String(c)).join(','), c + 1);
  }
  // L'année devenue courante est toujours ajoutée (décision du 01/01/2027, AG-081).
  if (l.indexOf(String(c + 1)) < 0) return ajouterAnnee(l.join(','), c);
  return ajouterAnnee(l.filter(function (a) { return a !== String(c + 1); }).concat(String(c)).join(','), c - 1);
}
// Années proposées au sélecteur : celles où la base contient des ateliers
// (getAll.annees_base), l'année en cours, N+1 dès octobre et les années déjà
// cochées ; jamais d'année future avant octobre. Liste inconnue (pas encore
// reçue) : N-1 et N.
function anneesProposees(base, value, jour) {
  jour = jour || jourParis();
  var c = +jour.slice(0, 4), max = +jour.slice(5, 7) >= 10 ? c + 1 : c;
  var l = (base && base.length ? base.map(String) : [String(c - 1)])
    .filter(function (a) { return /^20\d\d$/.test(a) && +a <= max; });
  return anneesListe(l.concat(String(c), max > c ? String(max) : [], anneesListe(value)).join(','));
}
// Années dont on connaît tous les ateliers, sur la période du … au … : les
// années chargées, plus celles sans aucun atelier en base (base =
// getAll.annees_base). Base inconnue : les seules années chargées.
function anneesConnues(charge, base, du, au) {
  var l = anneesListe(charge);
  if (base) for (var y = +String(du).slice(0, 4); y <= +String(au).slice(0, 4); y++)
    if (base.map(String).indexOf(String(y)) < 0 && l.indexOf(String(y)) < 0) l.push(String(y));
  return l.sort();
}
// Un atelier enregistré ajoute son année à la liste de la base, sans attendre
// la prochaine lecture.
function noterAnneeBase(date) {
  var a = String(date || '').slice(0, 4);
  if (typeof window !== 'undefined' && window.ANNEES_BASE && /^20\d\d$/.test(a) && window.ANNEES_BASE.indexOf(a) < 0)
    window.ANNEES_BASE = window.ANNEES_BASE.concat(a).sort();
}
if (typeof window !== 'undefined') {
  window.anneesListe = anneesListe; window.anneeReference = anneeReference;
  window.anneeIncluse = anneeIncluse; window.anneesParDefaut = anneesParDefaut; window.ajouterAnnee = ajouterAnnee; window.ANNEES_MAX = ANNEES_MAX;
  window.anneesProposees = anneesProposees; window.anneesPeriode = anneesPeriode;
  window.anneesConnues = anneesConnues; window.noterAnneeBase = noterAnneeBase;
  window.periodeAnnees = periodeAnnees; window.anneesAjustees = anneesAjustees;
}

// Une suppression dont la réponse s'est perdue a quand même été faite : son
// renvoi automatique reçoit alors « Entrée introuvable » (constaté le
// 23/09/2026 : delete #1 perdu à 12 s, #2 refusé, ❌ affiché alors que
// l'atelier avait bien disparu du classeur). L'atelier n'existe plus, c'est le
// résultat voulu. SEUL ce message compte comme réussite : « Feuille
// introuvable » reste une vraie panne.
function suppressionAboutie(res) {
  return !!res && (res.ok === true || res.error === 'Entrée introuvable');
}
if (typeof window !== 'undefined') window.suppressionAboutie = suppressionAboutie;

// ── Cloisonnement du stockage local ─────────────────────────────────────────
// Les deux applis (ateliers-cd47_NextStep et ATELIERS_NEWGEN) sont servies
// depuis la MÊME origine GitHub Pages — maswaddpt47-cmyk.github.io — et
// localStorage est cloisonné par origine, PAS par chemin. Des clés identiques
// des deux côtés les font donc écrire l'une sur l'autre.
// Constaté le 21/09/2026 sur le journal des opérations : les lignes des deux
// projets n'en formaient qu'une seule série, ce qui rendait toute mesure de
// latence inattribuable. Mêmes collisions sur le conseiller connecté, le
// thème, l'année filtrée, le minuteur d'inactivité et le cache d'ateliers.
// Toute clé de stockage passe désormais par lsKey().
const APP_NS = 'nextstep';
// Nom affiché dans les titres (connexion, accueil) : le code des écrans est
// identique dans les deux applis, seul APP_NS les distingue.
const NOM_APPLI = APP_NS === 'newgen' ? 'NewGen' : 'NextStep';
function lsKey(k) { return APP_NS + ':' + k; }

// Migration unique depuis les clés d'avant le cloisonnement, pour ne pas
// réinitialiser les préférences des conseillers. On ne copie que si la clé
// cloisonnée est absente : rejouer la migration ne doit jamais écraser un
// réglage déjà fait. Les anciennes clés sont laissées en place — un onglet
// resté sur la version précédente les écrit encore, et les supprimer ici lui
// ferait perdre ses réglages en cours de session.
// 'adm_logs' est volontairement exclu : ses lignes mélangent les deux projets,
// elles ne sont attribuables à aucun des deux, donc pas exploitables.
const LS_A_MIGRER = [
  'adm_conseiller', 'adm_dark', 'adm_sidebar_pinned', 'adm_last_activity',
  'cal_moisDeb', 'cal_moisFin', 'f_annee', 'f_dark', 'sidebar_pinned',
];
// Nom du drapeau, cloisonné comme le reste.
const LS_MIGRATION_FAITE = '_migration_faite';
function migrerLocalStorage(store) {
  if (!store) return 0;
  // UNE SEULE FOIS par navigateur. Rejouée à chaque chargement, la migration
  // ressuscitait une clé que l'utilisateur venait de supprimer : « 👤 Changer »
  // vide la clé cloisonnée, l'ancienne clé partagée existe toujours, et le
  // rechargement suivant la recopiait — l'identité quittée revenait
  // (constaté le 22/09/2026).
  try { if (store.getItem(lsKey(LS_MIGRATION_FAITE))) return 0; } catch (e) { return 0; }
  var n = 0;
  LS_A_MIGRER.forEach(function (k) {
    try {
      if (store.getItem(lsKey(k)) === null && store.getItem(k) !== null) {
        store.setItem(lsKey(k), store.getItem(k));
        n++;
      }
    } catch (e) {}
  });
  try { store.setItem(lsKey(LS_MIGRATION_FAITE), String(Date.now())); } catch (e) {}
  return n;
}
// Copie des ateliers que NEWGEN gardait dans localStorage
// (« ateliers_cache_<année> ») : jamais effacée, même à la déconnexion, donc
// lisible sur un poste partagé (audit du 01/10/2026, registre RGPD fiche T3).
// Le cache est retiré ; cette purge efface les copies restées dans les
// navigateurs. Appelée par les deux sites : ils partagent l'origine, donc le
// même localStorage. Clés relevées d'abord, effacées ensuite (effacer pendant
// le parcours décale les index).
function purgerCacheAteliers(store) {
  if (!store) return 0;
  var cles = [];
  try {
    for (var i = 0; i < store.length; i++) {
      var k = store.key(i);
      if (/^((newgen|nextstep):)?ateliers_cache_/.test(k)) cles.push(k);
    }
  } catch (e) { return 0; }
  cles.forEach(function (k) { try { store.removeItem(k); } catch (e) {} });
  return cles.length;
}
if (typeof window !== 'undefined') {
  try { migrerLocalStorage(window.localStorage); } catch (e) {}
  try { purgerCacheAteliers(window.localStorage); } catch (e) {}
}

// ── Anomalie de chiffres : plus de présents que d'inscrits ───────────────────
// Repris de l'ancienne « Vérification cohérence » de l'Admin (retirée le
// 25/09/2026) : seul de ses contrôles que l'onglet Anomalies ne faisait pas.
// Ici et non dans logic.js : NEWGEN ne charge pas logic.js dans ses pages.
// Un champ vide ou non numérique n'est pas une anomalie de chiffres.
function presentsSuperieursInscrits(e) {
  const txt = v => String(v == null ? '' : v).trim();
  if (!/^\d+$/.test(txt(e && e.presents)) || !/^\d+$/.test(txt(e && e.inscrits))) return false;
  return parseInt(txt(e.presents), 10) > parseInt(txt(e.inscrits), 10);
}

// ── Inscrits alignés sur les présents (04/12/2026, règle de l'utilisateur) ──────
// Quand les présents dépassent les inscrits (les deux étant des nombres), les inscrits prennent la valeur des
// présents : les collègues ne corrigeaient pas, d'où des taux > 100 %. Modifie l'atelier en place (le type du
// champ est gardé) et dit s'il a changé quelque chose. Même règle côté API (api_valider_atelier), qui fait foi.
function alignerInscrits(e) {
  const txt = v => String(v == null ? '' : v).trim();
  if (!e || !/^\d+$/.test(txt(e.presents)) || !/^\d+$/.test(txt(e.inscrits))) return false;
  const p = parseInt(txt(e.presents), 10);
  if (p <= parseInt(txt(e.inscrits), 10)) return false;
  e.inscrits = typeof e.inscrits === 'number' ? p : String(p);
  return true;
}

// ── Suivi des collègues : prototype du bac à sable (04/12/2026, projet AG-070 / AG-071) ───────────────
// Coller la liste des présents d'un atelier, la rapprocher des fiches déjà connues, rattacher le groupe en une fois.
// Prototype : les fiches restent dans le navigateur (aucun envoi au serveur) tant que le stockage n'est pas tranché.
const SUIVI_OUTILS = ['Mail pro', 'Extranet', 'Vote électronique', 'Intranet', 'Teams / visio', 'Agenda / calendrier', 'Entretiens professionnels', 'Session Windows', 'Autre'];
const SUIVI_NATURES = ['Prise en main', 'Dépannage', 'Accompagnement', 'Autre'];   // hypothèse : seule « Prise en main » est vue sur la capture du suivi
const SUIVI_RESOLU = ['Sans objet', 'Oui', 'Partiellement', 'Non'];   // « Sans objet » : hors du taux de résolution, rien n'est fabriqué
function normCollegue(s) {
  return String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[^a-z0-9]+/g, ' ').trim();   // œ/æ comme l'API (collegues_norm)
}
function cleCollegue(c) { return normCollegue(c && c.nom) + '|' + normCollegue(c && c.prenom); }
// Texte collé (une personne par ligne) → lignes {nom, prenom, fonction, service, site}. Colonnes séparées par une tabulation
// (copier depuis Excel) ou un point-virgule ou une virgule : Nom ; Prénom ; Fonction ; Service ; Site. Sans séparateur : « Prénom NOM » ou « NOM Prénom ».
function decouperLigneCsv(ligne, sep) {   // guillemets CSV : un séparateur entre guillemets reste dans la valeur, "" = un guillemet
  const out = []; let cur = '', q = false;
  for (let i = 0; i < ligne.length; i++) {
    const ch = ligne[i];
    if (q) { if (ch === '"') { if (ligne[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"' && cur.trim() === '') { q = true; cur = ''; }
    else if (ch === sep) { out.push(cur.trim()); cur = ''; }
    else cur += ch;
  }
  out.push(cur.trim());
  return out;
}
// En-têtes reconnus (comparés sans accent ni casse) → champ. Un export GDIN et le modèle ont des ordres différents : on lit par nom.
const SUIVI_ENTETES = { nom: 'nom', prenom: 'prenom', prenoms: 'prenom', fonction: 'fonction', service: 'service', site: 'site', 'date de naissance': 'naissance', naissance: 'naissance', telephone: 'telephone', tel: 'telephone', mail: 'mail', email: 'mail', courriel: 'mail', adresse: 'adresse' };
const SUIVI_ORDRE = ['nom', 'prenom', 'fonction', 'service', 'site', 'naissance', 'telephone', 'mail', 'adresse'];   // ordre sans en-tête
// Excel retire le 0 initial d'un numéro lu comme nombre : 9 chiffres commençant par 1-9, sans indicatif, retrouvent leur 0 (07/12/2026).
function suiviTelephone(t) {
  const s = String(t == null ? '' : t).trim();
  return /^[1-9]([ .\-]?\d){8}$/.test(s) ? '0' + s : s;
}
function analyserListeCollegues(texte) {
  const lignes = String(texte == null ? '' : texte).split(/\r?\n/).map(l => l.replace(/^\s*(?:[-•*]|\d+[.)])\s+/, '').trim()).filter(Boolean);
  if (!lignes.length) return [];
  const sep = lignes.some(l => l.includes('\t')) ? '\t' : (lignes.some(l => l.includes(';')) ? ';' : (lignes.some(l => l.includes(',')) ? ',' : null));
  let ordre = SUIVI_ORDRE, debut = 0;
  if (sep) {
    const e = decouperLigneCsv(lignes[0], sep).map(normCollegue);
    if (e[0] === 'nom' && (e[1] === 'prenom' || e[1] === 'prenoms')) {   // première ligne = en-tête : colonnes lues par nom, inconnues ignorées
      ordre = e.map(x => SUIVI_ENTETES[x] || (/^date de naissance\b/.test(x) ? 'naissance' : /^(telephone|tel)\b/.test(x) ? 'telephone' : '')); debut = 1;   // « Date de naissance (JJ/MM/AAAA) » du masque vierge
    }
  }
  return lignes.slice(debut).map(l => {
    if (!sep) return { ...nomPrenom(l), fonction: '', service: '', site: '' };
    const c = decouperLigneCsv(l, sep), v = {};
    ordre.forEach((k, i) => { if (k && c[i] !== undefined && !(k in v)) v[k] = c[i]; });
    const np = v.prenom ? { nom: v.nom || '', prenom: v.prenom } : nomPrenom(v.nom || '');   // prénom absent : « Prénom NOM » dans la première colonne
    const r = { ...np, fonction: v.fonction || '', service: v.service || '', site: v.site || '' };
    const naiss = naissanceDepuisTexte(v.naissance); if (naiss) r.naissance = naiss;
    if (v.telephone) r.telephone = suiviTelephone(v.telephone); if (v.mail) r.mail = v.mail; if (v.adresse) r.adresse = v.adresse;
    // Refus motivé, jamais d'omission silencieuse : date illisible, contact invalide, colonne décalée (un mail ou un numéro dans Fonction/Service/Site).
    const decale = [r.fonction, r.service, r.site].some(x => /@/.test(x) || /^[0-9 +().\-]{6,}$/.test(x));
    if (v.naissance && !naiss) r.erreur = 'Date de naissance illisible : « ' + String(v.naissance).trim().slice(0, 20) + ' » (attendu JJ/MM/AAAA, depuis 1940).';
    else if (suiviContactRaison(r)) r.erreur = suiviContactRaison(r);
    else if (decale) r.erreur = 'Colonnes décalées : un mail ou un numéro se trouve dans Fonction, Service ou Site (ligne non importée).';
    return r;
  });
}
// « Prénom NOM » ou « NOM Prénom » : les mots tout en majuscules forment le nom ; sinon le dernier mot.
function nomPrenom(texte) {
  const mots = String(texte || '').trim().split(/\s+/).filter(Boolean);
  const maj = mots.filter(m => m.length > 1 && m === m.toUpperCase() && /[A-ZÀ-Ý]/.test(m));
  if (maj.length && maj.length < mots.length) return { nom: maj.join(' '), prenom: mots.filter(m => !maj.includes(m)).join(' ') };
  if (mots.length <= 1) return { nom: mots[0] || '', prenom: '' };
  return { nom: mots[mots.length - 1], prenom: mots.slice(0, -1).join(' ') };
}
// Rapproche les lignes collées des fiches connues. statut : 'existant' (fiche retrouvée), 'nouveau', 'doublon' (déjà plus haut
// dans la liste), 'a_confirmer' (une fiche datée de même nom, ligne sans date : à confirmer), 'incomplet' (pas de nom). memeNom : une fiche de même nom existe avec un autre prénom (homonyme possible).
function rapprocherCollegues(lignes, fiches) {
  const parNom = new Map();
  (fiches || []).forEach(f => { const n = normCollegue(f.nom); parNom.set(n, (parNom.get(n) || 0) + 1); });
  const vues = new Set();
  return (lignes || []).map(l => {
    const cle = cleCollegue(l);
    if (!normCollegue(l.nom)) return { ...l, statut: 'incomplet', ficheId: null, memeNom: false };
    if (l.erreur) return { ...l, statut: 'refuse', ficheId: null, memeNom: false };
    const cleVue = cle + '|' + (l.naissance || '');   // deux homonymes de dates différentes ne sont pas un doublon
    if (vues.has(cleVue)) return { ...l, statut: 'doublon', ficheId: null, memeNom: false };
    vues.add(cleVue);
    // Même nom et même prénom : plusieurs fiches possibles si leurs années de naissance diffèrent (homonymes).
    const candidates = (fiches || []).filter(f => cleCollegue(f) === cle && suiviMemeIdentite(f, l));
    if (candidates.length === 1) {
      // Ligne sans date ni année et fiche trouvée datée : on ne peut pas exclure un homonyme, la personne confirme (06/12/2026).
      const sansDate = !String(l.naissance || '').trim() && !String(l.annee || '').trim();
      if (sansDate && anneeDe(candidates[0])) return { ...l, statut: 'a_confirmer', ficheId: candidates[0].id, memeNom: false };
      return { ...l, statut: 'existant', ficheId: candidates[0].id, memeNom: false };
    }
    if (candidates.length > 1) return { ...l, statut: 'homonyme', ficheId: null, memeNom: false };
    return { ...l, statut: 'nouveau', ficheId: null, memeNom: (parNom.get(normCollegue(l.nom)) || 0) > 0 };
  });
}
// Année de naissance facultative : 4 chiffres, de 1940 à l'année en cours. '' = non renseignée.
function anneeNaissanceValide(v, anneeCourante) {
  const t = String(v == null ? '' : v).trim();
  if (t === '') return true;
  return /^\d{4}$/.test(t) && +t >= 1940 && +t <= (anneeCourante || new Date().getFullYear());
}
// Date de naissance facultative (AAAA-MM-JJ, date réelle, 1940 à aujourd'hui). '' = non renseignée. AG-077, 06/12/2026.
function naissanceValide(v, aujourdhui) {
  const t = String(v == null ? '' : v).trim();
  if (t === '') return true;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (!m) return false;
  const dt = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (dt.getUTCFullYear() !== +m[1] || dt.getUTCMonth() !== +m[2] - 1 || dt.getUTCDate() !== +m[3]) return false;
  return +m[1] >= 1940 && t <= (aujourdhui || new Date().toISOString().slice(0, 10));
}
// « JJ/MM/AAAA » (ou « AAAA-MM-JJ ») → « AAAA-MM-JJ » ; '' si illisible ou invalide.
function naissanceDepuisTexte(v) {
  const t = String(v == null ? '' : v).trim();
  const m = /^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/.exec(t);
  const iso = m ? m[3] + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0') : t;
  return naissanceValide(iso) ? iso : '';
}
function anneeDe(f) { return String((f && f.annee) || '').trim() || String((f && f.naissance) || '').slice(0, 4); }
// Même nom et même prénom, et rien ne les distingue : deux fiches sont en conflit sauf si les deux dates de naissance sont
// connues et différentes ou, à défaut, si les deux années sont connues et différentes (règle d'identité, AG-077).
function suiviMemeIdentite(a, b) {
  if (cleCollegue(a) !== cleCollegue(b)) return false;
  const na = String(a.naissance || '').trim(), nb = String(b.naissance || '').trim();
  if (na && nb) return na === nb;
  const x = anneeDe(a), y = anneeDe(b);
  return !(x && y && x !== y);
}
// Contacts d'une fiche (téléphone, mail, adresse) : jamais envoyés au serveur (AG-077, option A). Renvoie la raison d'un refus, ou ''.
function suiviContactRaison(c) {
  const tel = String((c && c.telephone) || '').trim(), mail = String((c && c.mail) || '').trim();
  if (tel && !(/^[0-9 +().\-]{6,20}$/.test(tel))) return 'Téléphone : chiffres, espaces, + ( ) . - seulement (6 à 20 caractères).';
  if (mail && !(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail) && mail.length <= 120)) return 'Mail : adresse invalide.';
  return '';
}
// Export pour GDIN (local uniquement) : une ligne par fiche, avec ses contacts conservés sur l'appareil.
function suiviCsvGdin(d, contacts) {
  const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  const c = contacts || {};
  const jjmmaaaa = n => /^\d{4}-\d{2}-\d{2}$/.test(n || '') ? n.slice(8) + '/' + n.slice(5, 7) + '/' + n.slice(0, 4) : '';
  const lignes = [['Nom', 'Prénom', 'Date de naissance', 'Téléphone', 'Mail', 'Adresse', 'Fonction', 'Service', 'Site'].map(q).join(';')];
  suiviResume(d).forEach(f => { const k = c[f.id] || {}; lignes.push([f.nom, f.prenom, jjmmaaaa(f.naissance), k.telephone, k.mail, k.adresse, f.fonction, f.service, f.site].map(q).join(';')); });
  return lignes.join('\r\n');
}
// Valeurs déjà utilisées pour un champ (service, site, fonction), sans accent ni casse, la graphie la plus fréquente d'abord.
// Clé d'équivalence d'une graphie : casse, accents et espaces seulement (« Pôle A/B » reste différent de « Pôle A B »).
function cleGraphie(s) { return String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim(); }
function suiviValeursConnues(fiches, champ) {
  const m = new Map();
  (fiches || []).forEach(f => {
    const v = String(f[champ] == null ? '' : f[champ]).trim(), k = cleGraphie(v);
    if (!k) return;
    const e = m.get(k) || { n: new Map(), total: 0 };
    e.n.set(v, (e.n.get(v) || 0) + 1); e.total++; m.set(k, e);
  });
  return [...m.values()].sort((a, b) => b.total - a.total).map(e => [...e.n.entries()].sort((a, b) => b[1] - a[1])[0][0]).sort((a, b) => a.localeCompare(b, 'fr'));
}
// Ramène une valeur saisie à la graphie déjà connue quand seuls l'accent ou la casse changent (« rh » → « RH »).
function suiviCanon(fiches, champ, valeur) {
  const v = String(valeur == null ? '' : valeur).trim(), k = cleGraphie(v);
  if (!k) return v;
  const connue = suiviValeursConnues(fiches, champ).find(x => cleGraphie(x) === k);
  return connue || v;
}
// Texte d'un fichier importé (octets) : UTF-8 (avec ou sans BOM), sinon Windows-1252 (export Excel français).
function decoderFichierListe(octets) {
  const b = octets instanceof Uint8Array ? octets : new Uint8Array(octets);
  let t;
  try { t = new TextDecoder('utf-8', { fatal: true }).decode(b); } catch (_) { t = new TextDecoder('windows-1252').decode(b); }
  return t.replace(/^﻿/, '');
}
// ── Statistiques du suivi des collègues (prototype, règles validées par l'utilisateur le 04/12/2026) ─────────
// - Collègues suivis = nombre de fiches (un collègue venu 3 fois : 1 collègue, 3 passages).
// - Taux de résolution = « Oui » / (Oui + Partiellement + Non) ; « Sans objet » est exclu et compté à part.
// - Temps = seulement le temps individuel hors séance ; la durée de l'atelier n'est jamais recopiée dans les fiches.
// periode : { de: 'AAAA-MM-JJ', a: 'AAAA-MM-JJ' } (bornes comprises, facultatives) ; la date d'un passage est celle de son atelier.
function suiviStats(d, periode, entries) {
  const p = periode || {};
  // Date d'un passage : celle de l'atelier tel qu'il est aujourd'hui (un atelier déplacé change de mois) ; la copie
  // gardée dans le passage ne sert que si l'atelier n'est plus dans les années chargées (AG-074, constat de Codex).
  const ateliers = new Map((entries || []).map(e => [e._id, e]));
  const dateDe = r => String((ateliers.get(r.atelierId) || {}).date || r.date || '');
  const dans = r => (!p.de || dateDe(r) >= p.de) && (!p.a || dateDe(r) <= p.a);
  const rs = (d.rattachements || []).filter(dans).map(r => ({ ...r, date: dateDe(r) }));
  const fiche = id => (d.fiches || []).find(f => f.id === id) || {};
  const distincts = l => new Set(l).size;
  const cpt = (liste, cleDe) => { const m = new Map(); liste.forEach(x => cleDe(x).forEach(k => m.set(k, (m.get(k) || 0) + 1))); return m; };
  const oui = rs.filter(r => r.resolu === 'Oui').length, part = rs.filter(r => r.resolu === 'Partiellement').length, non = rs.filter(r => r.resolu === 'Non').length;
  const base = oui + part + non;
  const parGroupe = cleDe => {
    const m = new Map();
    rs.forEach(r => { const k = cleDe(r); const g = m.get(k) || { cle: k, passages: 0, fiches: new Set() }; g.passages++; g.fiches.add(r.ficheId); m.set(k, g); });
    return [...m.values()].map(g => ({ cle: g.cle, passages: g.passages, collegues: g.fiches.size }));
  };
  const tri = (l, parCle) => l.sort((x, y) => parCle ? String(x.cle).localeCompare(String(y.cle)) : (y.passages - x.passages) || String(x.cle).localeCompare(String(y.cle)));
  return {
    collegues: distincts(rs.map(r => r.ficheId)),
    passages: rs.length,
    ateliers: distincts(rs.map(r => r.atelierId).filter(Boolean)),   // un passage sans atelier n'est pas un atelier (AG-078, 06/12/2026)
    suitesOuvertes: rs.filter(suiviSuiteOuverte).length,
    resolution: { oui, partiellement: part, non, sansObjet: rs.length - base, base, taux: base ? Math.round(100 * oui / base) : null },
    minutes: rs.reduce((n, r) => n + (parseInt(r.minutes) || 0), 0),
    parService: tri(parGroupe(r => (fiche(r.ficheId).service || '').trim() || 'Non renseigné')),
    parNature: tri(parGroupe(r => r.nature || 'Non renseignée')),
    parMois: tri(parGroupe(r => String(r.date || '').slice(0, 7) || 'Sans date'), true),
    parOutil: tri([...cpt(rs, r => (r.outils && r.outils.length) ? r.outils : ['Aucun outil précisé'])].map(([cle, passages]) => ({ cle, passages }))),
  };
}
// Choix de période du tableau de bord : « tout », une année « AAAA » ou un mois « AAAA-MM » → bornes.
function suiviPeriode(choix) {
  const c = String(choix || 'tout');
  if (/^\d{4}$/.test(c)) return { de: c + '-01-01', a: c + '-12-31' };
  const m = /^(\d{4})-(\d{2})$/.exec(c);
  if (m) return { de: c + '-01', a: c + '-' + String(new Date(parseInt(m[1]), parseInt(m[2]), 0).getDate()).padStart(2, '0') };
  return {};
}
// Une suite est « ouverte » quand elle est écrite et que le point n'est pas résolu (« Oui »).
// Une suite est ouverte tant qu'elle n'est pas marquée terminée ; l'état est indépendant de « Résolu ? ».
// Anciennes données (suiteClose absent) : ouverte sauf si résolu = Oui.
function suiviSuiteOuverte(r) {
  if (!r || !String(r.suite == null ? '' : r.suite).trim()) return false;
  if (r.suiteClose === true) return false;
  if (r.suiteClose === false) return true;
  return r.resolu !== 'Oui';
}
// Opérations sur les données {fiches, rattachements} : jamais de modification en place, toujours un nouvel objet.
function suiviSupprimerFiche(d, id) { return { ...d, fiches: d.fiches.filter(f => f.id !== id), rattachements: d.rattachements.filter(r => r.ficheId !== id) }; }
// Suppression de plusieurs fiches (sélection multiple) : chaque fiche et ses rattachements ; Corbeille côté serveur (30 jours).
function suiviSupprimerFiches(d, ids) { const s = new Set(ids || []); return { ...d, fiches: d.fiches.filter(f => !s.has(f.id)), rattachements: d.rattachements.filter(r => !s.has(r.ficheId)) }; }
function suiviMajFiche(d, id, champs) { return { ...d, fiches: d.fiches.map(f => f.id === id ? { ...f, ...champs } : f) }; }
function suiviMajRattachement(d, id, champs) { return { ...d, rattachements: d.rattachements.map(r => r.id === id ? { ...r, ...champs } : r) }; }
function suiviRetirerRattachement(d, id) { return { ...d, rattachements: d.rattachements.filter(r => r.id !== id) }; }
// Refuse l'identité d'une autre fiche (même nom et même prénom) : renvoie la raison, ou '' si c'est possible.
function suiviRaisonRefusFiche(d, id, champs) {
  const cible = { ...(d.fiches.find(f => f.id === id) || {}), ...champs };
  if (!normCollegue(cible.nom)) return 'Le nom est obligatoire.';
  if (!naissanceValide(cible.naissance)) return 'La date de naissance n\'est pas valide (JJ/MM/AAAA, depuis 1940), ou reste vide.';
  if (!anneeNaissanceValide(cible.annee)) return 'L\'année de naissance compte 4 chiffres (1940 à l\'année en cours), ou reste vide.';
  return d.fiches.some(f => f.id !== id && suiviMemeIdentite(f, cible)) ? 'Une autre fiche porte déjà ce nom et ce prénom : pour deux homonymes, renseigne la date de naissance des deux.' : '';
}
// Différence entre deux états du suivi (AG-076) : les opérations à envoyer au serveur pour passer de `avant` à `apres`.
// Fiches d'abord (un passage a besoin de sa fiche), suppressions ensuite ; supprimer une fiche emporte ses passages côté serveur.
function suiviDiff(avant, apres) {
  const A = avant || { fiches: [], rattachements: [] }, B = apres || { fiches: [], rattachements: [] };
  const champsF = ['nom', 'prenom', 'annee', 'naissance', 'fonction', 'service', 'site', 'cree'];
  const normF = f => champsF.map(k => String(f[k] == null ? '' : f[k])).join('\u0001');
  const normR = r => JSON.stringify([r.ficheId, r.atelierId, r.date, r.outils || [], r.nature, +r.minutes || 0, r.resolu, r.suite || '', r.autre || '', r.commentaire || '', r.suiteClose === true ? 1 : r.suiteClose === false ? 0 : null]);
  const fa = new Map((A.fiches || []).map(f => [f.id, f])), ra = new Map((A.rattachements || []).map(r => [r.id, r]));
  const fb = new Set((B.fiches || []).map(f => f.id)), ops = [];
  (B.fiches || []).forEach(f => { if (!fa.has(f.id) || normF(fa.get(f.id)) !== normF(f)) ops.push({ op: 'fiche', fiche: f }); });
  (B.rattachements || []).forEach(r => { if (!ra.has(r.id) || normR(ra.get(r.id)) !== normR(r)) ops.push({ op: 'rattachement', r }); });
  (A.fiches || []).forEach(f => { if (!fb.has(f.id)) ops.push({ op: 'supprimerFiche', id: f.id }); });
  const rb = new Set((B.rattachements || []).map(r => r.id));
  (A.rattachements || []).forEach(r => { if (!rb.has(r.id) && fb.has(r.ficheId)) ops.push({ op: 'retirer', id: r.id }); });
  return ops;
}
// Une ligne par fiche : nombre d'ateliers rattachés et suites ouvertes, triées par nom.
function suiviResume(d) {
  return d.fiches.map(f => {
    const rs = d.rattachements.filter(r => r.ficheId === f.id);
    return { ...f, nbAteliers: rs.length, suites: rs.filter(suiviSuiteOuverte) };
  }).sort((x, y) => normCollegue(x.nom + ' ' + x.prenom).localeCompare(normCollegue(y.nom + ' ' + y.prenom)));
}
function suiviChercher(resume, texte) {
  const t = normCollegue(texte);
  if (!t) return resume;
  return resume.filter(f => normCollegue([f.nom, f.prenom, f.fonction, f.service, f.site].join(' ')).includes(t));
}
// Export : une ligne par rattachement (et une ligne pour une fiche sans atelier). Séparateur « ; », guillemets doublés.
function suiviCsv(d, entries) {
  const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  const ent = new Map((entries || []).map(e => [e._id, e]));
  const lignes = [['Nom', 'Prénom', 'Fonction', 'Service', 'Site', 'Date atelier', 'Thème atelier', 'Outils', 'Nature', 'Temps individuel (min)', 'Résolu', 'Précision « Autre »', 'Commentaire', 'Suite'].map(q).join(';')];
  suiviResume(d).forEach(f => {
    const rs = d.rattachements.filter(r => r.ficheId === f.id);
    if (!rs.length) lignes.push([f.nom, f.prenom, f.fonction, f.service, f.site, '', '', '', '', '', '', '', '', ''].map(q).join(';'));
    rs.forEach(r => { const e = ent.get(r.atelierId) || {}; lignes.push([f.nom, f.prenom, f.fonction, f.service, f.site, e.date || r.date || '', e.thematique || '', (r.outils || []).join(', '), r.nature, r.minutes, r.resolu, r.autre || '', r.commentaire || '', r.suite].map(q).join(';')); });
  });
  return lignes.join('\r\n');
}
// Outils précochés d'après le thème de l'atelier (l'utilisateur corrige ensuite).
function outilsPourTheme(theme) {
  const t = normCollegue(theme), r = [];
  const tests = [['Mail pro', /\bmails?\b|messagerie/], ['Extranet', /extranet/], ['Vote électronique', /\bvote/], ['Intranet', /intranet/], ['Teams / visio', /teams|visio/],
    ['Agenda / calendrier', /agenda|calendrier/], ['Entretiens professionnels', /entretien/], ['Session Windows', /session|windows/]];
  tests.forEach(([o, re]) => { if (re.test(t)) r.push(o); });
  return r;
}

// ── Liens Partage47 d'un atelier (AG-065, 19/11/2026) ─────────────────────
// Mêmes règles que l'API (api_lien_partage_valide) : https, hôte partage.lotetgaronne.fr,
// sans identifiants ni port, sans espace ni guillemet. Un lien n'est rendu cliquable
// qu'après ce contrôle : ni « javascript: » ni autre site.
const LIENS_HOTES=['partage.lotetgaronne.fr','www.mentimeter.com','www.menti.com'];   // + Mentimeter (09/12/2026)
const LIENS_MAX=5;
// Raison du refus d'une adresse ('' si acceptée), même règle que l'API (api_lien_partage_raison).
// /public.php (lien de téléchargement interne de Partage47) ne s'ouvre pas, même connecté (20/11/2026).
const LIEN_REFUS_SITE='Seules les adresses https de Partage47 (partage.lotetgaronne.fr) ou de Mentimeter sont acceptées.';
const LIEN_REFUS_PUBLIC='Ce lien Partage47 ne s\'ouvre pas : copiez le lien interne du fichier (barre d\'adresse du fichier ouvert) ou son lien de partage.';
function lienPartageRaison(url){
  const s=String(url==null?'':url).trim();
  if(!s||s.length>500||/[\s\x00-\x1F\x7F"<>\\]/.test(s))return LIEN_REFUS_SITE;
  let u;try{u=new URL(s);}catch(_){return LIEN_REFUS_SITE;}
  if(!(u.protocol==='https:'&&LIENS_HOTES.includes(u.hostname.toLowerCase())&&!u.username&&!u.password&&!u.port))return LIEN_REFUS_SITE;
  let chemin=u.pathname;try{chemin=decodeURIComponent(chemin);}catch(_){}
  return /^\/public\.php(\/|$)/i.test(chemin)?LIEN_REFUS_PUBLIC:'';
}
function lienPartageValide(url){return lienPartageRaison(url)==='';}
// Pastille « nouveaux ateliers » retenue d'une visite à l'autre (20/11/2026). _n est attribué en
// ordre croissant à la création (ecriture.php) ; une restauration de la corbeille garde son numéro.
function maxNAteliers(entries){return (entries||[]).reduce((m,e)=>Math.max(m,parseInt(e&&e._n,10)||0),0);}
// Ateliers créés après le numéro déjà vu. L'Index ne signale que les ateliers
// animés ou co-animés par le conseiller connecté. L'Admin les signale tous.
function nouveauxDepuis(entries,dernierN,moi,siens){
  if(typeof dernierN!=='number'||!(dernierN>=0))return [];   // null >= 0 vaut vrai en JS
  if(siens)return moi?(entries||[]).filter(e=>e&&(parseInt(e._n,10)||0)>dernierN&&(e.conseiller===moi||e.co_animateur===moi)):[];
  return (entries||[]).filter(e=>e&&(parseInt(e._n,10)||0)>dernierN);
}
// Liens d'un atelier, prêts à afficher : tableau [{titre, url}] des seuls liens valides (5 au plus).
function liensAtelier(e){
  let l=e&&e.liens;
  if(typeof l==='string'){try{l=l?JSON.parse(l):[];}catch(_){l=[];}}
  if(!Array.isArray(l))return[];
  return l.filter(x=>x&&typeof x==='object'&&lienPartageValide(x.url)).slice(0,LIENS_MAX)
    .map(x=>({titre:String(x.titre==null?'':x.titre).trim().slice(0,80),url:String(x.url).trim()}));
}

// ── Avis par atelier en graphes (AG-063, 19/11/2026) ───────────────────────
// Agrège les lignes de l'action avisParAtelier (une par atelier, même population
// que le tableau : ateliers datés de la période, tous statuts). Un atelier masqué
// (moins de AVIS_SEUIL avis, vue conseiller) n'entre pas dans les graphes et se
// compte à part. Base des % = tous les avis comptés, « Sans réponse » à part
// (AG-032) ; sujets : chacun une fois par avis, total au-delà de 100 % (AG-035).
// Radar : part des réponses favorables sur les avis qui ont répondu (définition
// d'AG-063, à trancher par l'utilisateur), avec favorables, répondants et
// sans-réponse par axe ; aucun répondant = pct null (« non calculable »).
// Le nombre d'avis d'un atelier est detail.total, lu par l'API dans la même
// requête que les répartitions (Codex, AG-063). Renvoie {erreur:'format'} si une
// ligne non masquée n'a pas le détail attendu (page plus récente que l'API).
const AVIS_GRAPHES_CHOIX = {
  attentes: ['1', '2', '3', '4', '5'], clarte: ['1', '2', '3', '4', '5'],
  rythme: ['Trop lent', 'Adapté', 'Trop rapide'], aise: ['Non', 'Un peu', 'Oui'],
  autonomie: ['Oui', 'Avec de l\'aide', 'Non'],
  sujet: ['Smartphone', 'Messagerie', 'Démarches en ligne', 'Sécurité', 'Intelligence artificielle', 'Autre'],
};
const AVIS_FAVORABLES = {attentes: ['4', '5'], clarte: ['4', '5'], rythme: ['Adapté'], aise: ['Oui'], autonomie: ['Oui']};
function resumeAvisAteliers(lignes) {
  const r = {n: 0, ateliers: 0, masques: {ateliers: 0, avis: 0}, questions: {}};
  const Q = Object.keys(AVIS_GRAPHES_CHOIX);
  Q.forEach(q => { r.questions[q] = {compte: Object.fromEntries(AVIS_GRAPHES_CHOIX[q].map(k => [k, 0])), sans: 0}; });
  for (const l of lignes || []) {
    if (l && l.masque) { r.masques.ateliers++; r.masques.avis += parseInt(l.n, 10) || 0; continue; }
    const d = l && l.detail;
    if (!d || Q.some(q => !d[q] || typeof d[q] !== 'object') || typeof d.sans_sujet !== 'number' || typeof d.total !== 'number') return {erreur: 'format'};
    const n = d.total;
    r.n += n; r.ateliers++;
    Q.forEach(q => {
      const c = r.questions[q].compte;
      let rep = 0;
      AVIS_GRAPHES_CHOIX[q].forEach(k => { const v = parseInt(d[q][k], 10) || 0; c[k] += v; rep += v; });
      if (q !== 'sujet') r.questions[q].sans += Math.max(0, n - rep);
    });
    r.questions.sujet.sans += d.sans_sujet;
  }
  ['attentes', 'clarte'].forEach(q => {
    const c = r.questions[q].compte;
    const rep = Object.values(c).reduce((a, b) => a + b, 0);
    r.questions[q].moyenne = rep ? Math.round(Object.keys(c).reduce((a, k) => a + k * c[k], 0) / rep * 10) / 10 : null;
  });
  r.radar = Object.keys(AVIS_FAVORABLES).map(q => {
    const c = r.questions[q].compte;
    const rep = Object.values(c).reduce((a, b) => a + b, 0);
    const fav = AVIS_FAVORABLES[q].reduce((a, k) => a + (c[k] || 0), 0);
    return {q, fav, rep, sans: r.questions[q].sans, pct: rep ? Math.round(fav / rep * 100) : null};
  });
  return r;
}

// ── Page périmée (16/11/2026) ────────────────────────────────────────────────
// index.html et admin.html n'ont pas de ?v= : un téléphone qui les garde en cache
// charge les anciens scripts, et un correctif « n'arrive jamais ». chargees : les
// src des scripts ?v= de la page ouverte ; publiees : la même liste pour cette
// page, écrite dans version.json par le déploiement. Vrai si un script chargé n'a
// pas la version publiée (plus ancienne ou plus récente : la page ne correspond
// plus). Liste publiée absente ou vide : on ne sait pas, donc faux.
function pagePerimee(chargees, publiees) {
  if (!Array.isArray(chargees) || !Array.isArray(publiees) || publiees.length === 0) return false;
  const lire = s => { const m = String(s || '').match(/^([^?#]+)\?v=(\d+)$/); return m ? { f: m[1], v: m[2] } : null; };
  const pub = {};
  publiees.forEach(s => { const x = lire(s); if (x) pub[x.f] = x.v; });
  return chargees.some(s => { const x = lire(s); return !!x && pub[x.f] !== undefined && pub[x.f] !== x.v; });
}

// ── Anomalies de bilan (AG-061, 16/11/2026) ─────────────────────────────────
// Durée vide : atelier Planifié ou Réalisé sans durée entière positive. Elle est
// comptée 1 h 30 partout (AG-032) : l'anomalie montre ce qui est compté par
// défaut, elle ne change aucun calcul. Les autres statuts ne comptent pas d'heures.
function dureeVide(e) {
  if (!e || (e.statut !== 'Planifié' && e.statut !== 'Réalisé')) return false;
  const txt = String(e.duree == null ? '' : e.duree).trim();
  return !/^\d+$/.test(txt) || parseInt(txt, 10) <= 0;
}
// Jour civil à Paris, 'AAAA-MM-JJ' (AG-061, écart 2 de Codex, 16/11/2026) : « date
// passée » ne doit pas dépendre du fuseau de l'appareil. d : Date (maintenant à défaut).
function jourParis(d) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(d || new Date());
  const g = t => parts.find(p => p.type === t).value;
  return `${g('year')}-${g('month')}-${g('day')}`;
}
// « Planifié » à date passée : la règle des rappels du matin (api/lib/rappels.php,
// statut Planifié et date strictement avant aujourd'hui). today = 'AAAA-MM-JJ'
// (jour de Paris à défaut) ; date absente ou illisible = champ manquant, pas un retard.
function planifiePasse(e, today) {
  if (!e || e.statut !== 'Planifié') return false;
  const d = normalizeDate(e.date);
  return !!d && d < (today || jourParis());
}

// Ordre de l'Historique : date (sens choisi par l'utilisateur), puis, pour
// une même date, ordre chronologique (horaire), puis orienteur pour
// départager deux ateliers à la même heure — toujours croissants. Sans ça,
// deux ateliers du même jour sortaient dans l'ordre d'enregistrement
// (demande de l'utilisateur, 26/09/2026). Horaire ou orienteur vide en dernier.
function comparerHistorique(a, b, sens) {
  const s = sens === -1 ? -1 : 1;
  const da = (a && a.date) || '', db = (b && b.date) || '';
  if (da !== db) return da < db ? -s : s;
  const h = e => String((e && e.horaire) || '').trim().replace(/^(\d):/, '0$1:');
  const ha = h(a), hb = h(b);
  if (ha !== hb) {
    if (!ha) return 1;
    if (!hb) return -1;
    return ha < hb ? -1 : 1;
  }
  const oa = String((a && a.orienteur) || '').trim(), ob = String((b && b.orienteur) || '').trim();
  if (oa === ob) return 0;
  if (!oa) return 1;
  if (!ob) return -1;
  return oa.localeCompare(ob, 'fr', { sensitivity: 'base' });
}

// Tri par ordre de saisie (26/11/2026, demande de l'utilisateur) : `_n` est numéroté à la création de l'atelier
// (croissant), il sert de « date d'entrée » — aucune horodatage de saisie n'est stocké. sens 1 : anciens d'abord,
// -1 : saisis en dernier d'abord. Sans numéro lisible : toujours en dernier. À numéro égal : tri par date.
function comparerSaisie(a, b, sens) {
  const s = sens === -1 ? -1 : 1;
  const n = e => { const v = e && e._n; const x = (v === '' || v === null || v === undefined) ? NaN : Number(v); return Number.isFinite(x) ? x : null; };
  const na = n(a), nb = n(b);
  if (na === null && nb === null) return comparerHistorique(a, b, s);
  if (na === null) return 1;
  if (nb === null) return -1;
  if (na !== nb) return na < nb ? -s : s;
  return comparerHistorique(a, b, s);
}

// AM/PM déduit de l'horaire saisi : avant 12:00 → AM, à partir de 12:00 → PM
// (même seuil que la répartition du Dashboard). Le champ n'est plus saisi
// depuis le 03/10/2026 (AG-018) : l'API l'écrit d'après l'heure de début.
// Horaire illisible → '' (le champ n'est alors pas touché).
function ampmDepuisHoraire(h) {
  const m = /^\s*(\d{1,2})\s*[:hH]/.exec(String(h == null ? '' : h));
  if (!m) return '';
  const heure = parseInt(m[1], 10);
  if (heure > 23) return '';
  return heure < 12 ? 'AM' : 'PM';
}

// Statut proposé d'après la date, tant que le conseiller n'en a pas choisi un
// (lot 1 UX, 01/10/2026) : date passée → Réalisé, aujourd'hui ou plus tard →
// Planifié (un atelier du jour n'a peut-être pas encore eu lieu). Date
// illisible → '' (le statut n'est pas touché). `aujourdhui` au format
// AAAA-MM-JJ, todayLocal() par défaut.
function statutSelonDate(date, aujourdhui) {
  const d = String(date == null ? '' : date);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return '';
  return d < (aujourdhui || todayLocal()) ? 'Réalisé' : 'Planifié';
}

// Tuiles de l'Historique (demande de l'utilisateur, 26/09/2026) : calculées
// sur la liste filtrée SANS le filtre de statut, sinon « Total » ne comptait
// que le statut affiché et Réalisés/Annulés tombaient à 0. Pourcentages sur le
// total. Reportés + Non réalisés regroupés en « autres ». Inscrits et présents
// comptés sur les seuls ateliers réalisés : le taux de présence n'a de sens
// que pour un atelier qui a eu lieu.
// Matériel d'un atelier d'après la case « Classe mobile » du panneau latéral
// (26/09/2026) : ajoute ou retire la Classe mobile, garde le reste. Accepte
// une liste ou un texte « a|b ». Renvoie toujours une liste.
function matierePanneau(entree, mobile) {
  const norm = x => String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '').replace(/s$/, '');
  const brut = entree && entree.materiel;
  const mat = Array.isArray(brut) ? brut : String(brut || '').split('|').map(x => x.trim()).filter(Boolean);
  const sans = mat.filter(m => norm(m) !== 'classemobile');
  return mobile ? [...sans, 'Classe mobile'] : sans;
}

// Anomalie : des ordinateurs prêtés saisis sans « Classe mobile » cochée
// (26/09/2026). Ce nombre n'est compté nulle part dans le stock : à corriger
// (cocher la case, ou vider le nombre).
function ordiSansClasseMobile(e) {
  if (!e || !(parseInt(e.nb_ordinateurs, 10) > 0)) return false;
  const liste = Array.isArray(e.materiel) ? e.materiel
    : String(e.materiel || '').split('|').map(x => x.trim()).filter(Boolean);
  // matierePanneau(…, false) retire la Classe mobile : rien de retiré = absente.
  return matierePanneau(e, false).length === liste.length;
}

// Rendez-vous Outlook envoyés au téléphone par un lien (AG-058, amendements de
// Codex) : charge « 1~le~ignores~du~au~liste », sans nom ni titre. du = base
// absolue des écarts (aujourd'hui ou début de l'export) ; au = fin de l'export,
// vide si l'export ne la donnait pas (couverture inconnue, jamais inventée) ;
// liste = écart en jours depuis du (base 36) + a (matin) / p (après-midi).
// Seules les demi-journées à venir partent. Trop grand : refusé, jamais tronqué
// (des occupations omises passeraient pour libres).
const OLK_MAX = 300;
const _isoOk = d => /^\d{4}-\d{2}-\d{2}$/.test(d) && new Date(d + 'T00:00:00Z').toISOString().slice(0, 10) === d;
const _ecartJours = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000);
function encoderOlk(olk, aujourdhui) {
  if (!olk || !Array.isArray(olk.occupees) || !_isoOk(aujourdhui)) return null;
  const c = olk.couvre && _isoOk(olk.couvre.de) && _isoOk(olk.couvre.a) ? olk.couvre : null;
  const du = c && c.de > aujourdhui ? c.de : aujourdhui, au = c ? c.a : '';
  if (au && au < du) return null;
  const occ = [...new Set(olk.occupees.filter(k => /^\d{4}-\d{2}-\d{2}\|(AM|PM)$/.test(k)
    && k.slice(0, 10) >= du && (!au || k.slice(0, 10) <= au)))].sort();
  if (occ.length > OLK_MAX) return null;
  const items = occ.map(k => _ecartJours(du, k.slice(0, 10)).toString(36) + (k.slice(11) === 'AM' ? 'a' : 'p'));
  return ['1', _isoOk(olk.le) ? olk.le : '', String(Math.max(0, parseInt(olk.ignores, 10) || 0)), du, au, items.join('.')].join('~');
}
// Charge reçue → {le, ignores, couvre, occupees} ou null (version, dates,
// écarts, doublons et taille vérifiés avant toute écriture).
function decoderOlk(chaine) {
  const t = String(chaine || '').split('~');
  if (t.length !== 6 || t[0] !== '1') return null;
  const [, le, ign, du, au, liste] = t;
  if ((le && !_isoOk(le)) || !/^\d{1,4}$/.test(ign) || !_isoOk(du) || (au && (!_isoOk(au) || au < du))) return null;
  const items = liste ? liste.split('.') : [];
  if (items.length > OLK_MAX) return null;
  const occ = [];
  for (const it of items) {
    const m = /^([0-9a-z]{1,3})([ap])$/.exec(it);
    if (!m) return null;
    const n = parseInt(m[1], 36);
    if (n > 3660) return null;
    const d = new Date(Date.parse(du + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
    if (au && d > au) return null;
    occ.push(d + '|' + (m[2] === 'a' ? 'AM' : 'PM'));
  }
  if (new Set(occ).size !== occ.length) return null;
  return { le, ignores: parseInt(ign, 10), couvre: au ? { de: du, a: au } : null, occupees: occ.sort() };
}

// Commune comparée sans accents, casse, tirets ni apostrophes (AG-056) :
// « Villeneuve-sur-Lot » = « VILLENEUVE SUR LOT ».
function cleCommune(x) {
  return stripAccents(String(x || '')).replace(/[-'’]/g, ' ').replace(/\s+/g, ' ').trim();
}

// Jour férié (métropole) d'une date AAAA-MM-JJ : son libellé, sinon '' (AG-054).
// Calculé pour toute année (Pâques par l'algorithme grégorien) : aucune liste
// à tenir à jour d'une année sur l'autre.
const FERIES_PAR_ANNEE = {};
function ferieDe(iso) {
  const d = String(iso || '').slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return '';
  const a = +d.slice(0, 4);
  return (FERIES_PAR_ANNEE[a] = FERIES_PAR_ANNEE[a] || joursFeries(a))[d] || '';
}
// Anomalie « jour férié » (AG-054) : atelier Planifié ou Réalisé (qui a lieu ou
// a eu lieu) daté d'un jour férié. Annulé, Reporté, Non réalisé : pas concernés.
function atelierUnJourFerie(e) {
  return !!e && (e.statut === 'Planifié' || e.statut === 'Réalisé') && !!ferieDe(normalizeDate(e.date));
}

// Vacances scolaires de l'académie de Bordeaux (AG-057) : calendrier
// {periodes: [{debut, fin (dernier jour, inclus), libelle}], du, au} transmis
// par getAll. Libellé de la période qui contient la date, '' hors vacances,
// null si on ne sait pas : calendrier absent ou date hors des jours couverts
// (au-delà du calendrier publié, Codex) — jamais un faux « hors vacances ».
function vacancesDe(iso, cal) {
  const d = String(iso || '').slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return '';
  if (!cal || !Array.isArray(cal.periodes)) return null;
  if ((cal.du && d < cal.du) || (cal.au && d > cal.au)) return null;
  const p = cal.periodes.find(x => x && x.debut <= d && d <= x.fin);
  return p ? String(p.libelle || 'Vacances scolaires') : '';
}
// Atelier avec un collège (choix de l'utilisateur, 13/11/2026) : public
// « Collèges » ou orienteur contenant « collège(s) » (accents, casse ignorés).
function atelierCollege(e) {
  if (!e) return false;
  return cleCommune(e.public) === 'colleges' || /\bcolleges?\b/.test(cleCommune(e.orienteur));
}
// Anomalie « vacances scolaires » : atelier de collège Planifié ou Réalisé
// daté pendant les vacances (date inconnue du calendrier : false).
function atelierEnVacancesCollege(e, cal) {
  return !!e && (e.statut === 'Planifié' || e.statut === 'Réalisé') && atelierCollege(e)
    && !!vacancesDe(normalizeDate(e.date), cal);
}
// Même atelier, mais daté hors du calendrier connu : on ne sait pas trancher.
function atelierCollegeHorsCalendrier(e, cal) {
  return !!e && (e.statut === 'Planifié' || e.statut === 'Réalisé') && atelierCollege(e)
    && !!normalizeDate(e.date) && vacancesDe(normalizeDate(e.date), cal) === null;
}

// Anomalie : atelier qui commence après 15 h 30 (demande du 25/10/2026) ;
// 15 h 30 pile n'en est pas une. Annulés exceptés : ils n'ont pas eu lieu.
// Horaire vide ou illisible : pas concerné (un horaire vide est déjà un
// « champ manquant »).
const DEBUT_MAX_MIN = 15 * 60 + 30;
function debutApres1530(e) {
  if (!e || e.statut === 'Annulé') return false;
  const m = minutesHoraire(e.horaire);
  return m !== null && m > DEBUT_MAX_MIN;
}

// Export Partenaire (.ics et PDF, Admin) : ateliers datés d'un orienteur
// (vide = tous), entre deux dates incluses (vide = sans borne), d'un statut
// (vide = tous), triés par date (02/10/2026).
function ateliersPartenaire(entries, orienteur, du, au, statut) {
  return (entries || []).filter(e => {
    const d = normalizeDate(e && e.date);
    if (!d) return false;
    if (orienteur && String(e.orienteur || '').trim() !== orienteur) return false;
    if (statut && String(e.statut || '').trim() !== statut) return false;
    return (!du || d >= du) && (!au || d <= au);
  }).sort((a, b) => normalizeDate(a.date).localeCompare(normalizeDate(b.date)));
}

// Conflits de matériel où figurerait un atelier modifié, avant de
// l'enregistrer (panneau latéral de l'Historique et du Calendrier, 26/09/2026 :
// date et ordinateurs y sont modifiables, sans passer par le formulaire).
// Les deux détecteurs sont passés en paramètre : ils vivent dans shared.js
// (pages) et logic.js (tests). Avertissement seulement, jamais bloquant.
function conflitsDeLEntree(entries, entree, trouverOrdi, trouverMobile) {
  const liste = (entries || []).filter(e => e._id !== entree._id).concat([entree]);
  const concerne = g => (g.entries || []).some(x => x && x._id === entree._id);
  return {
    ordi: (typeof trouverOrdi === 'function' ? trouverOrdi(liste) : []).filter(concerne),
    mobile: (typeof trouverMobile === 'function' ? trouverMobile(liste) : []).filter(concerne),
  };
}

// Taux de présence — UNE règle pour tous les écrans, le bilan trimestriel
// (logic.js) et le mail mensuel (api/lib/bilan.php), arrêtée par l'utilisateur
// le 20/10/2026 : présents / inscrits sur les seuls ateliers RÉALISÉS dont les
// inscrits sont > 0 ET dont les présents sont saisis. Un atelier sans présents
// saisis n'est pas « 0 présent » : il sort du taux (sinon le taux est sous-estimé).
// Avant, l'Historique et le mail comptaient ces ateliers à 0 présent (50 %)
// quand le bilan trimestriel les écartait (75 %) : même mot, deux nombres.
// Couvert par les tests « tauxPresence » et « même population ».
function tauxPresence(liste) {
  let inscrits = 0, presents = 0, ateliers = 0;
  (liste || []).forEach(e => {
    if (!e || e.statut !== 'Réalisé') return;
    const i = parseInt(e.inscrits, 10);
    const brut = e.presents;
    const p = (brut === '' || brut === null || brut === undefined) ? NaN : parseInt(brut, 10);
    if (i > 0 && !isNaN(p)) { inscrits += i; presents += p; ateliers++; }
  });
  return { inscrits, presents, ateliers, tx: inscrits ? Math.round(presents / inscrits * 100) : 0 };
}

function kpiHistorique(liste) {
  const k = { total: 0, planifies: 0, realises: 0, annules: 0, autres: 0, inscrits: 0, presents: 0 };
  (liste || []).forEach(e => {
    k.total++;
    const s = (e && e.statut) || '';
    if (s === 'Planifié') k.planifies++;
    else if (s === 'Réalisé') {
      k.realises++;
      k.inscrits += parseInt(e.inscrits, 10) || 0;
      k.presents += parseInt(e.presents, 10) || 0;
    } else if (s === 'Annulé') k.annules++;
    else k.autres++;
  });
  const pct = n => (k.total ? Math.round(n / k.total * 100) : 0);
  k.pct = { planifies: pct(k.planifies), realises: pct(k.realises), annules: pct(k.annules), autres: pct(k.autres) };
  // inscrits / presents ci-dessus sont des totaux (personnes) ; le taux suit
  // tauxPresence() et porte sa propre base.
  const tp = tauxPresence(liste);
  k.tx = tp.tx; k.inscritsTaux = tp.inscrits; k.presentsTaux = tp.presents;
  return k;
}


// ── Matériel (déplacé de shared.js le 26/09/2026, AG-015 lot 0) ─────────────
// Versions exécutées par NEWGEN, reprises telles quelles. NextStep a les
// siennes (utils.js) : écart à aligner au lot 1, pas ici.
function normalizeMat(s){return stripAccents(s).replace(/\s+/g,'').replace(/s$/,'');}
// Le format « a|b » (époque GAS) est accepté : l'API renvoie des tableaux
// (api/lib/api.php:339), mais une chaîne rendait « aucun conflit » en silence
// — logic.test.js l'exigeait d'une version que les pages n'exécutaient pas.
function matIncludes(arr,m){if(typeof arr==='string')arr=arr.split('|').filter(Boolean);if(!Array.isArray(arr))return false;const nm=normalizeMat(m);return arr.some(x=>x===m||normalizeMat(x)===nm);}
// ── Visibilité des onglets d'Index (28/09/2026) ─────────────────────────────
// Une seule table de valeurs par défaut pour Index ET l'Admin : une clé absente
// de la config enregistrée valait « visible » sur Index et « masqué » dans
// l'Admin (Gestion ordi affiché sur Index alors que l'Admin le montrait coupé).
// Planning (03/10/2026) : minutes depuis minuit d'un horaire « 9:30 » /
// « 14H00 », ou null s'il est illisible.
function minutesHoraire(h){
  const m=/^\s*(\d{1,2})\s*[:hH]\s*(\d{0,2})/.exec(String(h==null?'':h));
  if(!m||+m[1]>23)return null;
  return +m[1]*60+(parseInt(m[2]||'0',10)||0);
}
// Planning : range les ateliers d'une même case (un conseiller, un jour) sur
// des voies, pour que ceux qui se chevauchent s'empilent au lieu de se
// recouvrir. items : [{debut, fin}] en minutes ; pose it.voie (0, 1, …) et
// rend le nombre de voies.
function voiesPlanning(items){
  const fins=[];
  (items||[]).slice().sort((a,b)=>a.debut-b.debut||a.fin-b.fin).forEach(it=>{
    let v=fins.findIndex(f=>f<=it.debut);
    if(v<0){v=fins.length;fins.push(0);}
    fins[v]=it.fin;it.voie=v;
  });
  return fins.length;
}

// Fiche bilan d'atelier (AG-020, 04/10/2026) : mêmes listes que l'API
// (BILAN_CHOIX, api/lib/ecriture.php — comparées par utils.test.js).
const BILAN_CHOIX={
  niveau:['Débutant','Intermédiaire','Avancé'],
  objectif:['Oui','Partiellement','Non'],
  difficultes:['Matériel','Connexion','Niveau hétérogène','Absences','Autre'],
  supports:['Diaporama','Fiche pas-à-pas','Vidéo','Démonstration','Exercices pratiques','Livret','PIX','Aucun'],
  suite:['Nouvel atelier','Orientation','Rien'],
};
const BILAN_MULTIPLES=['difficultes','supports'];
// Un appui sur un choix de la fiche bilan : coche/décoche (choix multiples)
// ou choisit/retire (choix unique). « Autre » décoché efface sa précision.
// Rend une nouvelle fiche, sans toucher à l'ancienne.
function basculerBilan(bilan,cle,x){
  const n={...(bilan||{})};
  if(BILAN_MULTIPLES.includes(cle)){
    const l=new Set(Array.isArray(n[cle])?n[cle]:[]);
    l.has(x)?l.delete(x):l.add(x);
    n[cle]=[...l];if(!n[cle].length)delete n[cle];
    if(cle==='difficultes'&&!(n.difficultes||[]).includes('Autre'))delete n.difficultes_autre;
  }else if(n[cle]===x)delete n[cle];else n[cle]=x;
  return n;
}

// Adresse de l'API (bac à sable, AG-019, 04/10/2026) : les pages servies
// sous ateliers-numeriques.alwaysdata.net/sandbox/ parlent à l'API du bac à
// sable ; toute autre adresse (GitHub Pages, tests) à celle de production.
const API_PROD_URL='https://ateliers-numeriques.alwaysdata.net/api/index.php';
function urlApiPour(hote,chemin){
  return hote==='ateliers-numeriques.alwaysdata.net'&&/^\/sandbox(\/|$)/.test(String(chemin||''))
    ?'https://ateliers-numeriques.alwaysdata.net/api-sandbox/index.php':API_PROD_URL;
}

// Adresse du questionnaire d'avis d'un atelier (QR code, AG-021) : une seule
// page publique, avis.html de NEWGEN, pour les deux applis ; celle du bac à
// sable pour le bac à sable ; à côté de la page courante ailleurs (tests).
// Jeton dans le fragment (#), jamais envoyé à l'hébergeur des pages : ses
// journaux n'associent pas une adresse IP à un atelier (amendement B).
// Le mail de rappel d'une fiche bilan vide partira-t-il pour cet atelier ?
// `info` = rappelsFiches de getAll (null : interrupteur éteint) ; mêmes
// conditions que api/lib/rappels.php : atelier daté à partir de `depuis`,
// animateur avec adresse et rappels activés. La fenêtre « fiche bilan »
// n'annonce le mail que dans ce cas (27/10/2026).
function rappelFichePrevu(e,info){
  return !!(info&&e&&info.depuis&&String(e.date||'')>=info.depuis&&Array.isArray(info.conseillers)&&info.conseillers.indexOf(e.conseiller)>=0);
}

function urlAvisPour(origine,chemin,jeton){
  const q='avis.html#'+encodeURIComponent(jeton);
  if(/github\.io$/.test(String(origine)))return 'https://maswaddpt47-cmyk.github.io/ATELIERS_NEWGEN/'+q;
  if(/^\/sandbox(\/|$)/.test(String(chemin||'')))return origine+'/sandbox/'+q;
  return origine+String(chemin||'/').replace(/[^/]*$/,'')+q;
}

function visibiliteEffective(v){
  const defaut={saisie:true,historique:true,dashboard:true,carte:true,bingo:true,calendrier:false,agenda:false,planning:true,roadmap:false,gestion_ordi:true,anomalies:false,corbeille:false,bilans:true,collegues:true};
  const res=Object.assign({},defaut);
  if(v&&typeof v==='object')Object.keys(v).forEach(k=>{const x=v[k];res[k]=!(x===false||x===0||x===''||x==null||String(x).toLowerCase()==='false');});
  return res;
}

// Nouveautés non lues : celles dont l'id dépasse le dernier vu (rubrique
// Nouveautés, shared.js). id croissant, jamais réutilisé.
function nouveautesNonVues(liste, vu) {
  const v = Number(vu) || 0;
  return (liste || []).filter(n => n && Number(n.id) > v).length;
}
// Mémoire « déjà lu » (AG-066, 21/11/2026) : la valeur du serveur et celle de l'appareil
// se fusionnent, la plus haute gagne (une mémoire ne recule jamais). `vu` = numéro
// d'annonce, `lu` = date « AAAA-MM-JJ HH:MM:SS » de la dernière réponse de ticket.
function luFusion(local, serveur) {
  return Math.max(Number(local) || 0, Number(serveur) || 0);
}
function luFusionDate(local, serveur) {
  const a = String(local || ''), b = String(serveur || '');
  return a > b ? a : b;
}
// Faut-il écrire au serveur ? Seulement si la valeur dépasse ce qu'il connaît déjà.
function luAEnvoyer(valeur, connue) {
  return typeof valeur === 'number' ? valeur > 0 && valeur > (Number(connue) || 0) : !!valeur && String(valeur) > String(connue || '');
}
// Sélecteur de date des vues à la semaine (05/10/2026) : nombre de semaines
// entre la semaine du jour et celle de la date choisie (lundi → dimanche).
function semainesEntre(aujourdhuiIso, dateIso) {
  const idx = iso => { const [y, m, d] = String(iso).split('-').map(Number); return Math.floor((Date.UTC(y, m - 1, d) / 86400000 + 3) / 7); };
  return idx(dateIso) - idx(aujourdhuiIso);
}

// Annonces de la page (04/10/2026) : une entrée `admin: true` ne concerne que
// l'Admin (réglage, mail à la superviseure…) et ne s'affiche pas sur Index.
function nouveautesPourPage(liste, surAdmin) {
  return (liste || []).filter(n => n && (!n.admin || !!surAdmin));
}

// ── Périodicité de la saisie par cycle (01/10/2026) ─────────────────────────
// Calcul en UTC pur (dates ISO AAAA-MM-JJ) : aucun changement d'heure ne peut
// décaler une séance d'un jour.
function _isoUTC(t) { return new Date(t).toISOString().slice(0, 10); }
function _tUTC(iso) { const [a, m, j] = iso.split('-').map(Number); return Date.UTC(a, m - 1, j); }
// Dimanche de Pâques (algorithme grégorien anonyme), en ms UTC.
function _paques(a) {
  const b = a % 19, c = Math.floor(a / 100), d = a % 100, e = Math.floor(c / 4), f = c % 4,
    g = Math.floor((c + 8) / 25), h = Math.floor((c - g + 1) / 3), i = (19 * b + c - e - h + 15) % 30,
    k = Math.floor(d / 4), l = d % 4, m = (32 + 2 * f + 2 * k - i - l) % 7,
    n = Math.floor((b + 11 * i + 22 * m) / 451), mois = Math.floor((i + m - 7 * n + 114) / 31),
    jour = ((i + m - 7 * n + 114) % 31) + 1;
  return Date.UTC(a, mois - 1, jour);
}
// Jours fériés français (métropole) d'une année : { 'AAAA-MM-JJ': libellé }.
function joursFeries(a) {
  const J = 86400000, p = _paques(a), r = {};
  [['01-01', 'Jour de l\'an'], ['05-01', 'Fête du travail'], ['05-08', 'Victoire 1945'],
   ['07-14', 'Fête nationale'], ['08-15', 'Assomption'], ['11-01', 'Toussaint'],
   ['11-11', 'Armistice'], ['12-25', 'Noël']].forEach(([md, l]) => { r[a + '-' + md] = l; });
  r[_isoUTC(p + J)] = 'Lundi de Pâques';
  r[_isoUTC(p + 39 * J)] = 'Ascension';
  r[_isoUTC(p + 50 * J)] = 'Lundi de Pentecôte';
  return r;
}
// Dates d'un cycle. o = { debut, mode:'hebdo'|'mensuel', intervalle, jours:[0-6]
// (hebdo, 0 = dimanche), rang:1-4 ou -1 = dernier, jourSemaine:0-6 (mensuel),
// nb (fin après N séances) ou jusquau (date de fin incluse), sauterFeries, max }.
// Rend { dates, feries:[{date,libelle}] }. Un férié sauté ne compte pas
// dans les N séances.
function genererDatesCycle(o) {
  const J = 86400000, res = { dates: [], feries: [] };
  if (!o || !/^\d{4}-\d{2}-\d{2}$/.test(o.debut || '')) return res;
  const max = Math.min(o.max || 52, 52), iv = Math.max(1, parseInt(o.intervalle) || 1);
  const nb = parseInt(o.nb) || 0, fin = /^\d{4}-\d{2}-\d{2}$/.test(o.jusquau || '') ? _tUTC(o.jusquau) : null;
  if (!nb && fin === null) return res;
  const t0 = _tUTC(o.debut), cacheF = {};
  const ferie = t => { const a = new Date(t).getUTCFullYear(); return (cacheF[a] = cacheF[a] || joursFeries(a))[_isoUTC(t)]; };
  // Renvoie false quand le cycle est terminé.
  const prendre = t => {
    if (t < t0) return true;
    if (fin !== null && t > fin) return false;
    const f = o.sauterFeries ? ferie(t) : '';
    if (f) { res.feries.push({ date: _isoUTC(t), libelle: f }); return true; }
    res.dates.push(_isoUTC(t));
    return !(nb && res.dates.length >= nb) && res.dates.length < max;
  };
  if (o.mode === 'mensuel') {
    const js = parseInt(o.jourSemaine), rang = parseInt(o.rang);
    if (!(js >= 0 && js <= 6) || ![1, 2, 3, 4, -1].includes(rang)) return res;
    const d0 = new Date(t0);
    for (let k = 0; k < 600; k += iv) {
      const a = d0.getUTCFullYear(), m = d0.getUTCMonth() + k;
      let t;
      if (rang === -1) { t = Date.UTC(a, m + 1, 0); while (new Date(t).getUTCDay() !== js) t -= J; }
      else { t = Date.UTC(a, m, 1); while (new Date(t).getUTCDay() !== js) t += J; t += (rang - 1) * 7 * J; }
      if (!prendre(t)) break;
    }
    return res;
  }
  const jours = (o.jours || []).map(Number).filter(j => j >= 0 && j <= 6);
  if (!jours.length) return res;
  // Semaines du lundi au dimanche, à partir de celle de la première date.
  const lundi0 = t0 - ((new Date(t0).getUTCDay() + 6) % 7) * J;
  const ordre = jours.map(j => (j + 6) % 7).sort((x, y) => x - y);
  for (let s = 0; s < 600; s += iv) {
    for (const dec of ordre) if (!prendre(lundi0 + (s * 7 + dec) * J)) return res;
  }
  return res;
}

// ── Import d'un calendrier Outlook (.ics) dans la saisie par cycle (02/10/2026)
// Le fichier est lu dans le navigateur et n'est jamais envoyé : seuls les
// rendez-vous cochés deviennent des ateliers. Hypothèse non vérifiée sur un
// export réel du poste pro : format testé = celui d'Outlook classique
// (DTSTART;TZID=…, UID, RRULE, EXDATE, RECURRENCE-ID).
function _icsTexte(v) { return String(v || '').replace(/\\n/gi, ' ').replace(/\\([,;\\])/g, '$1').trim(); }
// Heure UTC → heure de Paris (changements d'heure compris).
function _utcVersParis(a, mo, j, h, mi) {
  const parts = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date(Date.UTC(a, mo - 1, j, h, mi)));
  const g = t => parts.find(p => p.type === t).value;
  return { date: `${g('year')}-${g('month')}-${g('day')}`, horaire: `${g('hour')}:${g('minute')}` };
}
// Valeur DTSTART/EXDATE/RECURRENCE-ID → { date, horaire } (horaire '' si
// journée entière). TZID ignoré : un agenda pro du Département est à
// l'heure de Paris ; seul le suffixe Z (UTC) est converti.
function _icsDate(v) {
  const m = String(v || '').trim().match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})\d{2}(Z?))?$/);
  if (!m) return null;
  if (!m[4]) return { date: `${m[1]}-${m[2]}-${m[3]}`, horaire: '' };
  if (m[6]) return _utcVersParis(+m[1], +m[2], +m[3], +m[4], +m[5]);
  return { date: `${m[1]}-${m[2]}-${m[3]}`, horaire: `${m[4]}:${m[5]}` };
}
// Texte .ics → liste des VEVENT bruts { uid, debut, titre, lieu, rrule, exdates, recurrenceId }.
function lireICS(texte) {
  const lignes = String(texte || '').replace(/\r\n[ \t]/g, '').replace(/\n[ \t]/g, '').split(/\r?\n/);
  const evts = []; let e = null, profondeur = 0;
  for (const l of lignes) {
    if (l === 'BEGIN:VEVENT') { e = { uid: '', debut: null, fin: null, duration: '', titre: '', lieu: '', rrule: '', exdates: [], recurrenceId: '', transp: '', busy: '', statut: '' }; profondeur = 0; continue; }
    if (!e) continue;
    if (l.startsWith('BEGIN:')) { profondeur++; continue; }          // VALARM…
    if (l.startsWith('END:') && profondeur) { profondeur--; continue; }
    if (l === 'END:VEVENT') { evts.push(e); e = null; continue; }
    if (profondeur) continue;
    const i = l.indexOf(':'); if (i < 0) continue;
    const nom = l.slice(0, i).split(';')[0].toUpperCase(), val = l.slice(i + 1);
    if (nom === 'UID') e.uid = val.trim();
    else if (nom === 'DTSTART') e.debut = _icsDate(val);
    else if (nom === 'DTEND') e.fin = _icsDate(val);
    else if (nom === 'DURATION') e.duration = val.trim();
    else if (nom === 'SUMMARY') e.titre = _icsTexte(val);
    else if (nom === 'LOCATION') e.lieu = _icsTexte(val);
    else if (nom === 'RRULE') e.rrule = val.trim();
    else if (nom === 'EXDATE') val.split(',').forEach(x => { const d = _icsDate(x); if (d) e.exdates.push(d.date); });
    else if (nom === 'RECURRENCE-ID') { const d = _icsDate(val); if (d) e.recurrenceId = d.date; }
    else if (nom === 'TRANSP') e.transp = val.trim().toUpperCase();
    else if (nom === 'X-MICROSOFT-CDO-BUSYSTATUS') e.busy = val.trim().toUpperCase();
    else if (nom === 'STATUS') e.statut = val.trim().toUpperCase();
  }
  return evts;
}
const _ICS_JOURS = { SU: 0, MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6 };
// Dates d'une série (RRULE) ; null si la règle n'est pas prise en charge.
function _datesSerie(debut, rrule) {
  const r = {}; rrule.split(';').forEach(p => { const [k, v] = p.split('='); r[(k || '').toUpperCase()] = v || ''; });
  const fin = r.UNTIL ? (_icsDate(r.UNTIL) || {}).date : '';
  const nb = parseInt(r.COUNT) || 0;
  if (!nb && !fin) return null;                                   // série sans fin
  const base = { debut, intervalle: parseInt(r.INTERVAL) || 1, nb, jusquau: fin };
  if (r.FREQ === 'WEEKLY') {
    const jours = (r.BYDAY || '').split(',').filter(Boolean).map(x => _ICS_JOURS[x]);
    if (jours.some(j => j === undefined)) return null;
    return genererDatesCycle({ ...base, mode: 'hebdo', jours: jours.length ? jours : [new Date(debut + 'T12:00:00Z').getUTCDay()] }).dates;
  }
  if (r.FREQ === 'MONTHLY') {
    let m = (r.BYDAY || '').match(/^(-?\d)?(SU|MO|TU|WE|TH|FR|SA)$/), rang;
    if (!m) return null;
    rang = parseInt(m[1] || r.BYSETPOS);
    if (![1, 2, 3, 4, -1].includes(rang)) return null;
    return genererDatesCycle({ ...base, mode: 'mensuel', rang, jourSemaine: _ICS_JOURS[m[2]] }).dates;
  }
  return null;
}
// Occurrences dont le titre contient le mot-clé (sans casse ni accents),
// à partir de `depuis` (AAAA-MM-JJ, inclus). Rend { occurrences:[{cle, date,
// horaire, titre, lieu, ferie}], ignores:[titre] } — ferie = nom du jour férié ou '' — ignores = séries non prises
// en charge, à signaler.
// Durée d'un rendez-vous Outlook en minutes, arrondie à la demi-heure ('' si
// inconnue) : DTEND − DTSTART, ou DURATION (PT1H30M).
function _dureeEvt(e) {
  const m = String(e.duration || '').match(/^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?/);
  if (m && e.duration) return dureeArrondie((+m[1] || 0) * 1440 + (+m[2] || 0) * 60 + (+m[3] || 0));
  if (!e.fin || !e.fin.horaire || !e.debut) return '';
  const t = x => Date.UTC(+x.date.slice(0, 4), +x.date.slice(5, 7) - 1, +x.date.slice(8, 10), +x.horaire.slice(0, 2), +x.horaire.slice(3, 5));
  return dureeArrondie((t(e.fin) - t(e.debut)) / 60000);
}
function evenementsOutlook(texte, motCle, depuis) {
  const norm = s => stripAccents(String(s || '')).toLowerCase();
  const mc = norm(motCle).trim();
  const tous = lireICS(texte);
  // Les ateliers exportés depuis l'outil (UID …@ateliers-newgen, 12/10/2026)
  // sont déjà en base : jamais proposés à l'import.
  const evts = tous.filter(e => e.debut && e.debut.horaire && !/@ateliers-newgen$/.test(e.uid) && (!mc || norm(e.titre).includes(mc)));
  // Une occurrence modifiée (RECURRENCE-ID) remplace celle de sa série.
  // Jour férié (02/10/2026) : l'occurrence est gardée mais signalée, la
  // page la propose décochée.
  const cacheF = {};
  const ferie = d => (cacheF[d.slice(0, 4)] = cacheF[d.slice(0, 4)] || joursFeries(+d.slice(0, 4)))[d] || '';
  const remplacees = {};
  evts.filter(e => e.recurrenceId).forEach(e => { (remplacees[e.uid] = remplacees[e.uid] || []).push(e.recurrenceId); });
  const occ = [], ignores = [];
  for (const e of evts) {
    // cleStable (réimport, 03/10/2026) : ne dépend pas de la date d'un
    // rendez-vous qu'on déplace — UID seul pour un rendez-vous simple, UID +
    // date d'origine pour une occurrence de série. `cle` garde l'ancienne
    // formule (UID + date) : identifiant des ateliers déjà importés avant.
    const ajouter = date => occ.push({ cle: e.uid + '|' + date, cleStable: e.rrule || e.recurrenceId ? e.uid + '|' + (e.recurrenceId || date) : e.uid,
      date, horaire: e.debut.horaire, duree: _dureeEvt(e), titre: e.titre, lieu: e.lieu, ferie: ferie(date) });
    if (e.rrule && !e.recurrenceId) {
      const dates = _datesSerie(e.debut.date, e.rrule);
      if (!dates) { ignores.push(e.titre); continue; }
      const exclues = new Set([...e.exdates, ...(remplacees[e.uid] || [])]);
      dates.filter(d => !exclues.has(d)).forEach(ajouter);
    } else ajouter(e.debut.date);
  }
  // Période couverte par le fichier (tous les rendez-vous, mot-clé ou non) :
  // un atelier importé absent du fichier n'est « supprimé d'Outlook » que
  // s'il tombe dedans.
  const dates = tous.filter(e => e.debut).map(e => e.debut.date).concat(occ.map(o => o.date)).sort();
  return {
    occurrences: occ.filter(o => !depuis || o.date >= depuis).sort((a, b) => (a.date + a.horaire).localeCompare(b.date + b.horaire)),
    ignores,
    periode: { de: dates[0] || '', a: dates[dates.length - 1] || '' },
  };
}
// Demi-journées occupées d'après un export Outlook (12/10/2026), pour
// « Mes rendez-vous Outlook » dans Disponibilités. Lu dans le navigateur :
// rien n'est envoyé au serveur. Un rendez-vous occupe le matin s'il déborde
// avant midi, l'après-midi s'il déborde après ; une journée entière (congé)
// occupe les deux, sur tous ses jours. Ignorés : annulés, et rendez-vous à
// horaire marqués « libre » (TRANSP:TRANSPARENT ou statut Outlook FREE). Une
// journée entière bloque même « libre » : Outlook crée les journées entières
// en « Libre » par défaut, et un congé (CA) passait au travers (12/10/2026).
// Série sans fin : bornée à un an.
// Rend { occupees: ['AAAA-MM-JJ|AM', …], ignores: nombre de séries non lues }.
function demiJourneesOccupeesICS(texte) {
  const journee = e => !e.debut.horaire || (e.debut.horaire === '00:00' && e.fin && e.fin.horaire === '00:00' && e.fin.date > e.debut.date);
  const evts = lireICS(texte).filter(e => e.debut && e.statut !== 'CANCELLED' && (journee(e) || (e.transp !== 'TRANSPARENT' && e.busy !== 'FREE')));
  const remplacees = {};
  evts.filter(e => e.recurrenceId).forEach(e => { (remplacees[e.uid] = remplacees[e.uid] || []).push(e.recurrenceId); });
  const occ = new Set(); let ignores = 0;
  const mn = h => +h.slice(0, 2) * 60 + +h.slice(3, 5);
  const marquer = (date, e) => {
    if (!e.debut.horaire) {   // journée entière, DTEND exclusif
      const fin = e.fin && !e.fin.horaire && e.fin.date > e.debut.date ? e.fin.date : addJoursIso(e.debut.date, 1);
      const nb = Math.min(Math.round((_tUTC(fin) - _tUTC(e.debut.date)) / 86400000), 366);
      for (let i = 0; i < nb; i++) { const d = addJoursIso(date, i); occ.add(d + '|AM'); occ.add(d + '|PM'); }
      return;
    }
    const deb = mn(e.debut.horaire);
    let duree = 60;
    const m = String(e.duration || '').match(/^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?/);
    if (e.duration && m) duree = (+m[1] || 0) * 1440 + (+m[2] || 0) * 60 + (+m[3] || 0);
    else if (e.fin && e.fin.horaire) duree = (_tUTC(e.fin.date) - _tUTC(e.debut.date)) / 60000 + mn(e.fin.horaire) - deb;
    const fin = deb + Math.max(duree, 1);
    for (let j = 0; j * 1440 < fin && j < 31; j++) {
      const a = Math.max(deb - j * 1440, 0), b = Math.min(fin - j * 1440, 1440), d = addJoursIso(date, j);
      if (a < 720 && b > 0) occ.add(d + '|AM');
      if (b > 720) occ.add(d + '|PM');
    }
  };
  for (const e of evts) {
    if (e.rrule && !e.recurrenceId) {
      const borne = /(^|;)(UNTIL|COUNT)=/i.test(e.rrule) ? e.rrule : e.rrule + ';UNTIL=' + addJoursIso(todayLocal(), 365).replace(/-/g, '');
      const dates = _datesSerie(e.debut.date, borne);
      if (!dates) { ignores++; continue; }
      const exclues = new Set([...e.exdates, ...(remplacees[e.uid] || [])]);
      dates.filter(d => !exclues.has(d)).forEach(d => marquer(d, e));
    } else marquer(e.debut.date, e);
  }
  return { occupees: [...occ].sort(), ignores, couvre: periodeExportICS(texte) };
}
// Période couverte par un export Outlook (20/10/2026) : en-tête X-CLIPSTART /
// X-CLIPEND, en UTC, la fin exclue. Par défaut Outlook n'exporte que la
// journée en cours : sans cette période, les jours suivants paraissaient
// libres alors que l'agenda était plein. Rend { de, a } (inclus) ou null.
function periodeExportICS(texte) {
  const lire = nom => { const m = String(texte || '').match(new RegExp('^' + nom + ':(\\d{8}T\\d{6}Z?)', 'm')); return m ? _icsDate(m[1]) : null; };
  const de = lire('X-CLIPSTART'), fin = lire('X-CLIPEND');
  if (!de || !fin) return null;
  // Fin exclue : minuit pile appartient au jour suivant, on recule d'un jour.
  const a = fin.horaire === '00:00' ? addJoursIso(fin.date, -1) : fin.date;
  return a >= de.date ? { de: de.date, a } : null;
}
// _id d'atelier stable pour une occurrence Outlook : réimporter le même
// rendez-vous retrouve l'atelier déjà créé au lieu d'en créer un second.
// Réimport Outlook (03/10/2026) : rapproche les rendez-vous du fichier des
// ateliers déjà importés. Rend { nouveaux, identiques, modifies, supprimes } :
// - modifies : date, horaire ou durée changés dans Outlook ({o, e, ch}) ;
//   bloque = atelier « Réalisé », jamais modifié ;
// - supprimes : ateliers importés d'Outlook, des mêmes conseillers que ceux
//   reconnus, encore « Planifié », dans la période du fichier (et à partir de
//   `depuis`), absents du fichier.
// Outlook ne touche jamais aux inscrits, présents, remarques ni au statut.
function rapprocherOutlook(occurrences, entries, periode, depuis) {
  const parId = {};
  (entries || []).forEach(e => { parId[e._id] = e; });
  const res = { nouveaux: [], identiques: [], modifies: [], supprimes: [] };
  const vus = new Set();
  (occurrences || []).forEach(o => {
    const id = idOutlook(o.cleStable || o.cle);
    const e = parId[id] || parId[idOutlook(o.cle)];
    if (!e) { res.nouveaux.push({ o, id }); return; }
    vus.add(e._id);
    const ch = {};
    if (normalizeDate(e.date) !== o.date) ch.date = o.date;
    if ((normalizeHoraire(e.horaire) || '') !== o.horaire) ch.horaire = o.horaire;
    if (o.duree && (parseInt(e.duree, 10) || DUREE_DEFAUT) !== o.duree) ch.duree = o.duree;
    if (Object.keys(ch).length) res.modifies.push({ o, e, ch, bloque: e.statut === 'Réalisé' });
    else res.identiques.push({ o, e });
  });
  const cons = new Set([...vus].map(id => parId[id].conseiller));
  const de = periode && periode.de, a = periode && periode.a;
  if (cons.size && de && a) {
    (entries || []).forEach(e => {
      const d = normalizeDate(e.date);
      if (String(e._id).startsWith('outlook_') && !vus.has(e._id) && cons.has(e.conseiller) && e.statut === 'Planifié'
        && d >= de && d <= a && (!depuis || d >= depuis)) res.supprimes.push({ e });
    });
  }
  return res;
}

function idOutlook(cle) {
  let h1 = 0x811c9dc5, h2 = 0x01000193;
  for (let i = 0; i < cle.length; i++) {
    const c = cle.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ c, 0x5bd1e995) >>> 0;
  }
  return 'outlook_' + h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0');
}

if (typeof module !== 'undefined') {
  module.exports={
    lireICS, evenementsOutlook, idOutlook, rapprocherOutlook, demiJourneesOccupeesICS, periodeExportICS,
    genererDatesCycle, joursFeries,
    nouveautesNonVues, nouveautesPourPage, semainesEntre, luFusion, luFusionDate, luAEnvoyer,
    visibiliteEffective,
    normalizeMat, matIncludes,
    normCommune,normalizeCommune,stripAccents,htmlEsc,trunc,
    normalizeDate,normalizeHoraire,fmtDate,fmtCardDate,todayLocal,addJoursIso,
    escapeICS,foldICSLine,parseHoraireICS,parseDateICS,buildICS,
    DUREE_DEFAUT,DUREES_ATELIER,OUVERT_A_TOUS_CHOIX,filtrerOuvertATous,STATUTS_INACTIFS,ateliersDemiCase,titreAgenda,listeSuppressionOutlook,dureeArrondie,fmtDuree,minutesHoraire,voiesPlanning,urlApiPour,urlAvisPour,rappelFichePrevu,BILAN_CHOIX,BILAN_MULTIPLES,basculerBilan,
    resumeLogsTexte,
    suppressionAboutie,
    anneesListe,
    anneeReference,
    anneeIncluse, anneesParDefaut, ajouterAnnee, periodeAnnees, anneesAjustees, anneesProposees, anneesPeriode, anneesConnues, noterAnneeBase,
  lsKey, migrerLocalStorage, LS_A_MIGRER, purgerCacheAteliers,
  comparerHistorique,
  comparerSaisie,
  ampmDepuisHoraire, statutSelonDate,
  kpiHistorique,
  tauxPresence,
  conflitsDeLEntree,
  ateliersPartenaire,
  matierePanneau,
  ordiSansClasseMobile,
  debutApres1530, ferieDe, atelierUnJourFerie, cleCommune,
  vacancesDe, atelierCollege, atelierEnVacancesCollege, atelierCollegeHorsCalendrier,
  encoderOlk, decoderOlk, OLK_MAX,
    presentsSuperieursInscrits, alignerInscrits, SUIVI_OUTILS, SUIVI_NATURES, SUIVI_RESOLU, normCollegue, cleCollegue, anneeNaissanceValide, naissanceValide, naissanceDepuisTexte, suiviContactRaison, suiviCsvGdin, suiviTelephone, suiviMemeIdentite, cleGraphie, suiviDiff, suiviValeursConnues, suiviCanon, analyserListeCollegues, rapprocherCollegues, outilsPourTheme, decoderFichierListe, suiviStats, suiviPeriode, suiviSuiteOuverte, suiviSupprimerFiche, suiviSupprimerFiches, suiviMajFiche, suiviMajRattachement, suiviRetirerRattachement, suiviRaisonRefusFiche, suiviResume, suiviChercher, suiviCsv, dureeVide, planifiePasse, jourParis, pagePerimee, resumeAvisAteliers, AVIS_GRAPHES_CHOIX, lienPartageValide, lienPartageRaison, liensAtelier, LIENS_MAX, maxNAteliers, nouveauxDepuis,
  };
}
