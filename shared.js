// ═══════════════════════════════════════════════════════════
// shared.js — Ateliers CD47 v15.0
// Code commun frontend + admin
// ═══════════════════════════════════════════════════════════

// ── CSS injection ──────────────────────────────────────────
(function injectCSS(){
  const s=document.createElement('style');
  s.textContent=`
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Segoe UI',sans-serif;background:#f0f4f8;color:#1a202c;font-size:14px}
nav{background:#197d89;color:#fff;padding:0 20px;display:flex;align-items:center;justify-content:space-between;gap:4px;height:52px;box-shadow:0 2px 8px rgba(0,0,0,.2);position:sticky;top:0;z-index:100;transition:background .3s}
nav .logo{font-weight:700;font-size:16px;margin-right:16px;white-space:nowrap}
nav .admin-badge{background:#dc2626;color:#fff;font-size:10px;font-weight:700;padding:2px 6px;border-radius:10px;margin-left:4px}
nav button{background:none;border:none;color:rgba(255,255,255,.75);padding:6px 12px;border-radius:6px;cursor:pointer;font-size:13px;transition:all .2s}
nav button:hover{background:rgba(255,255,255,.15);color:#fff}
nav button.active{background:rgba(255,255,255,.2);color:#fff;font-weight:600}
nav button.notif{background:#dc2626;color:#fff;font-weight:700;animation:pulse 1.5s infinite}
nav button.notif:hover{background:#b91c1c}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.7}}
.notif-badge{display:inline-block;background:#fbbf24;color:#1a202c;font-size:10px;font-weight:800;padding:1px 5px;border-radius:10px;margin-left:5px;vertical-align:middle}
.main{padding:20px;max-width:1200px;margin:0 auto}
.card{background:#fff;border-radius:10px;padding:20px;box-shadow:0 1px 4px rgba(0,0,0,.08);margin-bottom:16px}
.card h2{font-size:16px;font-weight:600;color:#1e3a8a;margin-bottom:16px;padding-bottom:10px;border-bottom:2px solid #e2e8f0}
.analyse-vue .kpi-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
.analyse-vue .card,.analyse-vue .kpi{min-width:0}
/* Essai « glass + halo » (bac à sable) : tous les onglets, jamais à l'impression. */
@media print{.pensee-jour{display:none!important}}
.pensee-piste{flex:1;min-width:0;overflow:hidden}
.pensee-texte{display:inline-block;padding-left:100%;white-space:nowrap;animation:pensee-defile 12s linear infinite}
.pensee-jour:hover .pensee-texte,.pensee-jour:active .pensee-texte{animation-play-state:paused}
@keyframes pensee-defile{from{transform:translateX(0)}to{transform:translateX(-100%)}}
@media (prefers-reduced-motion:reduce){.pensee-texte{animation:none;padding-left:0;white-space:normal}}
@media screen{
.neon-vue{--g-fond:linear-gradient(160deg,#e9effb,#f4f1fd 55%,#e8f7f8);--g-carte:rgba(255,255,255,.66);--g-bord:rgba(255,255,255,.9);--g-halo:rgba(59,130,246,.28);}
html .app-main-v2.neon-vue,html .app-main.neon-vue{background:var(--g-fond)}
[data-theme="dark"] .neon-vue{--g-fond:radial-gradient(ellipse at 15% 0%,rgba(59,130,246,.2),transparent 55%),radial-gradient(ellipse at 90% 30%,rgba(167,139,250,.16),transparent 55%),#070b18;--g-carte:rgba(20,29,52,.72);--g-bord:rgba(147,197,253,.18);--g-halo:rgba(77,159,255,.45)}
.neon-vue .kpi{background:var(--g-carte)!important}
.neon-vue .card{background:var(--g-carte)}
.neon-vue .card,.neon-vue .kpi{border:1px solid var(--g-bord);border-radius:18px;box-shadow:0 0 34px -14px var(--g-halo),inset 0 1px 0 var(--g-bord)}
.neon-vue .kpi{border-left-width:4px}
[data-theme="dark"] .neon-vue .kpi div:not(.val):not(.kpi-trend){color:#cbd5e1!important}
[data-theme="dark"] .neon-vue .kpi .val{filter:brightness(1.35)}
.neon-vue{--g-n1:#2563eb;--g-n2:#7c3aed}
[data-theme="dark"] .neon-vue{--g-n1:#22d3ee;--g-n2:#a78bfa;--g-fond:radial-gradient(ellipse 90% 520px at 0% 0%,rgba(37,99,235,.5),transparent 70%),radial-gradient(ellipse 90% 600px at 100% 35%,rgba(124,58,237,.42),transparent 70%),radial-gradient(ellipse 90% 600px at 0% 75%,rgba(8,145,178,.38),transparent 70%),#050814}
.neon-vue .card{border:1.5px solid var(--g-n1);box-shadow:0 0 18px -2px var(--g-n1),inset 0 0 24px -16px var(--g-n1)}
.neon-vue .card:nth-of-type(even){border-color:var(--g-n2);box-shadow:0 0 18px -2px var(--g-n2),inset 0 0 24px -16px var(--g-n2)}
[data-theme="dark"] .neon-vue .card h2{color:var(--g-n1)!important;text-shadow:0 0 12px var(--g-n1);border-bottom-color:var(--g-n1)}
[data-theme="dark"] .neon-vue .card:nth-of-type(even) h2{color:var(--g-n2)!important;text-shadow:0 0 12px var(--g-n2);border-bottom-color:var(--g-n2)}
.neon-vue .kpi{border-width:1.5px 1.5px 1.5px 4px;box-shadow:0 0 20px -4px var(--g-n1)}
[data-theme="dark"] .neon-vue .kpi .val{text-shadow:0 0 14px currentColor}
/* Liserés néon des blocs qui ne sont pas des .card : Bilans, Historique, Bingo, Admin. */
.neon-vue .neon-bloc,.neon-vue .search-always,.neon-vue .filter-panel-v2,.neon-vue .bingo-card:not(.selected),.neon-vue .admin-section{border:1.5px solid var(--nc,var(--g-n1));box-shadow:0 0 16px -3px var(--nc,var(--g-n1))!important}
.neon-vue .atelier-card-v2{border:1.5px solid var(--c,var(--g-n1));border-left-width:4px;box-shadow:0 0 16px -4px var(--c,var(--g-n1))!important}
/* Mise en page commune : angles 14 px, intérieur 16 px, un seul style de titre de bloc. */
.neon-vue .card,.neon-vue .kpi,.neon-vue .neon-bloc,.neon-vue .kpi-mini,.neon-vue .kpi-mini-v2,.neon-vue .search-always,.neon-vue .filter-panel-v2,.neon-vue .conseiller-bar-v2,.neon-vue .alerte-retard-v2,.neon-vue .atelier-card-v2,.neon-vue .admin-section{border-radius:14px!important}
.neon-vue .card,.neon-vue .admin-section,.neon-vue .atelier-card-v2{padding:16px}
.neon-vue .card h2,.neon-vue .admin-section h3{font-size:16px!important;font-weight:700!important;color:#1e3a8a}
[data-theme="dark"] .neon-vue .admin-section h3{color:var(--g-n1)}
/* Mini-KPI (Agenda, Roadmap, Calendrier, Historique) : même habillage que les tuiles de la Synthèse. */
.neon-vue .kpi-mini,.neon-vue .kpi-mini-v2,.neon-vue .neon-tuile{background:var(--g-carte)!important;border:1.5px solid var(--g-bord);border-left:4px solid var(--nc,var(--kc,var(--g-n1)));border-radius:14px!important;box-shadow:0 0 20px -4px var(--g-n1)!important}
[data-theme="dark"] .neon-vue .kpi-mini .v,[data-theme="dark"] .neon-vue .kpi-mini-v2 b,[data-theme="dark"] .neon-vue .neon-tuile .v{filter:brightness(1.6);text-shadow:0 0 14px currentColor}
[data-theme="dark"] .neon-vue .kpi-mini .l,[data-theme="dark"] .neon-vue .kpi-mini-v2 span,[data-theme="dark"] .neon-vue .kpi-mini-v2 small,[data-theme="dark"] .neon-vue .neon-tuile .l{color:#cbd5e1!important}
.neon-vue .tuiles-4{grid-template-columns:repeat(4,minmax(0,1fr))}
.neon-vue .tuiles-agenda{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))}
.neon-vue .tuiles-agenda>*{text-align:left!important;min-width:0}
.neon-vue .tuiles-agenda .v{font-size:28px!important}
@media(max-width:600px){.neon-vue .tuiles-4,.neon-vue .tuiles-agenda{grid-template-columns:repeat(2,minmax(0,1fr))}.neon-vue .tuiles-agenda>*:last-child:nth-child(odd){grid-column:1/-1}}
/* Cases de journée (Agenda, Calendrier) : contour net. */
.neon-vue .cal-cell,.neon-vue .ag-jour,.neon-vue .ag-case{border:1.5px solid #b6c2d4!important}
.neon-vue .ag-jour{border-bottom:0!important}
.neon-vue .ag-case{border-top:0!important}
.neon-vue .ag-case-pm{border-bottom:1.5px solid #b6c2d4!important;border-top:1.5px solid #b6c2d4!important}
.neon-vue .cal-cell-empty{border-style:dashed!important}
[data-theme="dark"] .neon-vue .cal-cell,[data-theme="dark"] .neon-vue .ag-jour,[data-theme="dark"] .neon-vue .ag-case{border-color:#64748b!important}
[data-theme="dark"] .neon-vue .ag-jour,[data-theme="dark"] .neon-vue .ag-case{background:var(--surface)!important}
[data-theme="dark"] .neon-vue .ag-num{color:var(--text)!important}
.neon-vue .card.road-frise{border-width:2px;box-shadow:0 0 24px 0 var(--g-n2),inset 0 0 24px -16px var(--g-n2)}
.neon-vue .card.road-frise{border-color:var(--g-n2)}
[data-theme="dark"] .neon-vue .road-frise th{background:var(--surface-2)!important}
[data-theme="dark"] .neon-vue .road-periode{background:var(--g-carte)!important}
[data-theme="dark"] .neon-vue .road-periode>span{color:#cbd5e1!important}
}
@media(max-width:600px){.analyse-vue .kpi-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}.analyse-vue .dashboard-charts{grid-template-columns:minmax(0,1fr)!important}}
.analyse-note{font-size:12px;line-height:1.6;color:var(--text,#475569);margin:0 0 12px}
.ec-liquid-glass{position:relative;border-radius:18px;background:radial-gradient(ellipse at 12% 0%,rgba(255,255,255,.95),transparent 65%),linear-gradient(135deg,rgba(219,234,254,.38),rgba(255,255,255,.3) 48%,rgba(204,251,241,.24));box-shadow:inset 0 1px 1px rgba(255,255,255,.95),inset 0 -1px 1px rgba(148,163,184,.2),0 5px 16px rgba(30,64,100,.06);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
[data-theme="dark"] .ec-liquid-glass{background:radial-gradient(ellipse at 12% 0%,rgba(148,163,184,.13),transparent 65%),linear-gradient(135deg,rgba(59,130,246,.08),rgba(15,23,42,.18) 48%,rgba(45,212,191,.06));box-shadow:inset 0 1px 1px rgba(255,255,255,.16),inset 0 -1px 1px rgba(255,255,255,.04),0 5px 16px rgba(0,0,0,.14)}
@media print{.ec-liquid-glass{background:none!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}}
/* Sur mobile, la topbar Conseillers défile dans .app-content, déjà sous le bandeau. */
@media(max-width:640px){#bandeau-bac-a-sable~#root .sidebar[role="navigation"]+.app-content .app-topbar{top:0!important}}
label{display:block;font-size:12px;font-weight:600;color:#4a5568;margin-bottom:4px;margin-top:12px}
input,select,textarea{width:100%;padding:8px 10px;border:1.5px solid #e2e8f0;border-radius:6px;font-size:13px;color:#1a202c;background:#fff;transition:border .2s}
input:focus,select:focus,textarea:focus{outline:none;border-color:#1e3a8a}
input.err,select.err{border-color:#e53e3e}
.err-msg{color:#e53e3e;font-size:11px;margin-top:2px}
.row2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.row3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}
.btn{padding:8px 18px;border:none;border-radius:6px;cursor:pointer;font-size:13px;font-weight:600;transition:all .2s}
.btn-primary{background:#1e3a8a;color:#fff}.btn-primary:hover{background:#1e40af}
.btn-secondary{background:#e2e8f0;color:#4a5568}.btn-secondary:hover{background:#cbd5e0}
.btn-danger{background:#dc2626;color:#fff}.btn-danger:hover{background:#b91c1c}
.btn-warn{background:#d97706;color:#fff}.btn-warn:hover{background:#b45309}
.btn-success{background:#16a34a;color:#fff}.btn-success:hover{background:#15803d}
.btn-sm{padding:4px 10px;font-size:12px}
.badge{display:inline-block;padding:2px 8px;border-radius:12px;font-size:11px;font-weight:600}
.badge-realise{background:#c6f6d5;color:#276749}
.badge-planifie{background:#bee3f8;color:#2a69ac}
.badge-annule{background:#fed7d7;color:#9b2c2c}
.badge-reporte{background:#fefcbf;color:#744210}
.badge-nonrealise{background:#e2e8f0;color:#4a5568}
table{width:100%;border-collapse:collapse;font-size:13px}
th{background:#f7fafc;padding:8px 10px;text-align:left;font-weight:600;color:#4a5568;border-bottom:2px solid #e2e8f0;white-space:nowrap;cursor:pointer;user-select:none}
th:hover{background:#edf2f7}
td{padding:8px 10px;border-bottom:1px solid #f0f4f8;vertical-align:middle}
tr:hover td{background:#f7fafc}
.filters{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;margin-bottom:16px}
.filters .f-group{display:flex;flex-direction:column;min-width:140px}
.filters .f-group label{margin-top:0}
.kpi-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:20px}
.kpi{background:#fff;border-radius:10px;padding:16px 20px;box-shadow:0 1px 4px rgba(0,0,0,.08);text-align:center}
.kpi .val{font-size:32px;font-weight:700;color:#1e3a8a}
.kpi .lbl{font-size:12px;color:#718096;margin-top:4px}
#map-container{height:480px;border-radius:8px;overflow:hidden}
.toast{position:fixed;bottom:24px;right:24px;padding:12px 20px;border-radius:8px;font-weight:600;font-size:13px;z-index:9999;box-shadow:0 4px 12px rgba(0,0,0,.15);transition:opacity .3s}
.toast-ok{background:#276749;color:#fff}
.toast-err{background:#9b2c2c;color:#fff}
.spinner{display:inline-block;width:14px;height:14px;border:2px solid rgba(255,255,255,.4);border-top-color:#fff;border-radius:50%;animation:spin .6s linear infinite;vertical-align:middle;margin-right:6px}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes blink-retard{0%,100%{opacity:1}50%{opacity:.45}}
.loading-full{display:flex;flex-direction:column;align-items:center;justify-content:center;height:300px;color:#718096;gap:12px}
.loading-full .big-spin{width:40px;height:40px;border:4px solid #e2e8f0;border-top-color:#1e3a8a;border-radius:50%;animation:spin .8s linear infinite}
.mat-checks{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.mat-checks label{display:flex;align-items:center;gap:4px;font-size:12px;font-weight:400;color:#4a5568;margin-top:0;cursor:pointer}
.mat-checks input{width:auto}
.pagination{display:flex;align-items:center;gap:8px;margin-top:12px;justify-content:flex-end}
.pagination button{padding:4px 10px;border:1.5px solid #e2e8f0;border-radius:4px;background:#fff;cursor:pointer;font-size:12px}
.pagination button:disabled{opacity:.4;cursor:default}
.pagination span{font-size:12px;color:#718096}
.error-box{background:#fff5f5;border:1.5px solid #fc8181;border-radius:8px;padding:16px;color:#9b2c2c;display:flex;flex-direction:column;gap:10px;align-items:flex-start}
.admin-section{border:2px solid #fca5a5;border-radius:10px;padding:20px;margin-bottom:16px;background:#fff}
.admin-section h3{font-size:15px;font-weight:700;color:#dc2626;margin-bottom:12px;display:flex;align-items:center;gap:8px}
.confirm-box{background:#fff5f5;border:1.5px solid #fc8181;border-radius:8px;padding:14px;margin-top:12px}
.confirm-box p{font-size:13px;color:#9b2c2c;margin-bottom:10px}
.login-wrap{display:flex;align-items:center;justify-content:center;min-height:calc(100vh - 52px)}
.login-card{background:#fff;border-radius:12px;padding:36px 40px;box-shadow:0 4px 20px rgba(0,0,0,.1);width:340px;text-align:center}
.login-card h2{color:#1e3a8a;margin-bottom:24px;font-size:20px}
.login-card input{margin-top:8px;margin-bottom:16px}
.log-entry{padding:8px 12px;border-radius:6px;font-size:12px;margin-bottom:6px;display:flex;gap:10px}
.log-ok{background:#f0fff4;border-left:3px solid #276749}
.log-err{background:#fff5f5;border-left:3px solid #dc2626}
.log-info{background:#ebf8ff;border-left:3px solid #2a69ac}
.log-time{color:#a0aec0;white-space:nowrap}
.progress-bar{height:8px;background:#e2e8f0;border-radius:4px;overflow:hidden;margin-top:8px}
.progress-fill{height:100%;background:#1e3a8a;border-radius:4px;transition:width .3s}
.listes-overlay{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:800;display:flex;align-items:center;justify-content:center;padding:16px}
.listes-modal{background:#fff;border-radius:14px;width:760px;max-width:96vw;max-height:90vh;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.25);overflow:hidden}
.listes-header{background:#1e3a8a;color:#fff;padding:18px 22px 14px;flex-shrink:0;position:relative}
.listes-header h2{font-size:17px;font-weight:700;margin-bottom:2px}
.listes-header p{font-size:12px;opacity:.75}
.listes-close{position:absolute;top:14px;right:16px;background:rgba(255,255,255,.2);border:none;color:#fff;width:28px;height:28px;border-radius:50%;cursor:pointer;font-size:16px;display:flex;align-items:center;justify-content:center;transition:background .2s}
.listes-close:hover{background:rgba(255,255,255,.35)}
.listes-tabs{display:flex;border-bottom:2px solid #e2e8f0;padding:0 22px;background:#f8fafc;flex-shrink:0;overflow-x:auto}
.listes-tab{padding:10px 14px;font-size:13px;font-weight:600;color:#718096;cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-2px;white-space:nowrap;transition:all .15s}
.listes-tab:hover{color:#1e3a8a}
.listes-tab.active{color:#fff;background:#1e3a8a;border-bottom-color:#1e3a8a;border-radius:6px 6px 0 0}
.listes-tab .tab-count{display:inline-block;background:#e2e8f0;color:#4a5568;font-size:10px;font-weight:700;padding:1px 5px;border-radius:10px;margin-left:5px}
.listes-tab.active .tab-count{background:rgba(255,255,255,.25);color:#fff}
.listes-body{flex:1;overflow-y:auto;padding:16px 22px}
.listes-item{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:8px;border:1px solid #e2e8f0;margin-bottom:7px;background:#fff;transition:box-shadow .15s}
.listes-item:hover{box-shadow:0 2px 8px rgba(0,0,0,.08)}
.listes-arrows{display:flex;flex-direction:column;gap:2px;flex-shrink:0}
.listes-arrows button{background:none;border:1px solid #e2e8f0;border-radius:3px;width:18px;height:14px;cursor:pointer;font-size:9px;color:#718096;display:flex;align-items:center;justify-content:center;padding:0;transition:all .1s;line-height:1}
.listes-arrows button:hover:not(:disabled){background:#f0f4f8;color:#1e3a8a}
.listes-arrows button:disabled{opacity:.3;cursor:default}
.listes-dot{width:10px;height:10px;border-radius:50%;flex-shrink:0}
.listes-name{flex:1;min-width:60px;font-size:13px;font-weight:500;color:#1a202c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.listes-name input{border:1.5px solid #1e3a8a;border-radius:5px;padding:3px 7px;font-size:13px;width:100%;outline:none}
.listes-actions{display:flex;gap:5px;flex-shrink:0}
.listes-add-row{display:flex;gap:8px;margin-top:14px}
.listes-add-row input{flex:1;padding:8px 12px;border:1.5px solid #e2e8f0;border-radius:7px;font-size:13px;outline:none;transition:border .2s}
.listes-add-row input:focus{border-color:#1e3a8a}
.listes-footer{padding:14px 22px;border-top:1px solid #e2e8f0;display:flex;justify-content:flex-end;gap:10px;background:#f8fafc;flex-shrink:0}
.combo-wrap{position:relative}
.combo-dropdown{position:absolute;top:100%;left:0;right:0;background:#fff;border:1.5px solid #1e3a8a;border-top:none;border-radius:0 0 6px 6px;max-height:240px;overflow-y:auto;z-index:200;box-shadow:0 4px 12px rgba(0,0,0,.1)}
.combo-item{display:flex;align-items:center;gap:10px;padding:7px 12px;cursor:pointer;font-size:13px;transition:background .1s}
.combo-item:hover,.combo-item.active{background:#eff6ff}
/* Écran d'attente — repris de NEWGEN le 26/09/2026 (variables NextStep : --bg2, --text2). */
.attente-gas{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:44px 28px;text-align:center;background:var(--bg2,#fff);border-radius:14px;box-shadow:0 2px 4px rgba(12,36,48,.06),0 10px 28px rgba(12,36,48,.11);max-width:380px;margin:32px auto}
/* ── Bobine façon amorce SMPTE (compte à rebours cinéma vintage) ─────────── */
@property --sweep{syntax:'<angle>';initial-value:0deg;inherits:false}
.attente-reel{position:relative;width:92px;height:92px;border-radius:50%;flex:none;
  background:radial-gradient(circle at 42% 38%,#ddd7c7 0%,#c7c0ac 45%,#a89f89 78%,#8b8270 100%);
  box-shadow:0 6px 16px rgba(0,0,0,.3),inset 0 0 20px rgba(0,0,0,.35),inset 0 0 0 2px rgba(20,18,14,.45);
  display:flex;align-items:center;justify-content:center;overflow:hidden;
  animation:reel-flicker 3.6s steps(1) infinite}
.attente-reel-grain{position:absolute;inset:0;border-radius:50%;pointer-events:none;mix-blend-mode:multiply;opacity:.3;z-index:1;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.attente-reel-ring{position:absolute;inset:8px;border-radius:50%;border:1.5px solid rgba(20,18,14,.4);z-index:2}
.attente-reel-tickwrap{position:absolute;inset:0;z-index:2}
.attente-reel-tick{position:absolute;top:5px;left:50%;width:2px;height:8px;background:rgba(20,18,14,.55);transform:translateX(-1px);border-radius:1px}
.attente-reel-tick.maj{height:11px;background:rgba(20,18,14,.8)}
.attente-reel-cross{position:absolute;inset:0;z-index:2}
.attente-reel-cross::before,.attente-reel-cross::after{content:'';position:absolute;background:rgba(20,18,14,.55)}
.attente-reel-cross::before{left:6%;right:6%;top:50%;height:1.5px}
.attente-reel-cross::after{top:6%;bottom:6%;left:50%;width:1.5px}
.attente-reel-wedge{position:absolute;inset:0;border-radius:50%;z-index:3;
  background:conic-gradient(from 0deg,rgba(18,16,12,.85) 0deg,rgba(18,16,12,.85) var(--sweep),transparent var(--sweep),transparent 360deg);
  animation:reel-sweep 1s linear infinite}
.attente-reel-num{position:relative;z-index:4;font-size:30px;font-weight:800;color:#14120e;font-variant-numeric:tabular-nums;letter-spacing:-.5px}
@keyframes reel-sweep{from{--sweep:0deg}to{--sweep:360deg}}
@keyframes reel-flicker{0%,84%,100%{filter:brightness(1)}86%{filter:brightness(.9)}88%{filter:brightness(1.06)}90%{filter:brightness(.96)}92%{filter:brightness(1)}}
.attente-gas-titre{font-size:15px;font-weight:700;color:#1b4fd6}
.attente-gas-txt{font-size:13px;color:var(--text2,#4e6270);max-width:300px;line-height:1.5;animation:attente-fade .4s ease}
@keyframes attente-fade{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
.combo-cat-header{padding:6px 12px 2px;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:#1e3a8a;pointer-events:none;user-select:none}
.combo-cp{font-size:11px;font-weight:700;color:#1e3a8a;min-width:42px;font-family:monospace}
.combo-nom{color:#1a202c}
.combo-empty{padding:10px 12px;color:#718096;font-size:12px;font-style:italic}
.combo-loading{padding:10px 12px;color:#1e3a8a;font-size:12px;display:flex;align-items:center;gap:8px}
.bingo-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:14px;margin-bottom:20px}
.bingo-card{background:#fff;border-radius:14px;box-shadow:0 3px 12px rgba(0,0,0,.1);padding:16px 12px;text-align:center;cursor:pointer;transition:all .25s;border:2px solid transparent}
.bingo-card:hover{box-shadow:0 8px 24px rgba(0,0,0,.16);transform:translateY(-3px)}
.bingo-card.selected{border-color:#1e3a8a}
.bingo-circle{width:64px;height:64px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 10px;font-size:24px;font-weight:800;border:3px solid}
.bingo-nom{font-size:11px;font-weight:700;color:#1a202c;margin-bottom:4px;line-height:1.2}
.bingo-pct{font-size:12px;font-weight:700}
.bingo-list{margin-top:16px}
.bingo-list-item{display:flex;align-items:center;gap:10px;padding:8px 12px;border-bottom:1px solid #f0f4f8;font-size:13px}
.bingo-list-item:last-child{border-bottom:none}
.bingo-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.bingo-list-date{color:#718096;font-size:12px;min-width:80px}
.bingo-list-theme{flex:1;color:#1a202c;font-weight:500}
.bingo-list-badge{padding:2px 8px;border-radius:10px;font-size:11px;font-weight:600}
@media print{
  /* ── Reset page ── */
  *{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}
  @page{margin:12mm 10mm;size:A4 portrait}
  body{background:#fff!important;font-size:11px!important}

  /* ── Éléments cachés ── */
  nav,
  .topbar-sync-info,
  .btn:not(.btn-print-keep),
  .btn-print,
  .chip-bar,
  .filters,
  .filter-bar,
  .side-panel,
  .side-panel-overlay,
  .conseiller-picker,
  .offline-badge,
  .period-selector,
  [class*="period"],
  .kpi-row .chip,
  input[type="text"],
  input[type="search"],
  select,
  .view-anim>div:not(:first-child),
  .no-print
  {display:none!important}

  /* ── Layout ── */
  .main{padding:0!important;margin:0!important}
  .card{box-shadow:none!important;border:1px solid #e2e8f0!important;break-inside:avoid;margin-bottom:8px!important;padding:10px!important}
  
  /* ── KPI tuiles ── */
  .kpi-grid{grid-template-columns:repeat(4,1fr)!important;gap:6px!important}
  .kpi{padding:8px 10px!important;font-size:10px!important}
  .kpi .val{font-size:20px!important}
  .kpi-row{flex-wrap:nowrap!important;gap:4px!important}
  .kpi-mini{padding:6px 8px!important}
  .kpi-mini .v{font-size:16px!important}

  /* ── Graphiques ECharts ── */
  canvas{max-width:100%!important}

  /* ── Historique ── */
  .atelier-card{box-shadow:none!important;border:1px solid #e2e8f0!important;margin-bottom:4px!important;break-inside:avoid}
  .atelier-card-arrow{display:none!important}

  /* ── Calendrier ── */
  .cal-grid{break-inside:avoid}
  .cal-cell{border:1px solid #e2e8f0!important}

  /* ── Agenda ── */
  table{break-inside:avoid}
  thead{display:table-header-group}

  /* ── Roadmap / Gantt ── */
  .gantt-bar{-webkit-print-color-adjust:exact!important}

  /* ── Frise du parc (Gestion ordi) ── */
  /* Le repli sur minmax(colWidth,1fr) sert à l'écran (colonne jamais trop
     étroite pour rester cliquable) mais empêche la grille de rétrécir pour
     tenir sur une page — on la remplace par des 1fr sans plancher.
     28 = FRISE_NB_JOURS (constante ci-dessous), à garder synchronisé si
     elle change. */
  .frise-grid-wrap{min-width:0!important;width:100%!important;overflow:visible!important}
  .frise-grid-row{grid-template-columns:140px repeat(28,1fr)!important}

  /* ── Bingo ── */
  .bingo-grid{grid-template-columns:repeat(4,1fr)!important;gap:6px!important}
  .bingo-card{padding:8px!important;break-inside:avoid}
  .bingo-circle{width:44px!important;height:44px!important;font-size:16px!important}

  /* ── Admin ── */
  .admin-section{border:1px solid #fca5a5!important;break-inside:avoid;page-break-inside:avoid}

  /* ── En-tête d'impression ── */
  body::before{
    content:'Ateliers Inclusion Numérique — Lot-et-Garonne — Imprimé le 'attr(data-print-date);
    display:block;font-size:10px;color:#9ca3af;text-align:right;
    margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid #e2e8f0
  }

  /* ── Sauts de page ── */
  .card.page-break{page-break-before:always}
  h1,h2,h3{page-break-after:avoid}
}
/* ══════════════════════════════════════════════════════════
   DESKTOP — breakpoints ≥ 768px et ≥ 1024px
   ══════════════════════════════════════════════════════════ */
@media(min-width:768px){
  /* Layout principal plus large */
  .main{padding:28px 32px;max-width:1400px}

  /* KPI : 4 colonnes bien espacées */
  .kpi-grid{grid-template-columns:repeat(4,1fr);gap:18px}
  .kpi{padding:18px 20px}
  .kpi .val{font-size:32px}

  /* kpi-row historique : toutes les tuiles sur une ligne */
  .kpi-row{flex-wrap:nowrap;gap:12px}
  .kpi-mini{padding:12px 14px}
  .kpi-mini .v{font-size:24px}

  /* Cards : ombres plus profondes sur grand écran */
  .card{box-shadow:0 2px 12px rgba(0,0,0,.08)}

  /* Historique : panel latéral plus large */
  .side-panel{width:420px}

  /* Atelier-cards : layout 2 colonnes sur tablette */
  .atelier-list{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .atelier-card{margin-bottom:0}

  /* Bingo : plus de colonnes */
  .bingo-grid{grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:16px}
  .bingo-card{padding:20px 16px}
  .bingo-circle{width:72px;height:72px;font-size:26px}

  /* Calendrier : cellules plus grandes */
  .cal-cell{min-height:90px}

  /* Formulaire saisie : 2 colonnes */
  .sf-grid2{grid-template-columns:1fr 1fr;gap:16px}
  .sf-grid3{grid-template-columns:1fr 1fr 1fr;gap:16px}
  .sf-grid-date{grid-template-columns:1fr 1fr 100px;gap:16px}

  /* Nav : plus d'espace entre les éléments */
  nav{padding:0 32px;height:56px}
  nav .nav-title{font-size:17px}
}

@media(min-width:1024px){
  .main{padding:32px 40px;max-width:1600px}

  /* Historique : 3 colonnes */
  .atelier-list{grid-template-columns:1fr 1fr 1fr}

  /* Dashboard : graphiques côte à côte en 2×2 */
  .dashboard-charts{display:grid;grid-template-columns:1fr 1fr;gap:20px}

  /* Bingo : 5 colonnes min */
  .bingo-grid{grid-template-columns:repeat(auto-fill,minmax(180px,1fr))}

  /* Roadmap : gantt plus lisible */
  .gantt-table{font-size:13px}

  /* Admin sections en 2 colonnes */
  .admin-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
  .admin-section{margin-bottom:0}
}

@media(min-width:1400px){
  .main{max-width:1800px}
  .kpi-grid{grid-template-columns:repeat(6,1fr)}
  .bingo-grid{grid-template-columns:repeat(auto-fill,minmax(160px,1fr))}
}
.btn-print{background:#f8fafc;color:#4a5568;border:1.5px solid #e2e8f0}.btn-print:hover{background:#e2e8f0}
.badge-retard{background:#fecaca;color:#991b1b;border:1px solid #f87171;animation:blink-retard 1.4s ease-in-out infinite}
.atelier-card{background:#fff;border-radius:12px;box-shadow:0 1px 4px rgba(0,0,0,.08);margin-bottom:10px;display:flex;overflow:hidden;transition:box-shadow .2s;cursor:pointer}
.atelier-card:hover{box-shadow:0 4px 16px rgba(0,0,0,.12)}
.atelier-card-border{width:5px;flex-shrink:0}
.atelier-card-date{width:64px;flex-shrink:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px 8px;background:#f8fafc;border-right:1px solid #e2e8f0}
.atelier-card-day{font-size:26px;font-weight:800;color:#1a202c;line-height:1}
.atelier-card-month{font-size:11px;font-weight:700;color:#718096;text-transform:uppercase;letter-spacing:.05em}
.atelier-card-time{font-size:12px;color:#4a5568;margin-top:4px;font-weight:600}
.atelier-card-jour{font-size:10px;font-weight:700;color:#718096;text-transform:uppercase;letter-spacing:.05em;margin-top:2px}
.atelier-card-body{flex:1;padding:12px 14px;min-width:0}
.atelier-card-badges{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:6px;align-items:center}
.atelier-card-conseiller{font-size:12px;font-weight:700;margin-bottom:3px}
.atelier-card-title{font-size:14px;font-weight:700;color:#1a202c;line-height:1.3;margin-bottom:4px}
.atelier-card-sub{font-size:12px;color:#718096}
.atelier-card-arrow{display:flex;align-items:center;padding:0 10px;color:#cbd5e0;font-size:18px}
.badge-pill{display:inline-block;padding:2px 9px;border-radius:20px;font-size:11px;font-weight:600}
.bp-planifie{background:#dbeafe;color:#1d4ed8}
.bp-realise{background:#dcfce7;color:#166534}
.bp-annule{background:#fee2e2;color:#991b1b}
.bp-reporte{background:#fef3c7;color:#92400e}
.bp-nonrealise{background:#fee2e2;color:#991b1b}
.bp-retard{background:#fecaca;color:#991b1b;border:1px solid #f87171;animation:blink-retard 1.4s ease-in-out infinite}
.bp-public{background:#f1f5f9;color:#475569}
.side-panel{position:fixed;top:0;right:0;width:340px;max-width:95vw;height:auto;max-height:92vh;max-height:92dvh;background:#fff;box-shadow:-4px 0 24px rgba(0,0,0,.15);z-index:500;display:flex;flex-direction:column;transform:translateX(100%);transition:transform .25s ease;border-radius:0 0 0 16px}
.side-panel.open{transform:translateX(0)}
.side-panel-header{padding:16px 20px;border-bottom:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;background:#f8fafc}
.side-panel-header h3{font-size:14px;font-weight:700;color:#1a202c;margin:0}
.side-panel-body{overflow-y:auto;padding:16px 20px}
.side-panel-footer{padding:12px 20px;border-top:1px solid #e2e8f0;display:flex;gap:6px;flex-wrap:wrap}
.side-panel-overlay{position:fixed;inset:0;background:rgba(0,0,0,.3);z-index:499}
/* Téléphone : tant qu'un volet est ouvert, la barre du bas de NextStep (z-index 9999) passe sous lui (19/11/2026, elle cachait
   le bouton du QR code). Le volet garde son niveau (500) : fenêtre du QR et messages restent au-dessus (20/11/2026). */
@media (max-width:640px){body:has(.side-panel.open) .sidebar{z-index:400}}
/* Onglets du volet (20/11/2026) : Détail / Reporting (liens, fiche bilan, QR code). */
.sp-onglets{display:flex;gap:4px;padding:6px 20px 0;border-bottom:1px solid #e2e8f0;background:#f8fafc}
.sp-onglet{flex:1;border:none;background:none;padding:8px 6px;font-size:13px;font-weight:700;color:#64748b;border-bottom:3px solid transparent;cursor:pointer}
.sp-onglet.actif{color:#1d4ed8;border-bottom-color:#2563eb}
[data-theme="dark"] .sp-onglets{background:var(--bg3,#1e293b);border-color:var(--border,#334155)}
[data-theme="dark"] .sp-onglet{color:var(--text2,#94a3b8)}
[data-theme="dark"] .sp-onglet.actif{color:#93c5fd;border-bottom-color:#60a5fa}
.sp-info-row{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #f0f4f8;font-size:13px}
.sp-info-row span:first-child{color:#718096}
.sp-info-row span:last-child{font-weight:600;color:#1a202c;text-align:right;max-width:60%}
.mat-chip{display:inline-block;padding:2px 8px;border-radius:12px;font-size:11px;background:#e2e8f0;color:#4a5568;margin:2px}
.chip-bar{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}
.chip{display:inline-flex;align-items:center;gap:5px;padding:4px 12px;border-radius:20px;font-size:12px;font-weight:600;border:1.5px solid transparent;cursor:pointer;background:#f0f4f8;color:#4a5568;transition:all .15s}
.chip.active{border-color:currentColor}
.chip-all.active{background:#1e3a8a22;color:#1e3a8a}
.chip-planifie.active{background:#dbeafe;color:#1d4ed8}
.chip-realise.active{background:#dcfce7;color:#166534}
.chip-annule.active{background:#fee2e2;color:#991b1b}
.chip-reporte.active{background:#fef3c7;color:#92400e}
.chip-nonrealise.active{background:#f1f5f9;color:#475569}
.chip-dot{width:7px;height:7px;border-radius:50%;background:currentColor;flex-shrink:0}
.kpi-row{display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap}
.kpi-histo{display:grid!important;grid-template-columns:repeat(6,1fr);gap:8px}
@media(max-width:600px){.kpi-histo{grid-template-columns:repeat(3,1fr);gap:6px!important}}
/* Formulaire de saisie sur téléphone (lot 1 UX, 01/10/2026) : les grilles
   sont en style en ligne, d'où les !important. Date seule sur sa ligne,
   horaire + AM/PM dessous ; un champ par ligne pour les listes. min-width:0
   empêche les champs date/heure d'élargir la grille au-delà de l'écran. */
@media(max-width:600px){
  /* Trois lignes sur écran étroit : date, horaire, puis durée et actions. */
  .sf-cycle-date{grid-template-columns:minmax(0,1fr) 32px 32px!important}
  .sf-cycle-date>:nth-child(-n+2){grid-column:1/-1}
  .sf-cycle-date>*,.sf-cycle-date input,.sf-cycle-date select{min-width:0;max-width:100%}
  .sf-ligne-date{grid-template-columns:1fr 84px!important}
  .sf-ligne-date>:first-child{grid-column:1/-1}
  .sf-ligne-2,.sf-ligne-3{grid-template-columns:1fr!important}
  .sf-ligne-date>*,.sf-ligne-2>*,.sf-ligne-3>*{min-width:0}
  .sf-ligne-date input,.sf-ligne-date select{width:100%;min-width:0;box-sizing:border-box}
}
@keyframes kpiSlideUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
.kpi-mini{flex:1;min-width:60px;background:#fff;border-radius:8px;padding:10px 8px;text-align:center;box-shadow:0 1px 3px rgba(0,0,0,.08);animation:kpiSlideUp .38s cubic-bezier(.22,.68,0,1.2) both}
.kpi-mini .v{font-size:22px;font-weight:800;line-height:1}
.kpi-mini .l{font-size:10px;color:#718096;margin-top:2px}
.kpi-mini .p{font-size:10px;font-weight:600;margin-top:1px}
.sp-field{margin-bottom:14px}
.sp-field label{font-size:11px;font-weight:700;color:#718096;display:block;margin-bottom:4px;text-transform:uppercase;letter-spacing:.05em}
.toggle-row{display:flex;align-items:center;justify-content:space-between;padding:11px 0;border-bottom:1px solid #f0f4f8}
.toggle-row:last-child{border-bottom:none}
.toggle-label{font-size:13px;font-weight:600;color:#1a202c}
.toggle-sub{font-size:11px;color:#718096;margin-top:2px}
.tgl{position:relative;display:inline-block;width:44px;height:24px;flex-shrink:0}
.tgl input{opacity:0;width:0;height:0;position:absolute}
.tgl-track{position:absolute;inset:0;background:#cbd5e0;border-radius:24px;cursor:pointer;transition:background .2s}
.tgl-track:before{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;background:#fff;border-radius:50%;transition:transform .2s;box-shadow:0 1px 3px rgba(0,0,0,.2)}
.tgl input:checked+.tgl-track{background:#1e3a8a}
.tgl input:checked+.tgl-track:before{transform:translateX(20px)}
.accueil-wrap{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:60vh}
.accueil-card{background:#fff;border-radius:16px;box-shadow:0 4px 24px rgba(30,58,138,.12);padding:40px 44px;width:100%;max-width:420px;text-align:center}
.accueil-logo{font-size:48px;margin-bottom:12px}
.accueil-title{font-size:22px;font-weight:800;color:#1e3a8a;margin-bottom:4px}
.accueil-sub{font-size:13px;color:#718096;margin-bottom:28px}
.accueil-label{font-size:12px;font-weight:700;color:#4a5568;text-align:left;margin-bottom:6px;display:block}
.accueil-select{width:100%;padding:10px 14px;border:2px solid #e2e8f0;border-radius:8px;font-size:14px;color:#1a202c;background:#f8fafc;margin-bottom:20px;cursor:pointer;transition:border .2s}
.accueil-select:focus{outline:none;border-color:#1e3a8a;background:#fff}
.accueil-btn{width:100%;padding:12px;background:#1e3a8a;color:#fff;border:none;border-radius:8px;font-size:15px;font-weight:700;cursor:pointer;transition:background .2s}
.accueil-btn:hover{background:#1e40af}
.accueil-btn:disabled{background:#93afd4;cursor:not-allowed}
.accueil-skip{margin-top:14px;font-size:12px;color:#a0aec0;cursor:pointer;text-decoration:underline;background:none;border:none}
.accueil-skip:hover{color:#4a5568}
.filtre-banner{background:#eff6ff;border:1.5px solid #bfdbfe;border-radius:8px;padding:9px 14px;display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;font-size:13px;color:#1e3a8a;font-weight:600}
.filtre-banner button{background:#1e3a8a;color:#fff;border:none;border-radius:6px;padding:4px 12px;font-size:12px;font-weight:600;cursor:pointer}
.filtre-banner button:hover{background:#1e40af}
/* ── v9.0 : Flux de clôture rapide ── */
.cloture-banner{background:#fffbeb;border:1.5px solid #fcd34d;border-radius:10px;padding:14px;margin-bottom:16px}
.cloture-title{font-size:12px;font-weight:700;color:#92400e;margin-bottom:10px;display:flex;align-items:center;gap:6px;text-transform:uppercase;letter-spacing:.04em}
.cloture-btns{display:flex;gap:7px}
.cloture-btn{flex:1;padding:9px 6px;border:none;border-radius:8px;cursor:pointer;font-size:12px;font-weight:700;transition:filter .15s}
.cloture-btn:hover{filter:brightness(.9)}
/* ── v9.0 : Badge duplication ── */
.dup-badge{background:#eff6ff;border:1.5px solid #bfdbfe;color:#1d4ed8;font-size:12px;font-weight:600;padding:4px 10px;border-radius:6px;display:inline-flex;align-items:center;gap:5px;margin-bottom:12px}
/* ── v9.1 : Saisie en lot ── */
.mode-toggle{display:flex;gap:0;border:1.5px solid #e2e8f0;border-radius:8px;overflow:hidden;margin-bottom:16px;width:fit-content}
.mode-toggle button{padding:7px 18px;background:#fff;border:none;cursor:pointer;font-size:13px;font-weight:600;color:#718096;transition:all .15s}
.mode-toggle button.active{background:#1e3a8a;color:#fff}
.lot-row{display:grid;grid-template-columns:140px 100px 64px 1fr 32px;gap:8px;align-items:end;padding:10px 12px;border-radius:8px;border:1px solid #e2e8f0;margin-bottom:6px;background:#f8fafc}
.lot-row:hover{background:#eff6ff;border-color:#bfdbfe}
.lot-row-err{border-color:#fc8181 !important;background:#fff5f5 !important}
.lot-add-btn{display:flex;align-items:center;justify-content:center;gap:6px;padding:9px;background:#f8fafc;border:1.5px dashed #93c5fd;border-radius:8px;cursor:pointer;font-size:13px;color:#1d4ed8;font-weight:600;width:100%;transition:all .15s;margin-top:4px;box-sizing:border-box}
.lot-add-btn:hover{background:#eff6ff;border-color:#3b82f6}
.lot-summary{background:#eff6ff;border:1.5px solid #bfdbfe;border-radius:8px;padding:10px 14px;font-size:13px;color:#1d4ed8;font-weight:600;margin-bottom:12px;display:flex;align-items:center;gap:8px}
.lot-del-btn{background:none;border:1px solid #e2e8f0;border-radius:6px;color:#9b2c2c;cursor:pointer;font-size:15px;height:32px;width:32px;display:flex;align-items:center;justify-content:center;transition:all .15s;flex-shrink:0}
.lot-del-btn:hover{background:#fee2e2;border-color:#fc8181}
/* ── v9.1 : Saisie formulaire redesign ── */
.sf-wrap{padding:4px 0}
.sf-section{background:#fff;border-radius:14px;padding:18px 20px;margin-bottom:12px;box-shadow:0 1px 4px rgba(0,0,0,.07)}
.sf-section-accent{border-top:3px solid var(--ac)}
.sf-label{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--ac);margin-bottom:8px;display:block}
.sf-label-gray{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#94a3b8;margin-bottom:8px;display:block}
.sf-input{width:100%;padding:11px 14px;border:2px solid #e2e8f0;border-radius:10px;font-size:14px;color:#1a202c;background:#f8fafc;transition:all .2s;outline:none}
.sf-input:focus{border-color:var(--ac);background:#fff;box-shadow:0 0 0 3px var(--ac-light)}
.sf-input.err{border-color:#e53e3e;background:#fff5f5}
.sf-textarea{width:100%;padding:11px 14px;border:2px solid #e2e8f0;border-radius:10px;font-size:14px;color:#1a202c;background:#f8fafc;transition:all .2s;outline:none;resize:vertical;min-height:80px}
.sf-textarea:focus{border-color:var(--ac);background:#fff;box-shadow:0 0 0 3px var(--ac-light)}
.sf-select{width:100%;padding:11px 14px;border:2px solid #e2e8f0;border-radius:10px;font-size:14px;color:#1a202c;background:#f8fafc;transition:all .2s;outline:none;cursor:pointer;appearance:auto}
.sf-select:focus{border-color:var(--ac);background:#fff;box-shadow:0 0 0 3px var(--ac-light)}
.sf-select.err{border-color:#e53e3e}
.sf-pills{display:flex;flex-wrap:wrap;gap:8px}
.sf-pill{padding:8px 16px;border-radius:20px;border:2px solid #e2e8f0;background:#fff;font-size:13px;font-weight:600;color:#718096;cursor:pointer;transition:all .18s;display:flex;align-items:center;gap:6px}
.sf-pill:hover{border-color:var(--ac);color:var(--ac);background:var(--ac-light)}
.sf-pill.active{border-color:var(--ac);background:var(--ac);color:#fff}
.sf-pill-dot{width:7px;height:7px;border-radius:50%;background:currentColor;opacity:.7}
.sf-grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.sf-grid3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}
.sf-grid-date{display:grid;grid-template-columns:1fr 1fr 80px;gap:12px}
.sf-num{width:100%;padding:11px 14px;border:2px solid #e2e8f0;border-radius:10px;font-size:18px;font-weight:700;color:#1a202c;background:#f8fafc;text-align:center;transition:all .2s;outline:none}
.sf-num:focus{border-color:var(--ac);background:#fff;box-shadow:0 0 0 3px var(--ac-light)}
.sf-mat-checks{display:flex;flex-wrap:wrap;gap:10px}
.sf-mat-chip{display:flex;align-items:center;gap:6px;padding:7px 12px;border:2px solid #e2e8f0;border-radius:20px;cursor:pointer;font-size:12px;font-weight:600;color:#718096;background:#fff;transition:all .15s;user-select:none}
.sf-mat-chip.checked{border-color:var(--ac);background:var(--ac-light);color:var(--ac)}
.sf-mat-chip input{display:none}
.sf-err{color:#e53e3e;font-size:11px;font-weight:600;margin-top:4px;display:block}
.sf-title{font-size:18px;font-weight:800;color:#1a202c;margin-bottom:2px}
.sf-subtitle{font-size:12px;color:#94a3b8;margin-bottom:16px}
.sf-btn-primary{padding:13px 28px;border:none;border-radius:12px;cursor:pointer;font-size:14px;font-weight:700;color:#fff;background:var(--ac);transition:filter .2s;display:flex;align-items:center;gap:8px}
.sf-btn-primary:hover:not(:disabled){filter:brightness(1.1)}
.sf-btn-primary:disabled{opacity:.6;cursor:not-allowed}
.sf-btn-secondary{padding:13px 24px;border:2px solid #e2e8f0;border-radius:12px;cursor:pointer;font-size:14px;font-weight:600;color:#718096;background:#fff;transition:all .2s}
.sf-btn-secondary:hover{border-color:#94a3b8;color:#1a202c}
.sf-conseiller-badge{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:20px;font-size:12px;font-weight:700;color:#fff;background:var(--ac);margin-bottom:14px}
/* ── v9.2 : Calendrier ── */
.cal-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:3px;margin-bottom:3px}
.cal-header-cell{text-align:center;font-size:11px;font-weight:700;color:#718096;padding:6px 2px;text-transform:uppercase;letter-spacing:.06em;background:#f8fafc;border-radius:4px}
.cal-cell{min-height:88px;padding:5px;border-radius:6px;border:1px solid #e2e8f0;background:#fff;transition:background .12s;vertical-align:top;overflow:hidden}
.cal-cell:hover{background:#f8fafc}
.cal-cell-empty{background:#f8fafc;border-color:#f0f4f8;cursor:default}
.cal-today{background:#eff6ff;border-color:#93c5fd}
.cal-today:hover{background:#dbeafe}
.cal-day-num{font-size:12px;font-weight:600;color:#4a5568;margin-bottom:3px;line-height:1.4}
.cal-today-num{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;background:#1e3a8a;color:#fff;border-radius:50%;font-size:11px;font-weight:700}
.cal-event{display:flex;align-items:center;gap:3px;padding:2px 5px;border-radius:3px;font-size:9.5px;cursor:pointer;margin-bottom:2px;transition:filter .1s;overflow:hidden;max-width:100%;line-height:1.3}
.cal-event:hover{filter:brightness(.9)}
.cal-event-time{font-weight:700;flex-shrink:0;font-size:9px}
.cal-event-label{display:flex;flex-direction:column;min-width:0;flex:1;color:#1a202c}
.cal-event-label>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cal-event-orienteur{opacity:.7;font-style:italic;font-size:9px}
/* Calendrier sur téléphone (13/10/2026) : sans le partenaire (illisible, « 🤝 … »), moitiés vides un peu moins hautes. */
@media(max-width:640px){.cal-event-orienteur{display:none}.cal-demi-vide{min-height:20px!important}.cal-demi-vide .cal-demi-ico{line-height:18px!important}}
.cal-more{font-size:9.5px;color:#6b7280;cursor:pointer;margin-top:2px;font-weight:600;padding:1px 4px;background:#f1f5f9;border-radius:3px;display:inline-block}
.cal-more:hover{color:#1e3a8a;background:#dbeafe}
.cal-year-sel{padding:4px 8px;border:1.5px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(255,255,255,.12);color:#fff;font-size:12px;font-weight:700;cursor:pointer;outline:none}
.cal-year-sel option{background:#1e3a8a;color:#fff}
@keyframes fadeInUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeSlideIn{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
/* fill-mode backwards, pas both : avec both, le transform:translateY(0) final
   restait actif et faisait de .view-anim la référence de tout position:fixed
   à l'intérieur — le panneau latéral de l'Historique défilait avec la page
   au lieu de rester à l'écran (signalé le 24/09/2026). Rien ne reste après
   l'animation, l'état final étant celui par défaut. */
.view-anim{animation:fadeSlideIn .22s ease backwards}
`;
  document.head.appendChild(s);
})();

// ── Globals ────────────────────────────────────────────────

// ── Impression : injecter la date courante ─────────────────
window.addEventListener('beforeprint',()=>{
  document.body.setAttribute('data-print-date',new Date().toLocaleDateString('fr-FR',{day:'2-digit',month:'long',year:'numeric'}));
});
window.addEventListener('afterprint',()=>{
  document.body.removeAttribute('data-print-date');
});

if(!window.React||!window.ReactDOM){throw new Error('React/ReactDOM non chargé — vérifiez les CDN dans le HTML');}
const CE = React.createElement;
function FadeItem({children,delay=0,style={}}){
  const[v,setV]=React.useState(false);
  React.useEffect(()=>{const t=setTimeout(()=>setV(true),delay*1000+20);return()=>clearTimeout(t);},[]);
  return CE('div',{style:{opacity:v?1:0,transition:'opacity .6s ease',...style}},children);
}

// ── Serveur : API Alwaysdata depuis la bascule du 25/09/2026 ───────────────
// (refonte GAS → PHP + MySQL, AG-009 / AG-011, dépôt ATELIERS_NEWGEN, dossier
// api/). Plus aucun appel au GAS : tout passe par requeteServeur (POST vers
// l'API, jeton dans le corps) ; une réponse {auth:true} déclenche
// « ateliers:auth-expiree ».
const API_PHP_URL = urlApiPour(location.hostname, location.pathname);
// Bac à sable (AG-019) : bandeau et titre pour ne jamais le confondre avec la
// production.
if(API_PHP_URL.indexOf('/api-sandbox/')>=0){
  const poser=()=>{if(document.getElementById('bandeau-bac-a-sable'))return;const b=document.createElement('div');b.id='bandeau-bac-a-sable';
    b.style.cssText='position:sticky;top:0;z-index:99999;background:#c2410c;color:#fff;font:700 11px/18px sans-serif;text-align:center;letter-spacing:.02em;padding:3px 8px;display:flex;gap:4px 14px;align-items:center;justify-content:center;flex-wrap:wrap';
    const texte=document.createElement('span');texte.textContent='BAC À SABLE — fausses données, rien n\'arrive en production';b.appendChild(texte);
    [['Conseillers','index.html'],['Administration','admin.html']].forEach(([label,href])=>{
      const a=document.createElement('a');a.textContent=label;a.href=href;
      a.style.cssText='color:#fff;text-decoration:underline;text-underline-offset:3px;padding:3px 5px';
      if(location.pathname.endsWith(href)||(href==='index.html'&&location.pathname.endsWith('/')))a.setAttribute('aria-current','page');
      b.appendChild(a);
    });
    document.body.prepend(b);document.title='[BAC À SABLE] '+document.title;
    // Barre latérale décalée sous le bandeau, sauf quand elle devient la barre du bas (page Conseillers
    // de NextStep sous 641 px) : étirée sur tout l'écran, elle recouvrait la page (19/11/2026).
    const barre='.sidebar{top:var(--sandbox-banner-height)!important;min-height:calc(100vh - var(--sandbox-banner-height))!important}';
    const s=document.createElement('style');s.textContent='.app-topbar-v2,.app-topbar,nav{top:var(--sandbox-banner-height)!important}'
      +(/admin\.html$/.test(location.pathname)?barre:'@media (min-width:641px){'+barre+'}')
      +'.side-panel{top:var(--sandbox-banner-height)!important;max-height:calc(92vh - var(--sandbox-banner-height))!important;max-height:calc(92dvh - var(--sandbox-banner-height))!important}';document.head.appendChild(s);
    const ajuster=()=>document.documentElement.style.setProperty('--sandbox-banner-height',b.offsetHeight+'px');
    ajuster();new ResizeObserver(ajuster).observe(b);
  };
  if(document.body)poser();else document.addEventListener('DOMContentLoaded',poser);
}
// Pastille « nouveaux ateliers » (20/11/2026) : le navigateur retient, par page et par personne, le plus grand
// numéro d'atelier déjà signalé — un nombre, aucune donnée d'atelier. Sans stockage ni mémoire serveur : comportement
// d'avant (la pastille ne voit que les ajouts faits page ouverte).
function cleNouveauxVus(){return 'ateliers_dernier_n:'+location.pathname.replace(/index\.html$/,'')+':'+((window.authToken&&window.authToken.getMoi&&window.authToken.getMoi())||'');}
// AG-066, extension du 21/11/2026 : la même mémoire est aussi gardée au serveur (getAll → window.__lu, table lectures),
// partagée entre NEWGEN et NextStep (décision de l'utilisateur), Index et Admin séparés, et UNE PAR ANNÉE : n'acquitter que
// les années chargées, sinon un clic sur 2027 taisait un atelier de 2026 jamais affiché (Codex). La plus haute des deux
// valeurs (navigateur, serveur) fait foi ; une année ni dans l'un ni dans l'autre = point de départ pour elle seule.
// Un acquittement resté dans le navigateur (échec, coupure) est repris au chargement suivant ; une fois confirmé, la
// valeur du serveur remplace celle du navigateur (elle peut avoir été ramenée au plus grand numéro de l'année).
function cleLuAteliers(){return window.location.pathname.indexOf('admin.html')>-1?'ateliers_admin':'ateliers_index';}
// Mémoire serveur de la page ({ "2026": n }) ; null = API qui ne la connaît pas (rien n'y est envoyé).
function luAteliersServeur(){const o=window.__lu&&window.__lu[cleLuAteliers()];return o&&typeof o==='object'?o:null;}
function ateliersParAnnee(entries){const g={};(entries||[]).forEach(e=>{const a=String(e&&e.date||'').slice(0,4);if(/^\d{4}$/.test(a))(g[a]=g[a]||[]).push(e);});return g;}
function ecrireDernierNVu(annee,v){try{localStorage.setItem(cleNouveauxVus()+':'+annee,String(v));}catch(_){}}
function lireDernierNVu(annee){
  let local=null;try{const v=localStorage.getItem(cleNouveauxVus()+':'+annee);local=v===null?null:(parseInt(v,10)||0);}catch(_){}
  const srv=luAteliersServeur(),serveur=srv?(parseInt(srv[annee],10)||0):0;
  if(local===null&&serveur<=0)return null;
  return Math.max(local||0,serveur);
}
function envoyerDernierNVu(annee,v){
  const srv=luAteliersServeur();if(!srv||!(v>(parseInt(srv[annee],10)||0)))return;
  const moi=window.authToken.getMoi(),cle=cleLuAteliers();
  Promise.resolve().then(()=>window.apiFetch('marquerLu',{cle:cle+'_'+annee,valeur:String(v)})).then(r=>{
    if(!(r&&r.ok&&r.lu)||window.authToken.getMoi()!==moi)return;
    window.__lu=r.lu;try{window.dispatchEvent(new Event('ateliers:lu'));}catch(_){}
    const conf=parseInt((r.lu[cle]||{})[annee],10)||0;if(conf>0)ecrireDernierNVu(annee,conf);
  }).catch(()=>{});
}
// Ligne de diagnostic de la cloche (Admin seulement) : par année, dernier numéro vu au chargement → plus grand numéro
// chargé ; « départ » = année sans mémoire (rien n'est signalé) ; serveur = mémoire serveur reçue avant le calcul.
function diagCloche(){
  const d=window.__diagCloche;if(!d)return 'Cloche : pas encore calculée';
  return 'Cloche — '+Object.keys(d).sort().map(a=>a+' : '+(d[a].vu===null?'départ':'vu '+d[a].vu)+' → '+d[a].max+(d[a].serveur?'':' (sans serveur)')).join(' · ');
}
function noterDernierNVu(entries){
  const g=ateliersParAnnee(entries);
  Object.keys(g).forEach(a=>{const v=Math.max(lireDernierNVu(a)||0,maxNAteliers(g[a]));ecrireDernierNVu(a,v);envoyerDernierNVu(a,v);});
}
// Premier chargement de la page : ateliers créés par d'autres depuis la dernière visite, année par année.
function nouveauxAuChargement(entries,siens){
  const moi=(window.authToken&&window.authToken.getMoi&&window.authToken.getMoi())||'';
  const g=ateliersParAnnee(entries);let nv=[];
  Object.keys(g).forEach(a=>{
    const d=lireDernierNVu(a);
    // Diagnostic temporaire (23/11/2026, demande de l'utilisateur) : état au chargement, numéros seulement.
    (window.__diagCloche=window.__diagCloche||{})[a]={vu:d,max:maxNAteliers(g[a]),serveur:!!luAteliersServeur()};
    if(d===null){const v=maxNAteliers(g[a]);ecrireDernierNVu(a,v);envoyerDernierNVu(a,v);return;}
    envoyerDernierNVu(a,d);   // acquittement resté dans le navigateur : repris (rien si le serveur le connaît déjà)
    nv=nv.concat(nouveauxDepuis(g[a],d,moi,siens));
  });
  return nv;
}
// Un onglet resté sur ?backend=gas l'avait mémorisé : on l'efface.
try{ sessionStorage.removeItem('ateliers_backend'); }catch(_){}
// Adresse et corps d'un appel : POST vers l'API (action dans l'URL pour lire
// les journaux, le reste dans le corps).
// Lien « mot de passe oublié » : la page s'ouvre en mode API par défaut.
window.RETOUR_REINIT_SUFFIXE = '';
window.requeteServeur = function(params){
  const token = window.authToken && window.authToken.get();
  if(token && !params.has('token')) params.set('token', token);
  // Site d'origine, noté au journal (les deux applis partagent l'API, 30/09/2026).
  if(!params.has('site')) params.set('site', APP_NS);
  return {url:`${API_PHP_URL}?action=${encodeURIComponent(params.get('action')||'')}`, corps:params.toString()};
};
// ── Politique d'appel GAS ──────────────────────────────────────────────────
// MESURÉ le 18/09/2026 (journal Admin, PC et Android, 221 ateliers) : la
// livraison Apps Script est BIMODALE, pas lente. Livrée, une réponse arrive en
// 1 à 3 s (getAll 1.1 s, getComptes 1.8 s, checkPassword 2.7 s). Perdue, elle
// part en HTTP 404 ou en blocage au bout de 26 à 35 s — or un 404 authentique
// revient en ~200 ms, et l'exécution doGet correspondante dure moins de 2 s
// côté serveur. Un 404 à 27 s veut dire que la réponse N'EXISTE PLUS : elle
// s'est perdue sur la redirection /exec → googleusercontent.
//
// D'où toute la politique ci-dessous, et son interdit central :
// NE JAMAIS RALLONGER CES PLAFONDS. Attendre ne récupère aucune réponse
// perdue, ça ne fait qu'allonger l'écran d'attente — à 35 s, une connexion a
// été relevée à 84 s, dont 51 d'attente pure sur des appels déjà morts.
// Les valeurs et les comportements sont verrouillés par e2e/reseau.spec.js : si
// un de ses cas échoue, c'est qu'on est en train de refaire l'erreur.
//
// Lectures  : coupées tôt, plusieurs tentatives, et appel DOUBLÉ passé un
//             délai plutôt que d'attendre un échec (une exécution GAS de plus
//             coûte 1 à 3 s, pas 30).
// Écritures : mêmes plafonds courts, mais SÉQUENTIELLES et jamais doublées.
//             Rejouer est sûr (actionSaveEntry retrouve sa ligne par _id,
//             toujours généré côté client — vérifié en production), mais deux
//             appels EN PARALLÈLE pourraient tous deux conclure « ligne
//             absente » et faire chacun leur appendRow.
const GAS_RETRYABLE_HTTP = [404, 408, 429, 500, 502, 503, 504];
const GAS_TIMEOUT_LECTURE_MS  = 12000;
// Écriture simple : même plafond qu'une lecture. Le 20 s d'origine était
// calibré sur le cas le plus lourd (saveMany), alors qu'un saveEntry répond
// en 2 à 4 s quand la livraison passe (18/09/2026 : 2.8 s et 3.5 s en
// production). Résultat, une écriture perdue coûtait 20 s d'attente avant
// même la première reprise. Rejouer est sans danger : actionSaveEntry
// retrouve sa ligne par _id et la remplace.
const GAS_TIMEOUT_ECRITURE_MS = 12000;
// saveMany écrit N ateliers d'affilée, chacun avec sa lecture de feuille :
// légitimement long, et le couper trop tôt ferait repartir tout le lot.
const GAS_TIMEOUT_ECRITURE_LOT_MS = 25000;
const GAS_ACTIONS_LOT = new Set(['saveMany']);
// Actions qui MODIFIENT l'état côté GAS. C'est la couche réseau qui décide,
// à partir du nom de l'action, et non l'appelant via une option : une
// écriture n'est jamais doublée (deux appels en parallèle pourraient tous
// deux conclure « ligne absente » et faire chacun leur appendRow), et faire
// dépendre cette garantie d'un `{ecriture:true}` que l'appelant doit penser
// à passer, c'est la faire reposer sur la vigilance. Un futur
// `gasAppel(url,'saveEntry')` écrit sans l'option aurait été doublé, donc
// susceptible de créer un atelier en double.
// Repris d'ateliers-cd47_NextStep (GAS_ACTIONS_ECRITURE), qui avait placé la
// décision au bon endroit dès le départ.
// À ne pas confondre avec WRITE_ACTIONS plus bas, qui répond à une autre
// question — « faut-il joindre un token ? » : getLogs exige un token sans
// rien modifier, logLogin écrit une ligne sans exiger de token.
const GAS_ACTIONS_ECRITURE = new Set([
  'saveEntry','saveMany','delete',
  'saveLists','saveConfig','setConfig','saveVisibility','saveColors',
  'saveEmails','saveCompte','resetPassword','setPassword','selfSetPassword',
  // Écrivent une ligne dans Logs_Connexion : doubler fabriquerait de fausses
  // connexions dans le journal.
  'logLogin','logAccesIndex',
  // Mot de passe oublié (AG-013) : doubler enverrait deux mails et
  // consommerait deux fois le quota de 3 demandes par heure.
  'demanderReinit','reinitMotDePasse','envoyerLienReinit',
  // Corbeille et copie à la demande (AG-014) : écritures, jamais doublées.
  'restaurerCorbeille','purgerCorbeille','copieMaintenant',
  // Tickets (AG-016) : creerTicket est rejouable sans effet (id client), mais
  // jamais doublé en vol ; repondreTicket et modifierTicket (AG-041) non plus.
  // Commentaire dans le fil d'un ticket (25/11/2026) : l'identifiant du message vient du client, rejouable, jamais doublé en vol.
  'creerTicket','modifierTicket','repondreTicket','supprimerTicket','supprimerAvis','commenterTicket',
  // Avis papier : chaque envoi crée un avis, jamais doublé (AG-021).
  'saisirAvisPapier',
  // Comptes de la page des travailleurs sociaux (AG-042) : jamais doublés.
  'tsCreerCompte','tsReinitMdp','tsActiver','tsSupprimer',
  // Liens Partage47 (AG-065) : rejouable côté serveur (déjà présent / déjà retiré), jamais doublé en vol.
  'lienAtelier',
  // Suivi des collègues (AG-076) : opérations rejouables (id client), jamais doublées en vol.
  'ecrireCollegues','restaurerCollegue',
  // Mémoire « déjà lu » (AG-066) : rejouable (ne diminue jamais), mais jamais doublée en vol.
  'marquerLu'
]);
const GAS_HEDGE_MS            = 7000;   // délai avant de doubler une lecture
const GAS_TENTATIVES_LECTURE  = 3;
const GAS_TENTATIVES_ECRITURE = 2;
// Une seule tentative, jamais rejouées (AG-050, Codex) : chaque appel crée un nouveau mot de passe
// provisoire et envoie un mail ; une reprise après une réponse perdue en enverrait un second.
const GAS_SANS_REPRISE = new Set(['tsCreerCompte','tsReinitMdp']);
const GAS_PAUSE_LECTURE_MS    = 300;    // inutile d'attendre : ce n'est pas une file d'attente
const GAS_PAUSE_ECRITURE_MS   = 1000;   // laisse retomber une écriture encore en vol
const GAS_BUDGET_TOTAL_MS     = 45000;  // au-delà, on rend la main (bouton Réessayer)

// Plafond d'un appel selon son régime : lecture, écriture, ou lot d'écritures.
function gasPlafond(action, ecriture){
  if(!ecriture) return GAS_TIMEOUT_LECTURE_MS;
  return GAS_ACTIONS_LOT.has(action) ? GAS_TIMEOUT_ECRITURE_LOT_MS : GAS_TIMEOUT_ECRITURE_MS;
}

// Journal consultable : window.__gasLog, et console pour le suivi en direct.
window.__gasLog = [];

window.logGas = function(action, attempt, ms, issue){
  const e = {t:new Date().toLocaleTimeString('fr-FR'), action, attempt, ms:Math.round(ms), issue:issue||'ok'};
  window.__gasLog.push(e);
  if(window.__gasLog.length > 200) window.__gasLog.shift();
  const txt = `[GAS] ${action} #${attempt} — ${e.issue} en ${(ms/1000).toFixed(1)} s`;
  if(issue) console.warn(txt); else console.info(txt);
  if(window.gasLogHook){ try{ window.gasLogHook(e); }catch(_){} }
};

// Un seul appel réseau, journalisé. reessayable=true seulement pour un échec
// de transport (jamais atteint Google) ou un refus immédiat (429/503).
// ctrl : AbortController fourni par l'appelant quand il veut pouvoir annuler
// l'appel lui-même (cas du doublage : dès que l'un des deux répond, l'autre
// n'a plus lieu d'être). Marquer ctrl.inutile avant d'annuler évite de
// journaliser en rouge un appel qu'on a sciemment arrêté.
// corps : chaîne form-urlencoded → POST (mode API) ; absent → GET (GAS).
window.gasUnAppel = async function(url, action, numero, timeoutMs, ctrlFourni, corps){
  const plafond = timeoutMs || GAS_TIMEOUT_LECTURE_MS;
  const t0 = Date.now();
  const ctrl = ctrlFourni || new AbortController();
  const chien = setTimeout(()=>ctrl.abort(), plafond);
  let res;
  try{
    res = await fetch(url, corps
      ? {method:'POST', body:corps, headers:{'Content-Type':'application/x-www-form-urlencoded'}, signal:ctrl.signal}
      : {signal:ctrl.signal});
  }catch(err){
    if(ctrl.inutile){
      // Le jumeau a répondu : ce n'est PAS un échec. Journalisé quand même
      // depuis le 22/09/2026 (AG-006), sous un motif distinct que
      // resumeLogsTexte exclut des pertes et admin_app affiche en neutre.
      // Pourquoi : sans cette ligne, un doublon annulé est invisible, et le
      // taux de sauvetage de la production se calcule sur ok/(ok+ko) alors que
      // celui du banc se calcule sur ok/(ok+ko+annulés) — deux définitions
      // comparées l'une à l'autre pendant une journée entière. Le motif reste
      // distinct de 'ok' pour ne pas gonfler les réussites : l'appel n'a rien
      // rapporté, c'est son jumeau qui a servi.
      logGas(action, numero, Date.now()-t0, 'annulé — le jumeau a répondu');
      throw Object.assign(new Error('doublon inutile'), {reessayable:false, inutile:true});
    }
    if(ctrl.signal.aborted){
      logGas(action, numero, Date.now()-t0, `bloqué — abandonné après ${plafond/1000}s`);
      throw Object.assign(new Error('timeout'), {reessayable:true});
    }
    logGas(action, numero, Date.now()-t0, 'réseau : '+err.message);
    throw Object.assign(new Error(err.message), {reessayable:true});
  }finally{
    clearTimeout(chien);
  }
  if(!res.ok){
    logGas(action, numero, Date.now()-t0, 'HTTP '+res.status);
    throw Object.assign(new Error(`HTTP ${res.status}`), {
      httpStatus:res.status,
      reessayable:GAS_RETRYABLE_HTTP.indexOf(res.status) > -1
    });
  }
  const text = await res.text();
  let data;
  try{ data = JSON.parse(text); }
  catch(_){
    logGas(action, numero, Date.now()-t0, 'réponse non-JSON');
    throw new Error('Réponse invalide du serveur.');
  }
  // Refus explicite du serveur (ok:false) : journalise avec son motif. Sans
  // cela un waitLock epuise sur saveMany apparaissait comme une reussite
  // (AG-004, 22/09/2026). Motif « serveur : » — pas une perte reseau, et
  // resumeLogsTexte le compte a part.
  const refus = data && data.ok === false ? 'serveur : ' + (data.error || 'refus') : undefined;
  logGas(action, numero, Date.now()-t0, refus);
  // Jeton refusé par l'API : retour à l'écran de connexion (AG-011).
  if(data && data.auth === true){
    try{ window.dispatchEvent(new Event('ateliers:auth-expiree')); }catch(_){}
  }
  return data;
};

// Lecture doublée : lance l'appel, et s'il n'a toujours rien renvoyé au bout
// de GAS_HEDGE_MS, en lance un second en parallèle sans attendre l'échec du
// premier. Le premier qui répond gagne, l'autre est ignoré. On ne rejette que
// si TOUS les appels partis ont échoué (sinon on abandonnerait à 3 s sur un
// 404 pendant qu'un doublon est encore en route).
// Pourquoi doubler plutôt que d'attendre : un appel qui n'a pas répondu en 7 s
// n'est pas en train de calculer (les réponses saines arrivent en 1-3 s), sa
// réponse est perdue en chemin — le relancer est le seul moyen d'en obtenir
// une, et attendre son abandon ne fait qu'ajouter le délai du plafond.
function gasLectureDoublee(url, action, numero, plafond, corps){
  return new Promise((resolve, reject)=>{
    let termine=false, partis=1, echecs=0, derniere=null;
    let minuteurDoublon=null;
    const ctrls=[];
    // Dès qu'un des deux aboutit, l'autre n'a plus d'objet : on l'annule au
    // lieu de le laisser courir jusqu'à son plafond. Sans ça, un doublon parti
    // à 7 s continuait après la réponse du premier et finissait par écrire
    // « bloqué — abandonné après 12s » dans le journal — une ligne rouge pour
    // un appel qui avait réussi (observé le 18/09/2026 à 23:04:23), plus une
    // exécution GAS consommée pour rien.
    // `sauf` = le contrôleur de l'appel qui vient d'aboutir : son fetch est
    // déjà terminé, l'annuler n'aurait aucun effet utile.
    const arreterLesAutres=(sauf)=>{
      ctrls.forEach(c=>{ if(c!==sauf && !c.signal.aborted){ c.inutile=true; c.abort(); } });
    };
    const gagner=(data, ctrlGagnant)=>{
      if(termine)return;
      termine=true; clearTimeout(minuteurDoublon); arreterLesAutres(ctrlGagnant); resolve(data);
    };
    const perdre=(err)=>{
      if(termine||(err&&err.inutile))return;
      echecs++; derniere=err;
      if(echecs>=partis){ termine=true; clearTimeout(minuteurDoublon); reject(derniere); }
    };
    const lancer=(num)=>{
      const ctrl=new AbortController();
      ctrls.push(ctrl);
      gasUnAppel(url, action, num, plafond, ctrl, corps).then(d=>gagner(d, ctrl), perdre);
    };
    lancer(numero);
    minuteurDoublon=setTimeout(()=>{
      if(termine)return;
      partis=2;
      lancer(numero+'b');
    }, GAS_HEDGE_MS);
  });
}

// Lectures qu'on ne double JAMAIS, bien qu'elles ne modifient pas d'atelier :
//  - checkPassword incrémente un compteur d'échecs (5 = blocage 15 min). Deux
//    appels espacés de 7 s le voient l'un après l'autre : un mot de passe mal
//    tapé compterait double et bloquerait le compte après 3 saisies au lieu
//    de 5, précisément les jours où le réseau va mal.
//  - logLogin / logAccesIndex ajoutent une ligne dans Logs_Connexion : doubler
//    fabriquerait de fausses connexions dans le journal.
// logLogin et logAccesIndex n'ont plus à figurer ici : elles sont désormais
// déclarées dans GAS_ACTIONS_ECRITURE, et une écriture n'est jamais doublée.
const GAS_SANS_DOUBLON = new Set(['checkPassword']);
// Les actions de journalisation ont d'abord été limitées à une seule
// tentative, au motif que personne n'attend leur résultat. Mauvais arbitrage,
// visible dès le premier relevé (18/09/2026 22:32:21 : « logLogin bloqué —
// abandonné après 12s ») : cette connexion n'a jamais été écrite dans
// Logs_Connexion. Personne n'attend ce résultat, mais la traçabilité des
// accès en dépend. Elles suivent donc le régime normal de reprise — sans
// doublage (ci-dessus), et en arrière-plan, donc sans coût perçu.

// Politique d'appel unique, partagée par apiFetch, fetchAll et fetchConfig —
// les trois recopiaient jusqu'ici la même logique de reprise, avec des
// plafonds qui divergeaient à chaque retouche.
// Le régime (lecture doublée / écriture séquentielle) se déduit de l'action
// via GAS_ACTIONS_ECRITURE — l'appelant n'a rien à déclarer, donc rien à
// oublier.
window.gasAppel = async function(url, action, corps){
  const ecriture   = GAS_ACTIONS_ECRITURE.has(action);
  const plafond    = gasPlafond(action, ecriture);
  const pause      = ecriture ? GAS_PAUSE_ECRITURE_MS   : GAS_PAUSE_LECTURE_MS;
  const doubler    = !ecriture && !GAS_SANS_DOUBLON.has(action);
  const tentatives = GAS_SANS_REPRISE.has(action) ? 1 : ecriture ? GAS_TENTATIVES_ECRITURE : GAS_TENTATIVES_LECTURE;
  const t0 = Date.now();
  let derniere = null;
  for(let n=1; n<=tentatives; n++){
    try{
      return doubler
        ? await gasLectureDoublee(url, action, n, plafond, corps)
        : await gasUnAppel(url, action, n, plafond, undefined, corps);
    }catch(err){
      derniere = err;
      // Erreur définitive (403, réponse non-JSON, déploiement cassé) : insister
      // ne changera rien, on rend la main tout de suite.
      if(!err.reessayable) break;
      // Budget épuisé : mieux vaut un bouton Réessayer qu'une attente qui
      // s'allonge sans fin.
      if(n < tentatives && Date.now()-t0 + pause >= GAS_BUDGET_TOTAL_MS) break;
      if(n < tentatives) await new Promise(r=>setTimeout(r, pause));
    }
  }
  if(derniere && derniere.httpStatus)
    throw new Error(`Google n'a pas livré la réponse (HTTP ${derniere.httpStatus}) après ${tentatives} tentatives — réessaie.`);
  if(derniere && derniere.message==='timeout')
    throw new Error(`Aucune réponse de Google après ${tentatives} tentatives — réessaie.`);
  throw derniere || new Error('Échec inconnu');
};

// Après un enregistrement dont la réponse s'est perdue, demande au serveur si
// les ateliers sont bien dans la feuille (idée de l'utilisateur, 23/09/2026 :
// « pourquoi afficher un échec au lieu de vérifier dans le sheet ? »).
// true = tous présents, false = au moins un absent, null = on ne sait pas
// (vérification perdue elle aussi, ou GAS sans l'action verifierIds).
window.verifierEnregistres = async function(ids){
  try{
    const r = await apiFetch('verifierIds', {ids:ids.join(',')});
    if(!r || !r.ok || !Array.isArray(r.presents)) return null;
    const presents = new Set(r.presents);
    return ids.every(id=>presents.has(id));
  }catch(_){ return null; }
};

// ── Choix des années chargées : cases à cocher (23/09/2026) ─────────────────
// Un bouton (même classe CSS que l'ancien <select>) ouvre une liste de cases.
// Position FIXE calculée depuis le bouton : dans le flux, la liste serait
// coupée par le menu latéral replié. Le choix ne s'applique qu'à la fermeture
// (clic ailleurs, OK, Échap annule) : un seul rechargement, pas un par case.
function ChoixAnnees({value,onChange,className,title}){
  const[ouvert,setOuvert]=React.useState(false);
  const[brouillon,setBrouillon]=React.useState(()=>anneesListe(value));
  const[pos,setPos]=React.useState(null);
  const btnRef=React.useRef(null),panRef=React.useRef(null),brouillonRef=React.useRef(brouillon);
  brouillonRef.current=brouillon;
  // Alimenté par les données : années présentes en base (getAll.annees_base).
  const choix=anneesProposees(window.ANNEES_BASE,value);
  const appliquer=(l)=>{setOuvert(false);const v=l.join(',');if(v!==anneesListe(value).join(','))onChange(v);};
  const ouvrir=()=>{
    // Ancrée au bouton (haut ou bas selon la place) et défilable : une hauteur
    // estimée coupait le bouton OK sur téléphone (01/01/2027).
    const r=btnRef.current.getBoundingClientRect(),H=window.innerHeight,enHaut=r.top>H-r.bottom;
    setPos({left:Math.max(8,r.left),minWidth:Math.max(r.width,130),maxHeight:(enHaut?r.top:H-r.bottom)-12,...(enHaut?{bottom:H-r.top+4}:{top:r.bottom+4})});
    setBrouillon(anneesListe(value));setOuvert(true);
  };
  React.useEffect(()=>{
    if(!ouvert)return;
    const clic=e=>{if(panRef.current&&!panRef.current.contains(e.target)&&btnRef.current&&!btnRef.current.contains(e.target))appliquer(brouillonRef.current);};
    const touche=e=>{if(e.key==='Escape')setOuvert(false);};
    document.addEventListener('mousedown',clic);document.addEventListener('keydown',touche);
    return()=>{document.removeEventListener('mousedown',clic);document.removeEventListener('keydown',touche);};
  },[ouvert,value]);
  // Au moins une année reste cochée.
  const basculer=an=>setBrouillon(l=>{const n=l.indexOf(an)>=0?l.filter(x=>x!==an):[...l,an].sort();return n.length&&n.length<=ANNEES_MAX?n:l;});
  return CE(React.Fragment,null,
    CE('button',{type:'button',ref:btnRef,className,title,'aria-label':title,'aria-haspopup':'true','aria-expanded':ouvert,
      style:{cursor:'pointer',textAlign:'left',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'},
      onClick:()=>ouvert?appliquer(brouillon):ouvrir()},anneesListe(value).join(' + ')+' ▾'),
    ouvert&&pos&&CE('div',{ref:panRef,role:'group','aria-label':title,style:{position:'fixed',left:pos.left,top:pos.top,bottom:pos.bottom,maxHeight:pos.maxHeight,overflowY:'auto',minWidth:pos.minWidth,zIndex:3000,background:'#fff',color:'#1a202c',border:'1px solid #e2e8f0',borderRadius:10,boxShadow:'0 8px 24px rgba(0,0,0,.18)',padding:8,fontSize:13}},
      choix.map(an=>CE('label',{key:an,style:{display:'flex',alignItems:'center',gap:8,padding:'6px 8px',borderRadius:6,cursor:'pointer',fontWeight:600}},
        CE('input',{type:'checkbox',checked:brouillon.indexOf(an)>=0,disabled:brouillon.indexOf(an)<0&&brouillon.length>=ANNEES_MAX,onChange:()=>basculer(an)}),an)),
      CE('div',{style:{fontSize:11,color:'#4a5568',padding:'2px 8px'}},ANNEES_MAX+' années au plus'),
      CE('button',{type:'button',onClick:()=>appliquer(brouillon),style:{marginTop:6,width:'100%',padding:'6px 0',border:'none',borderRadius:6,background:'#1e3a8a',color:'#fff',fontWeight:700,cursor:'pointer'}},'OK')
    )
  );
}

// Chargement d'un script à la demande, une seule fois même si plusieurs
// actions le réclament en même temps. Sert aux grosses librairies qui ne
// servent qu'à un clic (xlsxstyle.js : 414 Ko, 138 Ko compressés) et qui
// n'ont donc rien à faire dans le <head>, où elles retardent l'affichage de
// la page pour tout le monde, y compris ceux qui n'exporteront jamais rien.
window.__scriptsCharges = window.__scriptsCharges || {};
window.chargerScriptUneFois = function(src){
  if(window.__scriptsCharges[src]) return window.__scriptsCharges[src];
  // Déjà dans le <head> de la page, quel que soit son ?v= (NextStep charge
  // xlsxstyle.js dans admin.html) : rien à recharger.
  const base=src.split('?')[0];
  if([...document.scripts].some(sc=>(sc.getAttribute('src')||'').split('?')[0]===base)) return (window.__scriptsCharges[src]=Promise.resolve());
  window.__scriptsCharges[src] = new Promise((resolve,reject)=>{
    const s=document.createElement('script');
    s.src=src;
    s.onload=()=>resolve();
    s.onerror=()=>{ delete window.__scriptsCharges[src]; reject(new Error('Chargement impossible : '+src)); };
    document.head.appendChild(s);
  });
  return window.__scriptsCharges[src];
};

// Export PDF (paysage A4) d'un élément du DOM — capture vectorisée via
// html2canvas puis insérée dans un PDF via jsPDF, chargés à la demande
// (chargerScriptUneFois : ces deux libs ne servent qu'à l'export). Remplace
// une tentative précédente basée sur window.print() + @page{size:landscape}
// injecté dynamiquement : constaté le 20/09/2026 en production, Chrome
// mémorise l'orientation choisie dans sa boîte de dialogue Imprimer par
// origine et l'impose à la prévisualisation, sans effet du CSS de la page —
// aucune API ne permet de la court-circuiter. Générer le PDF nous-mêmes
// contourne le problème entièrement, sans dépendre de ce que la boîte de
// dialogue du navigateur décide de faire.
async function exporterElementPDF(selector, titre, nomFichier){
  await window.chargerScriptUneFois('vendor/html2canvas-1.4.1/html2canvas.min.js');
  await window.chargerScriptUneFois('vendor/jspdf-2.5.1/jspdf.umd.min.js');
  const el = document.querySelector(selector);
  if(!el) throw new Error('Rien à exporter pour le moment.');
  const canvas = await window.html2canvas(el, { scale: 3, backgroundColor: '#ffffff' });
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  const marge = 10;
  pdf.setFontSize(11);
  pdf.setFont(undefined, 'bold');
  // La police par défaut de jsPDF (Helvetica, encodage WinAnsi) ne rend pas
  // le « → » utilisé par fmtPeriode (rendu garbled, constaté le 20/09/2026) —
  // remplacé par un tiret dans le PDF uniquement, l'app garde la flèche.
  pdf.text(titre.replace(/→/g, '-'), marge, marge);
  pdf.setFont(undefined, 'normal');
  pdf.setFontSize(8);
  pdf.setTextColor(140);
  const dateStr = new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' });
  pdf.text('Ateliers Inclusion Numérique — Imprimé le ' + dateStr, pageW - marge, marge, { align: 'right' });
  const zoneY = marge + 6, zoneW = pageW - marge * 2, zoneH = pageH - marge - zoneY;
  const ratio = canvas.width / canvas.height;
  let imgW = zoneW, imgH = imgW / ratio;
  if (imgH > zoneH) { imgH = zoneH; imgW = imgH * ratio; }
  pdf.addImage(canvas.toDataURL('image/png'), 'PNG', marge + (zoneW - imgW) / 2, zoneY, imgW, imgH);
  pdf.save(nomFichier);
}

// ── Écran d'attente d'un appel GAS ─────────────────────────────────────────
// Un getAll prend 10 à 30 s en cas de cache froid, redirection /exec → echo
// comprise. Sans rien à l'écran, l'attente passe pour un blocage : on affiche
// ce qui se passe, un compteur de secondes qui prouve que ça avance, et une
// petite animation + astuces pour rendre l'attente moins pesante — rien ici
// n'affecte la durée réelle de l'appel, purement cosmétique.
function AttenteGAS({titre}){
  const PALIERS = [
    {t:0,     txt:'Chargement des ateliers…'},
    {t:6000,  txt:"Plus lent que d'habitude (moins d'une seconde en temps normal)…"},
    {t:13000, txt:'Réponse perdue en chemin — nouvelle tentative…'},
    {t:26000, txt:'Dernière tentative…'},
  ];
  const[palier,setPalier]=React.useState(0);
  const[secs,setSecs]=React.useState(0);
  React.useEffect(()=>{
    const timers=PALIERS.slice(1).map((p,i)=>setTimeout(()=>setPalier(i+1),p.t));
    const tick=setInterval(()=>setSecs(s=>s+1),1000);
    return()=>{timers.forEach(clearTimeout);clearInterval(tick);};
  },[]);
  return CE('div',{className:'attente-gas'},
    CE('div',{className:'attente-reel'},
      CE('div',{className:'attente-reel-grain'}),
      CE('div',{className:'attente-reel-ring'}),
      // 12 repères façon amorce de film — 4 principaux (0/3/6/9h) plus longs
      Array.from({length:12}).map((_,i)=>CE('div',{key:i,className:'attente-reel-tickwrap',style:{transform:`rotate(${i*30}deg)`}},
        CE('div',{className:'attente-reel-tick'+(i%3===0?' maj':'')})
      )),
      CE('div',{className:'attente-reel-cross'}),
      CE('div',{className:'attente-reel-wedge'}),
      CE('span',{className:'attente-reel-num'},secs)
    ),
    titre&&CE('div',{className:'attente-gas-titre'},titre),
    CE('div',{key:palier,className:'attente-gas-txt'},PALIERS[palier].txt)
  );
}

const COMMUNES = [
  'AGEN','ARGENTON','ASTAFFORT','CASSENEUIL','CASTELMORON SUR LOT',
  'FAUILLET','FIEUX','FUMEL','LAVARDAC','LAYRAC',
  'LE TEMPLE SUR LOT','MONCLAR','NERAC','Ste-Bazeille',
  "Saint Pardoux d'Isaac",'TONNEINS',"TOURNONS D'AGENAIS",'VILLENEUVE SUR LOT'
];
// ──────────────────────────────────────────────────────────
const COMMUNES_GPS = {
  // ── Communes du CD47 ──
  'AGEN':{lat:44.2004,lng:0.6213},
  'AIGUILLON':{lat:44.2989,lng:0.3408},
  'ARGENTON':{lat:44.3167,lng:0.7833},
  'ASTAFFORT':{lat:44.0447,lng:0.6586},
  'BARBASTE':{lat:44.1558,lng:0.2814},
  'BON ENCONTRE':{lat:44.1833,lng:0.6417},
  'CASSENEUIL':{lat:44.3614,lng:0.6667},
  'CASTELJALOUX':{lat:44.3117,lng:0.0878},
  'CASTELMORON SUR LOT':{lat:44.3961,lng:0.4944},
  'CLAIRAC':{lat:44.3600,lng:0.3878},
  'DAMAZAN':{lat:44.2831,lng:0.2753},
  'DURAS':{lat:44.6731,lng:0.1794},
  'FAUILLET':{lat:44.3833,lng:0.3167},
  'FIEUX':{lat:44.1500,lng:0.8167},
  'FUMEL':{lat:44.4967,lng:0.9700},
  'LAVARDAC':{lat:44.1806,lng:0.2958},
  'LAYRAC':{lat:44.1347,lng:0.6625},
  'LE PASSAGE':{lat:44.2097,lng:0.5958},
  'LE TEMPLE SUR LOT':{lat:44.3833,lng:0.5333},
  'MARMANDE':{lat:44.5019,lng:0.1669},
  'MEZIN':{lat:44.0558,lng:0.2608},
  'MONCLAR':{lat:44.2167,lng:0.5833},
  'NERAC':{lat:44.1381,lng:0.3394},
  'PENNE D AGENAIS':{lat:44.3586,lng:0.9894},
  'PORT SAINTE MARIE':{lat:44.2500,lng:0.3833},
  'PRAYSSAS':{lat:44.2167,lng:0.5167},
  'SAINTE BAZEILLE':{lat:44.3667,lng:0.1833},
  'SAINTE LIVRADE SUR LOT':{lat:44.4014,lng:0.5933},
  'SAINT PARDOUX ISAAC':{lat:44.4000,lng:0.2167},
  'SOS':{lat:44.0631,lng:0.0344},
  'TONNEINS':{lat:44.3906,lng:0.3044},
  'TOURNON D AGENAIS':{lat:44.3833,lng:0.9667},
  'VILLENEUVE SUR LOT':{lat:44.4089,lng:0.7053},
};
// Vide : la liste vient de l'API (getComptes, getAll). Plus de noms d'agents
// dans le code public (audit Codex du 06/10/2026).
const CONSEILLERS_DEFAULT = [];
const STATUTS_DEFAULT = ['Planifié','Réalisé','Annulé','Non réalisé','Reporté'];
const PUBLICS_DEFAULT = [
  'Tous publics',
  'Besoin particulier',
  'Collèges',
  'Jeunes',
  'Séniors',
  'Insertion Pro',
  'Interne',
  'Autres'
];
const MATERIELS_DEFAULT = ['Videoprojecteur','Ecran','Classe mobile','Boitier 4G','Tablette','Scanner','Multiprise','Ordinateur'];
// normalizeMat, matIncludes → utils.js ; matériel et prêts (filterMaterielsVisibles,
// conflits, périodes, totaux, STOCK_ORDINATEURS) → logic.js, chargé par les deux
// pages depuis le 26/09/2026 (AG-015, lot 0). Il n'en existait jusque-là qu'une
// copie ici, que les pages exécutaient, pendant que les tests testaient logic.js.
// let (pas const) : écrasée par la config (materielsCaches renvoyé par getAll)
// dans loadData.
let MATERIELS_CACHES=[];


let STATUTS     = [...STATUTS_DEFAULT];
let CONSEILLERS = [...CONSEILLERS_DEFAULT];
// Structures partenaires co-animatrices (AG-069) : hors équipe, sans compte, hors statistiques.
let STRUCTURES = [];
let PUBLICS     = [...PUBLICS_DEFAULT];
let MATERIELS   = [...MATERIELS_DEFAULT];
let COMMUNES_47_CACHE = null;

// ── Utilitaires ────────────────────────────────────────────
const NAV_DEFAULT_COLOR = '#197d89';
// Vide : les couleurs viennent de la configuration (Admin → Couleurs,
// enregistrées le 06/10/2026). Plus de noms d'agents dans le code public.
let CONSEILLER_COLORS = {};
function conseillerColor(c){return(c&&CONSEILLER_COLORS[c])||'#6B7280';}
function applyColors(colors){if(colors&&typeof colors==='object')Object.assign(CONSEILLER_COLORS,colors);}

function fmtPeriode(debut,fin){return debut===fin?fmtDate(debut):fmtDate(debut)+' → '+fmtDate(fin);}
// todayLocal() en heure locale (évite le bug UTC après 22h/23h en France)
const isPasse = e=>e.date<todayLocal()&&e.statut==='Réalisé';
const isRetard = e=>e.statut==='Planifié'&&e.date<todayLocal();
const genId = ()=>`atelier_${Date.now()}_${Math.random().toString(36).slice(2,7)}`;
function badgePill(statut,retard){
  if(retard)return CE('span',{className:'badge-pill bp-retard'},'⚠ À mettre à jour');
  const cls={'Planifié':'bp-planifie','Réalisé':'bp-realise','Annulé':'bp-annule','Reporté':'bp-reporte','Non réalisé':'bp-nonrealise'}[statut]||'bp-nonrealise';
  return CE('span',{className:'badge-pill '+cls},statut);
}
const STATUT_COLORS={'Planifié':'#3b82f6','Réalisé':'#22c55e','Annulé':'#ef4444','Reporté':'#f97316','Non réalisé':'#94a3b8'};
// constante partagée — évite la duplication dans VueHistorique et VueCalendrier
const CLOTURE_PRESETS=[
  {label:'✅ Réalisé',    statut:'Réalisé',     bg:'#16a34a',color:'#fff'},
  {label:'❌ Annulé',     statut:'Annulé',      bg:'#dc2626',color:'#fff'},
  {label:'🚫 Non réalisé',statut:'Non réalisé', bg:'#6b7280',color:'#fff'},
  {label:'📅 Reporté',    statut:'Reporté',     bg:'#d97706',color:'#fff'},
];

let _toastTimer;
function showToast(msg,ok=true){
  const t=document.getElementById('toast');if(!t)return;
  t.textContent=msg;t.className=`toast ${ok?'toast-ok':'toast-err'}`;t.style.opacity='1';
  clearTimeout(_toastTimer);_toastTimer=setTimeout(()=>{t.style.opacity='0';},3500);
}

// ── Politique de mot de passe (auto-choisi par un conseiller) ───
// 12 caractères min., majuscule, minuscule, chiffre, caractère spécial.
// Imposée aussi par le serveur à chaque connexion (AG-060, 13/11/2026) : un
// mot de passe hors règle oblige à en choisir un conforme avant tout le reste.
const PWD_POLICY_MSG='Le mot de passe doit contenir au moins 12 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial.';
function pwdPolicyOk(pwd){
  return typeof pwd==='string'&&pwd.length>=12&&/[A-Z]/.test(pwd)&&/[a-z]/.test(pwd)&&/[0-9]/.test(pwd)&&/[^A-Za-z0-9]/.test(pwd);
}

// ── Mot de passe oublié (AG-013, mode API seulement) ───────────────────────
// Le conseiller demande un lien par mail ; le lien ramène sur cette même page
// avec #reinit=<jeton> (après le # : jamais envoyé à GitHub Pages ni dans ses
// journaux ; ?reinit= encore lu pour les liens envoyés avant le 06/10/2026),
// qui affiche le formulaire « nouveau mot de passe ».
// Le jeton part ensuite dans le corps POST (requeteServeur), jamais dans l'URL
// d'un appel, et il est retiré de la barre d'adresse une fois utilisé.
window.jetonReinitUrl=function(){
  try{const j=new URLSearchParams(window.location.hash.slice(1)).get('reinit')||new URLSearchParams(window.location.search).get('reinit');return /^[0-9a-f]{64}$/.test(j||'')?j:null;}catch(_){return null;}
};
function oterReinitUrl(){
  try{const u=new URL(window.location.href);u.searchParams.delete('reinit');const h=new URLSearchParams(u.hash.slice(1));h.delete('reinit');const hs=h.toString();window.history.replaceState(null,'',u.pathname+u.search+(hs?'#'+hs:''));}catch(_){}
}
const REINIT_CHAMP={width:'100%',padding:'10px 14px',border:'1px solid var(--border)',borderRadius:8,fontSize:14,outline:'none',boxSizing:'border-box',background:'var(--surface)',color:'var(--text)',marginBottom:10};
const REINIT_BTN={width:'100%',padding:'11px',background:'#1e3a8a',color:'#fff',border:'none',borderRadius:8,fontSize:14,fontWeight:700,cursor:'pointer'};
const REINIT_LIEN={background:'none',border:'none',color:'#1e3a8a',cursor:'pointer',fontSize:12,textDecoration:'underline',padding:0};

// Repère visible du serveur (demande de l'utilisateur, 25/09/2026).
window.VERSION_APPLI = 'Version 2 — serveur Alwaysdata';
function MentionVersion(){
  return CE('p',{className:'mention-version',style:{fontSize:11,color:'#94a3b8',textAlign:'center',margin:'14px 0 0',fontWeight:400}},window.VERSION_APPLI);
}

function LienMotDePasseOublie({conseiller}){
  const[ouvert,setOuvert]=React.useState(false);
  const[envoi,setEnvoi]=React.useState(false);
  const[msg,setMsg]=React.useState(null); // {ok,texte}
  async function envoyer(){
    setEnvoi(true);setMsg(null);
    try{
      const retour=window.location.origin+window.location.pathname+(window.RETOUR_REINIT_SUFFIXE||'');
      const r=await apiFetch('demanderReinit',{conseiller,retour,userAgent:navigator.userAgent});
      setMsg(r&&r.ok?{ok:true,texte:r.message}:{ok:false,texte:(r&&r.error)||'Erreur'});
    }catch(e){setMsg({ok:false,texte:'Erreur réseau : '+e.message});}
    finally{setEnvoi(false);}
  }
  if(!ouvert) return CE('div',{style:{textAlign:'center',marginTop:12}},
    CE('button',{type:'button',style:REINIT_LIEN,onClick:()=>setOuvert(true)},'Mot de passe oublié ?'));
  return CE('div',{style:{marginTop:14,padding:12,border:'1px solid var(--border)',borderRadius:8,fontSize:13,color:'var(--text-2)'}},
    CE('div',{style:{marginBottom:8}},'Un lien pour choisir un nouveau mot de passe sera envoyé à l’adresse mail enregistrée pour ',CE('strong',null,conseiller||'…'),'.'),
    msg&&CE('p',{style:{color:msg.ok?'#15803d':'#c53030',margin:'0 0 8px'}},msg.texte),
    !(msg&&msg.ok)&&CE('button',{type:'button',style:{...REINIT_BTN,opacity:envoi||!conseiller?.6:1},disabled:envoi||!conseiller,onClick:envoyer},envoi?'Envoi…':'📧 Recevoir un lien par mail'),
    CE('div',{style:{textAlign:'center',marginTop:8}},CE('button',{type:'button',style:REINIT_LIEN,onClick:()=>{setOuvert(false);setMsg(null);}},'Fermer'))
  );
}

function VueReinitMotDePasse({jeton,onFini}){
  const[p1,setP1]=React.useState('');
  const[p2,setP2]=React.useState('');
  const[voir,setVoir]=React.useState(false);
  const[envoi,setEnvoi]=React.useState(false);
  const[err,setErr]=React.useState('');
  const[fini,setFini]=React.useState(false);
  function terminer(){oterReinitUrl();onFini&&onFini();}
  async function valider(){
    if(!pwdPolicyOk(p1)){setErr('❌ '+PWD_POLICY_MSG);return;}
    if(p1!==p2){setErr('Les deux mots de passe ne correspondent pas.');return;}
    setEnvoi(true);setErr('');
    try{
      const r=await apiFetch('reinitMotDePasse',{jeton,password:p1,userAgent:navigator.userAgent});
      if(r&&r.ok){setFini(true);oterReinitUrl();}
      else setErr((r&&r.error)||'Erreur');
    }catch(e){setErr('Erreur réseau : '+e.message);}
    finally{setEnvoi(false);}
  }
  if(fini) return CE('div',{style:{textAlign:'center'}},
    CE('div',{style:{fontSize:32,marginBottom:8}},'✅'),
    CE('div',{style:{fontSize:15,fontWeight:700,marginBottom:12,color:'var(--text)'}},'Mot de passe changé. Vous pouvez vous connecter.'),
    CE('button',{type:'button',style:REINIT_BTN,onClick:terminer},'Aller à la connexion'));
  const champ=(val,set,ph,entree)=>CE('input',{type:voir?'text':'password',placeholder:ph,value:val,autoComplete:'new-password',
    onChange:e=>set(e.target.value),onKeyDown:e=>entree&&e.key==='Enter'&&valider(),style:REINIT_CHAMP});
  return CE('div',null,
    CE('div',{style:{textAlign:'center',fontSize:32,marginBottom:8}},'🔑'),
    CE('div',{style:{fontSize:15,fontWeight:700,textAlign:'center',marginBottom:4,color:'var(--text)'}},'Choisir un nouveau mot de passe'),
    CE('div',{style:{fontSize:11,color:'#718096',textAlign:'center',marginBottom:12}},'12 caractères min. avec majuscule, minuscule, chiffre et caractère spécial.'),
    champ(p1,setP1,'Nouveau mot de passe',false),
    champ(p2,setP2,'Confirmer',true),
    CE('label',{style:{fontSize:12,color:'var(--text-2)',display:'flex',gap:6,alignItems:'center',marginBottom:10}},
      CE('input',{type:'checkbox',checked:voir,onChange:e=>setVoir(e.target.checked)}),'Afficher'),
    err&&CE('p',{style:{color:'#c53030',fontSize:13,marginBottom:8}},err),
    CE('button',{type:'button',style:{...REINIT_BTN,opacity:envoi||!p1||!p2?.6:1},disabled:envoi||!p1||!p2,onClick:valider},envoi?'Enregistrement…':'✅ Valider'),
    CE('div',{style:{textAlign:'center',marginTop:10}},CE('button',{type:'button',style:REINIT_LIEN,onClick:terminer},'Annuler et revenir à la connexion'))
  );
}

// ── Helper login : à appeler après un checkPassword réussi ──────
// Stocke le token et le rôle en sessionStorage pour apiFetch
window.onLoginSuccess = function(conseiller, res){
  if(res && res.token){
    window.authToken.set(res.token);
    window.authToken.setRole(res.role || 'user');
    sessionStorage.setItem('gs_conseiller', conseiller);
    // Personne connectée, que le sélecteur de conseiller ne change pas
    // (gs_conseiller, lui, suit le sélecteur) : onglet « Mes bilans ».
    sessionStorage.setItem('gs_moi', conseiller);
    // Mémoire « déjà lu » du compte précédent oubliée (AG-066) ; getAll apporte celle du nouveau.
    window.__lu=null;try{window.dispatchEvent(new Event('ateliers:lu'));}catch(_){}
    // Pas de logLogin : checkPassword journalise déjà la connexion.
  }
};
window.onLogout = function(){
  window.authToken.clear();
};

// ── API — AbortController + token auth (GET uniquement — GAS ne supporte pas CORS preflight POST) ──
// ── Jeton de session, en sessionStorage (propre à l'onglet) ──────────
window.authToken = {
  get()  { return sessionStorage.getItem('gs_token') || null; },
  set(t) { sessionStorage.setItem('gs_token', t); },
  clear(){
    // Déconnexion côté serveur (25/09/2026) : le jeton est effacé en base avant
    // d'être oublié ici, sinon il restait valable 6 h. keepalive : l'envoi part
    // même si la page se ferme. Sans réponse attendue : oublier le jeton ici
    // ne doit jamais dépendre du réseau.
    // Suivi des collègues (AG-076, 05/12/2026) : la copie nominative de CE compte est effacée de l'appareil ; la file d'envoi n'est gardée
    // que si elle contient encore des opérations non parties (les perdre perdrait des saisies), avec un avertissement.
    try{
      if(typeof suiviMoi==='function'){
        const m=suiviMoi();
        if(m){
          localStorage.removeItem(suiviCle(SUIVI_CLE_LOCALE,m));
          if(suiviFile(m).length){if(typeof showToast==='function')showToast('⚠️ '+suiviFile(m).length+' modification(s) du suivi des collègues n\'ont pas encore été envoyées : reconnecte-toi sur cet appareil pour qu\'elles partent.',false);}
          else localStorage.removeItem(suiviCle(SUIVI_CLE_FILE,m));
        }
      }
    }catch(_){}
    const t = sessionStorage.getItem('gs_token');
    if(t){
      try{ fetch(`${API_PHP_URL}?action=logout`, {method:'POST', keepalive:true, headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:'token='+encodeURIComponent(t)}).catch(()=>{}); }catch(_){}
    }
    sessionStorage.removeItem('gs_token'); sessionStorage.removeItem('gs_role'); sessionStorage.removeItem('gs_conseiller'); sessionStorage.removeItem('gs_moi');
    // Données déjà chargées oubliées aussi : sinon elles restaient lisibles
    // dans l'onglet après la déconnexion (audit Codex du 06/10/2026).
    window.__lu=null;   // mémoire « déjà lu » du compte oubliée avec la session (AG-066)
    try{ window.invalidateFetchAll&&window.invalidateFetchAll(); window.dispatchEvent(new Event('ateliers:deconnexion')); window.dispatchEvent(new Event('ateliers:lu')); }catch(_){}
  },
  getRole()   { return sessionStorage.getItem('gs_role') || 'user'; },
  setRole(r)  { sessionStorage.setItem('gs_role', r); },
  // Connexion antérieure au 04/10/2026 : pas de gs_moi, repli sur gs_conseiller.
  getMoi()    { return sessionStorage.getItem('gs_moi') || sessionStorage.getItem('gs_conseiller') || ''; }
};

(function(){
  // Le jeton part avec toutes les actions (requeteServeur l'ajoute) : c'est
  // l'API qui décide de ce que chaque rôle peut faire. Plafonds et reprises :
  // gasAppel, qui déduit seul le régime du nom de l'action.
  // Inscrits alignés sur les présents (04/12/2026) : appliqué à l'objet envoyé lui-même, donc l'écran garde ce
  // que l'API enregistre ; l'API refait le même contrôle (pages en cache, import). Dit à l'écran quand il joue.
  function aligneInscritsAvantEnvoi(liste){
    const touches=(liste||[]).filter(e=>e&&typeof alignerInscrits==='function'&&alignerInscrits(e));
    if(touches.length&&typeof showToast==='function')showToast(touches.length===1?'ℹ️ Inscrits portés à '+touches[0].inscrits+' pour égaler les présents':'ℹ️ Inscrits portés au nombre de présents sur '+touches.length+' ateliers');
  }
  window.apiFetch = async function apiFetch(action, body={}){
    if(action==='saveEntry'&&body&&body.entry&&typeof body.entry==='object')aligneInscritsAvantEnvoi([body.entry]);
    else if(action==='saveMany'&&body&&Array.isArray(body.entries))aligneInscritsAvantEnvoi(body.entries);
    const params = new URLSearchParams({action});
    // source=admin : l'API laisse l'admin travailler pendant une maintenance.
    if(window.location.pathname.indexOf('admin.html') > -1) params.set('source', 'admin');
    if(body && Object.keys(body).length){
      Object.entries(body).forEach(([k,v])=>{
        params.set(k, typeof v==='object' ? JSON.stringify(v) : v);
      });
    }
    const {url, corps} = window.requeteServeur(params);
    return Promise.resolve(window.gasAppel(url, action, corps)).then(r=>{
      if(r&&r.ok&&typeof r.nouveaux==='number'&&TICKETS_ACTIONS_TOTAL.indexOf(action)>-1)ticketsNouveauxRecus(r.nouveaux);
      return r;
    });
  };
  // AG-067 (revue Codex) : chaque lecture et écriture des Tickets renvoie le nombre global de « Nouveau » ;
  // il remplace celui de getAll, et un getAll parti avant cette réponse ne peut plus le rétablir.
  const TICKETS_ACTIONS_TOTAL=['getTickets','creerTicket','modifierTicket','repondreTicket','supprimerTicket','commenterTicket'];
  function ticketsNouveauxRecus(n){
    window.__ticketsMajTs=Date.now();
    window.__ticketsResume={...(window.__ticketsResume||{}),nouveaux:n};
    try{window.dispatchEvent(new Event('ateliers:tickets'));}catch(_){}
  }
})();

// ── getAll partagé : un seul appel réseau par année ────────────────────────
// admin.html lançait plusieurs getAll simultanés au chargement (liste des
// conseillers du dropdown + loadData, en plus du préchauffage) : au mieux
// plusieurs exécutions GAS pour la même donnée, au pire les timeouts de
// loadData qui expirent tous ensemble → « Google Sheets ne répond pas après
// 3 tentatives ». Vérifié depuis via le panneau Exécutions Apps Script : GAS
// ne sérialise pas ses exécutions (deux doGet démarrés à 1s d'intervalle s'y
// chevauchent) — la dédup ci-dessous reste justifiée (plusieurs appels
// réseau pour la même donnée est un gaspillage dans tous les cas), mais pas
// pour la raison initialement supposée.
//
// fetchAll() garantit un seul appel en vol par année et sert un cache court :
// le préchauffage de l'écran de login devient un vrai prefetch dont loadData
// réutilise le résultat après connexion.
(function(){
  const TTL_MS = 45000;      // fenêtre pendant laquelle le prefetch reste valable
  const cache  = new Map();  // année → {promise, inflight, ts}

  async function rawGetAll(year, source){
    // « 2026,2027 » : plusieurs années en un seul appel (years=, AG-007).
    // Une seule année garde le paramètre year, et donc le chemin serveur
    // d'avant — y compris sur un GAS pas encore redéployé.
    const params = new URLSearchParams({action:'getAll'});
    params.set(String(year).indexOf(',')>=0 ? 'years' : 'year', String(year));
    if(source) params.set('source', source);
    const req = window.requeteServeur(params);
    const data = await window.gasAppel(req.url, 'getAll', req.corps);
    // Maintenance : GAS répond {ok:false, maintenance:true, msg} aux appels
    // non-admin (_actionGetAllFresh). Ce n'est pas une panne mais une réponse
    // valide — la traiter en erreur affichait « Erreur serveur » au lieu du
    // message prévu. C'est aussi ce qui permet à Index de connaître l'état de
    // maintenance sans un getConfig dédié.
    if(data && data.maintenance) return data;
    if(!data || !data.ok) throw new Error((data && data.error) || 'Erreur serveur');
    if(Array.isArray(data.annees_base)) window.ANNEES_BASE = data.annees_base;   // sélecteur d'années
    // Plusieurs années demandées, mais le GAS en ligne ne connaît pas encore
    // years= : il ne renvoie que l'année en cours, sans le dire. On le dit à
    // sa place (AG-007, amendement de la session B, point 1).
    if(String(year).indexOf(',')>=0 && !Array.isArray(data.years)){
      try{ showToast('⚠️ Serveur pas encore à jour : seule l\'année '+new Date().getFullYear()+' est chargée.',false); }catch(_){}
    }
    return data;
  }

  // force:true = ignore le cache terminé (après une écriture, un refresh manuel).
  // Un appel déjà en vol est toujours réutilisé.
  window.fetchAll = function fetchAll(year, opts){
    const o = opts || {};
    const key = String(year);
    const hit = cache.get(key);
    if(hit && (hit.inflight || (!o.force && Date.now()-hit.ts < TTL_MS))) return hit.promise;
    const entry = {inflight:true, ts:Date.now(), promise:null};
    const moiDemande = window.authToken ? window.authToken.getMoi() : '';
    const debut = Date.now();
    entry.promise = rawGetAll(year, o.source)
      .then(data=>{ entry.inflight=false; entry.ts=Date.now();
        // Pastilles des tickets (AG-016) : le résumé voyage dans getAll.
        if(data && data.tickets){
          const t={...data.tickets}, cur=window.__ticketsResume;
          if(cur && window.__ticketsMajTs && window.__ticketsMajTs>=debut) t.nouveaux=cur.nouveaux;   // AG-067
          window.__ticketsResume=t; try{window.dispatchEvent(new Event('ateliers:tickets'));}catch(_){} }
        // Mémoire « déjà lu » de la personne (AG-066) : voyage dans getAll, survit au nettoyage du navigateur.
        if(data && data.lu && (!window.authToken || window.authToken.getMoi()===moiDemande)){ window.__lu=data.lu; try{window.dispatchEvent(new Event('ateliers:lu'));}catch(_){} }
        // Qui recevra le mail de rappel d'une fiche vide (fenêtre « fiche bilan », 27/10/2026).
        if(data && 'rappelsFiches' in data) window.__rappelsFiches=data.rappelsFiches;
        return data; })
      .catch(err=>{ cache.delete(key); throw err; });
    cache.set(key, entry);
    return entry.promise;
  };

  window.invalidateFetchAll = function(){ cache.clear(); };
})();

// ── getConfig partagé : un seul appel réseau, réutilisé par tous les
// composants qui en ont besoin. Contrairement à getAll, getConfig n'avait
// aucune déduplication : jusqu'à 4 composants (hint login, maintenance,
// rappels_actifs, check maintenance Index) déclenchaient chacun leur propre
// aller-retour GAS pour la même info au même instant — inutilement, puisque
// c'est toujours la même donnée. Logs de prod : des getConfig abandonnés à
// 35s ou résolus en 27s juste après un login par ailleurs réussi.
(function(){
  const TTL_MS = 30000;
  let cache = null; // {promise, inflight, ts}

  async function rawGetConfig(){
    const req = window.requeteServeur(new URLSearchParams({action:'getConfig'}));
    const data = await window.gasAppel(req.url, 'getConfig', req.corps);
    if(!data || !data.ok) throw new Error((data && data.error) || 'Erreur serveur');
    return data;
  }

  // force:true = ignore le cache terminé. Un appel déjà en vol est toujours réutilisé.
  window.fetchConfig = function fetchConfig(opts){
    const o = opts || {};
    if(cache && (cache.inflight || (!o.force && Date.now()-cache.ts < TTL_MS))) return cache.promise;
    const entry = {inflight:true, ts:Date.now(), promise:null};
    entry.promise = rawGetConfig()
      .then(data=>{ entry.inflight=false; entry.ts=Date.now(); return data; })
      .catch(err=>{ cache=null; throw err; });
    cache = entry;
    return entry.promise;
  };
})();
async function loadCommunes47(){
  if(COMMUNES_47_CACHE)return COMMUNES_47_CACHE;
  try{
    const res=await Promise.race([fetch('https://geo.api.gouv.fr/departements/47/communes?fields=nom,codesPostaux&format=json'),new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),3000))]);
    const data=await res.json();
    const result=[];
    data.forEach(c=>{(c.codesPostaux||[]).forEach(cp=>{result.push({cp,nom:c.nom.toUpperCase()});});});
    result.sort((a,b)=>a.nom.localeCompare(b.nom));
    COMMUNES_47_CACHE=result;return result;
  }catch(e){COMMUNES_47_CACHE=COMMUNES.map(nom=>({cp:'47???',nom}));return COMMUNES_47_CACHE;}
}

// ═══════════════════════════════════════════════════════════
// COMBO COMMUNE
// ═══════════════════════════════════════════════════════════
function ComboCommune({value,onChange,hasError}){
  const[inputVal,setInputVal]=React.useState(value||'');
  const[open,setOpen]=React.useState(false);
  const[activeIdx,setActiveIdx]=React.useState(0);
  const[communes,setCommunes]=React.useState(COMMUNES_47_CACHE||[]);
  const[apiLoading,setApiLoading]=React.useState(false);
  const wrapRef=React.useRef(null);
  React.useEffect(()=>{setInputVal(value||'');},[value]);
  React.useEffect(()=>{
    if(!COMMUNES_47_CACHE){setApiLoading(true);loadCommunes47().then(d=>{setCommunes(d);setApiLoading(false);}).catch(()=>setApiLoading(false));}
    else setCommunes(COMMUNES_47_CACHE);
  },[]);
  React.useEffect(()=>{
    function h(e){if(wrapRef.current&&!wrapRef.current.contains(e.target))setOpen(false);}
    document.addEventListener('mousedown',h);return()=>document.removeEventListener('mousedown',h);
  },[]);
  const suggestions=React.useMemo(()=>{const q=inputVal.trim();if(!q||q.length<2)return[];const qs=stripAccents(q);return communes.filter(c=>c.cp.startsWith(q)||stripAccents(c.nom).includes(qs)).slice(0,50);},[inputVal,communes]);
  function selectItem(item){const d=item.nom+' ('+item.cp+')';setInputVal(d);onChange(d);setOpen(false);setActiveIdx(0);}
  function handleKeyDown(e){if(!open||suggestions.length===0)return;if(e.key==='ArrowDown'){e.preventDefault();setActiveIdx(i=>Math.min(i+1,suggestions.length-1));}else if(e.key==='ArrowUp'){e.preventDefault();setActiveIdx(i=>Math.max(i-1,0));}else if(e.key==='Enter'){e.preventDefault();if(suggestions[activeIdx])selectItem(suggestions[activeIdx]);}else if(e.key==='Escape')setOpen(false);}
  return CE('div',{className:'combo-wrap',ref:wrapRef},
    CE('input',{type:'text',value:inputVal,placeholder:apiLoading?'Chargement…':'Code postal ou commune…',className:hasError?'err':'',autoComplete:'off',disabled:apiLoading,onChange:e=>{setInputVal(e.target.value);setOpen(true);setActiveIdx(0);if(!e.target.value)onChange('');},onFocus:()=>{if(inputVal.trim().length>=2)setOpen(true);},onKeyDown:handleKeyDown}),
    apiLoading&&CE('div',{className:'combo-dropdown'},CE('div',{className:'combo-loading'},CE('span',{className:'spinner',style:{borderTopColor:'#1e3a8a',borderColor:'#e2e8f0',marginRight:8}}),'Chargement des communes…')),
    !apiLoading&&open&&suggestions.length>0&&CE('div',{className:'combo-dropdown'},suggestions.map((item,i)=>CE('div',{key:item.cp+'-'+item.nom+'-'+i,className:'combo-item'+(i===activeIdx?' active':''),onMouseDown:e=>{e.preventDefault();selectItem(item);},onMouseEnter:()=>setActiveIdx(i)},CE('span',{className:'combo-cp'},item.cp),CE('span',{className:'combo-nom'},item.nom)))),
    !apiLoading&&open&&inputVal.trim().length>=2&&suggestions.length===0&&CE('div',{className:'combo-dropdown'},CE('div',{className:'combo-empty'},'Aucune commune trouvée'))
  );
}

// ═══════════════════════════════════════════════════════════
// COMBO ORIENTEUR
// ═══════════════════════════════════════════════════════════
function ComboOrienteur({value,onChange,entries,hasError}){
  const[inputVal,setInputVal]=React.useState(value||'');
  const[open,setOpen]=React.useState(false);
  const[activeIdx,setActiveIdx]=React.useState(0);
  const wrapRef=React.useRef(null);
  React.useEffect(()=>{setInputVal(value||'');},[value]);
  React.useEffect(()=>{
    function h(e){if(wrapRef.current&&!wrapRef.current.contains(e.target))setOpen(false);}
    document.addEventListener('mousedown',h);return()=>document.removeEventListener('mousedown',h);
  },[]);
  const orienteurs=React.useMemo(()=>{const s=new Set();(entries||[]).forEach(e=>{if(e.orienteur&&e.orienteur.trim())s.add(e.orienteur.trim());});return[...s].sort((a,b)=>a.localeCompare(b));},[entries]);
  const suggestions=React.useMemo(()=>{const q=inputVal.trim();if(!q||q.length<2)return[];const qs=stripAccents(q);return orienteurs.filter(o=>stripAccents(o).includes(qs)).slice(0,20);},[inputVal,orienteurs]);
  function selectItem(name){setInputVal(name);onChange(name);setOpen(false);setActiveIdx(0);}
  function handleKeyDown(e){if(!open||suggestions.length===0)return;if(e.key==='ArrowDown'){e.preventDefault();setActiveIdx(i=>Math.min(i+1,suggestions.length-1));}else if(e.key==='ArrowUp'){e.preventDefault();setActiveIdx(i=>Math.max(i-1,0));}else if(e.key==='Enter'){e.preventDefault();if(suggestions[activeIdx])selectItem(suggestions[activeIdx]);}else if(e.key==='Escape')setOpen(false);}
  return CE('div',{className:'combo-wrap',ref:wrapRef},
    CE('input',{type:'text',value:inputVal,placeholder:"Nom de l'orienteur",className:hasError?'err':'',autoComplete:'off',onChange:e=>{setInputVal(e.target.value);onChange(e.target.value);setOpen(true);setActiveIdx(0);},onFocus:()=>{if(inputVal.trim().length>=2)setOpen(true);},onBlur:()=>setTimeout(()=>setOpen(false),150),onKeyDown:handleKeyDown}),
    open&&suggestions.length>0&&CE('div',{className:'combo-dropdown'},suggestions.map((name,i)=>CE('div',{key:name,className:'combo-item'+(i===activeIdx?' active':''),onMouseDown:e=>{e.preventDefault();selectItem(name);},onMouseEnter:()=>setActiveIdx(i)},CE('span',{className:'combo-nom'},name))))
  );
}

// Catalogue des ateliers 2026-2027 du Département (mis à jour le 19/10/2026).
// Libellé = titre de l'atelier, sans le détail qui suit les deux-points dans
// le catalogue. La thématique reste un texte libre : un atelier saisi avec un
// ancien libellé le garde, et le libellé reste proposé sous « Thèmes précédents ».
const CATALOGUE_THEMATIQUES_GROUPED=[
  {cat:'A — Le numérique par l\'outil',items:[
    'Prendre en main l\'ordinateur',
    'Prendre en main le smartphone / la tablette',
    'Télécharger et gérer ses applications',
    'Savoir naviguer sur Internet',
    'Sécuriser son environnement numérique',
  ]},
  {cat:'B — Le numérique pour le quotidien',items:[
    'Prendre en main et gérer sa boite mail',
    'Démarches administratives en ligne, comment s\'y retrouver ?',
    'Créer et gérer un espace personnel d\'un site médical (Mon espace santé, Doctolib…)',
    'Découvrir les solutions numériques liées à la gestion de son budget',
    'Sécuriser ses achats en ligne et éviter les arnaques',
    'S\'initier aux outils d\'Intelligence Artificielle (IA)',
  ]},
  {cat:'C — Le numérique pour le bureau',items:[
    'S\'initier au traitement de texte',
    'S\'initier au tableur',
    'Gérer ses contenus numériques',
  ]},
  {cat:'D — Le numérique pour l\'emploi et la mobilité',items:[
    'Découvrir les solutions numériques liées à la recherche d\'emploi',
    'Découvrir les solutions numériques liées à la mobilité',
    'Découvrir les solutions numériques d\'autoformation',
  ]},
  {cat:'E — Le numérique responsable',items:[
    'Cybersécurité',
    'Données personnelles',
    'Souveraineté numérique',
    'Numérique et environnement',
  ]},
  {cat:'F — Le numérique pour la jeunesse',items:[
    'Réseaux sociaux et jeunesse',
    'Cyberharcèlement',
    'Éducation aux médias et à l\'information (EMI)',
    'Écrans et jeunesse',
    'Être parent à l\'ère du numérique',
    'Contrôle parental',
  ]},
  {cat:'G — Le numérique pour se divertir',items:[
    'Découvrir la plateforme des ressources numériques de la Médiathèque Départementale',
    'Découvrir les sites de visites virtuelles',
    'Découvrir les réseaux sociaux',
    'Atelier débat « Café IA »',
    'Découvrir les outils de création numérique',
  ]},
];
const CATALOGUE_THEMATIQUES=CATALOGUE_THEMATIQUES_GROUPED.flatMap(g=>g.items);

function buildThemGroups(inputVal,entries){
  const q=(inputVal||'').trim();
  const qs=q?stripAccents(q.toLowerCase()):null;
  const catSet=new Set(CATALOGUE_THEMATIQUES);
  const extras=[...new Set((entries||[]).map(e=>e.thematique&&e.thematique.trim()).filter(t=>t&&!catSet.has(t)))].sort((a,b)=>a.localeCompare(b,'fr'));
  const groups=[];
  CATALOGUE_THEMATIQUES_GROUPED.forEach(({cat,items})=>{
    const filtered=qs?items.filter(t=>stripAccents(t.toLowerCase()).includes(qs)):items;
    if(filtered.length>0)groups.push({cat,items:filtered});
  });
  const filteredExtras=qs?extras.filter(t=>stripAccents(t.toLowerCase()).includes(qs)):extras;
  if(filteredExtras.length>0)groups.push({cat:'Thèmes précédents',items:filteredExtras});
  return groups;
}

function ComboThematique({value,onChange,entries,hasError}){
  const[inputVal,setInputVal]=React.useState(value||'');
  const[open,setOpen]=React.useState(false);
  const[activeIdx,setActiveIdx]=React.useState(0);
  const wrapRef=React.useRef(null);
  React.useEffect(()=>{setInputVal(value||'');},[value]);
  React.useEffect(()=>{function h(e){if(wrapRef.current&&!wrapRef.current.contains(e.target))setOpen(false);}document.addEventListener('mousedown',h);return()=>document.removeEventListener('mousedown',h);},[]);
  const groups=React.useMemo(()=>buildThemGroups(inputVal,entries),[inputVal,entries]);
  const flatItems=React.useMemo(()=>groups.flatMap(g=>g.items),[groups]);
  function selectItem(name){setInputVal(name);onChange(name);setOpen(false);setActiveIdx(0);}
  function handleKeyDown(e){if(!open||flatItems.length===0)return;if(e.key==='ArrowDown'){e.preventDefault();setActiveIdx(i=>Math.min(i+1,flatItems.length-1));}else if(e.key==='ArrowUp'){e.preventDefault();setActiveIdx(i=>Math.max(i-1,0));}else if(e.key==='Enter'){e.preventDefault();if(flatItems[activeIdx])selectItem(flatItems[activeIdx]);}else if(e.key==='Escape')setOpen(false);}
  return CE('div',{className:'combo-wrap',ref:wrapRef},
    CE('input',{type:'text',value:inputVal,placeholder:"Thème abordé lors de l'atelier…",className:hasError?'err':'',autoComplete:'off',
      onChange:e=>{setInputVal(e.target.value);onChange(e.target.value);setOpen(true);setActiveIdx(0);},
      onFocus:()=>setOpen(true),
      onBlur:()=>setTimeout(()=>setOpen(false),150),
      onKeyDown:handleKeyDown}),
    open&&flatItems.length>0&&CE('div',{className:'combo-dropdown'},
      groups.flatMap(({cat,items})=>{
        const rows=[];
        if(cat)rows.push(CE('div',{key:'h:'+cat,className:'combo-cat-header'},cat));
        items.forEach(name=>{const idx=flatItems.indexOf(name);rows.push(CE('div',{key:name,className:'combo-item'+(idx===activeIdx?' active':''),onMouseDown:e=>{e.preventDefault();selectItem(name);},onMouseEnter:()=>setActiveIdx(idx)},CE('span',{className:'combo-nom'},name)));});
        return rows;
      })
    )
  );
}

// ═══════════════════════════════════════════════════════════
// VUE LISTES
// ═══════════════════════════════════════════════════════════
function getItemColor(tabKey,name){
  if(tabKey==='statuts')return STATUT_COLORS[name]||'#94a3b8';
  if(tabKey==='conseillers'){const cols=['#7C3AED','#2563EB','#059669','#DB2777','#d97706','#0891b2','#65a30d','#dc2626'];const idx=(name.charCodeAt(0)+(name.charCodeAt(1)||0))%cols.length;return cols[idx];}
  if(tabKey==='publics')return'#6366f1';
  if(tabKey==='materiels')return'#0891b2';
  if(tabKey==='structures')return'#b45309';
  return'#94a3b8';
}
// ── Après une écriture réussie : appliquer en local, ne rien redemander ────
// app.js / admin_app.js exposent ces points d'entrée (voir le bloc
// « Application locale après écriture »). Ils mettent l'entrée à jour dans la
// liste déjà chargée et programment une resynchro différée, au lieu du getAll
// complet qui repartait immédiatement derrière chaque sauvegarde.
// Le repli sur onRefresh couvre le cas où un appelant n'aurait pas ce
// mécanisme (rien ne doit pouvoir laisser l'écran désynchronisé).
function entreeSauvegardee(entry, onRefresh){
  if(window.__entreeSauvegardee) window.__entreeSauvegardee(entry);
  else if(onRefresh) onRefresh();
}

function VueListes({lists,onSave,onClose,emails,onSaveEmails}){
  const TABS=[{key:'statuts',label:'Statuts'},{key:'conseillers',label:'Conseillers'},{key:'publics',label:'Types de public'},{key:'materiels',label:'Matériels'},{key:'structures',label:'Structures partenaires'}];
  const[activeTab,setActiveTab]=React.useState('statuts');
  const[draft,setDraft]=React.useState({statuts:[...lists.statuts],conseillers:[...lists.conseillers],publics:[...lists.publics],materiels:[...lists.materiels],structures:[...(lists.structures||[])]});
  const[newVal,setNewVal]=React.useState('');
  const[editIdx,setEditIdx]=React.useState(null);
  const[editVal,setEditVal]=React.useState('');
  const[emailDraft,setEmailDraft]=React.useState(()=>Object.assign({},emails||{}));
  const[rappelsActif,setRappelsActif]=React.useState({});
  const[rappelsSaving,setRappelsSaving]=React.useState(false);
  // Liste des fiches bilan vides dans le mail du matin (27/10/2026) : éteinte par défaut.
  const[rappelsFiches,setRappelsFiches]=React.useState(false);
  const[comptes,setComptes]=React.useState({});   // { CONSEILLER: {role, actif} }
  const[comptesSaving,setComptesSaving]=React.useState({});
  const[materielsCachesLocal,setMaterielsCachesLocal]=React.useState([]);
  const[materielCacheSaving,setMaterielCacheSaving]=React.useState({});

  const items=draft[activeTab];
  function setItems(fn){setDraft(d=>({...d,[activeTab]:fn(d[activeTab])}));setEditIdx(null);}
  function moveUp(i){if(i===0)return;setItems(arr=>{const a=[...arr];[a[i-1],a[i]]=[a[i],a[i-1]];return a;});}
  function moveDown(i){if(i===items.length-1)return;setItems(arr=>{const a=[...arr];[a[i],a[i+1]]=[a[i+1],a[i]];return a;});}
  function remove(i){setItems(arr=>arr.filter((_,j)=>j!==i));}
  function startEdit(i){setEditIdx(i);setEditVal(items[i]);}
  function saveEdit(i){if(!editVal.trim())return;setItems(arr=>{const a=[...arr];a[i]=editVal.trim();return a;});setEditIdx(null);}
  function addItem(){const v=newVal.trim();if(!v)return;if(draft[activeTab].includes(v)){showToast('⚠️ Cet élément existe déjà',false);return;}setItems(arr=>[...arr,v]);setNewVal('');}
  async function handleSave(){
    onSave(draft);
    // Sauvegarder listes
    try{const res=await apiFetch('saveLists',{lists:JSON.stringify(draft)});if(!res||!res.ok)showToast('⚠️ Listes : erreur GAS',false);}
    catch(_){showToast('⚠️ Listes : hors-ligne',false);}
    // Sauvegarder emails si onglet conseillers actif ou systématiquement
    try{
      const res=await apiFetch('saveEmails',{emails:JSON.stringify(emailDraft)});
      if(res&&res.ok){if(onSaveEmails)onSaveEmails(emailDraft);}
      else showToast('⚠️ Emails : erreur GAS',false);
    }catch(_){showToast('⚠️ Emails : hors-ligne',false);}
    showToast('✅ Listes et emails enregistrés');
    onClose();
  }
  React.useEffect(()=>{function k(e){if(e.key==='Escape')onClose();}document.addEventListener('keydown',k);return()=>document.removeEventListener('keydown',k);},[]);
  React.useEffect(()=>{setNewVal('');setEditIdx(null);},[activeTab]);
  React.useEffect(()=>{fetchConfig().then(res=>{if(res.ok&&res.config){
    try{setRappelsActif(JSON.parse(res.config['rappels_actifs']||'{}'));}catch(_){setRappelsActif({});}
    setRappelsFiches(res.config['rappels_fiches']==='true');
    try{setMaterielsCachesLocal(JSON.parse(res.config['materiels_caches']||'[]'));}catch(_){setMaterielsCachesLocal([]);}
  }}).catch(()=>{});},[]);
  React.useEffect(()=>{if(activeTab==='conseillers'){apiFetch('getComptes').then(res=>{if(res.ok&&res.comptes){const m={};res.comptes.forEach(c=>{m[c.conseiller]={role:c.role||'user',actif:c.actif};});setComptes(m);}}).catch(()=>{});}},[activeTab]);

  async function basculerRappelsFiches(){
    const v=!rappelsFiches;
    setRappelsSaving(true);
    try{const res=await apiFetch('setConfig',{key:'rappels_fiches',value:v?'true':'false'});if(res&&res.ok)setRappelsFiches(v);else throw new Error(res&&res.error);}
    catch(e){showToast('❌ '+(e.message||'Erreur'),false);}
    finally{setRappelsSaving(false);}
  }
  async function handleSaveRappels(newObj){
    setRappelsSaving(true);
    try{const res=await apiFetch('setConfig',{key:'rappels_actifs',value:JSON.stringify(newObj)});if(res&&res.ok){setRappelsActif(newObj);}else throw new Error(res.error);}
    catch(err){showToast('❌ '+err.message,false);}
    finally{setRappelsSaving(false);}
  }
  async function handleToggleActif(nom,newActif){
    if(!comptes[nom]){showToast('⚠️ '+nom+' n\'a pas encore de compte : clique d\'abord sur Enregistrer, puis rouvre la fenêtre pour régler le rôle et l\'accès Admin.',false);return;}
    setComptesSaving(s=>({...s,[nom]:true}));
    const existing=comptes[nom]||{role:'user'};
    try{
      const res=await apiFetch('saveCompte',{conseiller:nom,role:existing.role,actif:newActif?'OUI':'NON'});
      if(res&&res.ok){setComptes(m=>({...m,[nom]:{...existing,actif:newActif?'OUI':'NON'}}));showToast(newActif?'✅ '+nom+' : accès Admin autorisé':'🔒 '+nom+' : accès Admin retiré (Index reste ouvert)');}
      else showToast('❌ Erreur serveur',false);
    }catch(_){showToast('❌ Hors-ligne',false);}
    finally{setComptesSaving(s=>({...s,[nom]:false}));}
  }
  async function handleSaveRole(nom,newRole){
    if(!comptes[nom]){showToast('⚠️ '+nom+' n\'a pas encore de compte : clique d\'abord sur Enregistrer, puis rouvre la fenêtre pour régler le rôle et l\'accès Admin.',false);return;}
    setComptesSaving(s=>({...s,[nom]:true}));
    const existing=comptes[nom]||{actif:'OUI'};
    try{
      const res=await apiFetch('saveCompte',{conseiller:nom,role:newRole,actif:existing.actif});
      if(res&&res.ok){setComptes(m=>({...m,[nom]:{...existing,role:newRole}}));showToast('✅ Rôle mis à jour : '+newRole);}
      else showToast('❌ Erreur serveur',false);
    }catch(_){showToast('❌ Hors-ligne',false);}
    finally{setComptesSaving(s=>({...s,[nom]:false}));}
  }
  async function handleToggleMaterielCache(item,hidden){
    setMaterielCacheSaving(s=>({...s,[item]:true}));
    const next=hidden?[...materielsCachesLocal,item]:materielsCachesLocal.filter(m=>m!==item);
    try{
      const res=await apiFetch('setConfig',{key:'materiels_caches',value:JSON.stringify(next)});
      if(res&&res.ok){setMaterielsCachesLocal(next);MATERIELS_CACHES=next;showToast(hidden?'🙈 '+item+' masqué du formulaire':'👁️ '+item+' de nouveau visible');}
      else showToast('❌ Erreur serveur',false);
    }catch(_){showToast('❌ Hors-ligne',false);}
    finally{setMaterielCacheSaving(s=>({...s,[item]:false}));}
  }
  return CE('div',{className:'listes-overlay',onClick:e=>{if(e.target.className==='listes-overlay')onClose();}},
    CE('div',{className:'listes-modal'},
      CE('div',{className:'listes-header'},
        CE('button',{className:'listes-close',onClick:onClose},'×'),
        CE('h2',null,'📋 Gestion des listes déroulantes'),
        CE('p',null,'Ajouter, modifier, supprimer et réordonner')
      ),
      CE('div',{className:'listes-tabs'},TABS.map(t=>CE('div',{key:t.key,className:'listes-tab'+(activeTab===t.key?' active':''),onClick:()=>setActiveTab(t.key)},t.label,CE('span',{className:'tab-count'},draft[t.key].length)))),
      CE('div',{className:'listes-body'},
        activeTab==='structures'&&CE('div',{style:{padding:'8px 14px',marginBottom:8,background:'#fffbeb',border:'1.5px solid #fde68a',borderRadius:8,fontSize:12,color:'#92400e',lineHeight:1.5}},'Organismes qui animent un atelier avec nous sur invitation (ex. France Services Santé). Proposés dans « Co-animateur », sans compte ni accès, et jamais comptés dans les statistiques : l\'atelier reste compté pour le conseiller qui l\'anime.'),
        activeTab==='conseillers'&&CE('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'8px 14px',marginBottom:8,background:'#f8fafc',border:'1.5px solid #e2e8f0',borderRadius:8}},
          CE('span',{style:{fontSize:12,fontWeight:700,color:'#4a5568'}},'📧 Rappels email'),
          CE('button',{
            style:{fontSize:11,padding:'4px 10px',borderRadius:6,border:'1.5px solid #cbd5e0',background:'#fff',cursor:'pointer',color:'#4a5568'},
            disabled:rappelsSaving,
            onClick:()=>{
              const allOn=draft.conseillers.every(c=>rappelsActif[c]!==false);
              const newObj={};
              draft.conseillers.forEach(c=>newObj[c]=allOn?false:true);
              handleSaveRappels(newObj);
            }
          },draft.conseillers.every(c=>rappelsActif[c]!==false)?'🔕 Tout désactiver':'✅ Tout activer')
        ),
        activeTab==='conseillers'&&CE('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8,padding:'8px 14px',marginBottom:8,background:'#f8fafc',border:'1.5px solid #e2e8f0',borderRadius:8}},
          CE('span',{style:{fontSize:12,color:'#4a5568'}},CE('b',null,'📋 Fiches bilan vides'),' dans le mail du matin (les statuts à mettre à jour y sont toujours)'),
          CE('label',{className:'tgl',style:{marginBottom:0,flexShrink:0},title:rappelsFiches?'Rappel des fiches activé — cliquer pour le couper':'Rappel des fiches coupé — cliquer pour l\'activer'},
            CE('input',{type:'checkbox',checked:rappelsFiches,disabled:rappelsSaving,onChange:basculerRappelsFiches,'aria-label':'Rappeler les fiches bilan vides'}),
            CE('span',{className:'tgl-track',style:rappelsFiches?{}:{background:'#e2e8f0'}}))
        ),
        items.map((item,i)=>CE('div',{key:i,className:'listes-item'},
          CE('div',{className:'listes-arrows'},
            CE('button',{onClick:()=>moveUp(i),disabled:i===0,title:'Monter'},'▲'),
            CE('button',{onClick:()=>moveDown(i),disabled:i===items.length-1,title:'Descendre'},'▼')
          ),
          CE('span',{className:'listes-dot',style:{background:getItemColor(activeTab,item)}}),
          editIdx===i
            ?CE('div',{className:'listes-name',style:activeTab==='conseillers'?{flex:'0 1 100px',maxWidth:100}:null},CE('input',{autoFocus:true,value:editVal,onChange:e=>setEditVal(e.target.value),onKeyDown:e=>{if(e.key==='Enter')saveEdit(i);if(e.key==='Escape')setEditIdx(null);}}))
            :CE('div',{className:'listes-name',style:activeTab==='conseillers'?{flex:'0 1 100px',maxWidth:100}:null},item),
          // Champ email + toggle rappel inline pour l'onglet Conseillers
          activeTab==='conseillers'&&CE(React.Fragment,null,
            CE('input',{
              type:'email',
              placeholder:'email@exemple.com',
              value:emailDraft[item]||'',
              onChange:e=>setEmailDraft(d=>({...d,[item]:e.target.value})),
              title:'Email pour les rappels automatiques',
              style:{flex:'0 1 130px',minWidth:60,padding:'5px 8px',border:'1.5px solid #bee3f8',borderRadius:6,fontSize:12,color:'#2a69ac',background:'#ebf8ff'}
            }),
            CE('div',{title:rappelsActif[item]!==false?'Rappels email activés — cliquer pour désactiver':'Rappels email désactivés — cliquer pour activer',style:{flexShrink:0,display:'flex',flexDirection:'column',alignItems:'center',fontSize:10,color:rappelsActif[item]!==false?'#2563eb':'#9ca3af',gap:2}},
              CE('label',{className:'tgl',style:{marginBottom:0}},
                CE('input',{type:'checkbox',checked:rappelsActif[item]!==false,disabled:rappelsSaving,
                  onChange:e=>{const n={...rappelsActif,[item]:e.target.checked};handleSaveRappels(n);}}),
                CE('span',{className:'tgl-track',style:rappelsActif[item]===false?{background:'#e2e8f0'}:{}})
              ),
              CE('span',null,rappelsActif[item]!==false?'📧 mail':'🔕 mail')
            ),
            CE('div',{
              title:(comptes[item]?.actif!=='NON'?'Compte actif (visible au login) — cliquer pour désactiver':'Compte inactif (caché au login) — cliquer pour activer'),
              style:{flexShrink:0,display:'flex',flexDirection:'column',alignItems:'center',fontSize:10,color:comptes[item]?.actif!=='NON'?'#22543d':'#9ca3af',gap:2}
            },
              CE('label',{className:'tgl',style:{marginBottom:0}},
                CE('input',{type:'checkbox',checked:comptes[item]?.actif!=='NON',disabled:!!comptesSaving[item],
                  onChange:e=>handleToggleActif(item,e.target.checked)}),
                CE('span',{className:'tgl-track',style:comptes[item]?.actif==='NON'?{background:'#e2e8f0'}:{}})
              ),
              // Mode API : l'interrupteur ne ferme que l'Admin (24/09/2026), Index reste ouvert.
              CE('span',null,comptes[item]?.actif!=='NON'?'🔑 accès Admin':'🔒 sans Admin')
            ),
            CE('select',{
              value:comptes[item]?.role||'user',
              disabled:!!comptesSaving[item],
              onChange:e=>handleSaveRole(item,e.target.value),
              title:'Rôle du conseiller',
              style:{flexShrink:0,flexGrow:0,width:112,fontSize:11,padding:'5px 4px',borderRadius:6,border:'1.5px solid #e2e8f0',background:'#fff',color:'#4a5568',cursor:'pointer'}
            },
              CE('option',{value:'user'},'👤 Utilisateur'),
              CE('option',{value:'admin'},'⚙️ Admin'),
              CE('option',{value:'superviseur'},'👁️ Superviseur')
            )
          ),
          // Masquer un matériel du formulaire de saisie sans le supprimer de
          // cette liste (les ateliers déjà enregistrés le gardent).
          activeTab==='materiels'&&(()=>{
            const cache=materielsCachesLocal.includes(item);
            return CE('div',{
              title:cache?'Masqué du formulaire de saisie — cliquer pour rendre visible':'Visible dans le formulaire de saisie — cliquer pour masquer',
              style:{flexShrink:0,display:'flex',flexDirection:'column',alignItems:'center',fontSize:10,color:cache?'#9ca3af':'#22543d',gap:2}
            },
              CE('label',{className:'tgl',style:{marginBottom:0}},
                CE('input',{type:'checkbox',checked:!cache,disabled:!!materielCacheSaving[item],
                  onChange:e=>handleToggleMaterielCache(item,!e.target.checked)}),
                CE('span',{className:'tgl-track',style:cache?{background:'#e2e8f0'}:{}})
              ),
              CE('span',null,cache?'🙈 masqué':'👁️ visible')
            );
          })(),
          CE('div',{className:'listes-actions'},
            editIdx===i
              ?CE('button',{className:'btn btn-primary btn-sm',onClick:()=>saveEdit(i)},'✓ OK')
              :CE('button',{className:'btn btn-secondary btn-sm',onClick:()=>startEdit(i)},'Modifier'),
            CE('button',{className:'btn btn-sm',style:{background:'#fee2e2',color:'#991b1b',border:'none'},onClick:()=>remove(i)},'Suppr.')
          )
        )),
        CE('div',{className:'listes-add-row'},
          CE('input',{type:'text',placeholder:`Ajouter dans ${TABS.find(t=>t.key===activeTab)?.label}…`,value:newVal,onChange:e=>setNewVal(e.target.value),onKeyDown:e=>{if(e.key==='Enter')addItem();}}),
          CE('button',{className:'btn btn-primary',onClick:addItem},'+ Ajouter')
        )
      ),
      CE('div',{className:'listes-footer'},
        CE('button',{className:'btn btn-secondary',onClick:onClose},'Annuler'),
        CE('button',{className:'btn btn-primary',onClick:handleSave},'💾 Enregistrer')
      )
    )
  );
}

// Login — supprimé v10.0 (remplacé par AdminLogin dans admin.html)

// ═══════════════════════════════════════════════════════════
// ComboThematiqueFixed — dropdown en position:fixed pour les contextes grid/overflow
function ComboThematiqueFixed({value,onChange,onBlur,entries,hasError}){
  const[inputVal,setInputVal]=React.useState(value||'');
  const[open,setOpen]=React.useState(false);
  const[activeIdx,setActiveIdx]=React.useState(0);
  const[dropPos,setDropPos]=React.useState({top:0,left:0,width:0});
  const inputRef=React.useRef(null);
  const wrapRef=React.useRef(null);
  const dropRef=React.useRef(null);
  React.useEffect(()=>{setInputVal(value||'');},[value]);
  React.useEffect(()=>{function h(e){if(wrapRef.current&&!wrapRef.current.contains(e.target)&&dropRef.current&&!dropRef.current.contains(e.target))setOpen(false);}document.addEventListener('mousedown',h);return()=>document.removeEventListener('mousedown',h);},[]);
  const groups=React.useMemo(()=>buildThemGroups(inputVal,entries),[inputVal,entries]);
  const flatItems=React.useMemo(()=>groups.flatMap(g=>g.items),[groups]);
  function openDrop(){
    if(inputRef.current){const r=inputRef.current.getBoundingClientRect();setDropPos({top:r.bottom,left:r.left,width:r.width});}
    setOpen(true);setActiveIdx(0);
  }
  function selectItem(name){setInputVal(name);onChange(name);setOpen(false);}
  function handleKeyDown(e){if(!open||flatItems.length===0)return;if(e.key==='ArrowDown'){e.preventDefault();setActiveIdx(i=>Math.min(i+1,flatItems.length-1));}else if(e.key==='ArrowUp'){e.preventDefault();setActiveIdx(i=>Math.max(i-1,0));}else if(e.key==='Enter'){e.preventDefault();if(flatItems[activeIdx])selectItem(flatItems[activeIdx]);}else if(e.key==='Escape')setOpen(false);}
  return CE('div',{ref:wrapRef,style:{position:'relative',width:'100%'}},
    CE('input',{ref:inputRef,type:'text',value:inputVal,placeholder:'Thème de la séance',
      className:hasError?'err':'',autoComplete:'off',
      style:{width:'100%',padding:'8px 10px',border:`2px solid ${hasError?'#e53e3e':'#e2e8f0'}`,borderRadius:8,fontSize:12,background:hasError?'#fff5f5':'#f8fafc',outline:'none',boxSizing:'border-box'},
      onChange:e=>{setInputVal(e.target.value);onChange(e.target.value);openDrop();},
      onFocus:openDrop,
      onBlur:()=>setTimeout(()=>{setOpen(false);if(onBlur)onBlur(inputVal);},150),
      onKeyDown:handleKeyDown}),
    open&&flatItems.length>0&&ReactDOM.createPortal(
      CE('div',{ref:dropRef,style:{position:'fixed',top:dropPos.top,left:dropPos.left,width:dropPos.width,background:'#fff',border:'1.5px solid #1e3a8a',borderTop:'none',borderRadius:'0 0 6px 6px',maxHeight:240,overflowY:'auto',zIndex:9999,boxShadow:'0 4px 12px rgba(0,0,0,.15)'}},
        groups.flatMap(({cat,items})=>{
          const rows=[];
          if(cat)rows.push(CE('div',{key:'h:'+cat,style:{padding:'6px 12px 2px',fontSize:10,fontWeight:800,textTransform:'uppercase',letterSpacing:'.08em',color:'#1e3a8a',pointerEvents:'none',userSelect:'none'}},cat));
          items.forEach(name=>{const idx=flatItems.indexOf(name);rows.push(CE('div',{key:name,style:{padding:'7px 12px',cursor:'pointer',fontSize:13,background:idx===activeIdx?'#eff6ff':'#fff',transition:'background .1s'},onMouseDown:e=>{e.preventDefault();selectItem(name);},onMouseEnter:()=>setActiveIdx(idx)},name));});
          return rows;
        })
      ),
      document.body
    )
  );
}

// VUE SAISIE — v9.1 : mode unique + mode lot (cycle)
// ═══════════════════════════════════════════════════════════
const emptyRow=()=>({id:genId(),date:'',horaire:'',ampm:'',duree:DUREE_DEFAUT,thematique:'',inscrits:4,presents:'',date_prelevement_materiel:'',date_retour_materiel:''});

// Jour en toutes lettres sous la date de la saisie (12/10/2026) : « lundi 12
// octobre 2026 », et le nom du férié s'il y en a un.
function jourDeLaDate(iso){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(iso||''))return '';
  const[y,m,j]=iso.split('-').map(Number),d=new Date(y,m-1,j);
  const txt=d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const f=joursFeries(y)[iso];
  return txt+(f?' — férié ('+f+')':'');
}
// Après une création (12/10/2026) : barre en bas d'écran pour ajouter les
// ateliers à Outlook (.ics). Hors React : elle survit au passage sur
// l'Historique qui suit l'enregistrement. Disparaît au clic ou après 60 s.
function proposerICS(liste){
  try{
    const evts=(liste||[]).filter(e=>e&&e.date);if(!evts.length)return;
    const old=document.getElementById('barre-ics');if(old)old.remove();
    const barre=document.createElement('div');barre.id='barre-ics';
    barre.setAttribute('role','status');
    barre.style.cssText='position:fixed;left:50%;bottom:84px;transform:translateX(-50%);z-index:4000;display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center;'
      +'background:#1e293b;color:#f8fafc;padding:10px 14px;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.3);font:13px system-ui,sans-serif;max-width:calc(100vw - 32px)';
    const txt=document.createElement('span');
    txt.textContent=evts.length>1?evts.length+' ateliers créés — les ajouter à votre agenda Outlook ?':'Atelier créé — l\'ajouter à votre agenda Outlook ?';
    const btn=document.createElement('button');btn.type='button';btn.textContent='📅 Télécharger le .ics';
    btn.style.cssText='background:#3b82f6;color:#fff;border:none;border-radius:6px;padding:6px 12px;font-weight:700;cursor:pointer';
    const fermer=document.createElement('button');fermer.type='button';fermer.textContent='✕';fermer.setAttribute('aria-label','Fermer');
    fermer.style.cssText='background:transparent;color:#cbd5e1;border:none;font-size:15px;cursor:pointer';
    const retirer=()=>{clearTimeout(minuterie);barre.remove();};
    btn.onclick=()=>{
      const tri=evts.slice().sort((a,b)=>String(a.date+(a.horaire||'')).localeCompare(String(b.date+(b.horaire||''))));
      const url=URL.createObjectURL(new Blob([buildICS(tri)],{type:'text/calendar;charset=utf-8'}));
      const a=document.createElement('a');a.href=url;a.download=(tri.length>1?'cycle-'+tri[0].date:'atelier-'+tri[0].date)+'.ics';
      document.body.appendChild(a);a.click();document.body.removeChild(a);URL.revokeObjectURL(url);
      retirer();showToast('✅ Fichier .ics téléchargé : ouvrez-le pour l\'ajouter à Outlook');
    };
    fermer.onclick=retirer;
    barre.append(txt,btn,fermer);document.body.appendChild(barre);
    const minuterie=setTimeout(retirer,60000);
  }catch(_){}
}
// Ateliers annulés : liste à copier pour les supprimer dans Outlook (05/11/2026). Le .ics d'annulation
// essayé ne les retirait pas (cause non établie, voir listeSuppressionOutlook dans utils.js).
function proposerListeOutlook(liste){
  try{
    const texte=listeSuppressionOutlook(liste);if(!texte)return;
    const n=texte.split('\n').length;
    const old=document.getElementById('barre-ics');if(old)old.remove();
    const barre=document.createElement('div');barre.id='barre-ics';barre.setAttribute('role','status');
    barre.style.cssText='position:fixed;left:50%;bottom:84px;transform:translateX(-50%);z-index:4000;display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center;'
      +'background:#1e293b;color:#f8fafc;padding:10px 14px;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.3);font:13px system-ui,sans-serif;max-width:calc(100vw - 32px)';
    const txt=document.createElement('span');
    txt.textContent=n+' atelier(s) annulé(s) : à supprimer aussi dans Outlook. Astuce : Affichage → Modifier l\'affichage → Liste, recherchez le titre, Ctrl+clic, Suppr (menu à vérifier).';
    const btn=document.createElement('button');btn.type='button';btn.textContent='📋 Copier la liste à supprimer dans Outlook';
    btn.style.cssText='background:#3b82f6;color:#fff;border:none;border-radius:6px;padding:6px 12px;font-weight:700;cursor:pointer';
    const fermer=document.createElement('button');fermer.type='button';fermer.textContent='✕';fermer.setAttribute('aria-label','Fermer');
    fermer.style.cssText='background:transparent;color:#cbd5e1;border:none;font-size:15px;cursor:pointer';
    btn.onclick=()=>{
      const ok=()=>{barre.remove();showToast('✅ Liste copiée ('+n+' rendez-vous) : collez-la dans le Bloc-notes ou un mail');};
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(texte).then(ok,()=>window.prompt('Copiez la liste (Ctrl+C) :',texte));
      else window.prompt('Copiez la liste (Ctrl+C) :',texte);
    };
    fermer.onclick=()=>barre.remove();
    barre.append(txt,btn,fermer);document.body.appendChild(barre);
  }catch(_){}
}
// Alertes sous l'horaire (12/10/2026) : heure hors du créneau choisi dans
// Disponibilités, conseiller déjà pris sur cette demi-journée. Non bloquant :
// l'enregistrement demande confirmation (alertesSaisie).
// Calendrier scolaire reçu de getAll (AG-057), null s'il n'a jamais été lu.
function calendrierScolaire() {
  const c = window.VACANCES_SCOLAIRES;
  return c && c.maj ? c : null;
}
function alertesSaisie(entries, cand, creneau) {
  const out = [];
  const nom = {AM:'matin', PM:'après-midi'};
  const d = demiSaisie(cand);
  // Jour férié (AG-054, 13/11/2026) : confirmation demandée, pas de blocage ; un atelier annulé n'est pas concerné.
  const ferie = cand.statut !== 'Annulé' ? ferieDe(cand.date) : '';
  if (ferie) out.push('Le ' + fmtDate(cand.date) + ' est férié (' + ferie + ').');
  // Vacances scolaires de Bordeaux, atelier avec un collège (AG-057).
  if (cand.date && cand.statut !== 'Annulé' && atelierCollege(cand)) {
    const vac = vacancesDe(cand.date, calendrierScolaire());
    if (vac) out.push('Le ' + fmtDate(cand.date) + ' tombe pendant les vacances scolaires (' + vac + ', académie de Bordeaux) : atelier avec un collège.');
    else if (vac === null) out.push('Vacances scolaires non vérifiables le ' + fmtDate(cand.date) + ' (calendrier officiel non publié ou indisponible) : atelier avec un collège, vérifiez.');
  }
  if (creneau && creneau.date === cand.date && cand.horaire && d && d !== creneau.demi)
    out.push('Créneau libre choisi : ' + nom[creneau.demi] + ' — ' + cand.horaire + ' tombe le ' + nom[d] + '.');
  conflitsConseiller(entries, cand).forEach(e => out.push((e.conseiller === cand.conseiller || e.co_animateur === cand.conseiller ? (cand.conseiller || '') : (cand.co_animateur || '')) + ' a déjà un atelier ' + (d ? 'ce ' + nom[d] : 'ce jour') + ' : ' + (e.horaire || 'sans horaire') + ' ' + (e.thematique || '—') + (e.commune ? ' (' + e.commune + ')' : '') + '.'));
  return out;
}
function BlocAlertes({liste}) {
  return liste.length ? CE('div', {style:{marginTop:4, padding:'4px 8px', borderRadius:6, background:'#fff7ed', border:'1px solid #fdba74', color:'#9a3412', fontSize:11, fontWeight:600, lineHeight:1.4}},
    liste.map((t, i) => CE('div', {key:i}, '⚠️ ' + t))) : null;
}
// Saisie conservée uniquement en mémoire tant que la session reste ouverte.
// Le premier montage attend l'ouverture de Saisie : aucun travail ajouté au démarrage.
function SaisiePersistante({active,children}){
  const ouverte=React.useRef(false);
  if(active)ouverte.current=true;
  return ouverte.current?CE('div',{'data-saisie-session':'1',hidden:!active,style:active?undefined:{display:'none'}},children):null;
}
function champsSaisieModifies(valeur,origine,ignores=[]){
  const normaliser=v=>v&&typeof v==='object'?JSON.stringify(v):String(v??'');
  return [...new Set([...Object.keys(valeur),...Object.keys(origine)])]
    .some(k=>!ignores.includes(k)&&normaliser(valeur[k])!==normaliser(origine[k]));
}
function VueSaisie({entries,onSaved,onNewEntry,lists,editingId,onClearEdit,prefillData,onClearPrefill,accentColor,conseillerDefaut,controleSaisie}){
  const statuts    = lists?.statuts     || STATUTS_DEFAULT;
  const conseillers= lists?.conseillers || CONSEILLERS_DEFAULT;
  const publics    = lists?.publics     || PUBLICS_DEFAULT;
  const materiels  = lists?.materiels   || MATERIELS_DEFAULT;
  const structures = lists?.structures  || [];
  // Conseiller connecté proposé par défaut (lot 1 UX, 01/10/2026) : fourni par
  // l'interface des conseillers seulement, l'Admin saisit pour les autres.
  const consDef=conseillerDefaut&&conseillers.includes(conseillerDefaut)?conseillerDefaut:'';
  // Planifié coché dès l'ouverture (demande du 04/11/2026) ; une date passée le
  // remplace par Réalisé tant qu'aucun statut n'a été cliqué (statutSelonDate).
  const empty={_id:'',_n:'',statut:'Planifié',date:'',horaire:'',ampm:'',duree:DUREE_DEFAUT,orienteur:'',commune:'',lieu:'',thematique:'',inscrits:4,presents:'',public:'',conseiller:consDef,co_animateur:'',structure_partenaire:'',materiel:[],residence:'',remarques:'',nb_ordinateurs:'',date_prelevement_materiel:'',date_retour_materiel:'',ouvert_a_tous:''};

  // ── états mode unique ──
  const[form,setForm]   = React.useState(empty);
  const origineUniqueRef=React.useRef(empty);
  const[errors,setErrors]= React.useState({});
  const[editId,setEditId]= React.useState(null);
  const[isDup,setIsDup]  = React.useState(false);

  // ── états mode lot ──
  const[modeLot,setModeLot]     = React.useState(false);
  const[importOuvert,setImportOuvert]=React.useState(false);
  const[creneauUnique,setCreneauUnique]=React.useState(null);   // {date, demi} venu de Disponibilités
  const[lotForm,setLotForm]     = React.useState({orienteur:'',commune:'',lieu:'',conseiller:consDef,co_animateur:'',structure_partenaire:'',public:'',materiel:[],residence:'',remarques:'',nb_ordinateurs:'',ouvert_a_tous:''});
  const[lotRows,setLotRows]     = React.useState([emptyRow(),emptyRow()]);
  const[lotErrors,setLotErrors] = React.useState({});
  const[lotRowErrors,setLotRowErrors]= React.useState({});

  const[saving,setSaving]= React.useState(false);
  const[formError,setFormError]= React.useState('');
  const[revisionSaisie,setRevisionSaisie]=React.useState(0);
  const[preparatifsCycle,setPreparatifsCycle]=React.useState(false);

  // Les listes arrivent après le premier rendu : poser le conseiller par
  // défaut dès qu'il est connu, sans écraser un choix déjà fait.
  React.useEffect(()=>{
    if(!consDef)return;
    if(!origineUniqueRef.current.conseiller&&!origineUniqueRef.current._id)origineUniqueRef.current={...origineUniqueRef.current,conseiller:consDef};
    setForm(f=>f.conseiller||f._id?f:{...f,conseiller:consDef});
    setLotForm(f=>f.conseiller?f:{...f,conseiller:consDef});
  },[consDef]);

  // ── chargement editingId → force mode unique ──
  React.useEffect(()=>{
    if(!editingId)return;
    idNouveauRef.current=null;
    const e=entries.find(x=>x._id===editingId);if(!e)return;
    origineUniqueRef.current={...empty,...e,duree:parseInt(e.duree)||DUREE_DEFAUT,materiel:e.materiel||[]};
    setForm(origineUniqueRef.current);setEditId(editingId);setIsDup(false);setModeLot(false);
    window.scrollTo(0,0);if(onClearEdit)onClearEdit();
  },[editingId,entries]);

  // ── chargement prefillData (duplication) → force mode unique ──
  React.useEffect(()=>{
    if(!prefillData)return;
    idNouveauRef.current=null;
    // Depuis le Calendrier ou l'Agenda (08/10/2026) : import ICS → saisie par
    // cycle, import ouvert ; clic sur une case → atelier unique à cette date.
    if(prefillData._importICS){
      setRevisionSaisie(r=>r+1);
      setEditId(null);setIsDup(false);setImportOuvert(true);setModeLot(true);
      window.scrollTo(0,0);if(onClearPrefill)onClearPrefill();return;
    }
    if(prefillData._cycle){
      setEditId(null);setIsDup(false);setModeLot(true);
      setLotRows(prefillData._cycle.map(c=>({...emptyRow(),date:c.date,ampm:c.demi,creneau:c.demi})));
      if(prefillData._conseiller)setLotForm(f=>({...f,conseiller:prefillData._conseiller}));
      setLotErrors({});setLotRowErrors({});
      window.scrollTo(0,0);if(onClearPrefill)onClearPrefill();return;
    }
    if(prefillData._creneau){
      setForm({...empty,date:prefillData._creneau,statut:'Planifié',...(prefillData._conseiller?{conseiller:prefillData._conseiller}:{})});
      setCreneauUnique(prefillData._demi?{date:prefillData._creneau,demi:prefillData._demi}:null);
      setEditId(null);setIsDup(false);setModeLot(false);setErrors({});
      window.scrollTo(0,0);if(onClearPrefill)onClearPrefill();return;
    }
    setForm({...empty,...prefillData,liens:[],_id:'',_n:'',date:'',horaire:'',ampm:'',inscrits:4,presents:'',remarques:'',statut:'Planifié',fiche_bilan:''});
    setEditId(null);setIsDup(true);setModeLot(false);setErrors({});
    window.scrollTo(0,0);if(onClearPrefill)onClearPrefill();
  },[prefillData]);

  // Identifiants des ateliers d'un envoi, GARDÉS tant que l'envoi n'a pas
  // réussi. Un clic dont la réponse se perd, puis un second clic, renvoient
  // les MÊMES _id : le serveur remplace ses lignes au lieu d'en ajouter.
  // Constaté le 23/09/2026 : cycle de 8 ateliers recliqué après « Google n'a
  // pas livré la réponse » = 16 lignes, chaque clic tirant de nouveaux _id.
  const idNouveauRef=React.useRef(null);
  const idsLotRef=React.useRef({});
  // Statut proposé selon la date tant que le conseiller n'en a pas choisi un
  // (statutSelonDate, utils.js) ; jamais en modification d'un atelier.
  const statutChoisiRef=React.useRef(false);
  function reset(){origineUniqueRef.current=empty;idNouveauRef.current=null;statutChoisiRef.current=false;setForm(empty);setEditId(null);setIsDup(false);setErrors({});}
  function resetLot(){idsLotRef.current={};setLotForm({orienteur:'',commune:'',lieu:'',conseiller:consDef,co_animateur:'',structure_partenaire:'',public:'',materiel:[],residence:'',remarques:'',nb_ordinateurs:'',ouvert_a_tous:''});setLotRows([emptyRow(),emptyRow()]);setLotErrors({});setLotRowErrors({});}


  const ligneVideRef=React.useRef(null);
  if(!ligneVideRef.current)ligneVideRef.current=emptyRow();
  const lotVide={orienteur:'',commune:'',lieu:'',conseiller:consDef,co_animateur:'',structure_partenaire:'',public:'',materiel:[],residence:'',remarques:'',nb_ordinateurs:'',ouvert_a_tous:''};
  const modifiee=modeLot
    ?preparatifsCycle||champsSaisieModifies(lotForm,lotVide)||lotRows.length!==2||lotRows.some(r=>champsSaisieModifies(r,ligneVideRef.current,['id']))
    :champsSaisieModifies(form,origineUniqueRef.current);
  function confirmerSortie(message){
    if(saving){showToast('Enregistrement en cours : attendez sa fin avant de remplacer ou fermer la saisie.',false);return false;}
    return !modifiee||window.confirm(message||'Abandonner la saisie en cours ? Les informations non enregistrées seront effacées.');
  }
  function nettoyerSaisie(){
    reset();resetLot();setCreneauUnique(null);setFormError('');setImportOuvert(false);setRevisionSaisie(r=>r+1);setPreparatifsCycle(false);
  }
  function demanderRemplacement(){
    if(!confirmerSortie('Remplacer la saisie en cours ? Les informations non enregistrées seront effacées.'))return false;
    nettoyerSaisie();return true;
  }
  // « Nouveau » alors qu'une fiche est en modification (31/12/2026) : sans
  // question, on croyait saisir un nouvel atelier et on écrasait la fiche.
  const[demandeNouveau,setDemandeNouveau]=React.useState(false);
  function proposerNouveau(){ if(editId&&!saving) setDemandeNouveau(true); }
  if(controleSaisie)controleSaisie.current={modifiee,demanderRemplacement,confirmerSortie,proposerNouveau};
  React.useEffect(()=>()=>{if(controleSaisie)controleSaisie.current=null;},[controleSaisie]);
  // Sortir vers un autre onglet de l'application conserve le composant ; fermer
  // ou recharger la page détruit cette mémoire, d'où la confirmation du navigateur.
  React.useEffect(()=>{
    if(!modifiee&&!saving)return;
    const avertir=e=>{e.preventDefault();e.returnValue='';};
    window.addEventListener('beforeunload',avertir);
    return()=>window.removeEventListener('beforeunload',avertir);
  },[modifiee,saving]);
  function changerMode(lot){
    if(lot===modeLot)return;
    if(!confirmerSortie('Changer de mode et abandonner la saisie en cours ?'))return;
    nettoyerSaisie();setModeLot(lot);
  }
  function reinitialiserSaisie(){
    if(!confirmerSortie('Effacer la saisie en cours ?'))return;
    nettoyerSaisie();
  }

  function set(k,v){
    if(k==='statut')statutChoisiRef.current=true;
    const a=k==='horaire'?ampmDepuisHoraire(v):'';
    const st=k==='date'&&!editId&&!statutChoisiRef.current?statutSelonDate(v):'';
    setForm(f=>({...f,[k]:v,...(a?{ampm:a}:{}),...(st?{statut:st}:{})}));
    setErrors(er=>({...er,[k]:'',...(a?{ampm:''}:{}),...(st?{statut:''}:{})}));
  }
  function toggleMat(m){setForm(f=>{const already=matIncludes(f.materiel,m);return{...f,materiel:already?f.materiel.filter(x=>normalizeMat(x)!==normalizeMat(m)):[...f.materiel,m]};});}
  function setLot(k,v){setLotForm(f=>({...f,[k]:v}));setLotErrors(er=>({...er,[k]:''}));}
  function toggleLotMat(m){setLotForm(f=>{const already=matIncludes(f.materiel,m);return{...f,materiel:already?f.materiel.filter(x=>normalizeMat(x)!==normalizeMat(m)):[...f.materiel,m]};});}

  // ── lignes du lot ──
  function addRow(){setLotRows(r=>{const p=r[0]||{};return[...r,{...emptyRow(),horaire:p.horaire||'',ampm:ampmDepuisHoraire(p.horaire)||'',duree:p.duree||DUREE_DEFAUT}];});}
  function removeRow(id){if(lotRows.length<=1)return;setLotRows(r=>r.filter(x=>x.id!==id));}
  // Dupliquer une séance juste en dessous (01/10/2026) : deux groupes le même
  // jour, l'un après l'autre (G1 14 h, G2 15 h). L'horaire est vidé pour être
  // ressaisi, sinon deux ateliers identiques partent sans qu'on s'en aperçoive.
  // Lignes produites par l'encart Périodicité ; remplace le tableau, après
  // confirmation s'il contient déjà des saisies.
  function genererLignes(dates,horaire,thematique){
    const remplies=lotRows.filter(ligneRemplie).length;
    if(remplies&&!window.confirm(`Remplacer les ${remplies} ligne(s) déjà saisie(s) par ${dates.length} séance(s) ?`))return false;
    setLotRows(dates.map(d=>({...emptyRow(),date:d,horaire:horaire||'',ampm:ampmDepuisHoraire(horaire)||'',thematique:thematique||''})));
    setLotRowErrors({});
    return true;
  }
  // Rendez-vous importés d'Outlook (02/10/2026) : chaque ligne garde l'_id
  // stable de son rendez-vous (idOutlook) pour qu'un second import le
  // reconnaisse au lieu de créer un doublon.
  function importerOutlook(liste){
    const remplies=lotRows.filter(ligneRemplie).length;
    if(remplies&&!window.confirm(`Remplacer les ${remplies} ligne(s) déjà saisie(s) par ${liste.length} rendez-vous Outlook ?`))return false;
    setLotRows(liste.map(o=>({...emptyRow(),date:o.date,horaire:o.horaire,duree:o.duree||DUREE_DEFAUT,ampm:ampmDepuisHoraire(o.horaire)||'',thematique:o.thematique,olkId:o.olkId})));
    setLotRowErrors({});
    const lieux=[...new Set(liste.map(o=>o.lieu).filter(Boolean))];
    if(lieux.length===1&&!lotForm.lieu)setLot('lieu',lieux[0]);
    return true;
  }
  function dupRow(id){setLotRows(r=>{const i=r.findIndex(x=>x.id===id);if(i<0)return r;return[...r.slice(0,i+1),{...r[i],id:genId(),horaire:'',ampm:'',olkId:''},...r.slice(i+1)];});}
  // Horaire et durée de la 1re séance recopiés sur les suivantes (13/10/2026,
  // propagerPremiereLigne dans logic.js) ; une ligne changée à la main garde la sienne.
  // Ligne saisie : date, thème, ou horaire tapé à la main. Un horaire recopié
  // d'une ligne au-dessus ne rend pas « remplie » une ligne laissée vide (13/10/2026).
  const ligneRemplie=(r,i)=>!!(r.date||(r.thematique||'').trim()||(r.horaire&&!lotRows.slice(0,i).some(z=>z.horaire===r.horaire)));
  // Bouton ☀️/🌙 (13/10/2026, cycles alternés) : basculerDemiLigne dans logic.js.
  function setDemiRow(id,demi){setLotRows(r=>basculerDemiLigne(r,id,demi));setLotRowErrors(er=>({...er,[id]:{...(er[id]||{}),horaire:'',ampm:''}}));}
  function setRow(id,k,v){const a=k==='horaire'?ampmDepuisHoraire(v):'';setLotRows(r=>propagerPremiereLigne(r,id,k,v));
    setLotRowErrors(er=>{const n={...er,[id]:{...(er[id]||{}),[k]:'',...(a?{ampm:''}:{})}};
      if(k==='horaire'||k==='duree')Object.keys(n).forEach(i=>{if(n[i]&&n[i][k])n[i]={...n[i],[k]:'',...(a?{ampm:''}:{})};});return n;});}

  // ── validation mode unique ──
  const FIELD_LABELS={'statut':'Statut','date':'Date','horaire':'Horaire','duree':'Durée','ampm':'AM/PM','commune':'Commune','lieu':'Lieu','thematique':'Thématique','conseiller':'Conseiller','orienteur':'Orienteur','public':'Type de public','ouvert_a_tous':'Ouvert à tous','inscrits':'Inscrits','nb_ordinateurs':'Ordinateurs prêtés'};

  function validate(){
    const e={};
    if(!form.statut)            e.statut='Requis';
    if(!form.date)              e.date='Requis';
    if(!form.horaire)           e.horaire='Requis';
    if(!(parseInt(form.duree)>0)) e.duree='Requis';
    if(!form.commune.trim())    e.commune='Requis';
    if(!form.lieu.trim())       e.lieu='Requis';
    if(!form.thematique.trim()) e.thematique='Requis';
    if(!form.conseiller)        e.conseiller='Requis';
    if(!form.orienteur.trim())  e.orienteur='Requis';
    if(!form.public)            e.public='Requis';
    if(!OUVERT_A_TOUS_CHOIX.includes(form.ouvert_a_tous)) e.ouvert_a_tous='Requis';
    if(form.inscrits==='')      e.inscrits='Requis';
    // Classe mobile cochée sans quantité : le conflit de stock (Frise du
    // parc, findOrdinateursConflicts) ne peut rien détecter sans ce nombre
    // — confirmé en prod le 18/09/2026 (ateliers Classe mobile sans
    // ordinateurs prêtés invisibles dans la Frise, alors que le conflit
    // Classe mobile lui-même s'affichait bien dans la liste).
    if(matIncludes(form.materiel,'Classe mobile')&&!(parseInt(form.nb_ordinateurs)>0)) e.nb_ordinateurs='Requis';
    setErrors(e);
    const missing=Object.keys(e).map(k=>FIELD_LABELS[k]||k);
    if(missing.length>0)setFormError('Champs obligatoires manquants : '+missing.join(', '));
    else setFormError('');
    return missing.length===0;
  }

  // ── validation mode lot ──
  function validateLot(rows=lotRows){
    const e={};
    if(!lotForm.commune.trim())   e.commune='Requis';
    if(!lotForm.lieu.trim())      e.lieu='Requis';
    if(!lotForm.conseiller)       e.conseiller='Requis';
    if(!lotForm.orienteur.trim()) e.orienteur='Requis';
    if(!lotForm.public)           e.public='Requis';
    if(!OUVERT_A_TOUS_CHOIX.includes(lotForm.ouvert_a_tous)) e.ouvert_a_tous='Requis';
    if(matIncludes(lotForm.materiel,'Classe mobile')&&!(parseInt(lotForm.nb_ordinateurs)>0)) e.nb_ordinateurs='Requis';
    setLotErrors(e);
    const re={};
    rows.forEach(r=>{
      const er={};
      if(!r.date)       er.date='Requis';
      if(!r.horaire)    er.horaire='Requis';
      if(!(parseInt(r.duree)>0)) er.duree='Requis';
      if(!(r.thematique||'').trim()) er.thematique='Requis';
      if(r.inscrits==='')er.inscrits='Requis';
      if(Object.keys(er).length>0)re[r.id]=er;
    });
    setLotRowErrors(re);
    const missing=[...Object.keys(e).map(k=>FIELD_LABELS[k]||k)];
    if(Object.keys(re).length>0)missing.push('Date/Horaire/Durée/Thématique/Inscrits dans le tableau');
    if(missing.length>0)setFormError('Champs obligatoires manquants : '+missing.join(', '));
    else setFormError('');
    return Object.keys(e).length===0&&Object.keys(re).length===0;
  }

  // ── submit mode unique ──
  async function handleSubmit(){
    if(!validate()){showToast('⚠️ Champs obligatoires manquants',false);return;}
    const alertes=alertesSaisie(entries,{...form,_id:form._id||editId||''},creneauUnique);
    if(alertes.length&&!window.confirm(alertes.join('\n')+'\n\nEnregistrer quand même ?'))return;
    const avant=editId&&(entries||[]).find(x=>x._id===editId);
    if(form.statut==='Réalisé'&&(!avant||avant.statut!=='Réalisé')&&ficheBilanVide(form.fiche_bilan)&&await demanderFicheBilan(form)==='remplir'){
      const f=document.getElementById('fiche-bilan-saisie');if(f)f.scrollIntoView({behavior:'smooth',block:'start'});return;
    }
    setSaving(true);
    const entry={...form,_id:form._id||idNouveauRef.current||(idNouveauRef.current=genId()),inscrits:form.inscrits===''?'':parseInt(form.inscrits)||0,presents:form.presents===''?'':parseInt(form.presents)||0,nb_ordinateurs:form.nb_ordinateurs===''?'':parseInt(form.nb_ordinateurs)||0,duree:parseInt(form.duree)||DUREE_DEFAUT,ampm:ampmDepuisHoraire(form.horaire)||form.ampm,materiel:(form.materiel||[]).join('|')};
    // Liens (AG-065) : jamais écrits par saveEntry. Une modification garde localement ceux déjà connus ;
    // une création, doublon compris, n'en a aucun (vérification de Codex, 19/11/2026).
    delete entry.liens;if(!editId)entry.liens=[];
    const reussir=()=>{
      showToast(editId?'✅ Atelier modifié':'✅ Atelier enregistré');
      // materiel repart en tableau (pas la chaîne '|' envoyée à GAS) : c'est
      // le format attendu partout ailleurs dans l'app (badges, filtres...).
      // _n reste vide : seul GAS connaît le vrai numéro de ligne, il arrivera
      // au prochain rechargement réel sans que ça bloque l'affichage ici.
      if(onNewEntry&&!editId)onNewEntry({...entry,_n:'',materiel:form.materiel||[]});
      // Mise en évidence dans Historique : _pendingHighlight est lu au montage
      // (l'Historique n'est pas encore affiché au moment de l'enregistrement),
      // l'événement sert quand il l'est déjà.
      if(!editId){ window._pendingHighlight=[entry._id]; document.dispatchEvent(new CustomEvent('ateliers:highlight',{detail:{ids:[entry._id]}})); }
      // Application locale, sans relire le serveur : entreeSauvegardee (les
      // deux applis) et onSaved(isNew, entry) (NEWGEN).
      entreeSauvegardee({...entry,materiel:form.materiel||[]});
      if(!editId)proposerICS([entry]);
      setCreneauUnique(null);
      nettoyerSaisie();onSaved(!editId,{...entry,materiel:form.materiel||[]});
    };
    try{
      const res=await apiFetch('saveEntry',{entry});
      if(!res.ok)throw Object.assign(new Error(res.error),{refus:true});
      reussir();
    }catch(err){
      // Réponse perdue : on vérifie dans la feuille avant d'annoncer un échec.
      // Une modification (editId) existait déjà : sa présence ne prouve rien.
      if(!err.refus&&!editId&&await verifierEnregistres([entry._id])){reussir();return;}
      showToast('❌ '+err.message+(err.refus?'':' — il a peut-être été enregistré quand même : recliquez sur Enregistrer, cela ne créera pas de doublon.'),false);
    }
    finally{setSaving(false);}
  }

  // Alertes d'une ligne du cycle : ateliers en base et autres lignes du cycle.
  function alertesLigne(row){
    if(!row.date)return [];
    const cand={_id:'ligne-'+row.id,date:row.date,horaire:row.horaire,ampm:row.ampm,conseiller:lotForm.conseiller,co_animateur:lotForm.co_animateur,orienteur:lotForm.orienteur,public:lotForm.public};
    const autres=lotRows.filter(r=>r.id!==row.id&&r.date).map(r=>({_id:'ligne-'+r.id,date:r.date,horaire:r.horaire,ampm:r.ampm,conseiller:lotForm.conseiller,co_animateur:lotForm.co_animateur,thematique:'autre ligne du cycle',statut:'Planifié'}));
    return alertesSaisie([...(entries||[]),...autres],cand,row.creneau?{date:row.date,demi:row.creneau}:null);
  }
  // ── submit mode lot ──
  async function handleSubmitLot(){
    const rowsFilled=lotRows.filter(ligneRemplie);
    if(rowsFilled.length===0){setFormError('Ajoutez au moins une date dans le tableau.');showToast('⚠️ Ajoutez au moins une date dans le tableau.',false);return;}
    if(rowsFilled.length<lotRows.length)setLotRows(rowsFilled);
    if(!validateLot(rowsFilled)){showToast('⚠️ Champs obligatoires manquants',false);return;}
    const alertesLot=rowsFilled.flatMap(r=>alertesLigne(r).map(t=>fmtDate(r.date)+' — '+t));
    if(alertesLot.length&&!window.confirm(alertesLot.slice(0,8).join('\n')+(alertesLot.length>8?'\n…':'')+'\n\nEnregistrer quand même ?'))return;
    setSaving(true);
    try{
      const entries=rowsFilled.map(row=>({_id:idsLotRef.current[row.id]||(idsLotRef.current[row.id]=row.olkId||genId()),_n:'',statut:'Planifié',date:row.date,horaire:row.horaire,ampm:ampmDepuisHoraire(row.horaire)||row.ampm,duree:parseInt(row.duree)||DUREE_DEFAUT,thematique:row.thematique,orienteur:lotForm.orienteur,commune:lotForm.commune,lieu:lotForm.lieu,conseiller:lotForm.conseiller,co_animateur:lotForm.co_animateur,structure_partenaire:lotForm.structure_partenaire||''||'',public:lotForm.public,ouvert_a_tous:lotForm.ouvert_a_tous,materiel:(lotForm.materiel||[]).join('|'),residence:lotForm.residence,remarques:lotForm.remarques,inscrits:row.inscrits===''?'':parseInt(row.inscrits)||0,presents:row.presents===''?'':parseInt(row.presents)||0,nb_ordinateurs:lotForm.nb_ordinateurs===''?'':parseInt(lotForm.nb_ordinateurs)||0,date_prelevement_materiel:row.date_prelevement_materiel||'',date_retour_materiel:row.date_retour_materiel||''}));
      // Même conversion materiel string→tableau que le mode unique.
      const appliquer=liste=>{
        liste.forEach(entry=>{const loc={...entry,materiel:lotForm.materiel||[]};if(onNewEntry)onNewEntry(loc);entreeSauvegardee(loc);});
        const ids=liste.map(e=>e._id);
        window._pendingHighlight=ids;
        document.dispatchEvent(new CustomEvent('ateliers:highlight',{detail:{ids}}));
      };
      const reussir=(verifie)=>{appliquer(entries);showToast(`✅ ${entries.length} atelier(s) créé(s)`+(verifie?' — confirmé après vérification':''));proposerICS(entries);nettoyerSaisie();onSaved(true);};
      let res;
      try{ res=await apiFetch('saveMany',{entries}); }
      catch(err){
        // Réponse perdue : on vérifie en base avant d'annoncer un échec.
        if(await verifierEnregistres(entries.map(e=>e._id))){reussir(true);return;}
        throw err;
      }
      if(res.ok){reussir();return;}
      // L'API n'est pas transactionnelle (api/lib/ecriture.php, action_save_many) :
      // un refus peut ne toucher qu'une partie des dates, listées dans
      // « Erreurs batch: [{idx,error}] ». Les dates écrites s'affichent, celles
      // en échec restent dans le tableau pour être corrigées (repris de NextStep,
      // qui vidait le tableau, 26/09/2026).
      let echecs=null;
      try{const m=/Erreurs batch: (.+)/.exec(res.error||'');if(m)echecs=JSON.parse(m[1]).map(e=>e.idx);}catch(_){}
      if(!echecs||!echecs.length) throw Object.assign(new Error(res.error||'Erreur serveur'),{refus:true});
      const ecrites=entries.filter((_,i)=>!echecs.includes(i));
      if(ecrites.length) appliquer(ecrites);
      setLotRows(rowsFilled.filter((_,i)=>echecs.includes(i)));
      const dates=echecs.map(i=>fmtDate(entries[i]&&entries[i].date)||('#'+(i+1))).join(', ');
      setFormError(`${ecrites.length}/${entries.length} atelier(s) créé(s). Échec sur : ${dates} — ces dates restent dans le tableau.`);
      showToast(`⚠️ ${ecrites.length}/${entries.length} créé(s) — échec sur ${dates}`,false);
    }catch(err){showToast('❌ '+err.message+(err.refus?'':' — les dates ont peut-être été enregistrées quand même : recliquez sur Enregistrer, cela ne créera pas de doublon.'),false);}
    finally{setSaving(false);}
  }

  // ── champs communs (utilisés en mode unique ET en mode lot) ──
  const canToggle=!editId&&!isDup;

  // ── Couleur d'accent ─────────────────────────────────────
  const ac=accentColor||'#1e3a8a';
  const acLight=ac+'22';
  const acVars={'--ac':ac,'--ac-light':acLight};

  // ── Labels ───────────────────────────────────────────────
  const Lbl=({t,err})=>CE('span',{style:{fontSize:11,fontWeight:700,letterSpacing:'.08em',textTransform:'uppercase',color:err?'#e53e3e':ac,display:'block',marginBottom:6}},t);
  const LblG=({t})=>CE('span',{style:{fontSize:11,fontWeight:700,letterSpacing:'.08em',textTransform:'uppercase',color:'#94a3b8',display:'block',marginBottom:6}},t);

  // ── Style inputs ─────────────────────────────────────────
  const iStyle=(err)=>({width:'100%',padding:'11px 14px',border:`2px solid ${err?'#e53e3e':'#e2e8f0'}`,borderRadius:10,fontSize:14,color:'#1a202c',background:err?'#fff5f5':'#f8fafc',outline:'none',boxSizing:'border-box'});
  const sStyle=(err)=>({...iStyle(err),cursor:'pointer',appearance:'auto'});
  const nStyle=()=>({...iStyle(false),fontSize:18,fontWeight:700,textAlign:'center'});
  const taStyle=(err)=>({...iStyle(err),minHeight:84,resize:'vertical'});
  const secStyle={background:'#fff',borderRadius:14,padding:16,marginBottom:12,boxShadow:'0 1px 4px rgba(0,0,0,.07)',borderTop:`3px solid ${ac}`};

  // ── Statut pills ─────────────────────────────────────────
  const SDOTS={'Planifié':'#3b82f6','Réalisé':'#22c55e','Annulé':'#ef4444','Reporté':'#f59e0b','Non réalisé':'#94a3b8'};
  const statutPills=CE('div',{className:'neon-bloc',style:secStyle},
    Lbl({t:'Statut *',err:!!errors.statut}),
    errors.statut&&CE('span',{style:{color:'#e53e3e',fontSize:11,fontWeight:600,display:'block',marginBottom:6}},errors.statut),
    CE('div',{style:{display:'flex',flexWrap:'wrap',gap:8}},
      statuts.map(s=>{
        const active=form.statut===s;
        return CE('button',{key:s,type:'button',
          style:{padding:'8px 16px',borderRadius:20,border:`2px solid ${active?ac:'#e2e8f0'}`,background:active?ac:'#fff',color:active?'#fff':'#718096',fontSize:13,fontWeight:600,cursor:'pointer',display:'flex',alignItems:'center',gap:6,transition:'all .18s'},
          onClick:()=>set('statut',s)},
          CE('span',{style:{width:7,height:7,borderRadius:'50%',background:active?'rgba(255,255,255,.7)':SDOTS[s]||'#94a3b8',display:'inline-block'}}),s);
      })
    )
  );

  // ── Champs communs (One Shot + Cycle) ─────────────────────
  // datesConflit : date(s) concernée(s) par ce formulaire (une seule en mode
  // unique, une par ligne en mode cycle) — sert uniquement à l'alerte
  // Classe mobile ci-dessous, purement informative (jamais bloquante).
  const champsCommuns=(frm,setFn,errs,entries_,datesConflit)=>{
    const matMobileActif=matIncludes(frm.materiel,'Classe mobile');
    // Plus d'alerte « Classe mobile déjà réservée » (05/10/2026, décision de
    // l'utilisateur) : seul le stock d'ordinateurs compte, signalé dans le
    // volet et dans Gestion ordi.
    const conflitsMat=[];
    return CE('div',null,
    CE('div',{className:'sf-ligne-2',style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}},
      CE('div',null,
        Lbl({t:'Orienteur *',err:!!errs.orienteur}),
        CE(ComboOrienteur,{value:frm.orienteur,onChange:v=>setFn('orienteur',v),entries:entries_,hasError:!!errs.orienteur}),
        errs.orienteur&&CE('span',{style:{color:'#e53e3e',fontSize:11,fontWeight:600}},errs.orienteur)),
      CE('div',null,
        Lbl({t:'Commune *',err:!!errs.commune}),
        CE(ComboCommune,{value:frm.commune,onChange:v=>setFn('commune',v),hasError:!!errs.commune}),
        errs.commune&&CE('span',{style:{color:'#e53e3e',fontSize:11,fontWeight:600}},errs.commune))
    ),
    CE('div',{style:{marginTop:12}},
      Lbl({t:'Lieu de l\'atelier *',err:!!errs.lieu}),
      CE('input',{type:'text',style:iStyle(errs.lieu),value:frm.lieu,placeholder:'Salle, médiathèque, établissement…',onChange:e=>setFn('lieu',e.target.value)}),
      errs.lieu&&CE('span',{style:{color:'#e53e3e',fontSize:11,fontWeight:600}},errs.lieu)
    ),
    CE('div',{className:'sf-ligne-3',style:{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:12,marginTop:12}},
      CE('div',null,
        Lbl({t:'Conseiller *',err:!!errs.conseiller}),
        CE('select',{style:sStyle(errs.conseiller),value:frm.conseiller,onChange:e=>setFn('conseiller',e.target.value)},
          CE('option',{value:'',disabled:true},'— Choisir —'),
          conseillers.map(c=>CE('option',{key:c,value:c},c))),
        errs.conseiller&&CE('span',{style:{color:'#e53e3e',fontSize:11,fontWeight:600}},errs.conseiller)),
      CE('div',null,
        LblG({t:'Co-animateur'}),
        // Un seul co-animateur : un conseiller OU une structure partenaire (AG-069) ; choisir l'un efface l'autre.
        // Les structures sont préfixées « § » pour ne jamais se confondre avec un nom de conseiller.
        CE('select',{style:sStyle(false),value:frm.structure_partenaire?'§'+frm.structure_partenaire:(frm.co_animateur||''),onChange:e=>{const v=e.target.value;if(v.charAt(0)==='§'){setFn('co_animateur','');setFn('structure_partenaire',v.slice(1));}else{setFn('co_animateur',v);setFn('structure_partenaire','');}}},
          CE('option',{value:''},'— Aucun —'),
          conseillers.filter(c=>c!==frm.conseiller).map(c=>CE('option',{key:c,value:c},c)),
          (structures.length>0||frm.structure_partenaire)&&CE('optgroup',{label:'Structures partenaires'},
            [...structures,...(frm.structure_partenaire&&!structures.includes(frm.structure_partenaire)?[frm.structure_partenaire]:[])].map(c=>CE('option',{key:'§'+c,value:'§'+c},c))))),
      CE('div',null,
        Lbl({t:'Type de public *',err:!!errs.public}),
        CE('select',{style:sStyle(errs.public),value:frm.public,onChange:e=>setFn('public',e.target.value)},
          CE('option',{value:'',disabled:true},'— Choisir —'),
          publics.map(p=>CE('option',{key:p,value:p},p))),
        errs.public&&CE('span',{style:{color:'#e53e3e',fontSize:11,fontWeight:600}},errs.public),
        // Ouvert à tous (AG-047), sous le type de public (demande du 04/11/2026) :
        // Oui / Non obligatoire, sans présélection ; un seul choix pour un cycle.
        CE('div',{style:{marginTop:10}},
          Lbl({t:'Ouvert à tous *',err:!!errs.ouvert_a_tous}),
          CE('div',{role:'radiogroup','aria-label':'Ouvert à tous',style:{display:'flex',gap:8}},
            OUVERT_A_TOUS_CHOIX.map(v=>{const chk=frm.ouvert_a_tous===v;
              return CE('button',{key:v,type:'button',role:'radio','aria-checked':chk,onClick:()=>setFn('ouvert_a_tous',v),style:{padding:'7px 18px',border:`2px solid ${chk?ac:(errs.ouvert_a_tous?'#e53e3e':'#e2e8f0')}`,borderRadius:20,cursor:'pointer',fontSize:12,fontWeight:700,color:chk?ac:'#718096',background:chk?acLight:'#fff'}},v);})),
          errs.ouvert_a_tous&&CE('span',{style:{color:'#e53e3e',fontSize:11,fontWeight:600}},errs.ouvert_a_tous))),
      CE('div',null,
        LblG({t:'Résidence'}),
        CE('input',{type:'text',style:iStyle(false),value:frm.residence,placeholder:'Commune d\'origine',onChange:e=>setFn('residence',e.target.value)}))
    ),
    CE('div',{style:{marginTop:12}},
      LblG({t:'Matériel utilisé'}),
      CE('div',{style:{display:'flex',flexWrap:'wrap',gap:8}},
        filterMaterielsVisibles(materiels,MATERIELS_CACHES,frm.materiel).map(m=>{
          const chk=matIncludes(frm.materiel,m);
          return CE('label',{key:m,style:{display:'flex',alignItems:'center',gap:6,padding:'7px 12px',border:`2px solid ${chk?ac:'#e2e8f0'}`,borderRadius:20,cursor:'pointer',fontSize:12,fontWeight:600,color:chk?ac:'#718096',background:chk?acLight:'#fff',transition:'all .15s',userSelect:'none'},onClick:e=>{e.preventDefault();(modeLot?toggleLotMat:toggleMat)(m);}},
            CE('input',{type:'checkbox',checked:chk,style:{display:'none'},onChange:()=>{}}),m);
        })
      ),
      // Alerte purement informative (jamais bloquante) : Classe mobile est un
      // matériel physique unique, ne peut pas être à deux endroits le même
      // jour. Les Annulés et le conseiller lui-même sont exclus du calcul.
      conflitsMat.length>0&&CE('div',{style:{marginTop:8,display:'flex',flexDirection:'column',gap:4,background:'#fff7ed',border:'1px solid #fed7aa',borderRadius:8,padding:'8px 12px'}},
        conflitsMat.map(g=>CE('div',{key:g.date,style:{fontSize:12,color:'#9a3412',display:'flex',alignItems:'flex-start',gap:6}},
          CE('span',null,'⚠️'),
          CE('span',null,fmtDate(g.date)+' — Classe mobile déjà réservée par '+g.autres.map(e=>e.conseiller).join(', ')+' ce jour-là. Pour info, rien ne vous empêche d\'enregistrer.')
        ))
      )
    ),
    // Nombre d'ordinateurs prêtés + dates de prélèvement/retour : uniquement
    // pertinent si Classe mobile est cochée (les 10 ordinateurs du stock à
    // prêter aux participants, distincts du matériel "Ordinateur" du
    // conseiller lui-même). Le prélèvement peut précéder la date de
    // l'atelier (ex. retrait le mardi pour un atelier le vendredi) — sert
    // au calcul de findOrdinateursConflicts (periodePretMateriel).
    matMobileActif&&CE('div',{style:{marginTop:12,display:'grid',gridTemplateColumns:modeLot?'1fr':'1fr 1fr 1fr',gap:12}},
      CE('div',null,
        Lbl({t:'Ordinateurs prêtés *',err:!!errs.nb_ordinateurs}),
        CE('input',{type:'number',min:0,max:10,style:iStyle(errs.nb_ordinateurs),value:frm.nb_ordinateurs,placeholder:'Ex : 4',onChange:e=>setFn('nb_ordinateurs',e.target.value)}),
        errs.nb_ordinateurs&&CE('span',{style:{color:'#e53e3e',fontSize:11,fontWeight:600}},errs.nb_ordinateurs)),
      // En mode cycle, les dates de prélèvement/retour se saisissent par
      // séance (tableau ci-dessous) — une seule date partagée pour tout le
      // cycle n'aurait pas de sens (séances étalées sur plusieurs semaines).
      !modeLot&&CE('div',null,
        LblG({t:'Date de prélèvement ordi'}),
        CE('input',{type:'date',style:iStyle(false),value:frm.date_prelevement_materiel||'',onChange:e=>setFn('date_prelevement_materiel',e.target.value)})),
      !modeLot&&CE('div',null,
        LblG({t:'Date de retour ordi'}),
        CE('input',{type:'date',style:iStyle(false),value:frm.date_retour_materiel||'',onChange:e=>setFn('date_retour_materiel',e.target.value)}))
    ),
    modeLot&&matMobileActif&&CE('div',{style:{marginTop:4,fontSize:11,color:'#94a3b8'}},'Les dates de prélèvement/retour se saisissent par séance dans le tableau ci-dessous.'),
    CE('div',{style:{marginTop:12}},
      LblG({t:'Remarques'}),
      CE('input',{type:'text',style:iStyle(false),value:frm.remarques,placeholder:'Notes libres',onChange:e=>setFn('remarques',e.target.value)})),
    // Fiche bilan dès la saisie d'un atelier « Réalisé » (27/10/2026), comme dans le volet.
    !modeLot&&frm.statut==='Réalisé'&&CE('div',{id:'fiche-bilan-saisie',style:{marginTop:12}},
      CE(FicheBilan,{valeur:frm.fiche_bilan||{},onChange:v=>setFn('fiche_bilan',v)}))
  );};

  return CE('div',{'data-saisie':'1',style:{padding:'4px 0'}},
    CE('p',{style:{fontSize:12,lineHeight:1.5,color:'var(--text-2,#475569)',margin:'0 0 12px'}},'Votre saisie est conservée pendant les changements d’onglet de l’application. Elle est effacée à la déconnexion, à la fermeture ou au rechargement de cette page.'),
    // Badge conseiller coloré
    // Seulement en modification ou duplication : en saisie, le bouton de
    // bascule juste dessous dit déjà le mode (lot 1 UX, 01/10/2026).
    accentColor&&(editId||isDup)&&CE('div',{style:{display:'inline-flex',alignItems:'center',gap:8,padding:'6px 14px',borderRadius:20,fontSize:12,fontWeight:700,color:'#fff',background:ac,marginBottom:14}},
      editId?'✏️ Modifier':'📋 Duplication'
    ),
    demandeNouveau&&editId&&CE('div',{className:'confirm-overlay',onClick:()=>setDemandeNouveau(false)},
      CE('div',{className:'confirm-card',role:'dialog','aria-modal':'true','aria-labelledby':'titre-fiche-en-cours',onClick:e=>e.stopPropagation()},
        CE('h3',{id:'titre-fiche-en-cours'},'✏️ Fiche en cours de modification'),
        CE('p',null,modifiee?'Continuer, ou abandonner ? Les changements non enregistrés seront perdus.':'Continuer, ou abandonner pour saisir un nouvel atelier ?'),
        CE('div',{className:'confirm-actions'},
          CE('button',{type:'button',className:'btn btn-secondary',onClick:()=>{setDemandeNouveau(false);nettoyerSaisie();}},'Abandonner'),
          CE('button',{type:'button',className:'btn btn-primary',autoFocus:true,onClick:()=>setDemandeNouveau(false)},'Continuer')
        )
      )
    ),

    // Toggle One Shot / Cycle
    canToggle&&CE('div',{style:{display:'flex',gap:0,border:'1.5px solid #e2e8f0',borderRadius:8,overflow:'hidden',marginBottom:16,width:'fit-content'}},
      CE('button',{style:{padding:'8px 20px',background:!modeLot?ac:'#fff',border:'none',cursor:'pointer',fontSize:13,fontWeight:700,color:!modeLot?'#fff':'#718096',transition:'all .15s'},onClick:()=>changerMode(false)},'⚡ Saisie One Shot'),
      CE('button',{style:{padding:'8px 20px',background:modeLot?ac:'#fff',border:'none',cursor:'pointer',fontSize:13,fontWeight:700,color:modeLot?'#fff':'#718096',transition:'all .15s'},onClick:()=>changerMode(true)},'🔄 Saisie par cycle')
    ),

    isDup&&CE('div',{className:'dup-badge'},'📋 Duplication — vérifiez et complétez avant d\'enregistrer'),

    // ══════════════════════════════
    // MODE ONE SHOT
    // ══════════════════════════════
    !modeLot&&CE('div',null,
      // Statut pills
      statutPills,
      // Date / Horaire / Durée (AM/PM calculé d'après l'horaire, AG-018)
      CE('div',{className:'neon-bloc',style:secStyle},
        CE('div',{className:'sf-ligne-date',style:{display:'grid',gridTemplateColumns:'1fr 1fr 100px',gap:12}},
          CE('div',null,
            Lbl({t:'Date *',err:!!errors.date}),
            CE('input',{type:'date',style:iStyle(errors.date),value:form.date,onChange:e=>set('date',e.target.value)}),
            form.date&&CE('div',{style:{fontSize:12,fontWeight:600,marginTop:4,color:/férié/.test(jourDeLaDate(form.date))?'#b91c1c':'var(--text-3,#64748b)'}},jourDeLaDate(form.date)),
            errors.date&&CE('span',{style:{color:'#e53e3e',fontSize:11,fontWeight:600}},errors.date)),
          CE('div',null,
            // Demi-journée touchée dans le Calendrier ou Disponibilités (13/10/2026) :
            // rappelée à côté du libellé, comme dans la saisie par cycle.
            Lbl({t:'Horaire *'+(creneauUnique&&form.date===creneauUnique.date?(creneauUnique.demi==='AM'?' (matin)':' (après-midi)'):''),err:!!errors.horaire}),
            CE('input',{type:'time',style:iStyle(errors.horaire),value:form.horaire,onChange:e=>set('horaire',e.target.value)}),
            CE(BlocAlertes,{liste:alertesSaisie(entries,{...form,_id:form._id||editId||''},creneauUnique)}),
            errors.horaire&&CE('span',{style:{color:'#e53e3e',fontSize:11,fontWeight:600}},errors.horaire)),
          // Durée (AG-017, 03/10/2026) : par demi-heure, 1 h 30 par défaut.
          CE('div',null,
            Lbl({t:'Durée *',err:!!errors.duree}),
            CE('select',{style:sStyle(errors.duree),value:form.duree,onChange:e=>set('duree',parseInt(e.target.value))},
              DUREES_ATELIER.map(d=>CE('option',{key:d,value:d},fmtDuree(d)))))
        )
      ),
      // Champs communs
      CE('div',{className:'neon-bloc',style:secStyle},champsCommuns(form,set,errors,entries,[form.date])),
      // Thématique
      CE('div',{className:'neon-bloc',style:secStyle},
        Lbl({t:'Thématique *',err:!!errors.thematique}),
        CE(ComboThematique,{value:form.thematique,onChange:v=>set('thematique',v),entries:entries,hasError:!!errors.thematique}),
        errors.thematique&&CE('span',{style:{color:'#e53e3e',fontSize:11,fontWeight:600}},errors.thematique)
      ),
      // Inscrits / Présents
      CE('div',{className:'neon-bloc',style:secStyle},
        CE('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}},
          CE('div',null,
            Lbl({t:'Inscrits *',err:!!errors.inscrits}),
            CE('input',{type:'number',min:0,style:{...nStyle(),border:`2px solid ${errors.inscrits?'#e53e3e':'#e2e8f0'}`},value:form.inscrits,placeholder:'0',onChange:e=>set('inscrits',e.target.value)}),
            errors.inscrits&&CE('span',{style:{color:'#e53e3e',fontSize:11,fontWeight:600}},errors.inscrits)),
          CE('div',null,
            LblG({t:'Présents'}),
            CE('input',{type:'number',min:0,style:nStyle(),value:form.presents,placeholder:'0',onChange:e=>set('presents',e.target.value)}))
        )
      ),
      // Boutons
      formError&&CE('div',{style:{background:'#fff5f5',border:'2px solid #fc8181',borderRadius:10,padding:'10px 14px',marginBottom:10,color:'#c53030',fontSize:13,fontWeight:600,display:'flex',alignItems:'center',gap:8}},
        CE('span',{style:{fontSize:16}},'⚠️'),formError),
      CE('div',{style:{display:'flex',gap:12,marginTop:4}},
        CE('button',{style:{padding:'13px 28px',border:'none',borderRadius:12,cursor:saving?'not-allowed':'pointer',fontSize:14,fontWeight:700,color:'#fff',background:saving?'#94a3b8':ac,opacity:saving?.7:1,display:'flex',alignItems:'center',gap:8},onClick:handleSubmit,disabled:saving},
          saving?CE('span',null,CE('span',{className:'spinner'}),'Enregistrement…'):(editId?'💾 Modifier l\'atelier':'💾 Enregistrer l\'atelier')),
        CE('button',{style:{padding:'13px 24px',border:'2px solid #e2e8f0',borderRadius:12,cursor:'pointer',fontSize:14,fontWeight:600,color:'#718096',background:'#fff'},onClick:reinitialiserSaisie},isDup||editId?'✖ Annuler':'✖ Réinitialiser')
      )
    ),

    // ══════════════════════════════
    // MODE CYCLE — même design
    // ══════════════════════════════
    modeLot&&CE('div',null,
      CE('div',{style:{...secStyle,background:acLight,borderTop:`3px solid ${ac}`,display:'flex',alignItems:'center',gap:8,fontSize:13,fontWeight:700,color:ac}},
        '🔄 ',lotRows.length,' atelier(s) à créer — tous "Planifié"'
      ),
      // Champs communs
      CE('div',{className:'neon-bloc',style:secStyle},champsCommuns(lotForm,setLot,lotErrors,entries,lotRows.map(r=>r.date))),
      // Tableau des dates
      CE('div',{className:'neon-bloc',style:secStyle},
        CE('div',{style:{fontSize:13,fontWeight:700,color:ac,marginBottom:12}},'📅 Dates du cycle'),
        CE(ImportOutlook,{key:'import-'+revisionSaisie,onPreparation:()=>setPreparatifsCycle(true),entries,ac,acLight,onImporter:importerOutlook,ouvertInit:importOuvert}),
        CE(PeriodiciteCycle,{key:'periodicite-'+revisionSaisie,onPreparation:()=>setPreparatifsCycle(true),entries,ac,acLight,onGenerer:genererLignes}),
        lotRows.map((row)=>{
          const rErr=lotRowErrors[row.id]||{};
          const hasErr=Object.values(rErr).some(v=>v);
          const brd=(err)=>`2px solid ${err?'#e53e3e':'#e2e8f0'}`;
          const bg=(err)=>err?'#fff5f5':'#f8fafc';
          const inp=(type,val,key,err,ph)=>CE('input',{type,value:val,placeholder:ph||'',onChange:e=>setRow(row.id,key,e.target.value),style:{width:'100%',padding:'8px 10px',border:brd(err),borderRadius:8,fontSize:12,background:bg(err),outline:'none',boxSizing:'border-box'}});
          const lbl=(t,err)=>CE('span',{style:{fontSize:10,fontWeight:700,color:err?'#e53e3e':'#718096',textTransform:'uppercase',letterSpacing:'.06em',display:'block',marginBottom:3}},t);
          return CE('div',{key:row.id,style:{borderRadius:10,border:`1.5px solid ${hasErr?'#fc8181':acLight}`,marginBottom:6,background:hasErr?'#fff5f5':acLight,position:'relative'}},
            // Ligne 1 : Date + Horaire + AM/PM + Supprimer
            CE('div',{className:'sf-cycle-date',style:{display:'grid',gridTemplateColumns:'1fr 1fr auto 32px 32px',gap:8,alignItems:'end',padding:'9px 10px 8px'}},
              CE('div',null,lbl('Date *',rErr.date),inp('date',row.date,'date',rErr.date),
                row.date&&CE('div',{style:{fontSize:11,fontWeight:600,marginTop:3,color:/férié/.test(jourDeLaDate(row.date))?'#b91c1c':'#64748b'}},jourDeLaDate(row.date))),
              CE('div',null,lbl('Horaire *'+(row.creneau&&!row.horaire?(row.creneau==='AM'?' (matin)':' (après-midi)'):''),rErr.horaire),CE('div',{style:{display:'flex',gap:4,alignItems:'center'}},
                  CE('div',{style:{flex:1,minWidth:0}},inp('time',row.horaire,'horaire',rErr.horaire)),
                  ...[['AM','☀️','Matin'],['PM','🌙','Après-midi']].map(([dm,ic,t])=>{const on=demiLigne(row)===dm;
                    return CE('button',{key:dm,type:'button',title:t+' : prendre l\'horaire des '+(dm==='AM'?'matins':'après-midis')+' du cycle','aria-label':t,'aria-pressed':on,onClick:()=>setDemiRow(row.id,dm),
                      style:{width:30,height:30,flex:'0 0 30px',padding:0,borderRadius:6,cursor:'pointer',fontSize:14,border:`1.5px solid ${on?ac:'#e2e8f0'}`,background:on?'#fff':'transparent',opacity:on?1:.45}},ic);})),
                CE(BlocAlertes,{liste:alertesLigne(row)})),
              CE('div',null,lbl('Durée *',rErr.duree),
                CE('select',{value:row.duree,onChange:e=>setRow(row.id,'duree',parseInt(e.target.value)),style:{padding:'8px 6px',border:brd(rErr.duree),borderRadius:8,fontSize:12,background:bg(rErr.duree)}},
                  DUREES_ATELIER.map(d=>CE('option',{key:d,value:d},fmtDuree(d))))),
              CE('button',{onClick:()=>dupRow(row.id),title:'Dupliquer cette séance (autre groupe, autre horaire)','aria-label':'Dupliquer cette séance',style:{background:'none',border:`1px solid ${acLight}`,borderRadius:6,color:ac,cursor:'pointer',fontSize:15,height:32,width:32,display:'flex',alignItems:'center',justifyContent:'center',alignSelf:'end'}},'⧉'),
              CE('button',{onClick:()=>removeRow(row.id),disabled:lotRows.length===1,style:{background:'none',border:`1px solid ${acLight}`,borderRadius:6,color:'#9b2c2c',cursor:'pointer',fontSize:15,height:32,width:32,display:'flex',alignItems:'center',justifyContent:'center',alignSelf:'end'}},'×')
            ),
            // Ligne 2 : Thématique pleine largeur
            CE('div',{style:{padding:'0 10px 8px'}},
              lbl('Thématique *',rErr.thematique),
              CE(ComboThematiqueFixed,{value:row.thematique,onChange:v=>setRow(row.id,'thematique',v),entries:entries,hasError:!!rErr.thematique})
            ),
            // Ligne 3 : Inscrits + Présents
            CE('div',{style:{display:'flex',gap:8,padding:'0 10px 9px',borderTop:`1px solid ${acLight}`}},
              CE('div',{style:{flex:1}},
                lbl('Inscrits *',rErr.inscrits),
                CE('input',{type:'number',min:0,value:row.inscrits,placeholder:'—',onChange:e=>setRow(row.id,'inscrits',e.target.value),style:{width:'100%',padding:'7px 10px',border:brd(rErr.inscrits),borderRadius:8,fontSize:13,fontWeight:700,textAlign:'center',background:bg(rErr.inscrits),outline:'none',boxSizing:'border-box'}})
              ),
              CE('div',{style:{flex:1}},
                lbl('Présents',false),
                CE('input',{type:'number',min:0,value:row.presents,placeholder:'—',onChange:e=>setRow(row.id,'presents',e.target.value),style:{width:'100%',padding:'7px 10px',border:brd(false),borderRadius:8,fontSize:13,fontWeight:700,textAlign:'center',background:'#f8fafc',outline:'none',boxSizing:'border-box'}})
              )
            ),
            // Ligne 4 : Dates de prélèvement/retour matériel — uniquement si
            // Classe mobile est cochée (champ commun du cycle), par séance
            // car chaque date de ce tableau emprunte et rend le matériel à
            // son propre rythme (le prélèvement peut précéder la date de
            // cette séance).
            matIncludes(lotForm.materiel,'Classe mobile')&&CE('div',{style:{display:'flex',gap:8,padding:'0 10px 9px',borderTop:`1px solid ${acLight}`}},
              CE('div',{style:{flex:1}},
                lbl('Prélèvement ordi',false),
                inp('date',row.date_prelevement_materiel,'date_prelevement_materiel',false)
              ),
              CE('div',{style:{flex:1}},
                lbl('Retour ordi',false),
                inp('date',row.date_retour_materiel,'date_retour_materiel',false)
              )
            )
          );
        }),
        CE('button',{onClick:addRow,style:{display:'flex',alignItems:'center',justifyContent:'center',gap:6,padding:10,background:'#fff',border:`2px dashed ${ac}`,borderRadius:10,cursor:'pointer',fontSize:13,color:ac,fontWeight:700,width:'100%',marginTop:6}},'＋ Ajouter une date')
      ),
      // Boutons
      formError&&CE('div',{style:{background:'#fff5f5',border:'2px solid #fc8181',borderRadius:10,padding:'10px 14px',marginBottom:10,color:'#c53030',fontSize:13,fontWeight:600,display:'flex',alignItems:'center',gap:8}},
        CE('span',{style:{fontSize:16}},'⚠️'),formError),
      CE('div',{style:{display:'flex',gap:12,marginTop:4}},
        CE('button',{style:{padding:'13px 28px',border:'none',borderRadius:12,cursor:saving?'not-allowed':'pointer',fontSize:14,fontWeight:700,color:'#fff',background:saving?'#94a3b8':ac,opacity:saving?.7:1,display:'flex',alignItems:'center',gap:8},onClick:handleSubmitLot,disabled:saving},
          saving?CE('span',null,CE('span',{className:'spinner'}),'Création…'):`💾 Créer ${lotRows.length} atelier(s)`),
        CE('button',{style:{padding:'13px 24px',border:'2px solid #e2e8f0',borderRadius:12,cursor:'pointer',fontSize:14,fontWeight:600,color:'#718096',background:'#fff'},onClick:reinitialiserSaisie}, '✖ Réinitialiser')
      )
    )
  );
}

// ═══════════════════════════════════════════════════════════
// PANNEAU ATELIER — volet latéral commun (Historique, Calendrier, Agenda)
// Extrait le 26/09/2026 : il existait en deux copies, et l'Agenda en
// demandait une troisième (demande de l'utilisateur).
// ═══════════════════════════════════════════════════════════
// Fiche bilan d'atelier (AG-020, 04/10/2026) : choix uniques en pastilles
// (un second clic désélectionne), choix multiples en cases. Listes :
// BILAN_CHOIX (utils.js), contrôlées aussi par l'API.
// Passage en « Réalisé » avec une fiche bilan vide (demande de l'utilisateur,
// 27/10/2026) : fenêtre avant l'enregistrement, jamais bloquante. « Remplir
// maintenant » revient à la fiche sans rien enregistrer ; « Plus tard »
// enregistre. Le mail de rappel n'est annoncé que s'il partira
// (rappelFichePrevu, utils.js) : interrupteur de l'Admin, adresse, date.
function ficheBilanVide(v){return !v||typeof v!=='object'||!Object.keys(v).length;}
function demanderFicheBilan(e){
  return new Promise(resoudre=>{
    const moi=(window.authToken&&window.authToken.getMoi&&window.authToken.getMoi())||'';
    const prevu=typeof rappelFichePrevu==='function'&&rappelFichePrevu(e,window.__rappelsFiches);
    const suite=prevu
      ?'Si vous la remplissez plus tard, un mail de rappel '+(e.conseiller===moi?'vous sera envoyé':'sera envoyé à '+e.conseiller)+' au prochain rappel du matin (8 h).'
      :'Si vous la remplissez plus tard, elle restera à remplir dans l\'onglet « Reporting » du volet de l\'atelier.';
    const fond=document.createElement('div');
    fond.style.cssText='position:fixed;inset:0;z-index:100000;background:rgba(15,23,42,.45);display:flex;align-items:center;justify-content:center;padding:16px';
    const boite=document.createElement('div');
    boite.setAttribute('role','dialog');boite.setAttribute('aria-modal','true');boite.setAttribute('aria-labelledby','fiche-bilan-titre');
    boite.style.cssText='background:#fff;color:#1e293b;border-radius:14px;max-width:420px;width:100%;padding:20px;box-shadow:0 20px 50px rgba(0,0,0,.25);font:14px/1.5 system-ui,sans-serif';
    const titre=document.createElement('div');titre.id='fiche-bilan-titre';titre.textContent='📝 Fiche bilan à remplir';titre.style.cssText='font-size:17px;font-weight:700;margin-bottom:8px';
    const p1=document.createElement('p');p1.textContent='L\'atelier passe en « Réalisé » et sa fiche bilan est vide.';p1.style.margin='0 0 8px';
    const p2=document.createElement('p');p2.textContent=suite;p2.style.cssText='margin:0 0 16px;color:#475569';
    const boutons=document.createElement('div');boutons.style.cssText='display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end';
    const fin=choix=>{document.removeEventListener('keydown',clavier);fond.remove();resoudre(choix);};
    const clavier=ev=>{if(ev.key==='Escape')fin('remplir');};
    const bouton=(texte,choix,principal)=>{const b=document.createElement('button');b.type='button';b.textContent=texte;
      b.style.cssText='padding:10px 16px;border-radius:8px;font-size:14px;font-weight:700;cursor:pointer;'+(principal?'background:#16a34a;color:#fff;border:1.5px solid #16a34a':'background:#fff;color:#334155;border:1.5px solid #cbd5e1');
      b.addEventListener('click',()=>fin(choix));return b;};
    const remplir=bouton('📝 Remplir maintenant','remplir',true);
    boutons.append(bouton('Plus tard','plustard',false),remplir);
    boite.append(titre,p1,p2,boutons);fond.appendChild(boite);document.body.appendChild(fond);
    document.addEventListener('keydown',clavier);remplir.focus();
  });
}

function FicheBilan({valeur,onChange}){
  const v=valeur||{};
  const LIB={niveau:'Niveau du groupe',objectif:'Objectif atteint',difficultes:'Difficultés',supports:'Supports utilisés',suite:'Suite à donner'};
  const basculer=(cle,x)=>{
    const n={...v};
    onChange(basculerBilan(v,cle,x));
  };
  return CE('div',{style:{border:'1.5px solid #bbf7d0',background:'#f0fdf4',borderRadius:10,padding:'10px 12px',display:'flex',flexDirection:'column',gap:8}},
    CE('div',{style:{fontSize:13,fontWeight:700,color:'#166534'}},'📝 Bilan de l\'atelier'),
    Object.keys(BILAN_CHOIX).map(cle=>CE('div',{key:cle},
      CE('div',{style:{fontSize:11,fontWeight:700,color:'#4b5563',marginBottom:4,textTransform:'uppercase',letterSpacing:'.04em'}},LIB[cle]+(BILAN_MULTIPLES.includes(cle)?' (plusieurs choix)':'')),
      CE('div',{style:{display:'flex',flexWrap:'wrap',gap:5}},BILAN_CHOIX[cle].map(x=>{
        const actif=BILAN_MULTIPLES.includes(cle)?(v[cle]||[]).includes(x):v[cle]===x;
        return CE('button',{key:x,type:'button',onClick:()=>basculer(cle,x),'aria-pressed':actif,style:{padding:'5px 10px',borderRadius:16,fontSize:12,cursor:'pointer',
          border:'1.5px solid '+(actif?'#16a34a':'#d1d5db'),background:actif?'#16a34a':'#fff',color:actif?'#fff':'#374151',fontWeight:actif?700:500}},(BILAN_MULTIPLES.includes(cle)?(actif?'☑ ':'☐ '):'')+x);})),
      // « Autre » coché : précision libre (04/10/2026).
      cle==='difficultes'&&(v.difficultes||[]).includes('Autre')&&CE('input',{type:'text',maxLength:200,value:v.difficultes_autre||'',placeholder:'Précisez la difficulté…',
        onChange:e=>onChange({...v,difficultes_autre:e.target.value}),style:{marginTop:6,width:'100%',boxSizing:'border-box',padding:'7px 9px',border:'1.5px solid #d1d5db',borderRadius:8,fontSize:13}}))));
}

// Les mails de rappel désignent un atelier et un volet. Le fragment ne passe pas à l'API.
function lireLienRappel(){
  const fragment=location.hash;
  const params=new URLSearchParams(fragment.slice(1));
  if(!params.has('atelier'))return null;
  const id=params.get('atelier');
  const annee=params.get('annee');
  const volet=params.get('volet');
  const idValide=id&&Array.from(id).length<=64&&!/[\x00-\x1f\x7f]/.test(id);
  if(!idValide||!/^[1-9]\d{3}$/.test(annee)||!['detail','reporting'].includes(volet)){
    return {fragment};
  }
  return {fragment,id,annee,volet};
}

// ── Suivi des collègues (AG-076, 05/12/2026) ─────────────────────────────────────────────────────────────
// Les fiches vivent AU SERVEUR (tables `collegues` et `collegues_passages`, visibles et modifiables par tout conseiller,
// conservées 12 mois). Le navigateur garde une copie (affichage immédiat, lecture hors ligne) : toute écriture s'applique
// d'abord à la copie, puis part au serveur sous forme d'opérations rejouables (id fourni par le client). Une file persistante
// rejoue ce qui n'a pas pu partir ; le serveur répond par l'état complet, qui devient la référence.
const SUIVI_CLE_LOCALE='suivi_collegues_proto_v1';   // clé SANS compte : la copie du prototype (et des premières versions serveur), reprise une seule fois puis retirée
const SUIVI_CLE_FILE='suivi_collegues_file_v1', SUIVI_CLE_REPRISE='suivi_collegues_repris_v1';
// Copie et file propres à chaque compte (05/12/2026, Codex AG-076) : deux conseillers sur un même appareil ne voient pas la copie
// de l'autre et n'envoient pas ses opérations en attente. Identité = personne connectée (gs_moi), sans casse ni espaces de bord.
function suiviMoi(){let m='';try{m=String((window.authToken&&window.authToken.getMoi&&window.authToken.getMoi())||'').trim().toLowerCase();}catch(_){}return m;}
function suiviCle(base,m){return base+':'+(m===undefined?suiviMoi():m);}
// Contacts d'une fiche (téléphone, mail, adresse) : stockés SUR CET APPAREIL seulement, par compte, jamais envoyés au serveur
// (AG-077, option A : ils servent à ouvrir la fiche dans GDIN). Alignés sur la conservation : une fiche disparue du serveur et de la Corbeille perd ses contacts.
const SUIVI_CLE_CONTACTS='suivi_contacts_v1';
function suiviContacts(m){try{const v=JSON.parse(localStorage.getItem(suiviCle(SUIVI_CLE_CONTACTS,m))||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{};}catch(_){return{};}}
function suiviContactsEcrire(c,m){try{localStorage.setItem(suiviCle(SUIVI_CLE_CONTACTS,m),JSON.stringify(c));return true;}catch(_){return false;}}
function suiviContactPoser(id,k,m){const c=suiviContacts(m);if(k&&(k.telephone||k.mail||k.adresse))c[id]={telephone:(k.telephone||'').trim(),mail:(k.mail||'').trim(),adresse:(k.adresse||'').trim()};else delete c[id];return suiviContactsEcrire(c,m);}
function suiviContactsAligner(srv,m){try{const c=suiviContacts(m),gardes=new Set((srv.fiches||[]).map(f=>f.id).concat((srv.corbeille||[]).map(f=>f.id)));let change=false;Object.keys(c).forEach(id=>{if(!gardes.has(id)){delete c[id];change=true;}});if(change)suiviContactsEcrire(c,m);}catch(_){}}
const SUIVI_CHAMPS_IDENTITE=[['nom','Nom'],['prenom','Prénom'],['naissance','Date de naissance (facultatif)'],['fonction','Fonction'],['service','Service'],['site','Site']];
const SUIVI_CHAMPS_CONTACT=[['telephone','Téléphone (facultatif)'],['mail','Mail (facultatif)'],['adresse','Adresse (facultatif)']];
function suiviChampFiche(k,l,valeur,onChange,suffixe,champ,lib){
  return CE('label',{key:k,style:lib},l,CE('input',{style:champ,value:valeur||'',type:k==='naissance'?'date':k==='telephone'?'tel':k==='mail'?'email':'text',min:k==='naissance'?'1940-01-01':undefined,max:k==='naissance'?new Date().toISOString().slice(0,10):undefined,maxLength:k==='telephone'?20:k==='mail'?120:k==='adresse'?200:undefined,list:['fonction','service','site'].includes(k)?'suivi-'+k:undefined,autoComplete:'off','aria-label':l.replace(' (facultatif)','')+' '+suffixe,onChange:e=>onChange(k,e.target.value)}));
}
const SUIVI_NOTE_CONTACTS='Téléphone, mail et adresse sont enregistrés uniquement dans le local storage de ce navigateur : jamais envoyés au serveur, invisibles des autres conseillers, perdus si tu vides les données du site ou changes d\'appareil.';
function suiviLire(m){try{const v=JSON.parse(localStorage.getItem(suiviCle(SUIVI_CLE_LOCALE,m))||'null')||{};return{fiches:Array.isArray(v.fiches)?v.fiches:[],rattachements:Array.isArray(v.rattachements)?v.rattachements:[],corbeille:Array.isArray(v.corbeille)?v.corbeille:[]};}catch(_){return{fiches:[],rattachements:[],corbeille:[]};}}
function suiviFile(m){try{const v=JSON.parse(localStorage.getItem(suiviCle(SUIVI_CLE_FILE,m))||'[]');return Array.isArray(v)?v:[];}catch(_){return[];}}
function suiviEcrireCopie(d,m){try{localStorage.setItem(suiviCle(SUIVI_CLE_LOCALE,m),JSON.stringify(d));return true;}catch(_){return false;}}
let suiviEnCours=null;
function suiviEcrireFile(f,m){try{localStorage.setItem(suiviCle(SUIVI_CLE_FILE,m),JSON.stringify(f));return true;}catch(_){return false;}}
// Envoie la file au serveur, par paquets ; s'arrête au premier échec (réessayé au prochain chargement ou à la prochaine écriture).
// Chaque opération porte un identifiant (k) : une opération acquittée est retirée de la file COURANTE par son identifiant, pas par sa
// position, et un verrou entre onglets (Web Locks) empêche deux onglets d'envoyer la même opération (Codex, AG-076, 05/12/2026).
function suiviVider(){
  const m=suiviMoi();   // identité figée pour tout l'envoi : un changement de compte en cours de route ne déplace ni lecture ni écriture (Codex, AG-076)
  if(suiviEnCours&&suiviEnCours.m===m)return suiviEnCours.p;
  const envoyer=async()=>{
    try{
      while(suiviFile(m).length){
        const lot=suiviFile(m).slice(0,200),cles=new Set(lot.map(o=>o.k));
        const r=await window.apiFetch('ecrireCollegues',{ops:lot});
        if(!(r&&r.ok))throw new Error((r&&r.error)||'Enregistrement impossible');
        const actif=suiviMoi()===m;   // session fermée ou changée pendant l'envoi : la réponse ne recrée ni copie ni file (Codex, AG-077)
        const reste=suiviFile(m).filter(o=>!cles.has(o.k));
        suiviEcrireFile(reste,m);   // l'opération acquittée sort toujours de la file (sinon la boucle ne s'arrête pas)
        if(r.refus&&r.refus.length&&typeof showToast==='function')showToast('⚠️ Refusé par le serveur : '+r.refus[0].raison,false);
        if(actif&&!suiviFile(m).length&&Array.isArray(r.fiches))suiviEcrireCopie({fiches:r.fiches,rattachements:r.rattachements||[],corbeille:r.corbeille||[]},m);
      }
      return true;
    }catch(e){if(typeof showToast==='function')showToast('⚠️ Collègues : enregistrement serveur différé ('+(e&&e.message||'réseau')+'), nouvel essai au prochain chargement',false);return false;}
  };
  const p=(typeof navigator!=='undefined'&&navigator.locks&&navigator.locks.request)?navigator.locks.request('suivi-collegues-envoi',envoyer):envoyer();
  const cur={m,p};suiviEnCours=cur;
  const fin=()=>{if(suiviEnCours===cur)suiviEnCours=null;};p.then(fin,fin);
  return p;
}
// Écriture : copie locale immédiate + opérations en file vers le serveur.
function suiviEcrire(d){
  const ops=suiviDiff(suiviLire(),d);
  if(!suiviEcrireCopie(d))return false;
  if(ops.length){const marque=ops.map(o=>({...o,k:'o'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)}));if(!suiviEcrireFile(suiviFile().concat(marque)))return false;suiviVider().then(()=>{try{window.dispatchEvent(new Event('suivi:maj'));}catch(_){}});}
  return true;
}
// Ancienne copie et ancienne file (clés sans compte) : LUES sans rien retirer. Elles ne sont retirées qu'après une lecture serveur réussie
// et la mise en file des ajouts à reprendre (première ouverture hors réseau : rien n'est perdu). Les opérations de l'ancienne file ne sont
// reprises qu'en AJOUTS (jamais une modification ou suppression attribuée à un autre compte).
function suiviAncien(){
  try{
    const copie=JSON.parse(localStorage.getItem(SUIVI_CLE_LOCALE)||'null');
    const file=JSON.parse(localStorage.getItem(SUIVI_CLE_FILE)||'[]');
    const f=Array.isArray(file)?file:[];
    if(!copie&&!f.length)return null;
    return{copie:copie&&Array.isArray(copie.fiches)?{fiches:copie.fiches,rattachements:Array.isArray(copie.rattachements)?copie.rattachements:[]}:null,file:f};
  }catch(_){return null;}
}
function suiviCleKeyAjout(srv){return o=>(o.op==='fiche'&&!srv.fiches.some(f=>f.id===o.fiche.id))||(o.op==='rattachement'&&!srv.rattachements.some(r=>r.id===o.r.id));}
// Chargement : rejoue la file, lit l'état du serveur, reprend UNE fois l'ancienne copie du navigateur (ajouts seulement).
async function suiviCharger(){
  const m=suiviMoi();
  try{
    await suiviVider();
    if(suiviMoi()!==m)return null;
    if(suiviFile(m).length)return suiviLire(m);
    const r=await window.apiFetch('getCollegues',{});
    if(suiviMoi()!==m)return null;   // session changée pendant la lecture : réponse écartée
    if(!(r&&r.ok&&Array.isArray(r.fiches)))return null;
    const srv={fiches:r.fiches,rattachements:r.rattachements||[],corbeille:r.corbeille||[]};
    const anc=suiviAncien();
    if(anc){
      // Reprise = AJOUTS seulement : une fiche ou un passage dont l'identifiant existe déjà au serveur n'est jamais remplacé par la copie.
      const ajout=suiviCleKeyAjout(srv);
      const dep=anc.copie?suiviDiff(srv,anc.copie).filter(ajout):[];
      const dej=new Set(dep.map(o=>o.op==='fiche'?'f'+o.fiche.id:'r'+o.r.id));
      const hist=anc.file.filter(o=>o&&ajout(o)&&!dej.has(o.op==='fiche'?'f'+o.fiche.id:'r'+o.r.id));
      const reprise=dep.concat(hist).map(o=>({...o,k:'r'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)}));
      if(reprise.length&&!suiviEcrireFile(suiviFile(m).concat(reprise),m))return srv;   // file non écrite : on garde l'ancienne copie, rien n'est retiré
      try{localStorage.removeItem(SUIVI_CLE_FILE);localStorage.removeItem(SUIVI_CLE_LOCALE);localStorage.setItem(SUIVI_CLE_REPRISE,'1');}catch(_){}
      if(reprise.length){await suiviVider();return suiviMoi()===m?suiviLire(m):null;}
    }
    suiviEcrireCopie(srv,m);suiviContactsAligner(srv,m);
    return srv;
  }catch(_){return null;}
}
// Restauration d'une fiche de la Corbeille (30 jours) : file d'abord vidée (une suppression en attente ne doit pas passer après),
// puis une action dédiée ; la réponse du serveur devient la copie locale, sauf si une opération est entrée en file pendant l'appel
// (suppression depuis un autre onglet) : elle part d'abord et l'état serveur final fait foi. Renvoie {ok,message,passagesPerdus}.
async function suiviRestaurer(id){
  const m=suiviMoi();
  try{
    if(!(await suiviVider())&&suiviFile(m).length)return{ok:false,message:'Des modifications attendent encore leur envoi au serveur : réessaie dans un instant.'};
    const r=await window.apiFetch('restaurerCollegue',{id});
    if(!(r&&r.ok))return{ok:false,message:(r&&r.error)||'Restauration impossible'};
    if(suiviFile(m).length)await suiviVider();else suiviEcrireCopie({fiches:r.fiches,rattachements:r.rattachements||[],corbeille:r.corbeille||[]},m);
    try{window.dispatchEvent(new Event('suivi:maj'));}catch(_){}
    return{ok:true,passagesPerdus:r.passagesPerdus||0};
  }catch(e){return{ok:false,message:'Restauration impossible ('+(e&&e.message||'réseau')+')'};}
}
// Données du suivi pour un écran : copie locale tout de suite, état du serveur dès qu'il arrive.
function useSuiviData(){
  const[data,setData]=React.useState(suiviLire);
  React.useEffect(()=>{let vivant=true;const relire=()=>{if(vivant)setData(suiviLire());};suiviCharger().then(d=>{if(vivant&&d)setData(d);});window.addEventListener('suivi:maj',relire);return()=>{vivant=false;window.removeEventListener('suivi:maj',relire);};},[]);
  return[data,setData];
}
function SuiviCollegues({atelier}){
  const idA=atelier&&atelier._id;
  const[data,setData]=useSuiviData();
  const[ouvert,setOuvert]=React.useState(false);
  const[texte,setTexte]=React.useState('');
  const[recherche,setRecherche]=React.useState('');
  const[analyse,setAnalyse]=React.useState(null);
  const[coches,setCoches]=React.useState({});
  const[outils,setOutils]=React.useState([]);   // précochés d'après le thème par l'effet ci-dessous
  const[nature,setNature]=React.useState(SUIVI_NATURES[0]);
  const[editId,setEditId]=React.useState(null);
  const[autreTxt,setAutreTxt]=React.useState('');   // « Précise » du groupe : obligatoire quand « Autre » est coché (outils ou nature)
  const[autreManque,setAutreManque]=React.useState(false);
  const besoinAutreG=outils.includes('Autre')||nature==='Autre';
  React.useEffect(()=>{setAutreTxt('');setAutreManque(false);setEditId(null);setOuvert(false);setTexte('');setAnalyse(null);setCoches({});setOutils(outilsPourTheme(atelier&&atelier.thematique));setRecherche('');setData(suiviLire());},[idA]);
  const ficheDe=id=>data.fiches.find(f=>f.id===id)||{};
  const ici=data.rattachements.filter(r=>r.atelierId===idA);
  const autresAteliers=ficheId=>data.rattachements.filter(r=>r.ficheId===ficheId&&r.atelierId!==idA);
  function lancerAnalyse(){
    const r=rapprocherCollegues(analyserListeCollegues(texte),data.fiches).map(x=>(x.statut==='existant'||x.statut==='a_confirmer')&&ici.some(i=>i.ficheId===x.ficheId)?{...x,statut:'deja'}:x);
    setAnalyse(r);const c={};r.forEach((x,i)=>{c[i]=x.statut==='existant';});setCoches(c);
  }
  // Rattachement : la fiche DOIT exister (création et contrôle de doublon : onglet 👥 Collègues). Un nom inconnu est signalé, jamais créé ici.
  function nouveauRattachement(fid){return{id:'sr_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),ficheId:fid,atelierId:idA,date:atelier.date||'',outils:[...outils],nature,minutes:0,resolu:SUIVI_RESOLU[0],suite:'',suiteClose:false,autre:besoinAutreG?autreTxt.trim():''};}
  function autreRefuse(){if(besoinAutreG&&!autreTxt.trim()){setAutreManque(true);if(typeof showToast==='function')showToast('Précise « Autre » avant de rattacher',false);return true;}return false;}
  function enregistrer(){
    if(!analyse||autreRefuse())return;
    const d={fiches:[...data.fiches],rattachements:[...data.rattachements]};let n=0;
    analyse.forEach((x,i)=>{
      if(!coches[i]||(x.statut!=='existant'&&x.statut!=='a_confirmer'))return;
      d.rattachements.push(nouveauRattachement(x.ficheId));n++;
    });
    if(!n){if(typeof showToast==='function')showToast('Aucun collègue coché',false);return;}
    if(!suiviEcrire(d)){if(typeof showToast==='function')showToast('❌ Enregistrement impossible dans ce navigateur',false);return;}
    setData(d);setAnalyse(null);setTexte('');setOuvert(false);
    if(typeof showToast==='function')showToast('✅ '+n+' collègue'+(n>1?'s':'')+' rattaché'+(n>1?'s':''));
  }
  function rattacherUn(f){
    if(autreRefuse())return;
    const d={fiches:data.fiches,rattachements:[...data.rattachements,nouveauRattachement(f.id)]};
    if(!suiviEcrire(d)){if(typeof showToast==='function')showToast('❌ Enregistrement impossible dans ce navigateur',false);return;}
    setData(d);setRecherche('');setAutreTxt('');setAutreManque(false);
    if(typeof showToast==='function')showToast('✅ '+(f.prenom?f.prenom+' ':'')+f.nom+' rattaché');
  }
  function majSuite(id,v){const d={...data,rattachements:data.rattachements.map(r=>r.id===id?{...r,suite:v,suiteClose:v.trim()?!!(r.suite&&r.suiteClose===true):false}:r)};setData(d);suiviEcrire(d);}
  function retirer(id){const d={...data,rattachements:data.rattachements.filter(r=>r.id!==id)};setData(d);suiviEcrire(d);}
  const bouton={padding:'8px 14px',borderRadius:8,border:'none',background:'#1e3a8a',color:'#fff',fontWeight:700,fontSize:13,cursor:'pointer'};
  const champ={width:'100%',padding:'7px 10px',border:'1px solid #cbd5e0',borderRadius:6,fontSize:13,boxSizing:'border-box'};
  const badge=(t,c,b)=>CE('span',{style:{fontSize:10,fontWeight:800,color:c,background:b,borderRadius:6,padding:'1px 6px',marginLeft:6}},t);
  return CE('div',null,
    CE('div',{style:{background:'#fffbeb',border:'1px solid #fcd34d',borderRadius:8,padding:'8px 10px',fontSize:12,color:'#92400e',marginBottom:10}},'Fiches partagées avec toute l\'équipe. Aucune donnée de santé ni appréciation sur la personne, même dans « Suite à donner ».'),
    CE('h4',{style:{margin:'4px 0 6px',fontSize:14}},'Collègues rattachés à cet atelier ('+ici.length+')'),
    ici.length===0&&CE('p',{style:{fontSize:13,color:'#718096',margin:'0 0 10px'}},'Aucun pour l\'instant.'),
    ici.map(r=>{const f=ficheDe(r.ficheId),autres=autresAteliers(r.ficheId);return CE('div',{key:r.id,'data-rattache':r.ficheId,style:{border:'1px solid #e2e8f0',borderRadius:8,padding:'8px 10px',marginBottom:6}},
      CE('div',{style:{display:'flex',gap:6,alignItems:'center'}},
        CE('div',{role:'button',tabIndex:0,'aria-expanded':editId===r.id,'aria-label':'Modifier '+(f.nom||''),onClick:()=>setEditId(editId===r.id?null:r.id),onKeyDown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setEditId(editId===r.id?null:r.id);}},style:{flex:1,display:'flex',gap:6,alignItems:'center',flexWrap:'wrap',cursor:'pointer',userSelect:'none'}},
          CE('span',{style:{fontSize:12,color:'#718096',width:12}},editId===r.id?'▾':'▸'),
          CE('strong',{style:{fontSize:13}},(f.prenom?f.prenom+' ':'')+(f.nom||'?')+(f.annee?' ('+f.annee+')':'')),
          autres.length>0&&badge('déjà suivi sur '+autres.length+' autre'+(autres.length>1?'s':'')+' atelier'+(autres.length>1?'s':''),'#1e40af','#dbeafe')),
        CE('button',{type:'button','aria-label':'Retirer '+(f.nom||''),onClick:()=>{if(window.confirm('Retirer '+(f.prenom?f.prenom+' ':'')+(f.nom||'ce collègue')+' de cet atelier ?\n\nSa fiche est conservée ; seul ce rattachement (outils, suite…) est effacé.'))retirer(r.id);},style:{background:'none',border:'none',cursor:'pointer',color:'#a0aec0',fontSize:14}},'✕')),
      CE('div',{style:{fontSize:11,color:'#718096'}},[f.fonction,f.service,f.site].filter(Boolean).join(' · ')||'—'),
      CE('div',{style:{fontSize:11,color:'#718096'}},'Outils : '+(r.outils.length?suiviLibOutils(r):'—')+' · '+suiviLibNature(r)+' · résolu : '+r.resolu+(r.commentaire?' · « '+r.commentaire+' »':'')+(r.suite?' · suite : '+r.suite:'')),
      autres.filter(suiviSuiteOuverte).map(a=>CE('div',{key:a.id,style:{fontSize:12,color:'#92400e',marginTop:3}},'Suite déjà ouverte : '+a.suite)),
      editId===r.id?CE(EditeurRattachement,{r,onSave:ch=>{const d=suiviMajRattachement(data,r.id,ch);setData(d);suiviEcrire(d);setEditId(null);if(typeof showToast==='function')showToast('✅ Rattachement enregistré');},onCancel:()=>setEditId(null)}):null);}),
    CE('div',{'data-bloc-rattacher':'1',style:{border:'2px solid #c7d2fe',borderRadius:10,padding:12,background:'#f8faff',marginTop:18}},
    CE('h4',{style:{margin:'0 0 6px',fontSize:15,color:'#1e3a8a'}},'➕ Rattacher des collègues à cet atelier'),
    CE('input',{type:'search','aria-label':'Rechercher un collègue à rattacher',placeholder:'Rechercher un collègue à rattacher (nom, prénom…)',style:{...champ,marginBottom:6},value:recherche,onChange:e=>setRecherche(e.target.value)}),
    recherche.trim()&&(()=>{const dispo=suiviChercher(suiviResume(data),recherche).filter(f=>!ici.some(i=>i.ficheId===f.id)).slice(0,8);return dispo.length===0?CE('p',{style:{fontSize:12,color:'#718096',margin:'0 0 8px'}},'Aucune fiche ne correspond. Pour créer un collègue : onglet « 👥 Collègues » (menu), bouton « ➕ Nouveau collègue ».'):CE('div',{style:{marginBottom:8}},dispo.map(f=>CE('button',{key:f.id,type:'button','data-propose':f.id,onClick:()=>rattacherUn(f),style:{display:'block',width:'100%',textAlign:'left',padding:'7px 10px',border:'1px solid #e2e8f0',borderRadius:6,background:'#fff',cursor:'pointer',fontSize:13,marginBottom:3}},CE('strong',null,(f.prenom?f.prenom+' ':'')+f.nom+(f.annee?' ('+f.annee+')':'')),CE('span',{style:{color:'#718096',fontSize:11}},'  '+[f.fonction,f.service,f.site].filter(Boolean).join(' · ')))));})(),
    (ouvert||recherche.trim())&&CE('div',{'data-options-rattachement':'1'},
    CE('div',{style:{fontSize:12,fontWeight:700,marginBottom:2}},'Outil(s) abordé(s) pour les rattachements suivants'),
    CE('div',{style:{display:'flex',flexWrap:'wrap',gap:'4px 12px',marginBottom:8}},SUIVI_OUTILS.map(o=>CE('label',{key:o,style:{fontSize:13,display:'flex',gap:6,alignItems:'center',textAlign:'left',textTransform:'none',letterSpacing:0,fontWeight:400,color:'#2d3748',margin:0}},CE('input',{type:'checkbox',style:{width:18,height:18,margin:0,flexShrink:0},checked:outils.includes(o),onChange:e=>setOutils(l=>e.target.checked?[...l,o]:l.filter(x=>x!==o))}),o))),
    besoinAutreG&&CE('label',{style:{fontSize:12,fontWeight:700,display:'block',textTransform:'none',letterSpacing:0,color:'#2d3748',margin:'0 0 8px',textAlign:'left'}},'Précise « Autre » (obligatoire)',CE('input',{'data-autre-groupe':'1','aria-label':'Précise « Autre » pour les rattachements',maxLength:100,style:{...champ,marginTop:2,borderColor:autreManque&&!autreTxt.trim()?'#e53e3e':'#cbd5e0'},value:autreTxt,placeholder:'Quel outil ou quelle nature ?',onChange:e=>setAutreTxt(e.target.value)})),
    CE('label',{style:{fontSize:12,fontWeight:700,display:'block',textTransform:'none',letterSpacing:0,color:'#2d3748',margin:'0 0 8px',textAlign:'left'}},'Nature',CE('select',{style:{...champ,marginTop:2},value:nature,onChange:e=>setNature(e.target.value)},SUIVI_NATURES.map(o=>CE('option',{key:o},o)))),
    ),
    !ouvert&&CE('button',{type:'button',style:bouton,onClick:()=>setOuvert(true)},'📋 Coller la liste des présents'),
    ouvert&&CE('div',{style:{border:'1px solid #c7d2fe',borderRadius:8,padding:10,background:'#f8faff'}},
      CE('div',{'data-aide-import':'1',style:{fontSize:12,color:'#2d3748',background:'#fff',border:'1px dashed #a0aec0',borderRadius:6,padding:'6px 8px',margin:'6px 0',textAlign:'left'}},CE('b',null,'Un collègue par ligne : '),'« Prénom NOM » ou « Nom ; Prénom » (point-virgule, virgule ou tabulation).',CE('br'),'Les fiches doivent déjà exister : on les crée dans l\'onglet « 👥 Collègues ». Un nom inconnu est signalé, il n\'est pas créé ici.'),
      CE('label',{style:{fontSize:13,fontWeight:700}},'Liste des présents',CE('textarea',{'aria-label':'Liste des présents',rows:6,style:{...champ,marginTop:4,fontFamily:'inherit'},placeholder:'Un collègue par ligne.\nPrénom NOM\nou : Nom ; Prénom',value:texte,onChange:e=>{setTexte(e.target.value);setAnalyse(null);}})),
      CE('div',{style:{marginTop:8,display:'flex',gap:8}},CE('button',{type:'button',style:bouton,onClick:lancerAnalyse,disabled:!texte.trim()},'Analyser la liste'),CE('button',{type:'button',style:{...bouton,background:'#e2e8f0',color:'#2d3748'},onClick:()=>{setOuvert(false);setAnalyse(null);}},'Annuler')),
      analyse&&CE('div',{style:{marginTop:10}},
        analyse.length===0&&CE('p',{style:{fontSize:13,color:'#718096'}},'Aucune ligne reconnue.'),
        analyse.map((x,i)=>CE('label',{key:i,'data-ligne':x.statut==='nouveau'?'absente':x.statut,style:{display:'flex',gap:8,alignItems:'flex-start',padding:'5px 0',borderBottom:'1px solid #e2e8f0',fontSize:13,opacity:coches[i]?1:.6,textAlign:'left',textTransform:'none',letterSpacing:0,color:'#2d3748',margin:0}},
          CE('input',{type:'checkbox',style:{width:18,height:18,margin:'2px 0 0',flexShrink:0},checked:!!coches[i],disabled:x.statut!=='existant'&&x.statut!=='a_confirmer',onChange:e=>setCoches(c=>({...c,[i]:e.target.checked})),'aria-label':'Rattacher '+x.nom}),
          CE('span',null,CE('strong',null,(x.prenom?x.prenom+' ':'')+(x.nom||'(sans nom)')),
            x.statut==='nouveau'&&badge('Fiche absente : à créer dans l\'onglet Collègues, puis rattache-la ici','#991b1b','#fee2e2'),
            x.statut==='existant'&&badge('Fiche trouvée ('+autresAteliers(x.ficheId).length+' autre'+(autresAteliers(x.ficheId).length>1?'s':'')+' atelier'+(autresAteliers(x.ficheId).length>1?'s':'')+')','#1e40af','#dbeafe'),
            x.statut==='a_confirmer'&&badge('Une fiche de ce nom existe (née en '+anneeDe(ficheDe(x.ficheId))+') : coche si c\'est la même personne','#92400e','#fef3c7'),
            x.statut==='deja'&&badge('Déjà rattaché ici','#4a5568','#edf2f7'),
            x.statut==='doublon'&&badge('Doublon dans la liste','#4a5568','#edf2f7'),
            x.statut==='homonyme'&&badge('Plusieurs fiches de ce nom : rattache-la par la recherche ci-dessus','#92400e','#fef3c7'),
            x.statut==='incomplet'&&badge('Nom manquant','#991b1b','#fee2e2'),
          x.statut==='refuse'&&badge('Ligne refusée : '+x.erreur,'#991b1b','#fee2e2'),
            x.memeNom&&badge('même nom qu\'une autre fiche : à vérifier','#92400e','#fef3c7')))),
        CE('button',{type:'button',style:{...bouton,marginTop:10},onClick:enregistrer},'Rattacher '+Object.keys(coches).filter(k=>coches[k]).length+' collègue(s)')))));
}
// « Autre » affiché avec sa précision (champ libre, 100 caractères).
function suiviLibOutils(r){return(r.outils||[]).map(o=>o==='Autre'&&r.autre?'Autre ('+r.autre+')':o).join(', ');}
function suiviLibNature(r){return r.nature==='Autre'&&r.autre&&!(r.outils||[]).includes('Autre')?'Autre ('+r.autre+')':r.nature;}
// Éditeur d'un rattachement (outils, nature, temps individuel, résolu, suite) : commun au volet et à la page « Collègues ».
function EditeurRattachement({r,onSave,onCancel}){
  const[outils,setOutils]=React.useState(r.outils||[]);
  const[nature,setNature]=React.useState(r.nature||SUIVI_NATURES[0]);
  const[minutes,setMinutes]=React.useState(String(r.minutes||0));
  const[resolu,setResolu]=React.useState(r.resolu||SUIVI_RESOLU[0]);
  const[suite,setSuite]=React.useState(r.suite||'');
  const[autre,setAutre]=React.useState(r.autre||'');
  const[commentaire,setCommentaire]=React.useState(r.commentaire||'');
  const[manque,setManque]=React.useState(false);
  const besoinAutre=outils.includes('Autre')||nature==='Autre';
  const[suiteFinie,setSuiteFinie]=React.useState(!!(r.suite&&!suiviSuiteOuverte(r)));
  const champ={width:'100%',padding:'7px 10px',border:'1px solid #cbd5e0',borderRadius:6,fontSize:13,boxSizing:'border-box'};
  const bouton={padding:'7px 12px',borderRadius:8,border:'none',background:'#1e3a8a',color:'#fff',fontWeight:700,fontSize:13,cursor:'pointer'};
  const lib={fontSize:12,fontWeight:700,display:'block',textTransform:'none',letterSpacing:0,color:'#2d3748',margin:'6px 0 2px',textAlign:'left'};
  return CE('div',{'data-editeur':r.id,style:{border:'1px solid #c7d2fe',background:'#f8faff',borderRadius:8,padding:10,marginTop:6}},
    CE('div',{style:lib},'Outil(s) abordé(s)'),
    CE('div',{style:{display:'flex',flexWrap:'wrap',gap:'4px 12px'}},SUIVI_OUTILS.map(o=>CE('label',{key:o,style:{fontSize:13,display:'flex',gap:6,alignItems:'center',textAlign:'left',textTransform:'none',letterSpacing:0,fontWeight:400,color:'#2d3748',margin:0}},CE('input',{type:'checkbox',style:{width:18,height:18,margin:0,flexShrink:0},checked:outils.includes(o),onChange:e=>setOutils(l=>e.target.checked?[...l,o]:l.filter(x=>x!==o))}),o))),
    besoinAutre&&CE('label',{style:lib},'Précise « Autre » (obligatoire)',CE('input',{'data-autre':'1',maxLength:100,style:{...champ,marginTop:2,borderColor:manque&&!autre.trim()?'#e53e3e':'#cbd5e0'},value:autre,placeholder:'ex : imprimante, OneDrive…',onChange:e=>setAutre(e.target.value)}),manque&&!autre.trim()&&CE('span',{style:{color:'#e53e3e',fontWeight:400,fontSize:12}},'Dis ce que recouvre « Autre ».')),
    CE('label',{style:lib},'Nature',CE('select',{style:{...champ,marginTop:2},value:nature,onChange:e=>setNature(e.target.value)},SUIVI_NATURES.map(o=>CE('option',{key:o},o)))),
    CE('label',{style:lib},'Temps individuel hors séance (min)',CE('input',{type:'number',min:0,style:{...champ,marginTop:2},value:minutes,onChange:e=>setMinutes(e.target.value)})),
    CE('label',{style:lib},'Résolu ?',CE('select',{style:{...champ,marginTop:2},value:resolu,onChange:e=>setResolu(e.target.value)},SUIVI_RESOLU.map(o=>CE('option',{key:o},o)))),
    CE('label',{style:lib},'Commentaire (facultatif)',CE('textarea',{'data-commentaire':'1',maxLength:500,rows:2,style:{...champ,marginTop:2,fontFamily:'inherit',resize:'vertical'},value:commentaire,placeholder:'Aucune donnée de santé ni appréciation sur la personne',onChange:e=>setCommentaire(e.target.value)})),
    CE('label',{style:lib},'Suite à donner',CE('input',{style:{...champ,marginTop:2},value:suite,placeholder:'ex : rappeler jeudi',onChange:e=>setSuite(e.target.value)})),
    suite.trim()&&CE('label',{style:{...lib,display:'flex',gap:6,alignItems:'center',fontWeight:400}},CE('input',{type:'checkbox',style:{width:18,height:18,margin:0},checked:suiteFinie,onChange:e=>setSuiteFinie(e.target.checked)}),'Suite terminée (la relance est faite)'),
    CE('div',{style:{display:'flex',gap:8,marginTop:10}},
      CE('button',{type:'button',style:bouton,onClick:()=>{if(besoinAutre&&!autre.trim()){setManque(true);return;}onSave({outils,nature,minutes:Math.max(0,parseInt(minutes)||0),resolu,suite:suite.trim(),suiteClose:!!suite.trim()&&suiteFinie,autre:besoinAutre?autre.trim():'',commentaire:commentaire.trim()});}},'Enregistrer'),
      CE('button',{type:'button',style:{...bouton,background:'#e2e8f0',color:'#2d3748'},onClick:onCancel},'Annuler')));
}
// Fiches de collègues supprimées depuis moins de 30 jours : restaurables par tout conseiller, dans l'onglet 🗑️ Corbeille seulement
// (07/12/2026, demande de l'utilisateur : plus de liste en bas de la page « Collègues »).
function CorbeilleCollegues({data}){
  const corbeille=data.corbeille||[];
  const[occupe,setOccupe]=React.useState(false);
  const bouton={padding:'7px 12px',borderRadius:8,border:'none',background:'#1e3a8a',color:'#fff',fontWeight:700,fontSize:13,cursor:'pointer'};
  async function restaurer(c){
    setOccupe(true);
    const r=await suiviRestaurer(c.id);
    setOccupe(false);
    if(!r.ok){if(typeof showToast==='function')showToast('⚠️ '+r.message,false);return;}
    if(typeof showToast==='function')showToast(r.passagesPerdus?'✅ Fiche restaurée ; '+r.passagesPerdus+' rattachement(s) d\'un atelier supprimé depuis n\'ont pas pu revenir':'✅ Fiche restaurée avec ses rattachements');
  }
  if(!corbeille.length)return null;
  return CE('div',{'data-corbeille':'1',style:{marginTop:16,borderTop:'1px solid #e2e8f0',paddingTop:10}},
    CE('h3',{style:{margin:'0 0 4px',fontSize:14}},'👥 Fiches de collègues supprimées ('+corbeille.length+')'),
    CE('p',{style:{fontSize:11,color:'#718096',margin:'0 0 6px'}},'Une fiche supprimée reste récupérable 30 jours, avec ses rattachements. Passé ce délai, elle disparaît définitivement.'),
    corbeille.map(c=>CE('div',{key:c.id,'data-corbeille-fiche':c.id,style:{borderTop:'1px solid #edf2f7',padding:'8px 0',fontSize:13}},
      CE('strong',null,(c.prenom?c.prenom+' ':'')+c.nom+(c.annee?' ('+c.annee+')':'')),
      CE('div',{style:{fontSize:11,color:'#718096',margin:'2px 0 6px'}},c.nbPassages+' rattachement'+(c.nbPassages>1?'s':'')+' · supprimée le '+fmtDate(String(c.supprimeLe||'').slice(0,10))+(c.supprimePar?' par '+c.supprimePar:'')),
      CE('button',{type:'button',disabled:!!occupe,style:{...bouton,background:'#e2e8f0',color:'#2d3748',opacity:occupe?0.6:1},onClick:()=>restaurer(c)},'↩️ Restaurer'))));
}
// Dans l'onglet Corbeille, qui ne charge pas encore le suivi : une seule lecture, pas de reprise en double avec la page Collègues.
function CorbeilleCollegueSeule(){const[d]=useSuiviData();return CE(CorbeilleCollegues,{data:d});}
// Page « 👥 Collègues » : vue d'ensemble des fiches suivies, recherche, fiche détaillée (modifier, retirer, supprimer), export.
// Modèle vierge à remplir (Excel français : point-virgule, UTF-8 avec BOM). Seul le nom est obligatoire.
function suiviTelechargerModele(){
  try{const blob=new Blob(['\ufeffNom;Prénom;Fonction;Service;Site;Date de naissance (JJ/MM/AAAA);Téléphone;Mail;Adresse\r\n'],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='masque-de-saisie-vierge.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  catch(_){if(typeof showToast==='function')showToast('❌ Téléchargement impossible',false);}
}
// Création d'une fiche collègue, un à la fois, avec contrôle de doublon (même nom et prénom, sauf deux années de naissance connues et différentes).
function NouveauCollegue({data,onCree,onFerme}){
  const[v,setV]=React.useState({nom:'',prenom:'',naissance:'',fonction:'',service:'',site:'',telephone:'',mail:'',adresse:''});
  const[raison,setRaison]=React.useState('');
  const champ={width:'100%',padding:'7px 10px',border:'1px solid #cbd5e0',borderRadius:6,fontSize:13,boxSizing:'border-box',marginTop:2};
  const lib={fontSize:12,fontWeight:700,display:'block',textTransform:'none',letterSpacing:0,color:'#2d3748',margin:'6px 0 2px',textAlign:'left'};
  const bouton={padding:'7px 12px',borderRadius:8,border:'none',background:'#1e3a8a',color:'#fff',fontWeight:700,fontSize:13,cursor:'pointer'};
  function creer(){
    const r=suiviRaisonRefusFiche(data,'sf_nouvelle',{...v,annee:''})||suiviContactRaison(v);setRaison(r);if(r)return;
    const fiche={id:'sf_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),nom:v.nom.trim(),prenom:v.prenom.trim(),annee:v.naissance?v.naissance.slice(0,4):'',naissance:v.naissance||'',fonction:suiviCanon(data.fiches,'fonction',v.fonction),service:suiviCanon(data.fiches,'service',v.service),site:suiviCanon(data.fiches,'site',v.site),cree:new Date().toISOString().slice(0,10)};
    onCree(fiche,{telephone:v.telephone,mail:v.mail,adresse:v.adresse});
  }
  return CE('div',{'data-nouveau-collegue':'1',style:{border:'1px solid #c7d2fe',background:'#f8faff',borderRadius:8,padding:10,margin:'0 0 10px'}},
    CE('div',{style:{fontWeight:700,fontSize:13}},'➕ Nouveau collègue'),
    SUIVI_CHAMPS_IDENTITE.map(([k,l])=>suiviChampFiche(k,l,v[k],(kk,x)=>{setV(o=>({...o,[kk]:x}));setRaison('');},'du nouveau collègue',champ,lib)),
    CE('p',{style:{fontSize:11,color:'#92400e',margin:'8px 0 0',textAlign:'left'}},SUIVI_NOTE_CONTACTS),
    SUIVI_CHAMPS_CONTACT.map(([k,l])=>suiviChampFiche(k,l,v[k],(kk,x)=>{setV(o=>({...o,[kk]:x}));setRaison('');},'du nouveau collègue',champ,lib)),
    ['fonction','service','site'].map(k=>CE('datalist',{key:k,id:'suivi-'+k},suiviValeursConnues(data.fiches,k).map(x=>CE('option',{key:x,value:x})))),
    raison&&CE('p',{role:'alert',style:{color:'#c53030',fontSize:12,margin:'6px 0 0'}},raison),
    CE('div',{style:{display:'flex',gap:8,marginTop:8}},CE('button',{type:'button',style:bouton,onClick:creer},'Créer la fiche'),CE('button',{type:'button',style:{...bouton,background:'#e2e8f0',color:'#2d3748'},onClick:onFerme},'Annuler')));
}
// Import d'une liste (CSV ou texte collé) : crée les fiches absentes ; celles qui existent déjà ou qui ont des homonymes ne sont pas touchées.
function ImportCollegues({data,onCree,onFerme}){
  const[texte,setTexte]=React.useState('');
  const[analyse,setAnalyse]=React.useState(null);
  const[coches,setCoches]=React.useState({});
  const champ={width:'100%',padding:'7px 10px',border:'1px solid #cbd5e0',borderRadius:6,fontSize:13,boxSizing:'border-box'};
  const bouton={padding:'7px 12px',borderRadius:8,border:'none',background:'#1e3a8a',color:'#fff',fontWeight:700,fontSize:13,cursor:'pointer'};
  const badge=(t,c,b)=>CE('span',{style:{fontSize:10,fontWeight:800,color:c,background:b,borderRadius:6,padding:'1px 6px',marginLeft:6}},t);
  function analyser(){const r=rapprocherCollegues(analyserListeCollegues(texte),data.fiches);setAnalyse(r);const c={};r.forEach((x,i)=>{c[i]=x.statut==='nouveau';});setCoches(c);}
  function creer(){
    const fiches=[],contacts=[];
    analyse.forEach((x,i)=>{if(!coches[i]||x.statut!=='nouveau')return;contacts.push({telephone:suiviContactRaison({telephone:x.telephone})?'':x.telephone||'',mail:suiviContactRaison({mail:x.mail})?'':x.mail||'',adresse:x.adresse||''});fiches.push({id:'sf_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)+i,nom:x.nom,prenom:x.prenom,annee:x.naissance?x.naissance.slice(0,4):'',naissance:x.naissance||'',fonction:suiviCanon(data.fiches,'fonction',x.fonction),service:suiviCanon(data.fiches,'service',x.service),site:suiviCanon(data.fiches,'site',x.site),cree:new Date().toISOString().slice(0,10)});});
    if(!fiches.length){if(typeof showToast==='function')showToast('Aucune fiche à créer',false);return;}
    onCree(fiches,contacts);
  }
  return CE('div',{'data-import-collegues':'1',style:{border:'1px solid #c7d2fe',borderRadius:8,padding:10,background:'#f8faff',margin:'0 0 10px'}},
    CE('div',{style:{fontWeight:700,fontSize:13}},'📂 Importer un masque de saisie (CSV ou texte)'),
    CE('button',{type:'button','data-modele':'1',style:{...bouton,background:'#e0e7ff',color:'#1e3a8a',margin:'6px 0 2px'},onClick:suiviTelechargerModele},'⬇️ Télécharger le masque de saisie vierge'),
    CE('label',{style:{fontSize:13,fontWeight:700,display:'block',textTransform:'none',letterSpacing:0,color:'#2d3748',margin:'6px 0 8px'}},'Fichier',CE('input',{type:'file',accept:'.csv,.txt,text/csv,text/plain','aria-label':'Importer un fichier de liste',style:{display:'block',marginTop:4,width:'100%',fontSize:13},onChange:e=>{const f=e.target.files&&e.target.files[0];if(!f)return;f.arrayBuffer().then(b=>{setTexte(decoderFichierListe(b));setAnalyse(null);}).catch(()=>{if(typeof showToast==='function')showToast('❌ Fichier illisible',false);});e.target.value='';}})),
    CE('div',{'data-aide-import':'1',style:{fontSize:12,color:'#2d3748',background:'#fff',border:'1px dashed #a0aec0',borderRadius:6,padding:'6px 8px',margin:'6px 0',textAlign:'left'}},CE('b',null,'Ordre des colonnes : '),'Nom ; Prénom ; Fonction ; Service ; Site ; Date de naissance (JJ/MM/AAAA) ; Téléphone ; Mail ; Adresse',CE('br'),'Séparateur : point-virgule, virgule ou tabulation (copié depuis Excel). Seul le nom est obligatoire.',CE('br'),'Exemple : ',CE('i',null,'DUPONT ; Alice ; Technicien ; Informatique ; Agen ; 05/03/1980 ; 0612345678 ; alice@exemple.fr ; 1 rue de la Paix, Agen'),CE('br'),'Téléphone, mail et adresse restent sur cet appareil (jamais envoyés au serveur).',CE('br'),'Ou simplement, un par ligne : ',CE('i',null,'Alice DUPONT')),
    CE('label',{style:{fontSize:13,fontWeight:700}},'Liste des collègues',CE('textarea',{'aria-label':'Liste des collègues',rows:6,style:{...champ,marginTop:4,fontFamily:'inherit'},placeholder:'Un collègue par ligne.\nColler depuis Excel : Nom, Prénom, Fonction, Service, Site\nOu simplement : Prénom NOM',value:texte,onChange:e=>{setTexte(e.target.value);setAnalyse(null);}})),
    CE('div',{style:{marginTop:8,display:'flex',gap:8}},CE('button',{type:'button',style:bouton,onClick:analyser,disabled:!texte.trim()},'Analyser la liste'),CE('button',{type:'button',style:{...bouton,background:'#e2e8f0',color:'#2d3748'},onClick:onFerme},'Annuler')),
    analyse&&CE('div',{style:{marginTop:10}},
      analyse.length===0&&CE('p',{style:{fontSize:13,color:'#718096'}},'Aucune ligne reconnue.'),
      analyse.map((x,i)=>CE('label',{key:i,'data-ligne':x.statut,style:{display:'flex',gap:8,alignItems:'flex-start',padding:'5px 0',borderBottom:'1px solid #e2e8f0',fontSize:13,opacity:coches[i]?1:.6,textAlign:'left',textTransform:'none',letterSpacing:0,color:'#2d3748',margin:0}},
        CE('input',{type:'checkbox',style:{width:18,height:18,margin:'2px 0 0',flexShrink:0},checked:!!coches[i],disabled:x.statut!=='nouveau',onChange:e=>setCoches(c=>({...c,[i]:e.target.checked})),'aria-label':'Créer '+x.nom}),
        CE('span',null,CE('strong',null,(x.prenom?x.prenom+' ':'')+(x.nom||'(sans nom)')),
          x.statut==='nouveau'&&badge('Nouveau','#065f46','#d1fae5'),
          x.statut==='a_confirmer'&&badge('Une fiche de ce nom existe (née en '+anneeDe((data.fiches.find(f=>f.id===x.ficheId))||{})+') : rien à créer si c\'est la même personne ; sinon ajoute la date de naissance','#92400e','#fef3c7'),
          x.statut==='existant'&&badge('Fiche déjà existante : rien à créer','#1e40af','#dbeafe'),
          x.statut==='doublon'&&badge('Doublon dans la liste','#4a5568','#edf2f7'),
          x.statut==='homonyme'&&badge('Plusieurs fiches de ce nom existent déjà','#92400e','#fef3c7'),
          x.statut==='incomplet'&&badge('Nom manquant','#991b1b','#fee2e2'),
          x.statut==='refuse'&&badge('Ligne refusée : '+x.erreur,'#991b1b','#fee2e2'),
          x.memeNom&&badge('même nom qu\'une autre fiche : à vérifier','#92400e','#fef3c7'),
          (x.fonction||x.service||x.site)&&CE('div',{style:{fontSize:11,color:'#718096'}},[x.fonction,x.service,x.site].filter(Boolean).join(' · '))))),
      CE('button',{type:'button',style:{...bouton,marginTop:10},onClick:creer},'Créer '+Object.keys(coches).filter(k=>coches[k]).length+' fiche(s)')));
}
function VueCollegues({entries}){
  const[data,setData]=useSuiviData();
  const[q,setQ]=React.useState('');
  const[ouverte,setOuverte]=React.useState(null);
  const[edit,setEdit]=React.useState(null);     // id du rattachement en cours de modification
  const[ident,setIdent]=React.useState(null);   // brouillon d'identité de la fiche ouverte
  const[ajout,setAjout]=React.useState(null);  // 'fiche' | 'import' | null
  const[sel,setSel]=React.useState([]);   // fiches cochées pour une suppression multiple
  const[raison,setRaison]=React.useState('');
  const resume=suiviResume(data),liste=suiviChercher(resume,q);
  const nbSuites=resume.reduce((n,f)=>n+f.suites.length,0);
  const atelier=id=>(entries||[]).find(e=>e._id===id);
  // Dates des deux derniers ateliers d'une fiche : date de l'atelier tel qu'il est aujourd'hui, à défaut la copie du rattachement.
  const dernieresDates=f=>data.rattachements.filter(r=>r.ficheId===f.id).map(r=>{const a=atelier(r.atelierId)||{};return {d:String(a.date||r.date||''),t:String(a.thematique||'').trim()};}).filter(x=>x.d).sort((x,y)=>y.d.localeCompare(x.d)).slice(0,2);
  const ecrire=d=>{setData(d);suiviEcrire(d);};
  const bouton={padding:'7px 12px',borderRadius:8,border:'none',background:'#1e3a8a',color:'#fff',fontWeight:700,fontSize:13,cursor:'pointer'};
  const champ={width:'100%',padding:'7px 10px',border:'1px solid #cbd5e0',borderRadius:6,fontSize:13,boxSizing:'border-box'};
  const lib={fontSize:12,fontWeight:700,display:'block',textTransform:'none',letterSpacing:0,color:'#2d3748',margin:'6px 0 2px',textAlign:'left'};
  function ouvrir(f){if(ouverte===f.id){setOuverte(null);return;}setOuverte(f.id);setEdit(null);setRaison('');const k=suiviContacts()[f.id]||{};setIdent({nom:f.nom,prenom:f.prenom,annee:f.naissance?'':(f.annee||''),naissance:f.naissance||'',fonction:f.fonction,service:f.service,site:f.site,telephone:k.telephone||'',mail:k.mail||'',adresse:k.adresse||''});}
  function enregistrerFiche(id){
    const r=suiviRaisonRefusFiche(data,id,ident)||suiviContactRaison(ident);setRaison(r);
    if(r)return;
    suiviContactPoser(id,ident);
    ecrire(suiviMajFiche(data,id,{nom:ident.nom.trim(),prenom:ident.prenom.trim(),annee:ident.naissance?ident.naissance.slice(0,4):String(ident.annee||'').trim(),naissance:ident.naissance||'',fonction:suiviCanon(data.fiches,'fonction',ident.fonction),service:suiviCanon(data.fiches,'service',ident.service),site:suiviCanon(data.fiches,'site',ident.site)}));
    if(typeof showToast==='function')showToast('✅ Fiche enregistrée');
  }
  function supprimerFiche(f){
    if(!window.confirm('Supprimer la fiche de '+(f.prenom?f.prenom+' ':'')+f.nom+' et ses '+f.nbAteliers+' rattachement(s) ?\n\nElle reste récupérable 30 jours dans l\'onglet 🗑️ Corbeille (et en bas de cette page).'))return;
    ecrire(suiviSupprimerFiche(data,f.id));setOuverte(null);
    if(typeof showToast==='function')showToast('🗑️ Fiche supprimée (récupérable 30 jours)');
  }
  function supprimerSelection(){
    const ids=sel.filter(id=>data.fiches.some(f=>f.id===id));if(!ids.length)return;
    const nbR=data.rattachements.filter(r=>ids.includes(r.ficheId)).length;
    if(!window.confirm('Supprimer '+ids.length+' fiche'+(ids.length>1?'s':'')+' et leurs '+nbR+' rattachement(s) ?\n\nElles restent récupérables 30 jours dans l\'onglet 🗑️ Corbeille (et en bas de cette page).'))return;
    ecrire(suiviSupprimerFiches(data,ids));setSel([]);setOuverte(null);
    if(typeof showToast==='function')showToast('🗑️ '+ids.length+' fiche'+(ids.length>1?'s':'')+' supprimée'+(ids.length>1?'s':'')+' (récupérables 30 jours)');
  }
  function exporter(){
    try{const blob=new Blob(['﻿'+suiviCsv(data,entries)],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='suivi-collegues-'+new Date().toISOString().slice(0,10)+'.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
    catch(_){if(typeof showToast==='function')showToast('❌ Export impossible',false);}
  }
  return CE('div',{className:'card',style:{maxWidth:820}},
    CE('div',{style:{display:'flex',alignItems:'center',gap:10,flexWrap:'wrap',marginBottom:6}},
      CE('h2',{style:{margin:0,fontSize:18,flex:1}},'👥 Suivi des collègues'),
      CE('button',{type:'button',style:bouton,onClick:()=>setAjout(ajout==='fiche'?null:'fiche')},'➕ Nouveau collègue'),
      CE('button',{type:'button',style:{...bouton,background:'#e0e7ff',color:'#1e3a8a'},onClick:()=>setAjout(ajout==='import'?null:'import')},'📂 Importer masque de saisie'),
      CE('button',{type:'button','data-modele-page':'1',style:{...bouton,background:'#e2e8f0',color:'#2d3748'},onClick:suiviTelechargerModele},'⬇️ Masque de saisie vierge'),
      resume.length>0&&CE('button',{type:'button',style:{...bouton,background:'#e2e8f0',color:'#2d3748'},onClick:exporter},'📥 Exporter (CSV)')),
    CE('div',{style:{background:'#fffbeb',border:'1px solid #fcd34d',borderRadius:8,padding:'8px 10px',fontSize:12,color:'#92400e',marginBottom:10}},'Fiches partagées avec toute l\'équipe. Aucune donnée de santé ni appréciation sur la personne, même dans « Suite à donner ». Les fiches se créent ici ; dans un atelier (Historique, onglet « 👥 Collègues »), on rattache les collègues déjà créés.'),
    ajout==='fiche'&&CE(NouveauCollegue,{data,onFerme:()=>setAjout(null),onCree:(fi,k)=>{suiviContactPoser(fi.id,k);ecrire({...data,fiches:data.fiches.concat([fi])});setAjout(null);if(typeof showToast==='function')showToast('✅ Fiche créée');}}),
    ajout==='import'&&CE(ImportCollegues,{data,onFerme:()=>setAjout(null),onCree:(fs,ks)=>{(ks||[]).forEach((k,i)=>suiviContactPoser(fs[i].id,k));ecrire({...data,fiches:data.fiches.concat(fs)});setAjout(null);if(typeof showToast==='function')showToast('✅ '+fs.length+' fiche'+(fs.length>1?'s':'')+' créée'+(fs.length>1?'s':''));}}),
    resume.length===0&&CE('p',{style:{fontSize:13,color:'#718096'}},'Aucune fiche pour l\'instant.'),
    resume.length>0&&CE('div',null,
      CE('div',{style:{display:'flex',gap:12,flexWrap:'wrap',fontSize:13,marginBottom:8}},
        CE('span',null,CE('strong',null,resume.length),' collègue'+(resume.length>1?'s':'')+' suivi'+(resume.length>1?'s':'')),
        CE('span',null,CE('strong',null,data.rattachements.length),' rattachement'+(data.rattachements.length>1?'s':'')),
        CE('span',null,CE('strong',null,nbSuites),' suite'+(nbSuites>1?'s':'')+' ouverte'+(nbSuites>1?'s':''))),
      CE('input',{type:'search','aria-label':'Rechercher un collègue',placeholder:'Rechercher (nom, prénom, service…)',style:{...champ,marginBottom:10},value:q,onChange:e=>setQ(e.target.value)}),
      liste.length===0&&CE('p',{style:{fontSize:13,color:'#718096'}},'Aucun collègue ne correspond à « '+q+' ».'),
      liste.length>0&&CE('div',{'data-selection':'1',style:{display:'flex',gap:10,alignItems:'center',flexWrap:'wrap',fontSize:13,margin:'0 0 8px'}},
        CE('label',{style:{display:'flex',gap:6,alignItems:'center',textTransform:'none',letterSpacing:0,color:'#2d3748',margin:0,fontWeight:600}},
          CE('input',{type:'checkbox',style:{width:18,height:18,margin:0},checked:liste.every(f=>sel.includes(f.id)),onChange:e=>setSel(e.target.checked?[...new Set(sel.concat(liste.map(f=>f.id)))]:sel.filter(id=>!liste.some(f=>f.id===id))),'aria-label':'Sélectionner toutes les fiches affichées'}),'Tout sélectionner ('+liste.length+')'),
        sel.length>0&&CE('button',{type:'button','data-suppr-selection':'1',style:{...bouton,background:'#fee2e2',color:'#991b1b'},onClick:supprimerSelection},'🗑️ Supprimer la sélection ('+sel.length+')'),
        sel.length>0&&CE('button',{type:'button',style:{...bouton,background:'#e2e8f0',color:'#2d3748'},onClick:()=>setSel([])},'Tout décocher')),
      liste.map(f=>CE('div',{key:f.id,'data-fiche':f.id,style:{border:'1px solid #e2e8f0',borderRadius:10,marginBottom:8,background:'#fff'}},
        CE('div',{role:'button',tabIndex:0,'aria-expanded':ouverte===f.id,onClick:()=>ouvrir(f),onKeyDown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();ouvrir(f);}},style:{padding:'9px 12px',cursor:'pointer',display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}},
          CE('span',{style:{fontSize:12,color:'#718096',width:12}},ouverte===f.id?'▾':'▸'),
          CE('input',{type:'checkbox','data-coche-fiche':f.id,style:{width:18,height:18,margin:0,flexShrink:0},checked:sel.includes(f.id),onClick:e=>e.stopPropagation(),onKeyDown:e=>e.stopPropagation(),onChange:e=>setSel(e.target.checked?sel.concat([f.id]):sel.filter(id=>id!==f.id)),'aria-label':'Sélectionner '+(f.prenom?f.prenom+' ':'')+f.nom}),
          CE('strong',{style:{fontSize:14}},(f.prenom?f.prenom+' ':'')+f.nom+(f.annee?' ('+f.annee+')':'')),
          CE('span',{style:{fontSize:12,color:'#718096'}},[f.fonction,f.service,f.site].filter(Boolean).join(' · ')),
          CE('span',{style:{marginLeft:'auto',fontSize:11,fontWeight:700,color:'#1e40af',background:'#dbeafe',borderRadius:6,padding:'1px 6px'}},f.nbAteliers+' atelier'+(f.nbAteliers>1?'s':'')),
          dernieresDates(f).length>0&&CE('div',{'data-dernieres-dates':f.id,style:{flexBasis:'100%',fontSize:11,color:'#4a5568',paddingLeft:20}},dernieresDates(f).map((x,i)=>CE('div',{key:i},fmtDate(x.d)+(x.t?' — '+x.t:'')))),
          f.suites.length>0&&CE('span',{style:{fontSize:11,fontWeight:700,color:'#92400e',background:'#fef3c7',borderRadius:6,padding:'1px 6px'}},f.suites.length+' suite'+(f.suites.length>1?'s':'')+' ouverte'+(f.suites.length>1?'s':''))),
        ouverte===f.id&&ident&&CE('div',{style:{padding:'4px 12px 12px'}},
          CE('div',{style:{display:'flex',gap:8,margin:'2px 0 8px'}},
            CE('button',{type:'button',style:bouton,onClick:()=>enregistrerFiche(f.id)},'Enregistrer la fiche'),
            CE('button',{type:'button',style:{...bouton,background:'#fee2e2',color:'#991b1b'},onClick:()=>supprimerFiche(f)},'🗑️ Supprimer la fiche')),
          CE('div',{style:{display:'grid',gridTemplateColumns:'1fr',gap:2}},
            SUIVI_CHAMPS_IDENTITE.map(([k,l])=>suiviChampFiche(k,l,ident[k],(kk,x)=>setIdent(o=>({...o,[kk]:x})),'de la fiche',{...champ,marginTop:2},lib)),
            ident.annee&&!ident.naissance&&CE('p',{style:{fontSize:11,color:'#718096',margin:'2px 0 0',textAlign:'left'}},'Année connue : '+ident.annee+' (saisis la date complète pour la remplacer).'),
            CE('p',{style:{fontSize:11,color:'#92400e',margin:'8px 0 0',textAlign:'left'}},SUIVI_NOTE_CONTACTS),
            SUIVI_CHAMPS_CONTACT.map(([k,l])=>suiviChampFiche(k,l,ident[k],(kk,x)=>setIdent(o=>({...o,[kk]:x})),'de la fiche',{...champ,marginTop:2},lib)),
            ['fonction','service','site'].map(k=>CE('datalist',{key:k,id:'suivi-'+k},suiviValeursConnues(data.fiches,k).map(v=>CE('option',{key:v,value:v}))))),
          raison&&CE('p',{role:'alert',style:{color:'#c53030',fontSize:12,margin:'6px 0 0'}},raison),
          CE('h4',{style:{margin:'14px 0 6px',fontSize:13}},'Ateliers rattachés ('+f.nbAteliers+')'),
          f.nbAteliers===0&&CE('p',{style:{fontSize:12,color:'#718096',margin:0}},'Aucun atelier : la fiche reste utilisable pour un prochain atelier.'),
          data.rattachements.filter(r=>r.ficheId===f.id).sort((a,b)=>String(b.date).localeCompare(String(a.date))).map(r=>{const a=atelier(r.atelierId);return CE('div',{key:r.id,'data-rattachement':r.id,style:{borderTop:'1px solid #edf2f7',padding:'7px 0'}},
            CE('div',{style:{display:'flex',gap:8,alignItems:'center'}},
              CE('div',{role:'button',tabIndex:0,'aria-expanded':edit===r.id,'aria-label':'Modifier le rattachement du '+(r.date||''),onClick:()=>setEdit(edit===r.id?null:r.id),onKeyDown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setEdit(edit===r.id?null:r.id);}},style:{flex:1,display:'flex',gap:6,alignItems:'center',cursor:'pointer',userSelect:'none'}},
                CE('span',{style:{fontSize:12,color:'#718096',width:12}},edit===r.id?'▾':'▸'),
                CE('strong',{style:{fontSize:13}},a?(fmtDate(a.date)+' — '+(a.thematique||'atelier')):'Atelier supprimé ou hors des années chargées ('+(r.date||'?')+')')),
              CE('button',{type:'button','aria-label':'Retirer le rattachement du '+(r.date||''),onClick:()=>{if(window.confirm('Retirer ce rattachement ?'))ecrire(suiviRetirerRattachement(data,r.id));},style:{background:'none',border:'1px solid #cbd5e0',borderRadius:6,cursor:'pointer',fontSize:12,padding:'2px 8px'}},'✕ Retirer')),
            CE('div',{style:{fontSize:11,color:'#718096'}},'Outils : '+((r.outils||[]).length?suiviLibOutils(r):'—')+' · '+suiviLibNature(r)+' · '+(r.minutes||0)+' min individuelles · résolu : '+r.resolu+(r.commentaire?' · « '+r.commentaire+' »':'')),
            r.suite&&CE('div',{style:{fontSize:12,color:suiviSuiteOuverte(r)?'#92400e':'#4a5568'}},(suiviSuiteOuverte(r)?'Suite ouverte : ':'Suite terminée : ')+r.suite),
            edit===r.id&&CE(EditeurRattachement,{r,onSave:ch=>{ecrire(suiviMajRattachement(data,r.id,ch));setEdit(null);if(typeof showToast==='function')showToast('✅ Rattachement enregistré');},onCancel:()=>setEdit(null)}));}))))),
    null);
}
// Onglet « 👥 Collègues » du Dashboard (prototype) : statistiques des fiches, règles de calcul validées le 04/12/2026.
function VueStatsCollegues({entries}){
  const[data]=useSuiviData();
  const[choix,setChoix]=React.useState('tout');
  const mois=suiviStats(data,{},entries).parMois.map(g=>g.cle).filter(m=>/^\d{4}-\d{2}$/.test(m)).sort().reverse();   // mois réels des ateliers
  const annees=[...new Set(mois.map(m=>m.slice(0,4)))];
  const st=suiviStats(data,suiviPeriode(choix),entries);
  const duree=m=>m<60?m+' min':Math.floor(m/60)+' h '+String(m%60).padStart(2,'0');
  const tuile=(valeur,lib,detail)=>CE('div',{style:{flex:'1 1 130px',minWidth:130,background:'#f8fafc',border:'1px solid #e2e8f0',borderRadius:10,padding:'10px 12px',textAlign:'center'}},
    CE('div',{style:{fontSize:26,fontWeight:800,color:'#1e3a8a',lineHeight:1.1}},valeur),
    CE('div',{style:{fontSize:12,fontWeight:700,color:'#4a5568',marginTop:2}},lib),
    detail&&CE('div',{style:{fontSize:11,color:'#718096',marginTop:2}},detail));
  const tableau=(titre,lignes,colCollegues)=>CE('div',{style:{flex:'1 1 280px',minWidth:260}},
    CE('h4',{style:{margin:'12px 0 4px',fontSize:13,color:'#1e3a8a'}},titre),
    lignes.length===0?CE('p',{style:{fontSize:12,color:'#718096',margin:0}},'—'):CE('table',{style:{width:'100%',borderCollapse:'collapse',fontSize:12}},
      CE('thead',null,CE('tr',null,CE('th',{style:{textAlign:'left',padding:'4px 6px',color:'#718096'}},''),CE('th',{style:{textAlign:'right',padding:'4px 6px',color:'#718096'}},'Passages'),colCollegues&&CE('th',{style:{textAlign:'right',padding:'4px 6px',color:'#718096'}},'Collègues'))),
      CE('tbody',null,lignes.map(g=>CE('tr',{key:g.cle,style:{borderTop:'1px solid #edf2f7'}},CE('td',{style:{padding:'4px 6px',fontWeight:600}},g.cle),CE('td',{style:{padding:'4px 6px',textAlign:'right'}},g.passages),colCollegues&&CE('td',{style:{padding:'4px 6px',textAlign:'right'}},g.collegues))))));
  const r=st.resolution;
  return CE('div',null,
    CE('div',{style:{background:'#fffbeb',border:'1px solid #fcd34d',borderRadius:8,padding:'8px 10px',fontSize:12,color:'#92400e',marginBottom:10}},'Calculé à partir des fiches partagées de l\'équipe.'),
    data.fiches.length===0?CE('p',{style:{fontSize:13,color:'#718096'}},'Aucune fiche pour l\'instant. Elles se créent dans l\'onglet « Collègues » (menu), bouton « ➕ Nouveau collègue » ou « 📂 Importer ».'):CE('div',null,
      CE('label',{style:{fontSize:13,fontWeight:700,display:'flex',gap:8,alignItems:'center',flexWrap:'wrap',textTransform:'none',letterSpacing:0,color:'#2d3748',margin:'0 0 10px'}},'Période',
        CE('select',{'aria-label':'Période des statistiques collègues',style:{padding:'6px 10px',border:'1px solid #cbd5e0',borderRadius:6,fontSize:13},value:choix,onChange:e=>setChoix(e.target.value)},
          CE('option',{value:'tout'},'Toute la période'),
          annees.map(a=>CE('option',{key:a,value:a},'Année '+a)),
          mois.map(m=>CE('option',{key:m,value:m},m)))),
      CE('div',{style:{display:'flex',flexWrap:'wrap',gap:8}},
        tuile(st.collegues,'Collègues suivis','fiches avec un passage sur la période'),
        tuile(st.passages,'Passages','un collègue venu 3 fois = 3'),
        tuile(st.ateliers,'Ateliers concernés'),
        tuile(st.suitesOuvertes,'Suites ouvertes'),
        tuile(r.taux===null?'—':r.taux+' %','Taux de résolution',r.base?('Oui sur '+r.base+' (hors « sans objet » : '+r.sansObjet+')'):('aucun passage évaluable · sans objet : '+r.sansObjet)),
        tuile(duree(st.minutes),'Temps individuel','hors durée des ateliers')),
      CE('div',{style:{display:'flex',flexWrap:'wrap',gap:16}},
        tableau('Par service',st.parService,true),tableau('Par outil abordé',st.parOutil,false),tableau('Par nature',st.parNature,false),tableau('Par mois',st.parMois,true)),
      CE('details',{style:{marginTop:14,fontSize:12,color:'#4a5568'}},CE('summary',{style:{cursor:'pointer',fontWeight:700}},'Comment c\'est calculé'),
        CE('ul',{style:{margin:'6px 0 0',paddingLeft:18}},
          CE('li',null,'Collègues suivis : nombre de fiches. Un collègue venu 3 fois compte pour 1 collègue et 3 passages.'),
          CE('li',null,'Taux de résolution : « Oui » divisé par (Oui + Partiellement + Non). « Sans objet » est exclu et compté à part.'),
          CE('li',null,'Temps individuel : seulement le temps hors séance saisi dans les fiches ; la durée de l\'atelier n\'est jamais recopiée.'),
          CE('li',null,'Par outil : un passage compte pour chacun de ses outils (la somme dépasse donc le nombre de passages).'),
          CE('li',null,'Période : la date de l\'atelier auquel le passage est rattaché.')))));
}
function PanneauAtelier({panel,onClose,entries,onEntryUpdated,onRefresh,onEdit,onDuplicate,canDelete,onAskDelete,ongletInitial='detail'}){
  const[panelStatut,setPanelStatut]=React.useState('');
  const[panelInscrits,setPanelInscrits]=React.useState('');
  const[panelPresents,setPanelPresents]=React.useState('');
  const[panelThematique,setPanelThematique]=React.useState('');
  const[panelDate,setPanelDate]=React.useState('');
  const[panelHoraire,setPanelHoraire]=React.useState('');const[panelDuree,setPanelDuree]=React.useState(DUREE_DEFAUT);
  const[panelNbOrdi,setPanelNbOrdi]=React.useState('');
  const[panelPublic,setPanelPublic]=React.useState('');
  const[panelOuvert,setPanelOuvert]=React.useState('');
  // Identité de l'atelier modifiable dans le volet (demande du 05/11/2026).
  const[panelCommune,setPanelCommune]=React.useState('');const[panelLieu,setPanelLieu]=React.useState('');
  const[panelOrienteur,setPanelOrienteur]=React.useState('');const[panelConseiller,setPanelConseiller]=React.useState('');const[panelCoAnim,setPanelCoAnim]=React.useState('');const[panelStructure,setPanelStructure]=React.useState('');
  const[panelMobile,setPanelMobile]=React.useState(false);
  const[panelPrelev,setPanelPrelev]=React.useState('');
  const[panelRetour,setPanelRetour]=React.useState('');
  const[panelNote,setPanelNote]=React.useState('');
  const[panelLiens,setPanelLiens]=React.useState([]);const[lienTitre,setLienTitre]=React.useState('');const[lienUrl,setLienUrl]=React.useState('');   // AG-065
  const[lienEnvoi,setLienEnvoi]=React.useState(false);
  const panelIdRef=React.useRef(null);panelIdRef.current=panel?panel._id:null;
  // « Détail » à l'ouverture ordinaire. Un rappel de fiche ouvre « Reporting ».
  const[ongletVolet,setOngletVolet]=React.useState(ongletInitial);
  React.useEffect(()=>{setOngletVolet(ongletInitial);},[panel&&panel._id,ongletInitial]);
  // Liens Partage47 (AG-065, amendement 2 de Codex) : chaque ajout ou retrait part aussitôt par l'action
  // lienAtelier, qui modifie UN lien sur la valeur en base ; « Enregistrer » n'y touche pas.
  async function lienOp(op,l){
    if(!panel||lienEnvoi)return;
    const id=panel._id;
    setLienEnvoi(true);
    try{
      const r=await apiFetch('lienAtelier',{_id:id,op,titre:(l.titre||'').trim(),url:(l.url||'').trim()});
      if(!r||!r.ok)throw new Error((r&&r.error)||'Erreur');
      const liens=liensAtelier({liens:r.liens});
      // Vérification de Codex (19/11/2026) : le volet a pu passer à un autre atelier pendant l'attente ;
      // la réponse ne remplit que le volet de l'atelier demandé (rouvrir le même atelier reste correct).
      if(panelIdRef.current===id){setPanelLiens(liens);if(op==='ajouter'){setLienTitre('');setLienUrl('');}}
      // Rien de changé : le dire (règle 65).
      showToast(op==='renommer'?(r.deja?'ℹ️ Ce lien portait déjà ce nom':'✅ Lien renommé'):r.deja?(op==='ajouter'?'ℹ️ Ce lien était déjà attaché à l\'atelier':'ℹ️ Ce lien était déjà retiré'):(op==='ajouter'?'✅ Lien ajouté':'✅ Lien retiré de l\'atelier'));
      // Seuls les liens changent dans l'état local : recopier l'entrée capturée avant l'attente
      // rétablissait d'anciennes valeurs des autres champs (vérification de Codex, 19/11/2026).
      if(window.__entreeSauvegardee)window.__entreeSauvegardee({_id:id,liens});
    }catch(err){showToast('❌ '+err.message,false);}
    finally{setLienEnvoi(false);}
  }
  const[panelBilan,setPanelBilan]=React.useState({});
  const[qrAvis,setQrAvis]=React.useState(null);
  const[saving,setSaving]=React.useState(false);
  // Réinitialise les champs à chaque atelier ouvert (ce que faisait openPanel).
  React.useEffect(()=>{if(!panel)return;const e=panel;setPanelStatut(e.statut);setPanelInscrits(e.inscrits===undefined||e.inscrits===''?'':String(e.inscrits));setPanelPresents(e.presents===undefined||e.presents===''?'':String(e.presents));setPanelThematique(e.thematique||'');setPanelNote(e.remarques||'');setPanelLiens(liensAtelier(e));setLienTitre('');setLienUrl('');setPanelDate(normalizeDate(e.date)||'');setPanelHoraire(normalizeHoraire(e.horaire)||'');setPanelDuree(parseInt(e.duree)||DUREE_DEFAUT);setPanelBilan(e.fiche_bilan&&typeof e.fiche_bilan==='object'?e.fiche_bilan:{});setPanelNbOrdi(e.nb_ordinateurs===undefined||e.nb_ordinateurs===''||e.nb_ordinateurs===null?'':String(e.nb_ordinateurs));setPanelPublic(e.public||'');setPanelOuvert(e.ouvert_a_tous==='Oui'?'Oui':'Non');setPanelCommune(e.commune||'');setPanelLieu(e.lieu||'');setPanelOrienteur(e.orienteur||'');setPanelConseiller(e.conseiller||'');setPanelCoAnim(e.co_animateur||'');setPanelStructure(e.structure_partenaire||'');setPanelMobile(matIncludes(e.materiel,'Classe mobile'));setPanelPrelev(normalizeDate(e.date_prelevement_materiel)||'');setPanelRetour(normalizeDate(e.date_retour_materiel)||'');},[panel]);
  const closePanel=onClose;
  async function savePanel(){
    if(!panel)return;if(!panelDate){showToast('❌ Date requise',false);return;}if(panelMobile&&!(parseInt(panelNbOrdi)>0)){showToast('❌ Ordinateurs prêtés requis avec la Classe mobile',false);return;}
    if(panelStatut==='Réalisé'&&panel.statut!=='Réalisé'&&ficheBilanVide(panelBilan)&&await demanderFicheBilan({...panel,date:panelDate})==='remplir'){
      setOngletVolet('reporting');setTimeout(()=>{const f=document.getElementById('fiche-bilan-volet');if(f)f.scrollIntoView({behavior:'smooth',block:'start'});},60);return;
    }
    // Date déplacée sur un jour férié (AG-054) : confirmation, comme à la saisie.
    const ferieVolet=panelStatut!=='Annulé'&&panelDate!==panel.date?ferieDe(panelDate):'';
    if(ferieVolet&&!window.confirm('Le '+fmtDate(panelDate)+' est férié ('+ferieVolet+').\n\nEnregistrer quand même ?'))return;
    // Vacances scolaires (AG-057) : date ou orienteur changés sur un atelier de collège.
    // Valeurs qui seront enregistrées, public compris (Codex, vérification d'AG-057).
    const orientVolet=(panelOrienteur||'').trim()||panel.orienteur,pubVolet=panelPublic||panel.public;
    const vacVolet=panelStatut!=='Annulé'&&(panelDate!==panel.date||orientVolet!==panel.orienteur||pubVolet!==panel.public)&&atelierCollege({...panel,orienteur:orientVolet,public:pubVolet})
      ?vacancesDe(panelDate,calendrierScolaire()):'';
    if(vacVolet&&!window.confirm('Le '+fmtDate(panelDate)+' tombe pendant les vacances scolaires ('+vacVolet+', académie de Bordeaux) : atelier avec un collège.\n\nEnregistrer quand même ?'))return;
    if(vacVolet===null&&!window.confirm('Vacances scolaires non vérifiables le '+fmtDate(panelDate)+' (calendrier officiel non publié ou indisponible) : atelier avec un collège.\n\nEnregistrer quand même ?'))return;
    setSaving(true);
    try{
      const updated={...panel,liens:panelLiens,fiche_bilan:Object.keys(panelBilan||{}).length?panelBilan:'',statut:panelStatut,inscrits:panelInscrits===''?'':parseInt(panelInscrits)||0,presents:panelPresents===''?'':parseInt(panelPresents)||0,thematique:panelThematique,date:panelDate,horaire:panelHoraire,ampm:ampmDepuisHoraire(panelHoraire)||panel.ampm,duree:parseInt(panelDuree)||DUREE_DEFAUT,commune:panelCommune.trim()||panel.commune,lieu:panelLieu.trim()||panel.lieu,orienteur:panelOrienteur.trim()||panel.orienteur,conseiller:panelConseiller||panel.conseiller,co_animateur:panelStructure?'':(panelCoAnim===panelConseiller?'':panelCoAnim),structure_partenaire:panelStructure,public:panelPublic,ouvert_a_tous:OUVERT_A_TOUS_CHOIX.includes(panelOuvert)?panelOuvert:(panel.ouvert_a_tous||'Non'),nb_ordinateurs:panelMobile?(panelNbOrdi===''?'':parseInt(panelNbOrdi)||0):'',date_prelevement_materiel:panelMobile?panelPrelev:'',date_retour_materiel:panelMobile?panelRetour:'',remarques:panelNote,materiel:matierePanneau(panel,panelMobile).join('|')};
      const res=await apiFetch('saveEntry',{entry:updated});
      if(!res.ok)throw new Error(res.error);
      showToast('✅ Mis à jour');closePanel();
      // GAS vient de confirmer l'écriture : relancer un getAll complet pour
      // relire ce qu'on a écrit soi-même faisait payer deux allers-retours au
      // lieu d'un, et le second au pire tarif (actionSaveEntry invalide le
      // cache getAll juste avant, donc la relecture repart de la feuille).
      // On applique la même entrée localement, comme le fait déjà la création
      // d'atelier. `materiel` repart en tableau, et c'est celui qui vient
      // d'être enregistré (case Classe mobile comprise) — panel.materiel, qui
      // servait ici, réaffichait l'ancien jusqu'au rechargement (26/09/2026).
      // Le prochain rechargement réel (auto 5 min, changement d'année, bouton
      // Rafraîchir) resynchronise avec la feuille.
      // onEntryUpdated (NEWGEN) ou, à défaut, entreeSauvegardee (les deux applis).
      const loc={...updated,materiel:matierePanneau(panel,panelMobile)};
      if(onEntryUpdated) onEntryUpdated(loc); else entreeSauvegardee(loc,onRefresh);
    }catch(err){showToast('❌ '+err.message,false);}
    finally{setSaving(false);}
  }
  return CE(React.Fragment,null,
    panel&&CE('div',{className:'side-panel-overlay',onClick:closePanel}),
    CE('div',{className:'side-panel'+(panel?' open':'')},
      panel&&CE(React.Fragment,null,
        CE('div',{className:'side-panel-header'},
          CE('h3',null,'Détail / Mise à jour'),
          CE('button',{onClick:closePanel,style:{background:'none',border:'none',fontSize:18,cursor:'pointer',color:'#718096'}},'✕')
        ),
        CE('div',{className:'sp-onglets',role:'tablist'},
          [['detail','📋 Détail'],['reporting','📊 Reporting'],['collegues','👥 Collègues']].map(([cle,lib])=>CE('button',{key:cle,type:'button',role:'tab','aria-selected':ongletVolet===cle,className:'sp-onglet'+(ongletVolet===cle?' actif':''),onClick:()=>setOngletVolet(cle)},lib))),
        CE('div',{className:'side-panel-body'},
          ongletVolet==='detail'&&CE(React.Fragment,null,
          // v9.0 : Flux de clôture rapide — toujours visible
          CE('div',{className:'cloture-banner',style:{background:isRetard(panel)?'#fffbeb':'#f0f4ff',borderColor:isRetard(panel)?'#fcd34d':'#bfdbfe'}},
            CE('div',{className:'cloture-title',style:{color:isRetard(panel)?'#92400e':'#1e3a8a'}},isRetard(panel)?'⚠️ Atelier passé — à clôturer':'⚡ Changement rapide de statut'),
            CE('div',{className:'cloture-btns'},
              // Statut actuel mis en avant (05/10/2026) : coche et contour
              // épais ; les autres estompés tant que l'un d'eux est choisi.
              CLOTURE_PRESETS.map(p=>{const choisi=panelStatut===p.statut,unChoisi=CLOTURE_PRESETS.some(x=>x.statut===panelStatut);
                return CE('button',{key:p.statut,className:'cloture-btn','aria-pressed':choisi,style:{background:p.bg,color:p.color,opacity:choisi||!unChoisi?1:.4,outline:choisi?'3px solid #1e3a8a':'none',outlineOffset:choisi?2:0,boxShadow:choisi?'0 2px 8px rgba(30,58,138,.35)':'none'},onClick:()=>setPanelStatut(p.statut)},(choisi?'✓ ':'')+p.label);})
            ),
            CE('div',{style:{fontSize:12,color:'#334155',marginTop:8}},'Statut actuel : ',CE('strong',null,panelStatut||'—'),
              panelStatut!==panel.statut&&CE('span',{style:{color:'#b45309',fontWeight:600}},' (pas encore enregistré)'))
          ),
          CE('div',{style:{fontSize:13,fontWeight:700,color:'#1a202c',marginBottom:8}},panel.thematique),
          CE('div',{className:'sp-field'},CE('label',null,'Commune'),CE(ComboCommune,{value:panelCommune,onChange:setPanelCommune,hasError:false})),
          CE('div',{className:'sp-field'},CE('label',null,'Lieu'),
            CE('input',{type:'text',value:panelLieu,onChange:e=>setPanelLieu(e.target.value),placeholder:'Salle, médiathèque, établissement…',style:{width:'100%',padding:'8px 10px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:13}})),
          CE('div',{className:'sp-field'},CE('label',null,'Orienteur'),CE(ComboOrienteur,{value:panelOrienteur,onChange:setPanelOrienteur,entries,hasError:false})),
          CE('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}},
            CE('div',{className:'sp-field'},CE('label',null,'Conseiller'),
              CE('select',{value:panelConseiller,onChange:e=>setPanelConseiller(e.target.value),style:{width:'100%',padding:'8px 10px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:13}},
                [...CONSEILLERS,...(panelConseiller&&!CONSEILLERS.includes(panelConseiller)?[panelConseiller]:[])].map(c=>CE('option',{key:c,value:c},c)))),
            CE('div',{className:'sp-field'},CE('label',null,'Co-animateur'),
              CE('select',{value:panelStructure?'§'+panelStructure:panelCoAnim,onChange:e=>{const v=e.target.value;if(v.charAt(0)==='§'){setPanelCoAnim('');setPanelStructure(v.slice(1));}else{setPanelCoAnim(v);setPanelStructure('');}},style:{width:'100%',padding:'8px 10px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:13}},
                CE('option',{value:''},'— Aucun —'),
                [...CONSEILLERS,...(panelCoAnim&&!CONSEILLERS.includes(panelCoAnim)?[panelCoAnim]:[])].filter(c=>c!==panelConseiller).map(c=>CE('option',{key:c,value:c},c)),
                (STRUCTURES.length>0||panelStructure)&&CE('optgroup',{label:'Structures partenaires'},
                  [...STRUCTURES,...(panelStructure&&!STRUCTURES.includes(panelStructure)?[panelStructure]:[])].map(c=>CE('option',{key:'§'+c,value:'§'+c},c)))))),
          panel.materiel&&panel.materiel.length>0&&CE('div',{style:{marginTop:10,marginBottom:4}},
            CE('div',{style:{fontSize:11,fontWeight:700,color:'#718096',marginBottom:4}},'MATÉRIEL'),
            panel.materiel.map(m=>CE('span',{key:m,className:'mat-chip'},m))
          ),
          CE('hr',{style:{border:'none',borderTop:'1px solid #e2e8f0',margin:'12px 0'}}),
          CE('div',{className:'sp-field'},CE('label',null,'Statut *'),
            CE('select',{value:panelStatut,onChange:e=>setPanelStatut(e.target.value),style:{width:'100%',padding:'8px 10px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:13}},
              STATUTS.map(s=>CE('option',{key:s,value:s},s)))),
          CE('div',{className:'sp-field'},CE('label',null,"Nombre d'inscrits"),
            CE('input',{type:'number',min:0,value:panelInscrits,onChange:e=>setPanelInscrits(e.target.value),style:{width:'100%',padding:'8px 10px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:13},placeholder:'0'})),
          CE('div',{className:'sp-field'},CE('label',null,'Nombre de présents'),
            CE('input',{type:'number',min:0,value:panelPresents,onChange:e=>setPanelPresents(e.target.value),style:{width:'100%',padding:'8px 10px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:13},placeholder:'0'})),
          // Modifiables ici depuis le 26/09/2026 (demande de l'utilisateur) :
          // date, horaire (AM/PM d'après l'horaire), durée, public, ordinateurs ;
          // thématique en auto-proposition comme dans le formulaire.
          CE('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}},
            CE('div',{className:'sp-field'},CE('label',null,'Date *'),
              CE('input',{type:'date',value:panelDate,onChange:e=>setPanelDate(e.target.value),style:{width:'100%',padding:'8px 10px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:13}})),
            CE('div',{className:'sp-field'},CE('label',null,'Horaire'),
              CE('input',{type:'time',value:panelHoraire,onChange:e=>setPanelHoraire(e.target.value),style:{width:'100%',padding:'8px 10px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:13}})),
            CE('div',{className:'sp-field'},CE('label',null,'Durée *'),
              CE('select',{value:panelDuree,onChange:e=>setPanelDuree(parseInt(e.target.value)),style:{width:'100%',padding:'8px 10px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:13}},
                DUREES_ATELIER.map(d=>CE('option',{key:d,value:d},fmtDuree(d)))))),
          CE('div',{className:'sp-field'},CE('label',null,'Type de public'),
            CE('select',{value:panelPublic,onChange:e=>setPanelPublic(e.target.value),style:{width:'100%',padding:'8px 10px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:13}},
              CE('option',{value:''},'—'),
              [...PUBLICS,...(panelPublic&&!PUBLICS.includes(panelPublic)?[panelPublic]:[])].map(x=>CE('option',{key:x,value:x},x)))),
          // Ouvert à tous (AG-047), sous le type de public (demande du 04/11/2026).
          CE('div',{className:'sp-field'},CE('label',null,'Ouvert à tous'),
            CE('div',{role:'radiogroup','aria-label':'Ouvert à tous',style:{display:'flex',gap:8}},
              OUVERT_A_TOUS_CHOIX.map(v=>{const chk=panelOuvert===v;
                return CE('button',{key:v,type:'button',role:'radio','aria-checked':chk,onClick:()=>setPanelOuvert(v),style:{padding:'6px 18px',border:'1.5px solid '+(chk?'#1e3a8a':'#e2e8f0'),borderRadius:20,cursor:'pointer',fontSize:13,fontWeight:700,color:chk?'#1e3a8a':'#718096',background:chk?'#eff6ff':'#fff'}},v);}))),
          // Classe mobile : case comme dans le formulaire ; le nombre
          // d'ordinateurs n'apparaît (et ne compte) que si elle est cochée.
          CE('label',{style:{display:'flex',alignItems:'center',justifyContent:'flex-start',gap:8,fontSize:13,fontWeight:600,cursor:'pointer',margin:'4px 0',width:'auto'}},
            CE('input',{type:'checkbox',checked:panelMobile,onChange:e=>setPanelMobile(e.target.checked),style:{width:18,height:18,margin:0,flex:'none'}}),CE('span',null,'Classe mobile')),
          panelMobile&&CE('div',{className:'sp-field'},CE('label',null,"Ordinateurs prêtés *"),
            CE('input',{type:'number',min:1,max:10,value:panelNbOrdi,onChange:e=>setPanelNbOrdi(e.target.value),style:{width:'100%',padding:'8px 10px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:13},placeholder:'Ex : 4'})),
          // Facultatives, comme dans le formulaire : sans elles le prêt ne
          // couvre que le jour de l'atelier (periodePretMateriel).
          panelMobile&&CE('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}},
            CE('div',{className:'sp-field'},CE('label',null,'Prélèvement ordi'),
              CE('input',{type:'date',value:panelPrelev,onChange:e=>setPanelPrelev(e.target.value),style:{width:'100%',padding:'8px 10px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:13}})),
            CE('div',{className:'sp-field'},CE('label',null,'Retour ordi'),
              CE('input',{type:'date',value:panelRetour,onChange:e=>setPanelRetour(e.target.value),style:{width:'100%',padding:'8px 10px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:13}}))),
          parseInt(panel.nb_ordinateurs)>0&&(panel.date_prelevement_materiel||panel.date_retour_materiel)&&CE('div',{className:'sp-info-row'},CE('span',null,'Période de prêt'),CE('span',null,fmtPeriode(periodePretMateriel(panel).debut,periodePretMateriel(panel).fin))),
          // Conflit de matériel si l'on enregistre (26/09/2026) : même contrôle
          // que l'onglet Anomalies, sur l'atelier tel qu'il sera enregistré.
          (()=>{const c=typeof conflitsDeLEntree==='function'?conflitsDeLEntree(entries,{...panel,date:panelDate,horaire:panelHoraire,ampm:ampmDepuisHoraire(panelHoraire)||panel.ampm,duree:parseInt(panelDuree)||DUREE_DEFAUT,materiel:matierePanneau(panel,panelMobile),nb_ordinateurs:panelMobile?(panelNbOrdi===''?'':parseInt(panelNbOrdi)||0):'',date_prelevement_materiel:panelMobile?panelPrelev:'',date_retour_materiel:panelMobile?panelRetour:''},typeof findOrdinateursConflicts==='function'?findOrdinateursConflicts:null,null):{ordi:[],mobile:[]};
            if(!c.ordi.length&&!c.mobile.length)return null;
            return CE('div',{style:{background:'#fff7ed',border:'1px solid #fed7aa',borderRadius:8,padding:'8px 10px',fontSize:12,color:'#9a3412',display:'flex',flexDirection:'column',gap:4}},
              CE('strong',null,'⚠️ Conflit de matériel si vous enregistrez :'),
              c.ordi.map(g=>CE('div',{key:'o'+g.date},'🖥️ '+fmtPeriode(g.date,g.dateFin)+' '+quandConflitOrdi(g)+' : '+g.total+' ordinateurs demandés au même moment sur '+STOCK_ORDINATEURS+' en stock')),
              c.mobile.map(g=>CE('div',{key:'m'+g.date},'📦 '+fmtDate(g.date)+' : Classe mobile aussi réservée par '+[...new Set(g.entries.filter(x=>x._id!==panel._id).map(x=>x.conseiller))].join(', '))),
              CE('div',{style:{color:'#6b7280'}},'Enregistrement possible : à régler ensuite dans Gestion ordi ou Anomalies.'));})(),
          CE('div',{className:'sp-field'},CE('label',null,'Thématique'),
            CE(ComboThematique,{value:panelThematique,onChange:setPanelThematique,entries:entries})),
          CE('div',{className:'sp-field'},CE('label',null,'Remarques'),
            CE('textarea',{value:panelNote,onChange:e=>setPanelNote(e.target.value),rows:3,placeholder:'Ajouter une note…',style:{width:'100%',padding:'8px 10px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:13,resize:'vertical'}})),
          ),
          // Onglet Reporting (20/11/2026) : liens Partage47, fiche bilan, QR code des avis.
          ongletVolet==='collegues'&&CE(SuiviCollegues,{atelier:panel}),
          ongletVolet==='reporting'&&CE(React.Fragment,null,
          // Avis des stagiaires (AG-021, 04/10/2026) : QR code de l'atelier, en tête de l'onglet et quel que soit
          // le statut : il sert pendant l'atelier, le statut est souvent changé le lendemain ou plus tard (20/11/2026).
          CE('button',{className:'btn btn-secondary btn-sm',style:{width:'100%',marginBottom:12,padding:'10px',fontSize:14,fontWeight:700,background:'#f5f3ff',color:'#6d28d9',border:'1.5px solid #c4b5fd',borderRadius:10},onClick:()=>setQrAvis(panel)},'📱 QR code des avis stagiaires'),
          // Liens Partage47 (AG-065, 19/11/2026) : aucun fichier chez nous, seulement l'adresse ; un lien
          // n'est cliquable qu'après lienPartageValide (pas de « javascript: », pas d'autre site). Écrits par lienOp.
          // Cartouche bleue, distincte de la fiche bilan (verte), demande de l'utilisateur du 19/11/2026.
          CE('div',{className:'sp-field',style:{border:'1.5px solid #bfdbfe',background:'#eff6ff',borderRadius:10,padding:'10px 12px'}},
            CE('div',{style:{fontSize:13,fontWeight:700,color:'#1e40af',marginBottom:6}},'📎 Liens Partage47',
              CE('span',{style:{fontWeight:400,color:'#3b5ba9'}},' (feuille de présence, résultats de quiz, etc.)')),
            // Limite affichée (demande de l'utilisateur, 20/11/2026) : LIENS_MAX, la même que l'API (API_LIENS_MAX).
            CE('div',{style:{fontSize:11,color:'#64748b',marginBottom:4}},panelLiens.length+' lien'+(panelLiens.length>1?'s':'')+' sur '+LIENS_MAX+' maximum par atelier'),
            panelLiens.length===0&&CE('div',{style:{fontSize:12,color:'#94a3b8',marginBottom:4}},'Aucun lien.'),
            panelLiens.map((l,i)=>CE('div',{key:i,style:{display:'flex',gap:6,alignItems:'center',marginBottom:4,fontSize:13,minWidth:0}},
              CE('a',{href:lienPartageValide(l.url)?l.url:undefined,target:'_blank',rel:'noopener noreferrer',style:{flex:1,minWidth:0,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',color:'#2563eb'}},'📄 '+(l.titre||'Document')),
              // Renommer un lien (23/11/2026, demande de l'utilisateur) : même action dédiée, titre seul modifié.
              CE('button',{type:'button',className:'btn btn-secondary btn-sm',disabled:lienEnvoi,title:'Renommer le lien','aria-label':'Renommer le lien '+(l.titre||'Document'),onClick:()=>{
                const nv=window.prompt('Nouveau nom du lien (80 caractères au plus) :',l.titre||'');
                if(nv===null)return;
                const t=nv.trim();if(!t){showToast('❌ Le nom ne peut pas être vide',false);return;}
                lienOp('renommer',{...l,titre:t.slice(0,80)});
              }},'✏️'),
              CE('button',{type:'button',className:'btn btn-secondary btn-sm',disabled:lienEnvoi,onClick:()=>lienOp('retirer',l),'aria-label':'Retirer le lien '+(l.titre||'Document')},'✕'))),
            panelLiens.length>=LIENS_MAX&&CE('div',{style:{fontSize:12,color:'#b45309',marginTop:4}},'Maximum atteint ('+LIENS_MAX+' liens) : retirez-en un pour en ajouter un autre.'),
            panelLiens.length<LIENS_MAX&&CE('div',{style:{display:'grid',gap:4}},
              CE('input',{type:'text',value:lienTitre,maxLength:80,onChange:e=>setLienTitre(e.target.value),placeholder:'Titre (ex. Résultats PIX)',style:{padding:'6px 8px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:13}}),
              CE('div',{style:{display:'flex',gap:6}},
                CE('input',{type:'url',value:lienUrl,onChange:e=>setLienUrl(e.target.value),placeholder:'https://partage.lotetgaronne.fr/…',style:{flex:1,minWidth:0,padding:'6px 8px',border:'1.5px solid '+(lienUrl&&!lienPartageValide(lienUrl)?'#ef4444':'#e2e8f0'),borderRadius:6,fontSize:13}}),
                CE('button',{type:'button',className:'btn btn-secondary btn-sm',disabled:lienEnvoi||!lienPartageValide(lienUrl),onClick:()=>lienOp('ajouter',{titre:lienTitre,url:lienUrl})},lienEnvoi?'…':'+ Ajouter')),
              lienUrl&&!lienPartageValide(lienUrl)&&CE('div',{style:{fontSize:11,color:'#b91c1c'}},lienPartageRaison(lienUrl)),
              CE('div',{style:{fontSize:11,color:'#64748b'}},'Chaque ajout ou retrait est enregistré aussitôt. Retirer un lien l\'enlève de l\'atelier : le partage reste actif dans Partage47, à supprimer là-bas. Fichier nominatif (diagnostic PIX…) : préférez un partage protégé par mot de passe.'))),
          // Fiche bilan (AG-020, 04/10/2026) : remplissable dès l'ouverture, quel que soit le statut (20/11/2026 :
          // passé en « Réalisé », l'atelier quitte souvent l'Historique filtré). Bilan mensuel et rappels ne
          // comptent toujours que les ateliers « Réalisé » (bilan.php, rappels.php, logic.js).
          CE('div',{id:'fiche-bilan-volet'},CE(FicheBilan,{valeur:panelBilan,onChange:setPanelBilan})),
          )
        ),
        ongletVolet!=='collegues'&&CE('div',{className:'side-panel-footer',style:{flexDirection:'column',gap:8}},
          CE('button',{className:'btn btn-primary',style:{width:'100%',padding:'12px',fontSize:15,fontWeight:700,background:'#16a34a',borderColor:'#16a34a'},onClick:savePanel,disabled:saving},saving?'…':'💾 Enregistrer'),
          CE('div',{style:{display:'flex',gap:6}},
            canDelete&&onAskDelete&&CE('button',{className:'btn btn-danger btn-sm',onClick:()=>{onAskDelete(panel);closePanel();}},'Supprimer'),
            onDuplicate&&CE('button',{className:'btn btn-secondary btn-sm',style:{background:'#eff6ff',color:'#1d4ed8',border:'1px solid #bfdbfe'},onClick:()=>{onDuplicate(panel);closePanel();}},'📋 Dupliquer'),
            CE('button',{className:'btn btn-secondary btn-sm',style:{flex:1},onClick:()=>{onEdit(panel._id);closePanel();}},'Éditer complet')
          )
        )
      )
    ),
    qrAvis&&CE(ModaleAvisQR,{atelier:qrAvis,onClose:()=>setQrAvis(null)})
  );
}

// Fenêtre du QR code des avis (AG-021) : jeton demandé à l'ouverture
// (jamais au démarrage), QR dessiné dans le navigateur, résumé des avis.
// Avis papier recopié par le conseiller (amendement D d'AG-021) : mêmes
// questions que avis.html, sans fenêtre de dates, marqué « papier ».
const AVIS_QUESTIONS=[
  ['attentes','Attentes (étoiles)',['1','2','3','4','5']],
  ['rythme','Rythme',['Trop lent','Adapté','Trop rapide']],
  ['clarte','Clarté (étoiles)',['1','2','3','4','5']],
  ['aise','Plus à l\'aise',['Non','Un peu','Oui']],
  ['autonomie','Refaire seul(e)',['Oui','Avec de l\'aide','Non']],
  ['sujet','Sujet souhaité',['Smartphone','Messagerie','Démarches en ligne','Sécurité','Intelligence artificielle','Autre']],
];
function FormulaireAvisPapier({atelierId,onEnregistre}){
  const vide={};
  const[r,setR]=React.useState(vide);
  const[envoi,setEnvoi]=React.useState(false);
  const champ={width:'100%',padding:'6px 8px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:13};
  async function envoyer(){
    setEnvoi(true);
    try{
      const res=await apiFetch('saisirAvisPapier',{_id:atelierId,...r,sujet:JSON.stringify(r.sujet||[]),sujet_autre:(r.sujet||[]).includes('Autre')?(r.sujet_autre||''):''});
      if(!res||!res.ok)throw new Error((res&&res.error)||'Erreur');
      const maj=await apiFetch('jetonAvis',{_id:atelierId});
      if(maj&&maj.ok)onEnregistre(maj.avis);
      showToast('✅ Avis papier enregistré');setR(vide);
    }catch(e){showToast('❌ '+(e.message||'Erreur réseau'),false);}
    finally{setEnvoi(false);}
  }
  return CE('div',{style:{textAlign:'left',border:'1.5px dashed #99f6e4',borderRadius:10,padding:10,marginBottom:12,display:'grid',gap:6}},
    AVIS_QUESTIONS.map(([k,lib,choix])=>k==='sujet'
      // Sujets : plusieurs choix, comme avis.html (AG-035, 27/10/2026).
      ?CE('fieldset',{key:k,style:{border:0,padding:0,margin:0,fontSize:12,fontWeight:600,color:'#334155'}},CE('legend',{style:{padding:0}},lib+' (plusieurs choix)'),
        CE('div',{style:{display:'flex',flexWrap:'wrap',gap:'4px 12px',fontWeight:400}},choix.map(c=>CE('label',{key:c,style:{display:'flex',alignItems:'center',gap:4}},
          CE('input',{type:'checkbox',checked:(r.sujet||[]).includes(c),onChange:e=>setR(x=>({...x,sujet:choix.filter(v=>v===c?e.target.checked:(x.sujet||[]).includes(v))}))}),c))))
      :CE('label',{key:k,style:{fontSize:12,fontWeight:600,color:'#334155'}},lib,
      CE('select',{value:r[k]||'',onChange:e=>setR(x=>({...x,[k]:e.target.value})),style:champ},CE('option',{value:''},'—'),choix.map(c=>CE('option',{key:c,value:c},c))))),
    (r.sujet||[]).includes('Autre')&&CE('input',{type:'text',maxLength:60,placeholder:'Lequel ?',value:r.sujet_autre||'',onChange:e=>setR(x=>({...x,sujet_autre:e.target.value})),style:champ}),
    CE('textarea',{rows:2,maxLength:500,placeholder:'Remarque (sans aucun nom)',value:r.remarque||'',onChange:e=>setR(x=>({...x,remarque:e.target.value})),style:champ}),
    CE('button',{type:'button',className:'btn btn-primary btn-sm',disabled:envoi||!Object.values(r).some(v=>Array.isArray(v)?v.length:v),onClick:envoyer},envoi?'…':'Enregistrer cet avis papier'));
}

function ModaleAvisQR({atelier,onClose}){
  const[papier,setPapier]=React.useState(false);
  const[etat,setEtat]=React.useState(null);
  const[qr,setQr]=React.useState('');
  React.useEffect(()=>{let vivant=true;
    (async()=>{try{
      await window.chargerScriptUneFois('vendor/qrcode-generator-2.0.4/qrcode.js');
      const r=await apiFetch('jetonAvis',{_id:atelier._id});
      if(!vivant)return;
      if(!r||!r.ok){setEtat({erreur:(r&&r.error)||'Erreur'});return;}
      const url=urlAvisPour(location.origin,location.pathname,r.jeton);
      const q=qrcode(0,'M');q.addData(url);q.make();
      setQr(q.createSvgTag({cellSize:8,margin:2,scalable:true}));setEtat({url,avis:r.avis,plafond:r.plafond,ouvert_du:r.ouvert_du,ouvert_au:r.ouvert_au});
    }catch(e){if(vivant)setEtat({erreur:e.message||'Erreur réseau'});}})();
    return()=>{vivant=false;};},[atelier._id]);
  const titre=`${atelier.thematique||'Atelier'} — ${fmtDate(atelier.date)}${atelier.commune?' — '+atelier.commune:''}`;
  function imprimer(){
    const w=window.open('','_blank');if(!w){showToast('Autorisez les fenêtres pour ce site',false);return;}
    w.document.write(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><title>Votre avis</title><style>body{font-family:Arial,sans-serif;text-align:center;padding:30px}h1{color:#0f6e7a}svg{width:70vmin;height:70vmin}p{font-size:18px}</style></head><body><h1>Votre avis nous intéresse</h1><p>${htmlEsc(titre)}</p>${qr}<p>Scannez ce code avec l'appareil photo de votre téléphone.<br>Une minute, anonyme.</p><script>window.print();<\/script></body></html>`);
    w.document.close();
  }
  const a=etat&&etat.avis;
  return CE('div',{onClick:onClose,style:{position:'fixed',inset:0,background:'rgba(15,23,42,.55)',zIndex:4000,display:'flex',alignItems:'center',justifyContent:'center',padding:16}},
    CE('div',{onClick:e=>e.stopPropagation(),style:{background:'#fff',borderRadius:14,padding:18,width:'100%',maxWidth:420,maxHeight:'92vh',overflowY:'auto',textAlign:'center'}},
      CE('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:6}},
        CE('strong',{style:{fontSize:15,color:'#0f766e'}},'📱 Avis des stagiaires'),
        CE('button',{type:'button',onClick:onClose,'aria-label':'Fermer',style:{border:'none',background:'none',fontSize:20,cursor:'pointer',color:'#64748b'}},'×')),
      CE('div',{style:{fontSize:12,color:'#64748b',marginBottom:10}},titre),
      !etat&&CE('div',{style:{padding:30,color:'#64748b'}},'Préparation du QR code…'),
      etat&&etat.erreur&&CE('div',{style:{color:'#b91c1c',padding:20}},'❌ '+etat.erreur),
      etat&&!etat.erreur&&CE(React.Fragment,null,
        CE('div',{style:{width:'min(78vw,300px)',margin:'0 auto'},dangerouslySetInnerHTML:{__html:qr}}),
        CE('div',{style:{fontSize:11,color:'#64748b',wordBreak:'break-all',margin:'6px 0 10px'}},etat.url),
        CE('div',{style:{display:'flex',gap:6,justifyContent:'center',flexWrap:'wrap',marginBottom:12}},
          CE('button',{type:'button',className:'btn btn-primary btn-sm',onClick:imprimer},'🖨️ Imprimer / projeter'),
          CE('button',{type:'button',className:'btn btn-secondary btn-sm',onClick:()=>setPapier(p=>!p)},papier?'Fermer la saisie papier':'✍️ Saisir un avis papier')),
        papier&&CE(FormulaireAvisPapier,{atelierId:atelier._id,onEnregistre:avis=>setEtat(e=>({...e,avis}))}),
        CE('div',{style:{textAlign:'left',background:'#f8fafc',borderRadius:10,padding:'10px 12px',fontSize:13}},
          CE('div',{style:{fontWeight:700,marginBottom:4}},(a.n?`${a.n} avis reçu${a.n>1?'s':''}`:'Aucun avis pour l\'instant')+(etat.plafond?` — ${etat.plafond} au plus`:'')),
          etat.plafond&&CE('div',{style:{fontSize:11,color:'#64748b',marginBottom:4}},'Un avis par présent (à défaut, par inscrit) : mettez à jour le nombre de présents si un stagiaire ne peut plus répondre.'),
          a.masque&&CE('div',{style:{fontSize:12,color:'#64748b'}},`Résultats visibles à partir de ${a.seuil||3} avis, pour que personne ne soit reconnu.`),
          a.n>0&&!a.masque&&CE('div',null,`Attentes : ${a.attentes??'—'}/5 · Clarté : ${a.clarte??'—'}/5`),
          a.n>0&&!a.masque&&CE('div',null,`Plus à l'aise : ${a.aise_oui}/${a.n} · Autonomes : ${a.autonomie_oui}/${a.n}`),
          (a.remarques||[]).length>0&&CE('div',{style:{marginTop:6,color:'#475569'}},a.remarques.map((t,i)=>CE('div',{key:i,style:{fontStyle:'italic'}},'« '+t+' »')))),
        (()=>{const auj=todayLocal(),du=etat.ouvert_du,au=etat.ouvert_au;
          const ouvert=du&&au&&auj>=du&&auj<=au;
          return CE('div',{style:{fontSize:12,marginTop:8,padding:'6px 8px',borderRadius:8,background:ouvert?'#f0fdf4':'#fff7ed',color:ouvert?'#166534':'#9a3412'}},
            (ouvert?'✅ Questionnaire ouvert':'⏳ Questionnaire fermé aujourd\'hui')+` — du ${fmtDate(du)} au ${fmtDate(au)} (du jour de l'atelier à 30 jours après). Avis anonymes.`
            +(ouvert?'':' La saisie papier reste possible.'));})())));
}

// ═══════════════════════════════════════════════════════════
// VUE HISTORIQUE — v9.0 : duplication + flux de clôture
// ═══════════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════
// SÉLECTION MULTIPLE — Historique (02/10/2026)
// Supprimer tout un cycle d'un coup : on filtre, on coche, on supprime.
// Un appel « delete » par atelier, l'un après l'autre (jamais doublé) ;
// chaque atelier passe par la corbeille (30 jours), comme une suppression
// simple. Aucune donnée nouvelle en base.
// ═══════════════════════════════════════════════════════════
function BarreSelection({actif,setActif,sel,setSel,filtered}){
  const[enCours,setEnCours]=React.useState('');
  const[statutGroupe,setStatutGroupe]=React.useState('');
  const n=filtered.filter(e=>sel.has(e._id)).length;   // cochés encore visibles
  const bouton={padding:'6px 12px',borderRadius:8,border:'1px solid #cbd5e1',background:'#fff',cursor:'pointer',fontSize:12,fontWeight:700,color:'#334155'};
  if(!actif)return CE('div',{style:{display:'flex',justifyContent:'flex-end',margin:'6px 0'}},
    CE('button',{type:'button',style:bouton,onClick:()=>{setSel(new Set());setActif(true);}},'☑ Sélectionner plusieurs ateliers'));
  async function supprimer(){
    const ids=filtered.filter(e=>sel.has(e._id)).map(e=>e._id);
    if(!ids.length)return;
    if(!window.confirm(`Supprimer ${ids.length} atelier(s) ?\n\nIls restent récupérables 30 jours dans la Corbeille.\nPour un atelier que vous n'animiez ni ne co-animiez, contactez l'administrateur.`))return;
    let ok=0,ko=0;
    for(let i=0;i<ids.length;i++){
      setEnCours(`Suppression ${i+1}/${ids.length}…`);
      try{
        const res=await window.apiFetch('delete',{_id:ids[i]});
        if(!suppressionAboutie(res))throw new Error((res&&res.error)||'Erreur');
        if(window.__entreeSupprimee)window.__entreeSupprimee(ids[i]);
        ok++;
      }catch(_){ko++;}
    }
    setEnCours('');setSel(new Set());
    if(ko){showToast(`⚠️ ${ok} supprimé(s), ${ko} en échec — réessayez pour ceux qui restent`,false);}
    else{showToast(`✅ ${ok} atelier(s) supprimé(s)`);setActif(false);}
  }
  // Statut changé pour toute la sélection (05/11/2026) : un seul saveMany, ateliers renvoyés entiers
  // (comme la mise à jour Outlook) ; rejouable sans doublon (mêmes _id). Annulé : liste à supprimer dans Outlook.
  async function appliquerStatut(){
    const choisis=filtered.filter(e=>sel.has(e._id));
    if(!choisis.length||!statutGroupe)return;
    if(!window.confirm(`Passer ${choisis.length} atelier(s) en « ${statutGroupe} » ?`))return;
    const liste=choisis.map(e=>({...e,statut:statutGroupe,materiel:Array.isArray(e.materiel)?e.materiel.join('|'):(e.materiel||'')}));
    setEnCours(`Mise à jour de ${liste.length} atelier(s)…`);
    try{
      const r=await window.apiFetch('saveMany',{entries:liste});
      if(!r||!r.ok)throw new Error((r&&r.error)||'Erreur');
      choisis.forEach(e=>entreeSauvegardee({...e,statut:statutGroupe}));
      showToast(`✅ ${liste.length} atelier(s) passé(s) en « ${statutGroupe} »`);
      if(statutGroupe==='Annulé')proposerListeOutlook(choisis);
      setSel(new Set());setActif(false);
    }catch(err){showToast('❌ '+(err.message||'Erreur réseau')+' — vous pouvez réappliquer, sans doublon.',false);}
    finally{setEnCours('');}
  }
  return CE('div',{style:{display:'flex',flexWrap:'wrap',alignItems:'center',gap:8,margin:'6px 0',padding:'8px 10px',borderRadius:10,background:'#fff7ed',border:'2px solid #fdba74',position:'sticky',top:0,zIndex:5}},
    CE('strong',{style:{fontSize:13,color:'#9a3412'}},enCours||`${n} sélectionné(s)`),
    CE('button',{type:'button',style:bouton,disabled:!!enCours,onClick:()=>setSel(new Set(filtered.map(e=>e._id)))},`Tout sélectionner (${filtered.length})`),
    CE('button',{type:'button',style:bouton,disabled:!!enCours||!n,onClick:()=>setSel(new Set())},'Tout désélectionner'),
    CE('select',{'aria-label':'Nouveau statut',value:statutGroupe,disabled:!!enCours||!n,onChange:ev=>setStatutGroupe(ev.target.value),style:{...bouton,fontWeight:600}},
      CE('option',{value:''},'Changer le statut…'),
      STATUTS.map(s=>CE('option',{key:s,value:s},s))),
    CE('button',{type:'button',style:{...bouton,background:n&&statutGroupe&&!enCours?'#1e3a8a':'#94a3b8',color:'#fff',border:'none'},disabled:!!enCours||!n||!statutGroupe,onClick:appliquerStatut},`Appliquer (${n})`),
    CE('button',{type:'button',style:{...bouton,background:n&&!enCours?'#dc2626':'#94a3b8',color:'#fff',border:'none'},disabled:!!enCours||!n,onClick:supprimer},`🗑 Supprimer la sélection (${n})`),
    CE('button',{type:'button',style:bouton,disabled:!!enCours,onClick:()=>{setSel(new Set());setActif(false);}},'Annuler'));
}

function VueHistorique({ouvertureRappel,onRappelOuvert,onOuvrirGestionOrdi,entries,onEdit,onDelete,onRefresh,onDuplicate,initConseiller,onResetConseiller,canDelete,onChangeConseiller}){
  const[search,setSearch]=React.useState('');
  // Ateliers pris dans un dépassement du stock d'ordinateurs à venir (comme
  // Gestion ordi ; plus de règle « Classe mobile unique » depuis le 05/10/2026) : « ⚠️ ordi » sur la tuile
  // (05/10/2026). Calculé sur tous les ateliers, pas seulement les filtrés.
  const idsConflitOrdi=React.useMemo(()=>{
    const auj=todayLocal(),ids=new Set();
    try{findOrdinateursConflicts(entries||[]).filter(g=>!estConflitPasse(g,auj)).forEach(g=>(g.entries||[]).forEach(x=>{if(x&&x._id)ids.add(x._id);}));}catch(_){}
    return ids;
  },[entries]);
  const alerteOrdi=e=>idsConflitOrdi.has(e._id)&&CE('span',{className:'nouv-blink',title:'Stock d\'ordinateurs dépassé : cliquer pour ouvrir Gestion ordi à cette date',role:onOuvrirGestionOrdi?'button':undefined,onClick:onOuvrirGestionOrdi?(ev=>{ev.stopPropagation();onOuvrirGestionOrdi(normalizeDate(e.date));}):undefined,style:{display:'inline-block',color:'#dc2626',fontWeight:800,fontSize:11,whiteSpace:'nowrap',marginRight:6,cursor:onOuvrirGestionOrdi?'pointer':'default'}},'⚠️ ordi');
  const[dSearch,setDSearch]=React.useState('');
  const[clocheTick,setClocheTick]=React.useState(0);
  const[filtStatut,setFiltStatut]=React.useState('Planifié');
  const[filtMois,setFiltMois]=React.useState('Tous');
  const[filtCommune,setFiltCommune]=React.useState('Toutes');
  const[filtConseiller,setFiltConseiller]=React.useState(initConseiller||'Tous');
  // Plusieurs publics sélectionnables (26/09/2026) : [] = tous.
  const[filtPublic,setFiltPublic]=React.useState([]);
  const basculerPublic=p=>setFiltPublic(l=>l.includes(p)?l.filter(x=>x!==p):[...l,p]);
  // Ouvert à tous (AG-047) : 'Tous' / 'Oui' / 'Non', appliqué comme les autres filtres :
  // tuiles, compteurs de statut, liste et exports (AG-048, demande du 04/11/2026).
  const[filtOuvert,setFiltOuvert]=React.useState('Tous');
  // Filtres repliés à chaque ouverture de l'Historique, plus de mémoire d'une
  // session à l'autre (demande du 02/10/2026) ; l'ancienne clé est effacée.
  const[filtresOuverts,setFiltresOuverts]=React.useState(()=>{try{localStorage.removeItem(lsKey('hist_filtres_ouverts'));}catch(_){}return false;});
  function basculerFiltres(){setFiltresOuverts(o=>!o);}
  const[sortDir,setSortDir]=React.useState(1);
  const[sortMode,setSortMode]=React.useState('date');   // 'date' (date de l'atelier) ou 'saisie' (ordre d'enregistrement)
  const[dateFrom,setDateFrom]=React.useState('');
  const[dateTo,setDateTo]=React.useState('');
  const[panel,setPanel]=React.useState(null);
  const[ongletInitial,setOngletInitial]=React.useState('detail');
  React.useEffect(()=>{
    if(!ouvertureRappel)return;
    setPanel(ouvertureRappel.atelier);
    setOngletInitial(ouvertureRappel.volet);
    onRappelOuvert(null);
  },[ouvertureRappel,onRappelOuvert]);
  
  
  
  
  
  const[saving,setSaving]=React.useState(false);
  const[selActif,setSelActif]=React.useState(false);
  const[sel,setSel]=React.useState(()=>new Set());
  const basculerSel=id=>setSel(prev=>{const n=new Set(prev);n.has(id)?n.delete(id):n.add(id);return n;});
  const[confirmDel,setConfirmDel]=React.useState(null);
  const[suppressionEnCours,setSuppressionEnCours]=React.useState(false);

  React.useEffect(()=>{if(initConseiller)setFiltConseiller(initConseiller);},[initConseiller]);
  React.useEffect(()=>{const t=setTimeout(()=>setDSearch(search),300);return()=>clearTimeout(t);},[search]);
  // Cloche « nouveaux ateliers » (AG-067, revue Codex) : la demande est consommée une seule fois, au premier
  // chargement de l'Historique qui suit le clic ; ateliers disparus depuis = message, jamais un filtre fantôme.
  const entriesCloche=React.useRef(entries);entriesCloche.current=entries;
  const consommerCloche=React.useCallback(()=>{
    const ids=window._clocheIds,es=entriesCloche.current;
    if(!ids||!es||!es.length)return;
    window._clocheIds=null;
    const ok=ids.filter(id=>es.some(e=>e._id===id));
    if(!ok.length){showToast('Les nouveaux ateliers signalés ne sont plus disponibles.',false);return;}
    setFiltStatut('Tous');setFiltMois('Tous');setFiltCommune('Toutes');setFiltConseiller('Tous');setFiltPublic([]);setFiltOuvert('Tous');setDateFrom('');setDateTo('');setSearch('');setDSearch('');
    window._newIdsFilter=new Set(ok);setClocheTick(t=>t+1);
  },[]);
  React.useEffect(()=>{consommerCloche();},[entries]);
  React.useEffect(()=>{const f=()=>consommerCloche();document.addEventListener('ateliers:cloche',f);return()=>document.removeEventListener('ateliers:cloche',f);},[]);
  React.useEffect(()=>{
    window._filterNewEntries=(ids)=>{setFiltStatut('Tous');setFiltMois('Tous');setFiltCommune('Toutes');setFiltConseiller('Tous');setFiltPublic([]);setFiltOuvert('Tous');setDateFrom('');setDateTo('');setSearch('');setDSearch('');window._newIdsFilter=new Set(ids);};
    return()=>{window._filterNewEntries=null;window._newIdsFilter=null;};   // sélection bornée à la visite (AG-067)
  },[]);
  // Applique le filtre de mise en évidence après rechargement post-sauvegarde
  React.useEffect(()=>{
    if(!window._pendingHighlight||!window._pendingHighlight.length||!entries.length)return;
    const ids=window._pendingHighlight;
    const found=ids.some(id=>entries.find(e=>e._id===id));
    if(!found)return;
    window._pendingHighlight=null;
    setFiltStatut('Tous');setFiltMois('Tous');setFiltCommune('Toutes');
    setFiltConseiller('Tous');setFiltPublic([]);setFiltOuvert('Tous');setDateFrom('');setDateTo('');
    setSearch('');setDSearch('');
    window._newIdsFilter=new Set(ids);
  },[entries]);

  const moisDispo=React.useMemo(()=>{const s=new Set(entries.map(e=>e.date?e.date.slice(0,7):'').filter(Boolean));return[...s].sort();},[entries]);
  const conseillersHist=React.useMemo(()=>{const s=new Set();entries.forEach(e=>{if(e.conseiller)s.add(e.conseiller);});return[...Array.from(s).sort()];},[entries]);
  const CHIP_STATUTS=[{key:'Tous',label:'Tous',cls:'chip-all'},{key:'Planifié',label:'Planifié',cls:'chip-planifie',dot:'#3b82f6'},{key:'Réalisé',label:'Réalisé',cls:'chip-realise',dot:'#22c55e'},{key:'Annulé',label:'Annulé',cls:'chip-annule',dot:'#ef4444'},{key:'Reporté',label:'Reporté',cls:'chip-reporte',dot:'#f59e0b'},{key:'Non réalisé',label:'Non réalisé',cls:'chip-nonrealise',dot:'#94a3b8'}];
  // Tous les filtres sauf le statut : base des tuiles (kpiHistorique).
  const sansStatut=React.useMemo(()=>{
    let r=entries;
    if(filtMois!=='Tous')r=r.filter(e=>e.date&&e.date.startsWith(filtMois));
    if(filtCommune!=='Toutes'){const normFilt=filtCommune.replace(/\s*\(\d+\)\s*/g,'').trim().toUpperCase();r=r.filter(e=>e.commune===filtCommune||e.commune.replace(/\s*\(\d+\)\s*/g,'').trim().toUpperCase()===normFilt);}
    if(filtConseiller!=='Tous')r=r.filter(e=>e.conseiller===filtConseiller);
    if(filtPublic.length)r=r.filter(e=>filtPublic.includes(e.public||'Tous publics'));
    // Ouvert à tous : un filtre comme les autres, tuiles comprises (AG-048, 04/11/2026).
    r=filtrerOuvertATous(r,filtOuvert);
    if(dateFrom)r=r.filter(e=>e.date>=dateFrom);
    if(dateTo)r=r.filter(e=>e.date<=dateTo);
    if(dSearch){const q=stripAccents(dSearch);r=r.filter(e=>[e.lieu,e.thematique,e.orienteur,e.commune,e.public,e.remarques].some(v=>stripAccents(String(v||'')).includes(q)));}
    // Filtre de mise en évidence post-enregistrement. Si aucun des ateliers
    // mis en évidence n'existe plus (supprimé juste après), il ne montrerait
    // que « 0 sur N » : on l'abandonne (constaté le 23/09/2026).
    if(window._newIdsFilter&&window._newIdsFilter.size>0){
      if(entries.some(e=>window._newIdsFilter.has(e._id)))r=r.filter(e=>window._newIdsFilter.has(e._id));
      else window._newIdsFilter=null;
    }
    return r;
  },[entries,filtMois,filtCommune,filtConseiller,filtPublic,filtOuvert,dSearch,dateFrom,dateTo,clocheTick]);
  const filtered=React.useMemo(()=>[...(filtStatut!=='Tous'?sansStatut.filter(e=>e.statut===filtStatut):sansStatut)].sort((a,b)=>(sortMode==='saisie'?comparerSaisie:comparerHistorique)(a,b,sortDir)),[sansStatut,filtStatut,sortDir,sortMode]);
  const nbFiltresActifs=(filtStatut!=='Tous'?1:0)+(search?1:0)+(filtMois!=='Tous'?1:0)+(filtCommune!=='Toutes'?1:0)+(filtConseiller!=='Tous'?1:0)+(filtPublic.length?1:0)+(filtOuvert!=='Tous'?1:0)+(dateFrom||dateTo?1:0);

  const kpi=React.useMemo(()=>kpiHistorique(sansStatut),[sansStatut]);
  // Compteurs des pastilles de statut sur la même base que les tuiles (13/10/2026) :
  // ils comptaient tous les ateliers, sans le filtre conseiller ni les autres.
  const counts=React.useMemo(()=>{const c={Tous:sansStatut.length};STATUTS.forEach(s=>{c[s]=sansStatut.filter(e=>e.statut===s).length;});return c;},[sansStatut]);
  // Décision de l'utilisateur du 23/11/2026 : Index = ses seuls ateliers (animés ou co-animés), quel que soit le
  // filtre ; Admin = filtre conseiller, bandeau cliquable qui n'affiche que ces ateliers.
  const retardAdmin=/admin\.html$/.test(window.location.pathname);
  const retardMoi=(window.authToken&&window.authToken.getMoi&&window.authToken.getMoi())||'';
  const ateliersRetard=React.useMemo(()=>entries.filter(e=>isRetard(e)&&(retardAdmin?(filtConseiller==='Tous'||e.conseiller===filtConseiller):(!!retardMoi&&(e.conseiller===retardMoi||e.co_animateur===retardMoi)))),[entries,filtConseiller,retardAdmin,retardMoi]);
  const nRetard=ateliersRetard.length;
  function voirRetards(){
    const ids=ateliersRetard.map(e=>e._id);if(!ids.length)return;
    setFiltStatut('Tous');setFiltMois('Tous');setFiltCommune('Toutes');setFiltPublic([]);setFiltOuvert('Tous');setDateFrom('');setDateTo('');setSearch('');setDSearch('');
    window._newIdsFilter=new Set(ids);setClocheTick(t=>t+1);
  }

  function openPanel(e){setOngletInitial('detail');setPanel(e);}
  function closePanel(){setPanel(null);}


  function resetFiltres(statut='Planifié'){setSearch('');setDSearch('');setFiltStatut(statut);setFiltMois('Tous');setFiltCommune('Toutes');setFiltConseiller('Tous');setFiltPublic([]);setFiltOuvert('Tous');setDateFrom('');setDateTo('');window._newIdsFilter=null;if(onResetConseiller)onResetConseiller();}

  function exportXLSX(){
    const rows=[['N°','Statut','Date','Horaire','Commune','Lieu','Thématique','Inscrits','Présents','Public','Ouvert à tous','Conseiller','Orienteur','Matériel','Résidence','Remarques']];
    filtered.forEach(e=>rows.push([e._n,e.statut,fmtDate(e.date),e.horaire,normCommune(e.commune),e.lieu,e.thematique,e.inscrits,e.presents,e.public,e.ouvert_a_tous==='Oui'?'Oui':'Non',e.conseiller,e.orienteur,(e.materiel||[]).join(', '),e.residence,e.remarques]));
    const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(rows),'Ateliers');
    XLSX.writeFile(wb,`ateliers_cd47_${new Date().toISOString().slice(0,10)}.xlsx`);
  }

  // Même générateur que les autres exports (buildICS, utils.js) : titre
  // « Atelier <partenaire> », durée réelle, matériel (16/10/2026).
  function exportICS(){
    const icsStr=buildICS(filtered);
    const fname=`ateliers_cd47_${new Date().toISOString().slice(0,10)}.ics`;
    // data: URI — fonctionne sur mobile (Android/iOS) contrairement à createObjectURL+click
    const uri='data:text/calendar;charset=utf-8,'+encodeURIComponent(icsStr);
    const a=document.createElement('a');
    a.href=uri;a.download=fname;a.style.display='none';
    document.body.appendChild(a);a.click();
    setTimeout(()=>document.body.removeChild(a),200);
  }

  const hexToRgba=(hex,a)=>{const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);return`rgba(${r},${g},${b},${a})`;};
  const BORDER_COLOR={'Planifié':'#3b82f6','Réalisé':'#22c55e','Annulé':'#ef4444','Reporté':'#f59e0b','Non réalisé':'#94a3b8'};

  // v9.0 : clôture rapide — preset statuts finaux
  // CLOTURE_PRESETS : défini globalement dans shared.js

  return CE('div',null,
    // KPIs
    CE('div',{className:'kpi-row kpi-histo'},
      CE(FadeItem,{delay:0,style:{minWidth:0}},CE('div',{className:'kpi-mini',style:{borderLeft:'3px solid #1e3a8a',background:'#f0f4ff'}},CE('div',{className:'v',style:{color:'#1e3a8a'}},CE(NombreAnime,{retard:20,valeur:kpi.total})),CE('div',{className:'l'},'Total'))),
      CE(FadeItem,{delay:0.06,style:{minWidth:0}},CE('div',{className:'kpi-mini',style:{borderLeft:'3px solid #2563eb',background:'#eff6ff'}},CE('div',{className:'v',style:{color:'#2563eb'}},CE(NombreAnime,{retard:80,valeur:kpi.planifies})),CE('div',{className:'l'},'Planifiés'),CE('div',{className:'p',style:{color:'#2563eb'}},kpi.total?kpi.pct.planifies+'%':'-'))),
      CE(FadeItem,{delay:0.12,style:{minWidth:0}},CE('div',{className:'kpi-mini',style:{borderLeft:'3px solid #16a34a',background:'#f0fdf4'}},CE('div',{className:'v',style:{color:'#166534'}},CE(NombreAnime,{retard:140,valeur:kpi.realises})),CE('div',{className:'l'},'Réalisés'),CE('div',{className:'p',style:{color:'#166534'}},kpi.total?kpi.pct.realises+'%':'-'))),
      CE(FadeItem,{delay:0.18,style:{minWidth:0}},CE('div',{className:'kpi-mini',style:{borderLeft:'3px solid #dc2626',background:'#fff5f5'}},CE('div',{className:'v',style:{color:'#991b1b'}},CE(NombreAnime,{retard:200,valeur:kpi.annules})),CE('div',{className:'l'},'Annulés'),CE('div',{className:'p',style:{color:'#991b1b'}},kpi.total?kpi.pct.annules+'%':'-'))),
      CE(FadeItem,{delay:0.24,style:{minWidth:0}},CE('div',{className:'kpi-mini',style:{borderLeft:'3px solid #94a3b8',background:'#f8fafc'},title:'Reportés et non réalisés'},CE('div',{className:'v',style:{color:'#475569'}},CE(NombreAnime,{retard:260,valeur:kpi.autres})),CE('div',{className:'l'},'Autres'),CE('div',{className:'p',style:{color:'#475569'}},kpi.total?kpi.pct.autres+'%':'-'))),
      CE(FadeItem,{delay:0.3,style:{minWidth:0}},CE('div',{className:'kpi-mini',style:{borderLeft:'3px solid #d97706',background:'#fffbeb'},title:'Présents / inscrits des ateliers réalisés. Taux : ateliers dont les présents sont saisis ('+kpi.presentsTaux+'/'+kpi.inscritsTaux+')'},CE('div',{className:'v',style:{color:'#d97706'}},CE(NombreAnime,{retard:320,valeur:kpi.presents+'/'+kpi.inscrits})),CE('div',{className:'l'},'Présents'),CE('div',{className:'p',style:{color:'#d97706'}},kpi.inscritsTaux?kpi.tx+'%':'-')))
    ),
    // Alerte retards
    nRetard>0&&CE('div',{...(retardAdmin?{role:'button',tabIndex:0,title:'Afficher ces ateliers',onClick:voirRetards,onKeyDown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();voirRetards();}}}:{}),style:{background:'#fffbeb',border:'1px solid #fcd34d',borderRadius:10,padding:'10px 14px',marginBottom:10,display:'flex',gap:10,alignItems:'center',cursor:retardAdmin?'pointer':'default'}},
      CE('span',{style:{fontSize:20}},'⚠️'),
      CE('div',null,
        CE('div',{style:{fontWeight:700,color:'#92400e',fontSize:13}},retardAdmin?`${nRetard} atelier(s) en attente de mise à jour`:`${nRetard} de vos ateliers en attente de mise à jour`),
        CE('div',{style:{fontSize:12,color:'#b45309'}},retardAdmin?'Statut "Planifié" mais date déjà passée — cliquez ici pour les afficher, puis sur un atelier pour le clôturer':'Statut "Planifié" mais date déjà passée — cliquez sur un atelier pour le clôturer rapidement')
      )
    ),
    // Bandeau « Affichage filtré » retiré le 13/10/2026 : redondant avec
    // l'en-tête des filtres (compteur d'actifs, bouton Effacer).
    // Filtres — repliables (demande de l'utilisateur, 26/09/2026) : en-tête
    // toujours visible avec le nombre de filtres actifs, état mémorisé.
    CE('div',{className:'card',style:{marginBottom:10}},
      // En-tête bien visible, sur le modèle de NEWGEN (demande de
      // l'utilisateur, 26/09/2026), aux couleurs de NextStep.
      CE('div',{onClick:basculerFiltres,style:{display:'flex',alignItems:'center',gap:9,cursor:'pointer',userSelect:'none',padding:'4px 2px'}},
        CE('svg',{width:18,height:18,viewBox:'0 0 24 24',fill:'none',stroke:'#1e3a8a',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'},
          CE('path',{d:'M4 6h16M7 12h10M10 18h4'})),
        CE('span',{style:{fontSize:15,fontWeight:700,color:'#1a202c',flex:1}},'Filtres'),
        nbFiltresActifs>0&&CE('span',{style:{fontSize:11,fontWeight:800,padding:'2px 9px',borderRadius:12,background:'#1e3a8a',color:'#fff',boxShadow:'0 2px 6px rgba(30,58,138,.35)'}},nbFiltresActifs+' actif'+(nbFiltresActifs>1?'s':'')),
        nbFiltresActifs>0&&CE('button',{onClick:e=>{e.stopPropagation();resetFiltres('Tous');},title:'Vider tous les filtres, statut compris',style:{fontSize:12,fontWeight:600,color:'#718096',background:'none',border:'1px solid #e2e8f0',borderRadius:8,padding:'4px 10px',cursor:'pointer'}},'Effacer'),
        CE('span',{style:{fontSize:12,color:'#718096',transition:'transform .2s',transform:filtresOuverts?'rotate(180deg)':'none'}},'▾')
      ),
      filtresOuverts&&CE('div',{style:{marginTop:10}},
        CE('div',{style:{fontSize:11,fontWeight:700,color:'#718096',letterSpacing:'.06em',marginBottom:6}},'STATUT'),
        CE('div',{className:'chip-bar'},
          CHIP_STATUTS.map(c=>CE('button',{key:c.key,className:`chip ${c.cls}${filtStatut===c.key?' active':''}`,onClick:()=>setFiltStatut(c.key)},
            c.dot&&CE('span',{className:'chip-dot',style:{background:c.dot}}),c.label,' ',CE('span',{style:{opacity:.7,fontSize:11}},'('+counts[c.key]+')')))
        ),
        CE('hr',{style:{border:'none',borderTop:'1px solid #f0f4f8',margin:'10px 0'}}),
        CE('div',{style:{display:'flex',gap:8,flexWrap:'wrap',alignItems:'center'}},
          CE('span',{style:{flex:'1 1 160px',position:'relative',display:'flex'}},
            CE('input',{type:'text',value:search,placeholder:'🔍 Recherche…',style:{flex:1,width:'100%',padding:'6px 32px 6px 10px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:13},onChange:e=>setSearch(e.target.value)}),
            search&&CE('button',{type:'button','aria-label':'Effacer la recherche',title:'Effacer la recherche',onClick:e=>{e.preventDefault();setSearch('');},style:{border:'none',background:'#e2e8f0',color:'#475569',borderRadius:'50%',width:22,height:22,fontSize:12,lineHeight:'22px',padding:0,cursor:'pointer',flexShrink:0,position:'absolute',right:6,top:'50%',transform:'translateY(-50%)'}},'✕')),
          CE('select',{style:{padding:'6px 8px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:12},value:filtMois,onChange:e=>setFiltMois(e.target.value)},
            CE('option',{value:'Tous'},'Tous les mois'),moisDispo.map(m=>CE('option',{key:m,value:m},m))),
          CE('select',{style:{padding:'6px 8px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:12},value:filtCommune,onChange:e=>setFiltCommune(e.target.value)},
            CE('option',{value:'Toutes'},'Toutes communes'),
            [...new Set(entries.map(e=>e.commune).filter(Boolean))].sort((a,b)=>a.localeCompare(b)).map(c=>CE('option',{key:c,value:c},c))),
          CE('div',{className:'chip-bar',style:{marginBottom:0}},
            CE('span',{className:'chip chip-all'+(filtConseiller==='Tous'?' active':''),onClick:()=>{setFiltConseiller('Tous');if(onChangeConseiller)onChangeConseiller('Tous');}},
              CE('span',{className:'chip-dot'}),'Tous'),
            conseillersHist.map(c=>CE('span',{key:c,className:'chip'+(filtConseiller===c?' active':''),style:{color:conseillerColor(c)},onClick:()=>{const nv=filtConseiller===c?'Tous':c;setFiltConseiller(nv);if(onChangeConseiller)onChangeConseiller(nv);}},
              CE('span',{className:'chip-dot',style:{background:conseillerColor(c)}}),c))),
          CE('div',{className:'chip-bar',style:{marginBottom:0}},
            CE('span',{className:'chip chip-all'+(filtPublic.length===0?' active':''),onClick:()=>setFiltPublic([]),title:'Retirer le filtre de public'},'Tout afficher'),
            PUBLICS.map(p=>CE('span',{key:p,className:'chip'+(filtPublic.includes(p)?' active':''),onClick:()=>basculerPublic(p)},p))),
          CE('div',{className:'chip-bar',style:{marginBottom:0},'aria-label':'Ouvert à tous'},
            CE('span',{style:{fontSize:11,fontWeight:700,color:'#718096',alignSelf:'center'}},'Ouvert à tous :'),
            ['Tous',...OUVERT_A_TOUS_CHOIX].map(v=>CE('span',{key:v,className:'chip'+(v==='Tous'?' chip-all':'')+(filtOuvert===v?' active':''),onClick:()=>setFiltOuvert(v)},v)))
        ),
        CE('div',{style:{display:'flex',gap:8,flexWrap:'wrap',alignItems:'center',marginTop:8}},
        CE('div',{style:{display:'flex',alignItems:'center',gap:4}},
          CE('span',{style:{fontSize:11,fontWeight:700,color:'#718096',whiteSpace:'nowrap'}},'Du'),
          CE('input',{type:'date',value:dateFrom,onChange:e=>setDateFrom(e.target.value),style:{padding:'6px 8px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:12}}),
          CE('span',{style:{fontSize:11,fontWeight:700,color:'#718096',whiteSpace:'nowrap'}},'Au'),
          CE('input',{type:'date',value:dateTo,onChange:e=>setDateTo(e.target.value),style:{padding:'6px 8px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:12}})
        )
        )
      ),
      CE('div',{style:{display:'flex',gap:8,flexWrap:'wrap',alignItems:'center',marginTop:8}},
        CE('button',{className:'btn btn-secondary btn-sm',onClick:()=>{if(sortMode==='date')setSortDir(d=>-d);else setSortMode('date');}},(sortMode==='date'?(sortDir===1?'↑':'↓'):'↕')+' Date'),
        CE('button',{className:'btn btn-secondary btn-sm',title:"Ordre d'enregistrement des ateliers (numéro attribué à la création)",onClick:()=>{if(sortMode==='saisie')setSortDir(d=>-d);else setSortMode('saisie');}},(sortMode==='saisie'?(sortDir===1?'↑':'↓'):'↕')+' Saisie'),
        CE('button',{className:'btn btn-secondary btn-sm',onClick:exportXLSX},'📥 XLSX'),
        CE('button',{className:'btn btn-secondary btn-sm',onClick:exportICS},'📅 ICS'),
        CE('button',{className:'btn btn-secondary btn-sm',onClick:onRefresh},'🔄 Sync'),
        CE('button',{className:'btn btn-secondary btn-sm',onClick:()=>resetFiltres()},'✖ Réinitialiser')
      ),
      CE('div',{style:{fontSize:11,color:'#718096',marginTop:8}},`${filtered.length} atelier(s) affiché(s) sur ${entries.length}`)
    ),
    // Liste des ateliers
    // Section « Validées » retirée le 20/11/2026 (demande de l'utilisateur) : une anomalie validée n'est plus affichée,
    // ni annulable depuis l'écran (l'action d'API reste en place).
    filtered.length===0&&CE('div',{style:{textAlign:'center',padding:'40px 0',color:'#94a3b8',fontSize:14}},
      CE('div',{style:{fontSize:32,marginBottom:8}},'📭'),
      entries.length===0?'Aucun atelier enregistré pour cette année.':'Aucun atelier ne correspond aux filtres sélectionnés.'
    ),
    canDelete&&CE(BarreSelection,{actif:selActif,setActif:setSelActif,sel,setSel,filtered}),
    CE('div',{className:'atelier-list'},filtered.map((e,ei)=>{
      const d=fmtCardDate(e.date);const retard=isRetard(e);const cColor=conseillerColor(e.conseiller);
      return CE(FadeItem,{key:e._id,delay:Math.min(ei*0.05,0.5)},CE('div',{className:'atelier-card',style:{background:retard?'#fffbeb':hexToRgba(cColor,0.04),borderLeft:'none'},onClick:()=>selActif?basculerSel(e._id):openPanel(e)},
        selActif&&CE('input',{type:'checkbox',checked:sel.has(e._id),readOnly:true,'aria-label':'Sélectionner '+(e.thematique||'atelier'),style:{width:18,height:18,margin:'auto 6px auto 8px',flexShrink:0,cursor:'pointer'}}),
        CE('div',{className:'atelier-card-border',style:{background:cColor}}),
        CE('div',{className:'atelier-card-date',style:{background:hexToRgba(cColor,0.08),borderRight:`1px solid ${hexToRgba(cColor,0.2)}`}},
          CE('div',{className:'atelier-card-day'},d.day),CE('div',{className:'atelier-card-month'},d.month),CE('div',{className:'atelier-card-month',style:{fontWeight:600,fontSize:10}},d.year),
          CE('div',{className:'atelier-card-jour'},d.jour),CE('div',{className:'atelier-card-time'},e.horaire),
          // Durée sous l'horaire (05/10/2026)
          // Durée vide (ateliers d'avant le 03/10) : 1 h 30, comme partout ailleurs.
          CE('div',{className:'atelier-card-jour',style:{marginTop:2,fontWeight:600}},'⏱ '+fmtDuree(parseInt(e.duree)||DUREE_DEFAUT))
        ),
        CE('div',{className:'atelier-card-body'},
          CE('div',{className:'atelier-card-badges'},
            badgePill(e.statut,retard),
            e.orienteur&&CE('span',{style:{fontSize:11,color:'#718096',fontStyle:'italic',alignSelf:'center'}},e.orienteur),
            // Même ligne que le type de public (demande du 04/11/2026, AG-047).
            CE('span',{style:{display:'inline-flex',gap:6,flexWrap:'wrap'}},
              CE('span',{className:'badge-pill bp-public'},e.public||'Tous publics'),
              CE('span',{className:'badge-pill bp-public',title:'Ouvert à tous'},'Ouvert à tous : ',CE('span',{style:{color:e.ouvert_a_tous==='Oui'?'#15803d':'#dc2626',fontWeight:700}},e.ouvert_a_tous==='Oui'?'Oui':'Non')))
          ),
          CE('div',{className:'atelier-card-conseiller',style:{color:cColor}},e.conseiller),
          CE('div',{className:'atelier-card-title'},e.thematique),
          CE('div',{className:'atelier-card-sub'},alerteOrdi(e),e.commune,' — ',e.lieu,(e.inscrits||e.presents)?CE('span',null,' · ',e.presents||0,'/',e.inscrits||0,' présents'):null)
        ),
        CE('div',{className:'atelier-card-arrow'},'›')
      ));
    })),
    // Side panel overlay
    CE(PanneauAtelier,{panel,ongletInitial,onClose:closePanel,entries,onRefresh,onEdit,onDuplicate,canDelete,onAskDelete:p=>setConfirmDel(p)}),
    // Confirmation suppression
    confirmDel&&CE('div',{style:{position:'fixed',inset:0,background:'rgba(0,0,0,.5)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:1000}},
      CE('div',{className:'card',style:{width:360}},
        CE('h2',null,'🗑️ Confirmer la suppression'),
        CE('p',{style:{margin:'12px 0',fontSize:13}},`Supprimer l'atelier #${confirmDel._n} — ${confirmDel.thematique} ?`),
        CE('p',{style:{fontSize:12,color:'#718096',marginBottom:16}},'Cette action est irréversible.'),
        CE('div',{style:{display:'flex',gap:10}},
          CE('button',{className:'btn btn-danger',disabled:suppressionEnCours,onClick:async()=>{
            // La fenêtre reste ouverte jusqu'à la réponse : sans ça, 3 à 25 s
            // sans aucun signe que la suppression est partie (23/09/2026).
            setSuppressionEnCours(true);
            try{ await onDelete(confirmDel._id); }
            finally{ setSuppressionEnCours(false); setConfirmDel(null); }
          }},suppressionEnCours?CE('span',null,CE('span',{className:'spinner'}),'Suppression en cours…'):'🗑️ Supprimer'),
          CE('button',{className:'btn btn-secondary',disabled:suppressionEnCours,onClick:()=>setConfirmDel(null)},'Annuler')
        ),
        suppressionEnCours&&CE('p',{style:{fontSize:11,color:'#718096',marginTop:10,marginBottom:0}},'Suppression en cours — ne fermez pas la page.')
      )
    )
  );
}

// ═══════════════════════════════════════════════════════════
// VUE CALENDRIER — v9.2
// ═══════════════════════════════════════════════════════════
function VueCalendrier({entries,onEdit,onDelete,onRefresh,onEntryUpdated,onDuplicate,initConseiller,onResetConseiller,canDelete,onChangeConseiller,onNouveau,onImportICS}){
  const today=new Date();
  const todayStr=today.toISOString().slice(0,10);
  const[calDate,setCalDate]=React.useState(new Date(today.getFullYear(),today.getMonth(),1));
  // « Tous » par défaut (demande du 07/10/2026) : le conseiller connecté ne
  // filtre plus d'office le Calendrier ; initConseiller n'est plus lu ici.
  const[filtConseiller,setFiltConseiller]=React.useState('Tous');
  const[filtPublic,setFiltPublic]=React.useState('Tous');
  const[filtresOpen,setFiltresOpen]=React.useState(false);
  const[panel,setPanel]=React.useState(null);
  
  
  
  
  
  const[saving,setSaving]=React.useState(false);
  const[confirmDel,setConfirmDel]=React.useState(null);
  const[suppressionEnCours,setSuppressionEnCours]=React.useState(false);
  const[expandDay,setExpandDay]=React.useState(null);


  const yr=calDate.getFullYear();
  const mo=calDate.getMonth();
  const monthStr=`${yr}-${String(mo+1).padStart(2,'0')}`;
  const MOIS_LONG=['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];
  const JOURS_COURT=['Lun','Mar','Mer','Jeu','Ven'];
  // CLOTURE_PRESETS : défini globalement dans shared.js

  // Entrées du mois filtrées par conseiller
  const monthEntries=React.useMemo(()=>{
    let r=entries.filter(e=>e.date&&e.date.startsWith(monthStr));
    if(filtConseiller!=='Tous')r=r.filter(e=>e.conseiller===filtConseiller);
    if(filtPublic!=='Tous')r=r.filter(e=>(e.public||'Tous publics')===filtPublic);
    return r;
  },[entries,monthStr,filtConseiller,filtPublic]);

  // Map jour→ateliers
  const dayMap=React.useMemo(()=>{
    const m={};
    monthEntries.forEach(e=>{const d=parseInt(e.date.slice(8,10));if(!m[d])m[d]=[];m[d].push(e);});
    // Tri par horaire dans chaque jour
    Object.values(m).forEach(arr=>arr.sort((a,b)=>(a.horaire||'').localeCompare(b.horaire||'')));
    return m;
  },[monthEntries]);

  // Grille calendrier
  const firstDow=new Date(yr,mo,1).getDay();
  const firstDowMon=(firstDow+6)%7; // 0=Lun … 4=Ven, 5=Sam, 6=Dim
  const daysInMonth=new Date(yr,mo+1,0).getDate();
  const cells=[];
  // Offset semaine (sam/dim → 0, sinon position lun-ven)
  const offset5=firstDowMon>=5?0:firstDowMon;
  for(let i=0;i<offset5;i++)cells.push(null);
  for(let d=1;d<=daysInMonth;d++){
    const dow=new Date(yr,mo,d).getDay(); // 0=dim,6=sam
    if(dow!==0&&dow!==6)cells.push(d);   // jours ouvrés uniquement
  }
  while(cells.length%5!==0)cells.push(null);

  // Navigation
  function prevMonth(){setCalDate(d=>new Date(d.getFullYear(),d.getMonth()-1,1));setExpandDay(null);}
  function nextMonth(){setCalDate(d=>new Date(d.getFullYear(),d.getMonth()+1,1));setExpandDay(null);}
  function goToday(){setCalDate(new Date(today.getFullYear(),today.getMonth(),1));setExpandDay(null);}

  // Export du mois affiché, filtres compris (08/10/2026).
  function exportICSMois(){
    const evts=monthEntries.filter(e=>e.date).sort((a,b)=>String(a.date+(a.horaire||'')).localeCompare(String(b.date+(b.horaire||''))));
    if(!evts.length){showToast('Aucun atelier à exporter ce mois-ci',false);return;}
    const url=URL.createObjectURL(new Blob([buildICS(evts)],{type:'text/calendar;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download=`ateliers_${monthStr}.ics`;document.body.appendChild(a);a.click();document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('✅ Calendrier téléchargé ('+evts.length+' atelier'+(evts.length>1?'s':'')+')');
  }

  // Panel
  function openPanel(e){setPanel(e);}
  function closePanel(){setPanel(null);}

  // KPIs mois
  const kpi=React.useMemo(()=>{
    const r=monthEntries.filter(e=>e.statut==='Réalisé').length;
    const p=monthEntries.filter(e=>e.statut==='Planifié').length;
    const rea=monthEntries.filter(e=>e.statut==='Réalisé');
    const ins=rea.reduce((s,e)=>s+(parseInt(e.inscrits)||0),0);
    const pres=rea.reduce((s,e)=>s+(parseInt(e.presents)||0),0);
    return{total:monthEntries.length,realises:r,planifies:p,inscrits:ins,presents:pres};
  },[monthEntries]);

  const conseillersCal=React.useMemo(()=>{const s=new Set();entries.forEach(e=>{if(e.conseiller)s.add(e.conseiller);});return[...Array.from(s).sort()];},[entries]);

  return CE('div',null,
    // ── Header ──
    CE('div',{className:'card',style:{marginBottom:12,padding:0,overflow:'hidden'}},
      // Navigation mois + toggle filtres
      CE('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:8,padding:'10px 14px'}},
        CE('div',{style:{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap'}},
          CE('button',{className:'btn btn-secondary btn-sm',onClick:prevMonth},'‹'),
          CE('div',{style:{fontSize:18,fontWeight:800,color:'var(--text)',minWidth:170,textAlign:'center'}},`${MOIS_LONG[mo]} ${yr}`),
          CE('button',{className:'btn btn-secondary btn-sm',onClick:nextMonth},'›'),
          CE('button',{className:'btn btn-secondary btn-sm',style:{marginLeft:4,fontSize:12},onClick:goToday},'Aujourd\'hui'),
          CE(ChoixDate,{titre:'Aller au mois de cette date',value:`${yr}-${String(mo+1).padStart(2,'0')}-01`,onChange:v=>{const[y,m]=v.split('-').map(Number);setCalDate(new Date(y,m-1,1));setExpandDay(null);}})
        ),
        CE('div',{style:{display:'flex',alignItems:'center',gap:6,flexWrap:'wrap'}},
        CE('button',{className:'btn btn-secondary btn-sm',style:{fontSize:12},title:'Télécharger les ateliers du mois affiché (filtres compris) au format agenda .ics',onClick:exportICSMois},'📤 Export ICS'),
        onImportICS&&CE('button',{className:'btn btn-secondary btn-sm',style:{fontSize:12},title:'Importer un fichier .ics (Outlook) dans la saisie par cycle',onClick:onImportICS},'📥 Import ICS'),
        CE('button',{
          onClick:()=>setFiltresOpen(o=>!o),
          style:{display:'flex',alignItems:'center',gap:5,background:'none',border:'1.5px solid var(--border)',borderRadius:6,padding:'4px 10px',cursor:'pointer',fontSize:12,color:'var(--text-3)',fontWeight:600}
        },
          '🔍 Filtres',
          CE('span',{style:{fontSize:11,transition:'transform .2s',transform:filtresOpen?'rotate(180deg)':'rotate(0deg)'}},'▾')
        ))
      ),
      // Chips conseillers + KPIs — collapsibles via CSS
      CE('div',{style:{borderTop:filtresOpen?'1px solid #f0f4f8':'none',maxHeight:filtresOpen?'500px':'0',overflow:'hidden',transition:'max-height .3s cubic-bezier(.4,0,.2,1)',padding:filtresOpen?'10px 14px':'0 14px'}},
        CE('div',{className:'chip-bar',style:{marginBottom:10}},
          CE('span',{className:'chip chip-all'+(filtConseiller==='Tous'?' active':''),onClick:()=>{setFiltConseiller('Tous');if(onChangeConseiller)onChangeConseiller('Tous');}},
            CE('span',{className:'chip-dot'}),'Tous'),
          conseillersCal.map(c=>CE('span',{key:c,className:'chip'+(filtConseiller===c?' active':''),style:{color:conseillerColor(c)},onClick:()=>{setFiltConseiller(f=>f===c?'Tous':c);if(onChangeConseiller)onChangeConseiller(filtConseiller===c?'Tous':c);}},
            CE('span',{className:'chip-dot',style:{background:conseillerColor(c)}}),c))
        ),
        CE('div',{key:monthStr,style:{display:'flex',gap:8,flexWrap:'wrap'}},
          CE('div',{className:'kpi-mini',style:{flex:'1 1 70px',borderLeft:'3px solid #2563eb',background:'rgba(37,99,235,.08)',animationDelay:'.00s'}},CE('div',{className:'v',style:{color:'#2563eb',fontSize:20}},CE(NombreAnime,{retard:20,valeur:kpi.total})),CE('div',{className:'l'},'Ateliers')),
          CE('div',{className:'kpi-mini',style:{flex:'1 1 70px',borderLeft:'3px solid #16a34a',background:'rgba(22,163,74,.08)',animationDelay:'.07s'}},CE('div',{className:'v',style:{color:'#16a34a',fontSize:20}},CE(NombreAnime,{retard:90,valeur:kpi.realises})),CE('div',{className:'l'},'Réalisés')),
          CE('div',{className:'kpi-mini',style:{flex:'1 1 70px',borderLeft:'3px solid #2563eb',background:'rgba(37,99,235,.06)',animationDelay:'.14s'}},CE('div',{className:'v',style:{color:'#2563eb',fontSize:20}},CE(NombreAnime,{retard:160,valeur:kpi.planifies})),CE('div',{className:'l'},'Planifiés')),
          CE('div',{className:'kpi-mini',style:{flex:'1 1 70px',borderLeft:'3px solid #7c3aed',background:'rgba(124,58,237,.08)',animationDelay:'.21s'}},CE('div',{className:'v',style:{color:'#7c3aed',fontSize:20}},CE(NombreAnime,{retard:230,valeur:kpi.inscrits})),CE('div',{className:'l'},'Inscrits')),
          CE('div',{className:'kpi-mini',style:{flex:'1 1 70px',borderLeft:'3px solid #0891b2',background:'rgba(8,145,178,.08)',animationDelay:'.28s'}},CE('div',{className:'v',style:{color:'#0891b2',fontSize:20}},CE(NombreAnime,{retard:300,valeur:aDesParticipationsSaisies(monthEntries)?kpi.presents:'—'})),CE('div',{className:'l'},'Participations'))
        )
      )
    ),
    // ── Grille ──
    CE('div',{className:'card',style:{padding:'12px 16px'}},
      // En-têtes jours
      CE('div',{className:'cal-grid',style:{marginBottom:4}},
        JOURS_COURT.map(j=>CE('div',{key:j,className:'cal-header-cell'},j))
      ),
      // Cellules
      CE('div',{className:'cal-grid'},
        cells.map((day,idx)=>{
          if(day===null)return CE('div',{key:'e'+idx,className:'cal-cell cal-cell-empty'});
          const ds=`${yr}-${String(mo+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
          const isToday=ds===todayStr;
          const ferie=joursFeries(yr)[ds];
          const dayAteliers=dayMap[day]||[];
          // Ateliers masqués quelque part (2 par demi-journée) : bouton Réduire.
          const hidden=['AM','PM'].some(dm=>dayAteliers.filter(e=>(demiJourneeAtelier(e)==='PM'?'PM':'AM')===dm).length>2)?1:0;
          const expanded=expandDay===day;
          return CE('div',{key:day,className:'cal-cell'+(isToday?' cal-today':''),style:{...(ferie&&!isToday?{background:'#fef2f2'}:{}),...(onNouveau?{cursor:'pointer'}:{})},title:[ferie,onNouveau&&'Cliquer pour saisir un atelier le '+fmtDate(ds)].filter(Boolean).join(' — ')||undefined,onClick:onNouveau?()=>onNouveau(ds):undefined},
            CE('div',{className:'cal-day-num'},
              isToday?CE('span',{className:'cal-today-num'},day):day
            ),
            ferie&&CE('div',{style:{fontSize:9,fontWeight:700,color:'#b91c1c',lineHeight:1.2,marginBottom:2}},ferie),
            // Matin / après-midi (13/10/2026, à l'image de l'Agenda) : deux moitiés,
            // 2 ateliers chacune puis « +N » ; clic sur une moitié = saisie à cette
            // date et sur cette demi-journée.
            ['AM','PM'].map(dm=>{
              const l=dayAteliers.filter(e=>(demiJourneeAtelier(e)==='PM'?'PM':'AM')===dm);
              const vis=expanded?l:l.slice(0,2),cach=l.length-vis.length;
              return CE('div',{key:dm,className:'cal-demi'+(l.length?'':' cal-demi-vide'),title:onNouveau?'Saisir un atelier le '+fmtDate(ds)+(dm==='AM'?' au matin':' l\'après-midi'):undefined,
                  onClick:onNouveau?ev=>{ev.stopPropagation();onNouveau(ds,filtConseiller!=='Tous'?filtConseiller:undefined,dm);}:undefined,
                  // Liseré et fond aux couleurs de l'Agenda (bleu matin, orange après-midi) :
                  // visibles même quand les ateliers recouvrent la moitié.
                  style:{minHeight:24,padding:'2px 2px 2px 4px',borderRadius:3,background:dm==='AM'?'#eff6ff':'#fff7ed',borderLeft:'3px solid '+(dm==='AM'?'#3b82f6':'#f59e0b'),marginTop:dm==='PM'?3:0}},
                !l.length&&CE('div',{className:'cal-demi-ico',style:{fontSize:12,opacity:.6,textAlign:'center',lineHeight:'20px'}},dm==='AM'?'☀️':'🌙'),
                vis.map(e=>{
              const sc=conseillerColor(e.conseiller);
              const retard=isRetard(e);
              return CE('div',{key:e._id,className:'cal-event',
                style:{background:retard?'#fecaca':sc+'22',borderLeft:`3px solid ${retard?'#ef4444':sc}`},
                onClick:ev=>{ev.stopPropagation();openPanel(e);}},
                CE('span',{className:'cal-event-time',style:{color:retard?'#991b1b':sc}},e.horaire||''),
                CE('span',{className:'cal-event-label',title:[e.thematique||e.lieu,e.orienteur].filter(Boolean).join(' — ')},CE('span',null,e.thematique||e.lieu||'—'),e.orienteur&&CE('span',{className:'cal-event-orienteur'},'🤝 '+e.orienteur))
              );
                }),
                cach>0&&CE('div',{className:'cal-more',onClick:ev=>{ev.stopPropagation();setExpandDay(day);}},`+${cach} autre${cach>1?'s':''}`));
            }),
            expanded&&hidden>0&&CE('div',{className:'cal-more',style:{color:'#dc2626'},onClick:ev=>{ev.stopPropagation();setExpandDay(null);}},`Réduire ▲`)
          );
        })
      )
    ),
    // ── Side panel ──
    CE(PanneauAtelier,{panel,onClose:closePanel,entries,onEntryUpdated,onRefresh,onEdit,onDuplicate,canDelete,onAskDelete:p=>setConfirmDel(p)}),
    confirmDel&&CE('div',{style:{position:'fixed',inset:0,background:'rgba(0,0,0,.5)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:1000}},
      CE('div',{className:'card',style:{width:360}},
        CE('h2',null,'🗑️ Confirmer la suppression'),
        CE('p',{style:{margin:'12px 0',fontSize:13}},`Supprimer l'atelier #${confirmDel._n} — ${confirmDel.thematique} ?`),
        CE('p',{style:{fontSize:12,color:'#718096',marginBottom:16}},'Cette action est irréversible.'),
        CE('div',{style:{display:'flex',gap:10}},
          CE('button',{className:'btn btn-danger',disabled:suppressionEnCours,onClick:async()=>{
            // La fenêtre reste ouverte jusqu'à la réponse : sans ça, 3 à 25 s
            // sans aucun signe que la suppression est partie (23/09/2026).
            setSuppressionEnCours(true);
            try{ await onDelete(confirmDel._id); }
            finally{ setSuppressionEnCours(false); setConfirmDel(null); }
          }},suppressionEnCours?CE('span',null,CE('span',{className:'spinner'}),'Suppression en cours…'):'🗑️ Supprimer'),
          CE('button',{className:'btn btn-secondary',disabled:suppressionEnCours,onClick:()=>setConfirmDel(null)},'Annuler')
        ),
        suppressionEnCours&&CE('p',{style:{fontSize:11,color:'#718096',marginTop:10,marginBottom:0}},'Suppression en cours — ne fermez pas la page.')
      )
    )
  );
}

// ═══════════════════════════════════════════════════════════
// ECharts — composants graphiques (migration depuis Recharts)
// ═══════════════════════════════════════════════════════════
function NoData(){return CE('p',{style:{color:'#718096',fontSize:12,textAlign:'center',paddingTop:20}},'Aucune donnée');}
function barH(n,base){return Math.max(base,base+(Math.max(0,n-6)*8));}

// ── Base wrapper ECharts ────────────────────────────────────
const EC_ANIM={animation:true,animationDuration:800,animationEasing:'cubicOut',animationDurationUpdate:500,animationEasingUpdate:'cubicInOut'};
// Liquid Glass : habillage seul, sans modifier valeurs, échelles, empilements ou filtres.
function liquidGlassOption(option){
  const ec=window.echarts;
  if(!ec)return option;
  const dark=document.documentElement.getAttribute('data-theme')==='dark';
  const text=getComputedStyle(document.documentElement).getPropertyValue('--text-2').trim()||'#64748b';
  const glass=(color,horizontal)=>{
    if(typeof color==='function')return p=>glass(color(p),horizontal);
    if(typeof color!=='string')return color;
    const rgba=ec.color.parse(color);
    if(!rgba)return color;
    const tone=(target,weight)=>ec.color.stringify([...rgba.slice(0,3).map(c=>Math.round(c+(target-c)*weight)),rgba[3]],'rgba');
    return new ec.graphic.LinearGradient(0,0,horizontal?0:1,horizontal?1:0,[
      {offset:0,color:tone(255,.65)},
      {offset:.18,color:tone(255,.38)},
      {offset:.32,color},
      {offset:.62,color:tone(255,.12)},
      {offset:1,color:tone(0,.24)}
    ]);
  };
  const map=(value,fn)=>Array.isArray(value)?value.map(fn):value?fn(value):value;
  const axis=a=>({...a,axisLabel:{...a.axisLabel,color:typeof a.axisLabel?.color==='function'?a.axisLabel.color:text},
    splitLine:{...a.splitLine,lineStyle:{...a.splitLine?.lineStyle,color:dark?'rgba(148,163,184,.14)':'rgba(78,98,112,.13)'}}});
  const yAxes=Array.isArray(option.yAxis)?option.yAxis:[option.yAxis];
  return {...option,
    xAxis:map(option.xAxis,axis),yAxis:map(option.yAxis,axis),
    legend:map(option.legend,l=>({...l,textStyle:{...l.textStyle,color:text}})),
    tooltip:map(option.tooltip,t=>({...t,backgroundColor:'rgba(17,24,39,.9)',borderColor:'rgba(203,213,225,.4)',
      extraCssText:(t.extraCssText||'')+';border-radius:14px;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 8px 24px rgba(15,23,42,.2)'})),
    series:(option.series||[]).map((s,i)=>{
      if(!['bar','pie','line'].includes(s.type))return s;
      const horizontal=s.type==='bar'&&yAxes[s.yAxisIndex||0]?.type==='category';
      const base=s.itemStyle?.color||option.color?.[i]||'#3b82f6';
      const style=(item={})=>({...item,color:glass(item.color||base,horizontal),
        borderColor:'rgba(255,255,255,.65)',borderWidth:.7,
        shadowColor:dark?'rgba(0,0,0,.3)':'rgba(30,64,100,.18)',shadowBlur:5,shadowOffsetX:1,shadowOffsetY:3});
      return {...s,itemStyle:style(s.itemStyle),
        ...(s.type==='pie'&&['inside','inner'].includes(s.label?.position)?{label:{...s.label,color:'#fff',backgroundColor:'rgba(15,23,42,.8)',borderRadius:4,padding:[2,4]}}:{}),
        ...(s.type==='line'?{lineStyle:{...s.lineStyle,width:Math.max(2.5,s.lineStyle?.width||0),shadowColor:dark?'rgba(96,165,250,.3)':'rgba(59,130,246,.2)',shadowBlur:5,shadowOffsetY:2}}:{}),
        data:s.data?.map(d=>d&&typeof d==='object'&&!Array.isArray(d)&&d.itemStyle?{...d,itemStyle:style(d.itemStyle)}:d)
      };
    })
  };
}
function chartTooltipColor(color){return typeof color==='string'?color:color?.colorStops?.[2]?.color||'#60a5fa';}
// Entrée en mouvement (demandes du 25/10/2026) : un graphique se dessine,
// avec son animation, quand il apparaît à l'écran, et rejoue son animation
// chaque fois qu'il y revient après en être sorti (en descendant comme en
// remontant). À l'impression, ce qui n'a jamais été vu se dessine d'un coup,
// sans animation. fn(premier, sansAnim) ; rend la fonction d'arrêt.
// Réglage « réduire les animations » du téléphone ou du PC (accessibilité) :
// graphiques dessinés sans animation, comme la pastille Nouveautés (25/10/2026).
const mouvementReduit=()=>{try{return window.matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(_){return false;}};
function quandVisible(el,fn){
  let vu=false,dehors=true;
  const imprimer=()=>{if(!vu){vu=true;dehors=false;fn(true,true);}};
  const io='IntersectionObserver' in window?new IntersectionObserver(es=>{
    const e=es[es.length-1];
    if(e.isIntersecting&&e.intersectionRatio>=.2){if(dehors){dehors=false;const premier=!vu;vu=true;fn(premier,false);}}
    else if(!e.isIntersecting)dehors=true;   // complètement sorti : rejouera au retour
  },{threshold:[0,.2]}):null;
  if(!io){fn(true,false);return()=>{};}
  io.observe(el);window.addEventListener('beforeprint',imprimer);
  return()=>{io.disconnect();window.removeEventListener('beforeprint',imprimer);};
}
function EChart({option,height}){
  const ref=React.useRef(null);
  const inst=React.useRef(null);
  const optRef=React.useRef(option);
  React.useEffect(()=>{
    if(!ref.current||!window.echarts)return;
    const isNew=!inst.current;
    // Lire les couleurs après l'effet du parent qui applique le thème clair/sombre.
    const appliquer=(premier,sansAnim)=>{if(inst.current)inst.current.setOption({...EC_ANIM,...(sansAnim||mouvementReduit()?{animation:false}:{}),...liquidGlassOption(optRef.current)},{notMerge:premier,lazyUpdate:false});};
    if(isNew){
      // Zoom du plein écran : dessiner à la bonne résolution, pas agrandir une image floue.
      inst.current=window.echarts.init(ref.current,null,{devicePixelRatio:(window.devicePixelRatio||1)*(window.__zoomGraphiques||1)});
      const ro=new ResizeObserver(()=>{if(inst.current)inst.current.resize();});
      ro.observe(ref.current);
      inst.current._ro=ro;
      optRef.current=option;
      inst.current._attente=true;
      inst.current._fin=quandVisible(ref.current,(premier,sansAnim)=>{
        if(!inst.current)return;
        inst.current._attente=false;
        if(sansAnim){appliquer(true,true);return;}
        // Retour à l'écran : effacer puis redessiner pour rejouer l'animation.
        if(!premier)inst.current.clear();
        requestAnimationFrame(()=>requestAnimationFrame(()=>appliquer(true)));
      });
      return;
    }
    if(optRef.current===option)return;
    optRef.current=option;
    if(inst.current._attente)return;   // sera dessiné, à jour, en devenant visible
    requestAnimationFrame(()=>appliquer(false));
  });
  React.useEffect(()=>{return()=>{if(inst.current){if(inst.current._fin)inst.current._fin();if(inst.current._ro)inst.current._ro.disconnect();inst.current.dispose();inst.current=null;}};},[]); 
  // contain : la largeur posée en pixels par ECharts (au retour du plein écran,
  // par exemple) ne peut pas élargir la carte qui le contient (25/10/2026).
  return CE('div',{ref,className:'ec-liquid-glass',style:{width:'100%',height:height||200,contain:'inline-size'}});
}

function mkGrad(c1,c2,dir='v'){
  if(!window.echarts)return c1;
  const[x1,y1,x2,y2]=dir==='v'?[0,0,0,1]:[0,0,1,0];
  return new window.echarts.graphic.LinearGradient(x1,y1,x2,y2,[{offset:0,color:c1},{offset:1,color:c2}]);
}
// ── Style graphiques GDIN ────────────────────────────
const EC_TT={backgroundColor:'#111827',borderColor:'#374151',textStyle:{color:'#f1f5f9',fontSize:12},extraCssText:'border-radius:8px;padding:10px 14px;box-shadow:none'};
const EC_GRID={top:24,right:8,bottom:48,left:28,containLabel:true};
const EC_AXIS_LABEL={color:'#94a3b8',fontSize:10};
const EC_SPLIT={lineStyle:{color:'rgba(255,255,255,0.06)',type:'dashed'}};
const EC_AXIS_BASE={axisLine:{show:false},axisTick:{show:false},axisLabel:EC_AXIS_LABEL,splitLine:EC_SPLIT};
const EC_APN={axisPointer:{type:'none'}};

// ── BarChart vertical ───────────────────────────────────────
function BarChart({data,colors,height}){
  if(!data||data.length===0)return CE(NoData,null);
  const colArr=Array.isArray(colors)?colors:[colors||'#3b82f6'];
  const h=height||barH(data.length,200);
  const maxLbl=data.length>8?9:data.length>5?12:16;
  const labels=data.map(d=>trunc(d.label,maxLbl));
  const option={
    backgroundColor:'transparent',grid:{...EC_GRID,bottom:data.length>6?68:48},
    tooltip:{trigger:'axis',...EC_TT,...EC_APN,
      // Info-bulles et popups = HTML : toute valeur saisie (thématique, commune,
      // orienteur, public, nom) passe par htmlEsc (audit du 01/10/2026).
      formatter:params=>{const i=params[0];const d=data[i.dataIndex];return`<b style="color:#60a5fa">${htmlEsc(d.label)}</b><br/>${i.value} atelier(s)`+(d.tip?'<br/><span style="color:#94a3b8;font-size:11px">'+htmlEsc(d.tip)+'</span>':'');}},
    xAxis:{data:labels,...EC_AXIS_BASE,splitLine:{show:false},axisLabel:{...EC_AXIS_LABEL,rotate:data.length>5?-35:0,interval:0}},
    yAxis:{...EC_AXIS_BASE},
    series:[{type:'bar',barMaxWidth:44,
      data:data.map((d,i)=>({value:d.value,itemStyle:{color:colArr[i%colArr.length],borderRadius:[4,4,0,0]}})),
      label:{show:true,position:'top',color:'#94a3b8',fontSize:10,fontWeight:'bold'}
    }]
  };
  return CE(EChart,{option,height:h});
}

// ── LineChart simple ─────────────────────────────────────────
function LineChart({data}){
  if(!data||data.length===0)return CE(NoData,null);
  const option={
    backgroundColor:'transparent',grid:{...EC_GRID},
    tooltip:{trigger:'axis',...EC_TT,...EC_APN,
      formatter:params=>{const i=params[0];const d=data[i.dataIndex];return d.tip?htmlEsc(d.tip):`<b style="color:#a78bfa">${htmlEsc(d.label)}</b><br/>${i.value}`;}},
    xAxis:{data:data.map(d=>d.label),...EC_AXIS_BASE,splitLine:{show:false},axisLabel:{...EC_AXIS_LABEL,rotate:data.length>8?-35:0,interval:0}},
    yAxis:{...EC_AXIS_BASE},
    series:[{type:'line',data:data.map(d=>d.value),smooth:true,symbol:'circle',symbolSize:5,
      lineStyle:{width:2.5,color:'#a78bfa'},
      itemStyle:{color:'#a78bfa'},
      areaStyle:{color:mkGrad('rgba(167,139,250,0.25)','rgba(167,139,250,0.02)')},
      label:{show:true,position:'top',color:'#94a3b8',fontSize:9,fontWeight:'bold'}
    }]
  };
  return CE(EChart,{option,height:200});
}

// ── DualLineChart inscrits/présents ──────────────────────────
function DualLineChart({data}){
  if(!data||data.length===0)return CE(NoData,null);
  const option={
    backgroundColor:'transparent',grid:{...EC_GRID,bottom:50},
    tooltip:{trigger:'axis',...EC_TT,...EC_APN},
    legend:{data:['Inscrits','Participations'],textStyle:{color:'#94a3b8',fontSize:11},bottom:0,icon:'circle',itemWidth:8,itemHeight:8},
    xAxis:{data:data.map(d=>d.label),...EC_AXIS_BASE,splitLine:{show:false},axisLabel:{...EC_AXIS_LABEL,rotate:data.length>8?-35:0,interval:0}},
    yAxis:{...EC_AXIS_BASE},
    series:[
      {name:'Inscrits',type:'line',data:data.map(d=>d.inscrits),smooth:true,symbol:'circle',symbolSize:4,
       lineStyle:{width:2,color:'#3b82f6'},itemStyle:{color:'#3b82f6'},
       areaStyle:{color:mkGrad('rgba(59,130,246,0.2)','rgba(59,130,246,0.02)')}},
      {name:'Participations',type:'line',data:data.map(d=>d.presents),smooth:true,symbol:'circle',symbolSize:4,
       lineStyle:{width:2,color:'#22c55e'},itemStyle:{color:'#22c55e'},
       areaStyle:{color:mkGrad('rgba(34,197,94,0.2)','rgba(34,197,94,0.02)')}}
    ]
  };
  return CE(EChart,{option,height:220});
}

// ── RadialChart barres horizontales ──────────────────────────
// Graphiques trop chargés (« Par commune », 25/10/2026) : les n premiers, le
// reste regroupé dans une barre « Autres (N) » dont l'info-bulle les détaille.
function topEtAutres(data,n=10){
  if(!data||data.length<=n+1)return data;
  const reste=data.slice(n);
  const liste=reste.slice(0,12).map(d=>d.label+' : '+d.value).join(', ')+(reste.length>12?'…':'');
  return [...data.slice(0,n),{label:`Autres (${reste.length})`,value:reste.reduce((t,d)=>t+d.value,0),tip:liste}];
}
// inverse : la première donnée en haut (classements).
function RadialChart({data,colors,height=220,inverse}){
  if(!data||data.length===0)return CE(NoData,null);
  const colArr=Array.isArray(colors)?colors:['#3b82f6'];
  const total=data.reduce((s,d)=>s+d.value,0);
  const option={
    backgroundColor:'transparent',grid:{top:8,right:50,bottom:8,left:8,containLabel:true},
    tooltip:{trigger:'axis',...EC_TT,...EC_APN,
      formatter:params=>{const i=params[0];const d=data[i.dataIndex];const pct=Math.round(d.value/total*100);return`<b style="color:#60a5fa">${htmlEsc(d.label)}</b><br/>${d.value} — ${pct}%`+(d.tip?'<br/><span style="color:#94a3b8;font-size:11px">'+htmlEsc(d.tip)+'</span>':'');}},
    xAxis:{...EC_AXIS_BASE},
    yAxis:{type:'category',inverse:!!inverse,data:data.map(d=>d.label),axisLabel:{...EC_AXIS_LABEL,fontSize:11,width:150,overflow:'truncate'},axisLine:{show:false},axisTick:{show:false},splitLine:{show:false}},
    series:[{type:'bar',barMaxWidth:32,
      data:data.map((d,i)=>({value:d.value,itemStyle:{color:colArr[i%colArr.length],borderRadius:[0,4,4,0]}})),
      label:{show:true,position:'right',color:'#94a3b8',fontSize:10,fontWeight:'bold'}
    }]
  };
  return CE(EChart,{option,height});
}

// ── DonutChart ───────────────────────────────────────────────
function DonutChart({data,colors,height=220}){
  if(!data||data.length===0||data.every(d=>d.percentageText==='—'))return CE(NoData,null);
  const colArr=Array.isArray(colors)?colors:['#3b82f6'];
  const total=data.reduce((s,d)=>s+d.value,0);
  const option={
    backgroundColor:'transparent',
    tooltip:{trigger:'item',...EC_TT,formatter:params=>`<b style="color:${chartTooltipColor(params.color)}">${htmlEsc(params.name)}</b><br/>${params.value} (${htmlEsc(data[params.dataIndex]?.percentageText??Math.round(params.value/total*100)+'%')})`},
    legend:{orient:'horizontal',bottom:0,textStyle:{color:'#94a3b8',fontSize:11},icon:'circle',itemWidth:8,itemHeight:8,formatter:name=>{const d=data.find(x=>x.label===name);return d?.percentageText?name+' · '+d.percentageText:name;}},
    series:[{type:'pie',radius:['38%','65%'],center:['50%','46%'],
      itemStyle:{borderRadius:5,borderColor:'#1a1d27',borderWidth:3},
      label:{show:true,position:'inside',color:'#fff',fontSize:10,fontWeight:'bold',formatter:p=>p.percent>6?(data[p.dataIndex]?.percentageText??Math.round(p.percent)+'%'):''},
      data:data.map((d,i)=>({name:d.label,value:d.value,itemStyle:{color:colArr[i%colArr.length]}})),
      emphasis:{scale:true,scaleSize:5}
    }]
  };
  return CE(EChart,{option,height});
}

// ── Activité mensuelle : une barre empilée par année ────────
function StackedActivityChart({data}){
  const keys=Object.keys(data||{}).filter(k=>/^\d{4}-(0[1-9]|1[0-2])$/.test(k)).sort();
  if(!keys.length)return CE(NoData,null);
  const years=[...new Set(keys.map(k=>k.slice(0,4)))];
  const months=['Jan','Fév','Mar','Avr','Mai','Juin','Juil','Août','Sep','Oct','Nov','Déc'];
  const statuses=[
    {name:'Réalisés',field:'realises',color:'#22c55e'},
    {name:'Annulés',field:'annules',color:'#ef4444'},
    {name:'Planifiés',field:'planifies',color:'#3b82f6'}
  ];
  const monthKey=(year,i)=>`${year}-${String(i+1).padStart(2,'0')}`;
  const columns=months.flatMap((month,i)=>years.map(year=>({year,key:monthKey(year,i)})));
  const axisColor=getComputedStyle(document.documentElement).getPropertyValue('--text-2').trim()||'#64748b';
  const option={
    backgroundColor:'transparent',grid:{top:16,right:8,bottom:70,left:8,containLabel:true},
    tooltip:{trigger:'axis',...EC_TT,...EC_APN,confine:true,
      formatter:params=>{
        if(!params.length)return'';
        const i=Math.floor(params[0].dataIndex/years.length);
        return`<b style="color:#60a5fa">${months[i]}</b>`+years.map(year=>{
          const d=data[monthKey(year,i)];
          if(!d)return`<br/><b>${year}</b> : aucune donnée dans la sélection`;
          return`<br/><b>${year}</b>`+statuses.map(s=>`<br/><span style="color:${s.color}">${s.name} : ${d[s.field]}</span>`).join('');
        }).join('');
      }},
    legend:{data:statuses.map(s=>s.name),textStyle:{color:axisColor,fontSize:11},bottom:0,icon:'roundRect',itemWidth:10,itemHeight:8},
    xAxis:[
      {type:'category',data:columns.map(c=>c.year),...EC_AXIS_BASE,splitLine:{show:false},
        axisLabel:{...EC_AXIS_LABEL,color:axisColor,interval:0,rotate:90,margin:8}},
      {type:'category',data:months,...EC_AXIS_BASE,position:'bottom',offset:36,
        splitLine:{show:true,lineStyle:{color:'rgba(148,163,184,.16)'}},
        axisLabel:{...EC_AXIS_LABEL,color:axisColor,fontSize:11,fontWeight:600,interval:0,margin:8}}
    ],
    yAxis:{...EC_AXIS_BASE,minInterval:1,axisLabel:{...EC_AXIS_LABEL,color:axisColor}},
    series:statuses.map(s=>({
      id:s.field,name:s.name,type:'bar',stack:'activity',barMaxWidth:24,barCategoryGap:'28%',
      data:columns.map(c=>data[c.key]?.[s.field]??null),
      itemStyle:{color:s.color}
    }))
  };
  return CE('div',null,
    CE('p',{style:{fontSize:12,color:'var(--text-2,#64748b)',margin:'0 0 8px'}},
      `${years.length>1?'Comparaison':'Année'} : ${years.join(' · ')} — selon les filtres actifs`),
    CE('div',{style:{overflowX:'auto'}},
      CE('div',{style:{minWidth:Math.max(300,years.length*150)}},
        // Recréer le graphique si les années changent : ECharts fusionne sinon les anciennes séries.
        CE(EChart,{key:years.join('-'),option,height:280})
      )
    )
  );
}

// ── ConseillerBarChart groupé horizontal ─────────────────────
function ConseillerBarChart({entries}){
  if(!entries||entries.length===0)return CE(NoData,null);
  const cons={};
  entries.forEach(e=>{
    const cs=[e.conseiller||'?'];
    if(e.co_animateur)cs.push(e.co_animateur);
    cs.forEach(c=>{
      if(!cons[c])cons[c]={realises:0,planifies:0,annules:0,inscrits:0,presents:0,liste:[]};
      if(e.statut==='Réalisé'){cons[c].liste.push(e);cons[c].realises++;cons[c].inscrits+=(parseInt(e.inscrits)||0);cons[c].presents+=(parseInt(e.presents)||0);}
      else if(e.statut==='Planifié')cons[c].planifies++;
      else if(e.statut==='Annulé')cons[c].annules++;
    });
  });
  const data=Object.entries(cons).sort((a,b)=>b[1].realises-a[1].realises)
    .map(([name,d])=>{const tp=tauxPresence(d.liste);const presentsSaisis=d.liste.some(e=>e.presents!==''&&e.presents!=null&&!isNaN(parseInt(e.presents,10)));return{name:trunc(name,14),...d,tx:tp.tx,presentsTx:tp.presents,inscritsTx:tp.inscrits,ateliersTx:tp.ateliers,presentsSaisis};});
  if(!data.length)return CE(NoData,null);
  const h=Math.max(180,100+data.length*34);
  const option={
    backgroundColor:'transparent',grid:{top:8,right:60,bottom:30,left:8,containLabel:true},
    tooltip:{trigger:'axis',...EC_TT,...EC_APN,
      formatter:params=>{const d=data[params[0].dataIndex];return`<b style="color:#60a5fa">${htmlEsc(d.name)}</b><br/><span style="color:#22c55e">✅ Réalisés : ${d.realises}</span><br/><span style="color:#3b82f6">📅 Planifiés : ${d.planifies}</span><br/><span style="color:#ef4444">❌ Annulés : ${d.annules}</span><br/><span style="color:#a78bfa;font-weight:700">👥 Participations : ${d.presentsSaisis?d.presents:'—'} · Inscrits : ${d.inscrits}</span><br/>Taux de présence : ${d.inscritsTx>0?d.tx+' %':'—'} — Calculé sur ${d.ateliersTx} / ${d.realises} ateliers réalisés`;}},
    legend:{data:['Réalisés','Planifiés','Annulés'],textStyle:{color:'#94a3b8',fontSize:10},bottom:0,icon:'roundRect',itemWidth:10,itemHeight:8},
    xAxis:{...EC_AXIS_BASE},
    yAxis:{type:'category',data:data.map(d=>d.name),axisLabel:{...EC_AXIS_LABEL,fontSize:11},axisLine:{show:false},axisTick:{show:false},splitLine:{show:false}},
    series:[
      {name:'Réalisés',type:'bar',barMaxWidth:14,data:data.map(d=>d.realises),
        itemStyle:{color:p=>conseillerColor(data[p.dataIndex].name),borderRadius:[0,4,4,0]},
        label:{show:true,position:'right',color:'#94a3b8',fontSize:9,fontWeight:'bold'}},
      {name:'Planifiés',type:'bar',barMaxWidth:14,data:data.map(d=>d.planifies),
        itemStyle:{color:'rgba(59,130,246,0.5)',borderRadius:[0,4,4,0]}},
      {name:'Annulés',type:'bar',barMaxWidth:14,data:data.map(d=>d.annules),
        itemStyle:{color:'rgba(239,68,68,0.5)',borderRadius:[0,4,4,0]}}
    ]
  };
  return CE(EChart,{option,height:h});
}

// ── Utilitaire couleur éclaircissement ──────────────────────
function lighten(hex){try{const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);const f=n=>Math.min(255,Math.round(n+(255-n)*.35)).toString(16).padStart(2,'0');return'#'+f(r)+f(g)+f(b);}catch{return hex;}}

// ═══════════════════════════════════════════════════════════
// VUE DASHBOARD — v11.0 Tableau de bord de pilotage
// ═══════════════════════════════════════════════════════════

// DonutChart → remplacé par version ECharts ci-dessus


// ── KPI Card avec tendance ─────────────────────────────────
function KpiCard({val,lbl,sub,trend,color,icon,bgColor,delay=0}){
  const up=trend>0,down=trend<0;
  const[sv,setSv]=React.useState(false);React.useEffect(()=>{const t=setTimeout(()=>setSv(true),delay*1000+20);return()=>clearTimeout(t);},[]);
  return CE('div',{className:'kpi',style:{background:bgColor||'#fff',borderLeft:'4px solid '+(color||'#1e3a8a'),textAlign:'left',padding:'14px 16px',position:'relative',overflow:'hidden',opacity:sv?1:0,transform:sv?'none':'translateY(14px)',transition:'opacity .45s ease,transform .45s ease'}},
    CE('div',{style:{position:'absolute',right:10,top:8,fontSize:28,opacity:.08}},icon),
    CE('div',{style:{display:'flex',alignItems:'flex-start',justifyContent:'space-between'}},
      CE('div',null,
        CE('div',{style:{fontSize:11,color:'#94a3b8',fontWeight:600,marginBottom:4,display:'flex',alignItems:'center',gap:4}},icon,' ',lbl),
        CE('div',{className:'val',style:{color:color||'#1e3a8a',fontSize:26,lineHeight:1.1}},CE(NombreAnime,{valeur:val,retard:delay*1000+20})),
        sub&&CE('div',{style:{fontSize:11,color:'#475569',marginTop:3}},sub)
      ),
      trend!==undefined&&CE('div',{className:'kpi-trend',style:{
        fontSize:11,fontWeight:700,
        color:up?'#16a34a':down?'#dc2626':'#718096',
        background:up?'#f0fdf4':down?'#fef2f2':'#f8fafc',
        padding:'2px 7px',borderRadius:8,whiteSpace:'nowrap',marginTop:2,alignSelf:'flex-start'
      }},(up?'↑ +':down?'↓ ':'')+Math.abs(trend)+'%')
    )
  );
}

// StackedActivityChart → remplacé par version ECharts ci-dessus

// ConseillerBarChart → remplacé par version ECharts ci-dessus

// VueDashboard : une SECONDE définition du même nom vivait ici. En JavaScript
// la dernière déclaration l'emporte, donc celle-ci n'a jamais servi — c'était
// l'ancienne version, conservée par accident lors d'une évolution du tableau
// de bord (la version active, plus bas, ajoute le filtre par mois et remplace
// le graphe « Inscrits vs Présents » par « Par type de public »).
//
// Supprimée le 19/09/2026 : 164 lignes analysées et parsées à chaque
// chargement pour rien, et surtout un piège — modifier celle-ci en croyant
// agir sur le tableau de bord n'aurait produit aucun effet visible.
// DualLineChart, qu'elle utilisait, reste employé par VueGraphiques.

// ═══════════════════════════════════════════════════════════
// VUE GRAPHIQUES (stats détaillées — inchangé)
// ═══════════════════════════════════════════════════════════
// Lecture de l'historique au clic seulement, par le getAll existant. Les
// archives restent en mémoire dans cette vue et ne changent pas les années
// chargées dans les autres écrans. Aucun zéro ne remplace un échec de lecture.
function VueComparaisonAnnuelle({entries,anneesChargees,dateFrom,dateTo,onHistorique}){
  const[archives,setArchives]=React.useState({});
  const[chargement,setChargement]=React.useState(false);
  const[erreur,setErreur]=React.useState('');
  const version=React.useRef(0);
  React.useEffect(()=>{version.current++;setArchives({});setErreur('');setChargement(false);return()=>{version.current++;};},[entries,anneesChargees]);
  const loaded=anneesListe(anneesChargees);
  const year=Number((dateFrom||dateTo||'').slice(0,4)||anneeReference(anneesChargees));
  const known=[...new Set([...loaded,...Object.keys(archives)])];
  const source=entries.concat(Object.entries(archives).filter(([y])=>!loaded.includes(y)).flatMap(([,rows])=>rows));
  const cmp=comparaisonAnnuelle(source,{year,from:dateFrom,to:dateTo,today:todayLocal(),loadedYears:known});
  const manquantes=[year,year-1].filter(y=>!known.includes(String(y)));
  async function charger(){
    if(chargement||!manquantes.length)return;
    const requete=version.current,force=!!erreur;
    setChargement(true);setErreur('');
    try{
      const data=await fetchAll(manquantes.join(','),{source:window.location.pathname.endsWith('admin.html')?'admin':'index',force});
      if(!data||data.maintenance||!Array.isArray(data.entries))throw new Error('Lecture impossible');
      if((manquantes.length>1&&!Array.isArray(data.years))||(Array.isArray(data.years)&&manquantes.some(y=>!data.years.map(String).includes(String(y)))))throw new Error('Historique incomplet');
      if(version.current===requete){
        const ajout=Object.fromEntries(manquantes.map(y=>[y,data.entries.filter(e=>String(e.date||'').startsWith(y+'-'))]));
        setArchives(prev=>({...prev,...ajout}));
        if(onHistorique)onHistorique(ajout);
      }
    }catch(_){if(version.current===requete)setErreur('Impossible de charger l’historique. Vous pouvez réessayer.');}
    finally{if(version.current===requete)setChargement(false);}
  }
  const textColor=getComputedStyle(document.documentElement).getPropertyValue('--text').trim()||'#64748b';
  const mois=['Jan','Fév','Mar','Avr','Mai','Juin','Juil','Août','Sep','Oct','Nov','Déc'];
  const series=[
    cmp.current.loaded&&cmp.current.hasData&&{name:`N · ${year}`,type:'bar',barMaxWidth:24,data:cmp.current.monthly,itemStyle:{color:'#3b82f6',borderRadius:[4,4,0,0]}},
    cmp.previous.loaded&&cmp.previous.hasData&&{name:`N−1 · ${year-1}`,type:'bar',barMaxWidth:24,data:cmp.previous.monthly,itemStyle:{color:'#94a3b8',borderRadius:[4,4,0,0]}}
  ].filter(Boolean).map(s=>({...s,label:{show:true,position:'top',color:textColor,fontSize:10}}));
  return CE('div',{className:'card',style:{gridColumn:'1 / -1',minWidth:0}},
    CE('h2',null,'📊 Comparaison N / N−1'),
    CE('p',{className:'analyse-note'},`N = ${year} · N−1 = ${year-1}. Ateliers réalisés, sur la même période écoulée.`),
    cmp.status==='invalid-range'?CE('p',{className:'analyse-note'},'Choisissez une période dans une seule année pour comparer N et N−1.')
    :cmp.status==='outside'?CE('p',{className:'analyse-note'},'Cette période n’est pas encore écoulée : aucune comparaison d’activité réalisée.')
    :CE(React.Fragment,null,
      CE('p',{className:'analyse-note'},`${year} : ${fmtPeriode(cmp.current.from,cmp.current.to)} · ${year-1} : ${fmtPeriode(cmp.previous.from,cmp.previous.to)}`),
      manquantes.length>0&&CE('div',{className:'analyse-note'},
        CE('p',null,`Historique ${manquantes.join(' et ')} non chargé.`),
        CE('button',{className:'btn btn-secondary btn-sm',onClick:charger,disabled:chargement,style:{marginTop:8}},chargement?'Chargement…':`Charger ${manquantes.join(' et ')} pour comparer`)),
      erreur&&CE('p',{role:'alert',style:{color:'var(--danger,#b91c1c)',marginBottom:10}},erreur),
      cmp.previous.loaded&&!cmp.previous.hasData&&CE('p',{className:'analyse-note'},`Historique ${year-1} indisponible : aucun atelier enregistré dans les données chargées. Seule l’activité de ${year} est présentée.`),
      cmp.current.loaded&&!cmp.current.hasData&&CE('p',{className:'analyse-note'},`Aucun atelier enregistré en ${year} dans les données chargées.`),
      series.length>0&&CE(EChart,{key:series.map(s=>s.name).join('|'),height:240,option:{backgroundColor:'transparent',grid:{...EC_GRID,bottom:55},
        tooltip:{trigger:'axis',...EC_TT,...EC_APN},
        legend:{data:series.map(s=>s.name),textStyle:{fontSize:11},bottom:0,icon:'roundRect',itemWidth:10,itemHeight:8},
        xAxis:{type:'category',data:mois,...EC_AXIS_BASE,splitLine:{show:false},axisLabel:{...EC_AXIS_LABEL,interval:0}},
        yAxis:{type:'value',...EC_AXIS_BASE,min:0,minInterval:1,name:'Ateliers'},series}})));
}

// Un cumul inconnu n'est pas une absence : conserver le zéro réellement saisi.
function aDesParticipationsSaisies(liste){
  return (liste||[]).some(e=>e&&e.statut==='Réalisé'&&e.presents!==''&&e.presents!==null&&e.presents!==undefined&&!isNaN(parseInt(e.presents,10)));
}

function VueGraphiques({entries,anneesChargees}){
  if(!window.echarts)return CE('div',{className:'card'},CE('p',{style:{color:'#718096',textAlign:'center',padding:'40px 0'}},'⚠️ ECharts non chargé — vérifiez la connexion internet.'));

  const[dateFrom,setDateFrom]=React.useState('');
  const[dateTo,setDateTo]=React.useState('');
  const[horaireOuvert,setHoraireOuvert]=React.useState(false);
  const[archivesAnalyse,setArchivesAnalyse]=React.useState({});
  React.useEffect(()=>{setArchivesAnalyse({});},[entries,anneesChargees]);
  const anneesBase=anneesListe(anneesChargees);
  const anneesAnalyse=[...new Set([...anneesBase,...Object.keys(archivesAnalyse)])].sort();
  const entriesAnalyse=React.useMemo(()=>entries.concat(Object.entries(archivesAnalyse).filter(([y])=>!anneesListe(anneesChargees).includes(y)).flatMap(([,rows])=>rows)),[entries,anneesChargees,archivesAnalyse]);

  const filtered=React.useMemo(()=>{
    let r=entriesAnalyse;
    if(dateFrom)r=r.filter(e=>e.date&&e.date>=dateFrom);
    if(dateTo)r=r.filter(e=>e.date&&e.date<=dateTo);
    return r;
  },[entriesAnalyse,dateFrom,dateTo]);

  const hasFilter=dateFrom||dateTo;
  const passes=filtered.filter(isPasse);
  const total=passes.length;
  const totalInscrits=passes.reduce((s,e)=>s+(parseInt(e.inscrits)||0),0);
  const totalPresents=passes.reduce((s,e)=>s+(parseInt(e.presents)||0),0);
  const presence=tauxPresence(passes);
  const annules=filtered.filter(e=>e.statut==='Annulé').length;
  const todayYM=new Date().toISOString().slice(0,7);
  const fmtML=ym=>ym==='?'?'?':`${ym.slice(5,7)}-${ym.slice(0,4)}`;

  // Communes normalisées (« AGEN (47000) » = « Agen », décision du 26/10/2026, AG-032).
  const byCommune={};passes.forEach(e=>{const c=normalizeCommune(e.commune);if(c)byCommune[c]=(byCommune[c]||0)+1;});
  const dataCommune=Object.entries(byCommune).sort((a,b)=>b[1]-a[1]).map(([label,value])=>({label,value}));

  const byPublic={};passes.forEach(e=>{const p=e.public||'Autres';if(!byPublic[p])byPublic[p]={value:0,inscrits:0,presents:0,liste:[]};byPublic[p].value++;byPublic[p].inscrits+=(parseInt(e.inscrits)||0);byPublic[p].presents+=(parseInt(e.presents)||0);byPublic[p].liste.push(e);});
  const dataPublic=Object.entries(byPublic).sort((a,b)=>b[1].value-a[1].value).map(([label,d])=>({label,value:d.value,tip:`${label} : ${d.value} atelier(s) — ${d.inscrits} inscriptions / ${aDesParticipationsSaisies(d.liste)?d.presents:'—'} participations`}));

  const byMois={};filtered.forEach(e=>{const m=e.date?e.date.slice(0,7):'?';if(m>='2000'&&m<todayYM){if(!byMois[m])byMois[m]={realises:0,annules:0};if(e.statut==='Réalisé')byMois[m].realises++;if(e.statut==='Annulé')byMois[m].annules++;}});
  const dataMois=Object.keys(byMois).sort().map(k=>({label:fmtML(k),value:byMois[k].realises+byMois[k].annules,tip:`${fmtML(k)} : ${byMois[k].realises} réalisé(s) / ${byMois[k].annules} annulé(s)`}));

  // Inscriptions et participations sur un seul graphique mensuel.
  const byMoisDual={};passes.forEach(e=>{const m=e.date?e.date.slice(0,7):'?';if(m<todayYM){if(!byMoisDual[m])byMoisDual[m]={inscrits:0,presents:0,liste:[]};byMoisDual[m].inscrits+=(parseInt(e.inscrits)||0);byMoisDual[m].presents+=(parseInt(e.presents)||0);byMoisDual[m].liste.push(e);}});
  const dataDual=Object.keys(byMoisDual).sort().map(k=>({label:fmtML(k),inscrits:byMoisDual[k].inscrits,presents:aDesParticipationsSaisies(byMoisDual[k].liste)?byMoisDual[k].presents:null}));

  // Répartition AM / PM (uniquement entrées avec ampm ou horaire renseigné)
  const withAmPm=filtered.filter(e=>e.ampm==='AM'||e.ampm==='PM'||(e.horaire&&!isNaN(parseInt(e.horaire))));
  const amCount=withAmPm.filter(e=>e.ampm==='AM'||(!e.ampm&&parseInt(e.horaire)<12)).length;
  const pmCount=withAmPm.filter(e=>e.ampm==='PM'||(!e.ampm&&parseInt(e.horaire)>=12)).length;
  const ampmTotal=amCount+pmCount;
  const ampmNonRenseignes=filtered.length-ampmTotal;
  // Arrondi au dixième du graphique AM/PM : somme 100 %.
  // Aucun pourcentage n'est inventé lorsque les deux effectifs sont nuls.
  const amDixiemes=ampmTotal?Math.round(amCount*1000/ampmTotal):null;
  const dataAmPm=[
    {label:'Matin (AM)',value:amCount,part:amDixiemes},
    {label:'Après-midi (PM)',value:pmCount,part:amDixiemes===null?null:1000-amDixiemes},
  ].map(d=>({...d,percentageText:d.part===null?'—':(d.part/10).toLocaleString('fr-FR',{maximumFractionDigits:1})+' %'}));

  const byFutur={};filtered.filter(e=>e.statut==='Planifié'&&e.date&&e.date.slice(0,7)>=todayYM).forEach(e=>{const m=e.date.slice(0,7);byFutur[m]=(byFutur[m]||0)+1;});
  const dataFutur=Object.keys(byFutur).sort().map(k=>({label:fmtML(k),value:byFutur[k],tip:`${fmtML(k)} : ${byFutur[k]} atelier(s) planifié(s)`}));

  const byStat={};filtered.forEach(e=>{byStat[e.statut]=(byStat[e.statut]||0)+1;});
  const dataStat=Object.entries(byStat).map(([label,value])=>({label,value}));

  // ── Nouveaux graphiques ──────────────────────────────────────

  // 1. Taux de réalisation mensuel
  const byMoisTx={};filtered.forEach(e=>{const m=e.date?e.date.slice(0,7):'?';if(m<'2000'||m>=todayYM)return;if(!byMoisTx[m])byMoisTx[m]={realises:0,total:0};if(['Réalisé','Annulé','Non réalisé','Reporté'].includes(e.statut))byMoisTx[m].total++;if(e.statut==='Réalisé')byMoisTx[m].realises++;});
  const dataTxRealisation=Object.keys(byMoisTx).sort().filter(k=>byMoisTx[k].total>0).map(k=>({label:fmtML(k),value:Math.round(byMoisTx[k].realises/byMoisTx[k].total*100)}));

  // 5. Distribution horaire
  const byHeure={};filtered.forEach(e=>{if(!e.horaire)return;const h=parseInt(String(e.horaire).replace(/[Hh:].*/,''));if(isNaN(h)||h<6||h>19)return;byHeure[h]=(byHeure[h]||0)+1;});
  // Heures sans atelier retirées du graphique (demande du 25/10/2026).
  const dataHoraire=Array.from({length:14},(_,i)=>({label:`${i+6}h`,value:byHeure[i+6]||0})).filter(d=>d.value>0);

  // Années disponibles
  const annees=anneesAnalyse;

  return CE('div',{className:'analyse-vue'},
    // Barre filtre période
    CE('div',{className:'card',style:{marginBottom:12}},
      CE('div',{style:{display:'flex',alignItems:'center',gap:10,flexWrap:'wrap'}},
        CE('span',{style:{fontSize:12,fontWeight:700,color:'#718096',whiteSpace:'nowrap'}},'📅 Période'),
        // Boutons années
        CE('button',{onClick:()=>{setDateFrom('');setDateTo('');},style:{padding:'5px 12px',borderRadius:6,border:`1.5px solid ${!hasFilter?'#1e3a8a':'#e2e8f0'}`,background:!hasFilter?'#1e3a8a':'#fff',color:!hasFilter?'#fff':'#718096',fontSize:12,fontWeight:600,cursor:'pointer'}},'Tout'),
        annees.map(yr=>CE('button',{key:yr,onClick:()=>{setDateFrom(`${yr}-01-01`);setDateTo(`${yr}-12-31`);},style:{padding:'5px 12px',borderRadius:6,border:`1.5px solid ${dateFrom===`${yr}-01-01`&&dateTo===`${yr}-12-31`?'#1e3a8a':'#e2e8f0'}`,background:dateFrom===`${yr}-01-01`&&dateTo===`${yr}-12-31`?'#1e3a8a':'#fff',color:dateFrom===`${yr}-01-01`&&dateTo===`${yr}-12-31`?'#fff':'#718096',fontSize:12,fontWeight:600,cursor:'pointer'}},yr)),
        // Saisie manuelle
        CE('div',{style:{display:'flex',alignItems:'center',gap:6,marginLeft:4,flexWrap:'wrap',maxWidth:'100%'}},
          CE('span',{style:{fontSize:12,color:'#718096'}},'Du'),
          CE('input',{type:'date','aria-label':'Début de période',value:dateFrom,onChange:e=>setDateFrom(e.target.value),style:{width:'auto',minWidth:0,maxWidth:'100%',padding:'5px 8px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:12}}),
          CE('span',{style:{fontSize:12,color:'#718096'}},'Au'),
          CE('input',{type:'date','aria-label':'Fin de période',value:dateTo,onChange:e=>setDateTo(e.target.value),style:{width:'auto',minWidth:0,maxWidth:'100%',padding:'5px 8px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:12}})
        ),
        hasFilter&&CE('span',{style:{fontSize:12,color:'#1e3a8a',fontWeight:600,background:'#eff6ff',padding:'4px 10px',borderRadius:6}},`${filtered.length} / ${entriesAnalyse.length}`),
        CE('button',{className:'btn btn-print btn-sm',style:{marginLeft:'auto'},onClick:()=>window.print()},'🖨️ Imprimer')
      )
    ),
    CE('div',null,
           passes.length===0&&CE('p',{className:'analyse-note'},hasFilter?'Aucun atelier réalisé sur cette période.':'Aucun atelier réalisé.'),
          CE('div',{className:'kpi-grid'},
            CE(FadeItem,{delay:0,style:{display:'contents'}},CE('div',{className:'kpi',style:{borderLeft:'4px solid #16a34a',background:'#f0fdf4',textAlign:'left'}},CE('div',{className:'val',style:{color:'#16a34a'}},CE(NombreAnime,{retard:20,valeur:total})),CE('div',{className:'lbl'},'Ateliers réalisés'))),
            CE(FadeItem,{delay:0.08,style:{display:'contents'}},CE('div',{className:'kpi',style:{borderLeft:'4px solid #dc2626',background:'#fff5f5',textAlign:'left'}},CE('div',{className:'val',style:{color:'#dc2626'}},CE(NombreAnime,{retard:100,valeur:annules})),CE('div',{className:'lbl'},'Annulés'))),
            CE(FadeItem,{delay:0.16,style:{display:'contents'}},CE('div',{className:'kpi','data-participations-kpi':'1',title:'Présences cumulées aux ateliers, pas de personnes uniques.',style:{borderLeft:'4px solid #7c3aed',background:'#faf5ff',textAlign:'left'}},CE('div',{className:'val',style:{color:'#7c3aed'}},CE(NombreAnime,{retard:180,valeur:aDesParticipationsSaisies(passes)?totalPresents:'—'})),CE('div',{className:'lbl'},'Participations'))),
            CE(FadeItem,{delay:0.24,style:{display:'contents'}},CE('div',{className:'kpi','data-presence-kpi':'1',style:{borderLeft:'4px solid #0891b2',background:'#ecfeff',textAlign:'left'}},CE('div',{className:'val',style:{color:'#0891b2'}},CE(NombreAnime,{retard:260,valeur:presence.inscrits>0?presence.tx+' %':'—'})),CE('div',{className:'lbl'},'Taux de présence'),CE('div',{style:{fontSize:11,marginTop:6,color:'#475569'}},`Calculé sur ${presence.ateliers} / ${total} ateliers réalisés`)))
          ),
          CE('div',{className:'dashboard-charts',style:{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:16}},
            CE('div',{className:'card'},CE('h2',null,'Ateliers par mois (révolus)'),CE(LineChart,{data:dataMois})),
            CE('div',{className:'card'},CE('h2',null,'Par commune'),CE(RadialChart,{data:topEtAutres(dataCommune),inverse:true,height:Math.max(160,topEtAutres(dataCommune).length*28+16),colors:['#1e3a8a','#3b82f6','#60a5fa','#93c5fd','#1e40af','#2563eb','#1d4ed8','#1e3a8a']})),
            CE('div',{className:'card'},CE('h2',null,'Par type de public'),CE(RadialChart,{data:topEtAutres(dataPublic),inverse:true,height:Math.max(160,topEtAutres(dataPublic).length*28+16),colors:['#7C3AED','#2563EB','#059669','#DB2777','#d97706','#0891b2','#65a30d','#dc2626']})),
            CE('div',{className:'card'},CE('h2',null,'📅 Planifiés — mois à venir'),CE(BarChart,{data:dataFutur,colors:['#7c3aed','#8b5cf6','#a78bfa','#c4b5fd']})),
            CE('div',{className:'card'},CE('h2',null,'Par statut'),CE(RadialChart,{data:dataStat,colors:['#276749','#2a69ac','#9b2c2c','#718096','#744210']})),
            CE('div',{className:'card',style:{gridColumn:'1 / -1'}},CE('h2',null,'📈 Inscrits vs participations par mois'),CE(DualLineChart,{data:dataDual})),

            // ── Taux de réalisation mensuel ──
            dataTxRealisation.length>1&&CE('div',{className:'card',style:{gridColumn:'1 / -1'}},
              CE('h2',null,'📉 Taux de réalisation mensuel (%)'),
              CE(EChart,{height:220,option:{backgroundColor:'transparent',grid:{...EC_GRID},
                tooltip:{trigger:'axis',...EC_TT,...EC_APN,formatter:p=>`<b style="color:#60a5fa">${p[0].name}</b><br/>Taux : <b>${p[0].value}%</b>`},
                xAxis:{data:dataTxRealisation.map(d=>d.label),...EC_AXIS_BASE,splitLine:{show:false},axisLabel:{...EC_AXIS_LABEL,rotate:dataTxRealisation.length>8?-35:0,interval:0}},
                yAxis:{...EC_AXIS_BASE,min:0,max:100,axisLabel:{...EC_AXIS_LABEL,formatter:v=>v+'%'}},
                series:[
                  {type:'line',data:dataTxRealisation.map(d=>d.value),smooth:true,symbol:'circle',symbolSize:5,
                    lineStyle:{width:2.5,color:'#22c55e'},
                    itemStyle:{color:'#22c55e'},
                    areaStyle:{color:mkGrad('rgba(34,197,94,0.2)','rgba(34,197,94,0.02)')},
                    label:{show:true,position:'top',color:'#94a3b8',fontSize:9,fontWeight:'bold',formatter:p=>p.value+'%'}}
                ]
              }})
            ),

            CE(VueComparaisonAnnuelle,{entries,anneesChargees,dateFrom,dateTo,onHistorique:ajout=>setArchivesAnalyse(prev=>({...prev,...ajout}))}),

            // ── Distribution horaire ──
            dataHoraire.some(d=>d.value>0)&&CE('details',{className:'card','data-horaire-detail':'1',open:horaireOuvert,style:{gridColumn:'1 / -1'},onToggle:e=>{const zone=e.currentTarget;setHoraireOuvert(zone.open);if(zone.open)requestAnimationFrame(()=>zone.querySelectorAll('.ec-liquid-glass').forEach(el=>window.echarts.getInstanceByDom(el)?.resize()));}},
              CE('summary',{style:{cursor:'pointer',fontSize:16,fontWeight:600,color:'var(--text,#1e3a8a)'}},'🕐 Distribution horaire'),
              horaireOuvert&&CE(EChart,{height:200,option:{backgroundColor:'transparent',grid:{...EC_GRID},
                tooltip:{trigger:'axis',...EC_TT,...EC_APN,formatter:p=>`<b style="color:#60a5fa">${p[0].name}</b><br/>${p[0].value} atelier(s)`},
                xAxis:{data:dataHoraire.map(d=>d.label),...EC_AXIS_BASE,splitLine:{show:false},axisLabel:{...EC_AXIS_LABEL,interval:0}},
                yAxis:{...EC_AXIS_BASE},
                series:[{type:'bar',barMaxWidth:36,
                  data:dataHoraire.map(d=>({value:d.value,itemStyle:{color:parseInt(d.label)<12?'#f97316':'#0891b2',borderRadius:[4,4,0,0]}})),
                  label:{show:true,position:'top',color:'#94a3b8',fontSize:9,fontWeight:'bold',formatter:p=>p.value||''}
                }]
              }})
            ),

            CE('div',{className:'card',style:{gridColumn:'1 / -1',minWidth:0}},
              CE('h2',null,'🌅 Pourcentage AM / PM'),
              CE('p',{className:'analyse-note'},'Ateliers chargés sur la période sélectionnée, tous statuts. Pourcentages sur les créneaux AM/PM renseignés, arrondis au dixième.'),
              ampmTotal>0&&CE('div',{'data-ampm-chart':'1',role:'img','aria-label':dataAmPm.map(d=>`${d.label} : ${d.percentageText}, ${d.value} atelier(s)`).join(' ; ')},
                CE(DonutChart,{data:dataAmPm,colors:['#f97316','#0891b2'],height:240})),
              ampmTotal>0&&CE('p',{className:'analyse-note',style:{marginTop:8,marginBottom:0}},`${ampmTotal} atelier(s) avec un créneau renseigné.`),
              ampmNonRenseignes>0&&CE('p',{className:'analyse-note',style:{marginTop:8,marginBottom:0}},`${ampmNonRenseignes} atelier(s) sans créneau renseigné, exclus des pourcentages.`),
              ampmTotal===0&&CE('p',{className:'analyse-note',style:{marginTop:8,marginBottom:0}},'Aucun atelier classé AM ou PM sur cette période.')
            )
          )
        )
  );
}

// ═══════════════════════════════════════════════════════════
// VUE CARTE
// ═══════════════════════════════════════════════════════════
// Cache GPS dynamique pour les communes non présentes dans COMMUNES_GPS
const GPS_DYN_CACHE={};
async function fetchGPSCommune(communeRaw){
  const norm=communeRaw.toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/-/g,' ').replace(/'/g,' ').replace(/\s*\(\d+\)\s*/g,'').replace(/\s+/g,' ').trim();
  if(GPS_DYN_CACHE[norm])return GPS_DYN_CACHE[norm];
  // Extrait le code postal si présent ("FUMEL (47500)" → "47500")
  const cpMatch=communeRaw.match(/\((\d{5})\)/);
  const url=cpMatch
    ?`https://geo.api.gouv.fr/communes?codePostal=${cpMatch[1]}&fields=centre&format=json`
    :`https://geo.api.gouv.fr/communes?nom=${encodeURIComponent(norm)}&codeDepartement=47&fields=centre&format=json`;
  try{
    const res=await fetch(url);const data=await res.json();
    if(data&&data[0]&&data[0].centre){
      const[lng,lat]=data[0].centre.coordinates;
      GPS_DYN_CACHE[norm]={lat,lng};return{lat,lng};
    }
  }catch(e){}
  GPS_DYN_CACHE[norm]=null;return null;
}

// ── Contours des communes (geo.api.gouv.fr) ────────────────────────────────
// Couche de repère géographique dessinée SOUS les pastilles : elle situe les
// communes sans rien coûter à la lecture des données, les pastilles gardant
// l'encodage volume (rayon) et réalisation (couleur).
// Trois précautions, parce que la charge utile est de l'ordre du Mo :
//  1. chargée au premier affichage de l'onglet Carte, jamais au démarrage ;
//  2. mémorisée pour la session (CONTOURS_CACHE) et partagée entre index et
//     admin — pas de localStorage : la taille dépasserait le quota de 5 Mo sur
//     certains navigateurs, et le cache HTTP de geo.api.gouv.fr fait déjà le
//     travail d'une visite à l'autre ;
//  3. purement décorative — si l'appel échoue, la carte reste celle
//     d'aujourd'hui, sans message d'erreur.
// ⚠️ NON VÉRIFIÉ : l'API n'était pas joignable depuis l'environnement de
// développement (proxy). La forme exacte de la réponse n'a donc pas pu être
// constatée — le code accepte les deux que geo.api.gouv.fr peut renvoyer
// (FeatureCollection, ou tableau de communes portant chacune un `contour`).
// À confirmer au premier affichage réel.
let CONTOURS_CACHE = null;
let CONTOURS_PROMISE = null;
function chargerContoursCommunes(){
  if(CONTOURS_CACHE) return Promise.resolve(CONTOURS_CACHE);
  if(CONTOURS_PROMISE) return CONTOURS_PROMISE;
  const url='https://geo.api.gouv.fr/departements/47/communes'
           +'?fields=nom,code,contour&format=geojson&geometry=contour';
  CONTOURS_PROMISE=fetch(url).then(r=>r.ok?r.json():null).then(data=>{
    let fc=null;
    if(data&&data.type==='FeatureCollection'&&Array.isArray(data.features)){
      fc=data;
    }else if(Array.isArray(data)){
      // Forme JSON simple : chaque commune porte son `contour` en GeoJSON.
      fc={type:'FeatureCollection',features:data.filter(c=>c&&c.contour).map(c=>(
        {type:'Feature',properties:{nom:c.nom,code:c.code},geometry:c.contour}))};
    }
    if(!fc||!fc.features.length) return null;
    CONTOURS_CACHE=fc;return fc;
  }).catch(()=>null);
  return CONTOURS_PROMISE;
}
// Dessine les contours dans un panneau dédié placé entre les tuiles (200) et
// les pastilles (400). Sans ce panneau, l'ordre dépendrait de l'ordre d'ajout
// dans le SVG : buildMarkers réinsère les pastilles à chaque changement de
// filtre, et un jour l'une d'elles passerait dessous.
// pointerEvents none + interactive false : les clics traversent les polygones
// et atteignent les pastilles, y compris dans les zones sans pastille.
function ajouterContours(map){
  // typeof createPane : les stubs Leaflet des suites navigateur n'implémentent
  // qu'une poignée de méthodes. Une couche décorative ne doit pas faire tomber
  // une page parce qu'elle manque — elle s'efface.
  if(!map||typeof map.createPane!=='function'||map.getPane('contours')) return;
  const pane=map.createPane('contours');
  pane.style.zIndex='350';
  pane.style.pointerEvents='none';
  chargerContoursCommunes().then(fc=>{
    if(!fc||!map||!map.getPane('contours')||typeof L.geoJSON!=='function') return;
    L.geoJSON(fc,{pane:'contours',interactive:false,style:{
      color:'#64748b',weight:1,opacity:.55,fill:true,fillColor:'#94a3b8',fillOpacity:.06
    }}).addTo(map);
  });
}

function VueCarte({entries,active}){
  const CE=React.createElement;
  const mapRef=React.useRef(null);
  const markersRef=React.useRef([]);
  const[, forceUpdate]=React.useReducer(x=>x+1,0);
  // Récupère la liste unique des conseillers présents dans les données
  const conseillers=React.useMemo(()=>{
    const s=new Set();entries.forEach(e=>{if(e.conseiller)s.add(e.conseiller);if(e.co_animateur)s.add(e.co_animateur);});return['Tous',...Array.from(s).sort()];
  },[entries]);
  const[filtreConum,setFiltreConum]=React.useState('Tous');
  const[modeAffichage,setModeAffichage]=React.useState('realisation'); // 'realisation' | 'conum'

  function buildMarkers(entriesToUse,mode){
    if(!mapRef.current)return;
    // Nettoyer les anciens marqueurs
    markersRef.current.forEach(m=>m.remove());
    markersRef.current=[];
    const byC={};
    entriesToUse.forEach(e=>{
      if(!byC[e.commune])byC[e.commune]={total:0,realises:0,planifies:0,presents:0,sansPresents:0,conums:new Set()};
      byC[e.commune].total++;
      if(e.conseiller)byC[e.commune].conums.add(e.conseiller);
      if(e.co_animateur)byC[e.commune].conums.add(e.co_animateur);
      if(e.statut==='Réalisé'){byC[e.commune].realises++;byC[e.commune].presents+=(parseInt(e.presents)||0);if(isNaN(parseInt(e.presents,10)))byC[e.commune].sansPresents++;}
      if(e.statut==='Planifié')byC[e.commune].planifies++;
    });
    function markerColor(pct){if(pct>=70)return{fill:'#22c55e',stroke:'#166534'};if(pct>=40)return{fill:'#f97316',stroke:'#9a3412'};return{fill:'#3b82f6',stroke:'#1d4ed8'};}
    function normGPS(s){return s.toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/-/g,' ').replace(/'/g,' ').replace(/\s*\(\d+\)\s*/g,'').replace(/\s+/g,' ').trim();}
    function addMarker(commune,s,g){
      const pct=s.total>0?Math.round(s.realises/s.total*100):0;
      let fillColor,strokeColor;
      if(mode==='conum'){
        if(filtreConum!=='Tous'){
          fillColor=conseillerColor(filtreConum);strokeColor='#1e3a8a';
        } else {
          const domConum=Array.from(s.conums).reduce((best,c)=>{
            const cnt=entriesToUse.filter(e=>e.commune===commune&&(e.conseiller===c||e.co_animateur===c)).length;
            return cnt>(best.cnt||0)?{c,cnt}:best;
          },{});
          fillColor=domConum.c?conseillerColor(domConum.c):'#94a3b8';
          strokeColor='#1e3a8a';
        }
      } else {
        const mc=markerColor(pct);fillColor=mc.fill;strokeColor=mc.stroke;
      }
      const conumsList=Array.from(s.conums).join(', ')||'—';
      const popup=`<div style="min-width:175px;font-family:'Segoe UI',sans-serif;font-size:13px"><strong style="font-size:14px;color:#1e3a8a">${htmlEsc(commune)}</strong><div style="margin:6px 0 2px;color:#4a5568">Total : ${s.total}</div><div style="color:#276749;font-weight:600">Réalisés : ${s.realises}</div><div style="color:#2a69ac;font-weight:600">Planifiés : ${s.planifies}</div><div style="color:#4a5568">Présents : ${s.sansPresents&&s.sansPresents>=s.realises?"non saisis":s.presents+(s.sansPresents?" ("+s.sansPresents+" atelier(s) sans saisie)":"")}</div><div style="margin-top:6px;padding-top:6px;border-top:1px solid #e2e8f0;font-size:11px;color:#6b7280">Conseiller(s) :<br><strong style="color:#1e3a8a">${htmlEsc(conumsList)}</strong></div><div style="background:#e2e8f0;border-radius:4px;height:6px;margin-top:8px;overflow:hidden"><div style="background:#059669;width:${Math.max(2,pct)}%;height:100%;border-radius:4px"></div></div><div style="font-size:11px;color:#718096;margin-top:3px">${pct}% réalisé</div></div>`;
      const m=L.circleMarker([g.lat,g.lng],{radius:Math.min(8+s.total*0.8,26),fillColor,color:strokeColor,weight:2,opacity:1,fillOpacity:.82}).addTo(mapRef.current).bindPopup(popup,{maxWidth:230});
      markersRef.current.push(m);
    }
    const unknowns=[];
    Object.entries(byC).forEach(([commune,s])=>{
      const normC=normGPS(commune);
      const g=COMMUNES_GPS[commune]||COMMUNES_GPS[normC]||Object.entries(COMMUNES_GPS).find(([k])=>normGPS(k)===normC)?.[1];
      if(!g){
        if(GPS_DYN_CACHE[normC]===undefined)unknowns.push(commune);
        else if(GPS_DYN_CACHE[normC])addMarker(commune,s,GPS_DYN_CACHE[normC]);
        return;
      }
      addMarker(commune,s,g);
    });
    if(unknowns.length){
      Promise.all(unknowns.map(c=>fetchGPSCommune(c))).then(()=>forceUpdate());
    }
  }

  // Init carte
  React.useEffect(()=>{
    if(!active||mapRef.current)return;
    if(!window.L){console.error('Leaflet non chargé');return;}
    mapRef.current=L.map('map-container').setView([44.35,0.52],9);
    // Fond de carte : OpenStreetMap France (tile.openstreetmap.fr/osmfr).
    // Remplace basemaps.cartocdn.com, dont l'offre gratuite a fermé. Pas de
    // {r} : le style osmfr n'a pas de variante retina, le garder demanderait
    // des tuiles @2x qui n'existent pas (404 sur chaque tuile en écran HiDPI).
    // Service associatif : l'attribution ci-dessous n'est pas décorative, elle
    // fait partie des conditions d'usage — ne pas la retirer.
    L.tileLayer('https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png',{
      attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> — tuiles <a href="https://openstreetmap.fr">OSM France</a>',
      subdomains:'abc',maxZoom:20
    }).addTo(mapRef.current);
    ajouterContours(mapRef.current);
    buildMarkers(entries,modeAffichage);
  },[active]);

  // Redessiner quand filtre ou mode change
  React.useEffect(()=>{
    if(!mapRef.current)return;
    const filtered=filtreConum==='Tous'?entries:entries.filter(e=>e.conseiller===filtreConum||e.co_animateur===filtreConum);
    buildMarkers(filtered,modeAffichage);
  },[filtreConum,modeAffichage,entries]);

  // Légende selon le mode
  const legende=modeAffichage==='realisation'
    ? CE('div',{style:{display:'flex',gap:16,flexWrap:'wrap',fontSize:12,color:'#4a5568'}},
        CE('span',null,CE('span',{style:{display:'inline-block',width:12,height:12,borderRadius:'50%',background:'#22c55e',marginRight:5,verticalAlign:'middle'}}),'≥ 70% réalisés'),
        CE('span',null,CE('span',{style:{display:'inline-block',width:12,height:12,borderRadius:'50%',background:'#f97316',marginRight:5,verticalAlign:'middle'}}),'40 – 70%'),
        CE('span',null,CE('span',{style:{display:'inline-block',width:12,height:12,borderRadius:'50%',background:'#3b82f6',marginRight:5,verticalAlign:'middle'}}),'< 40%')
      )
    : CE('div',{style:{display:'flex',gap:8,flexWrap:'wrap',fontSize:12,alignItems:'center'}},
        CE('span',{style:{fontSize:11,color:'#94a3b8',marginRight:4}},filtreConum==='Tous'?'Conseiller dominant par commune :':'Conseiller sélectionné :'),
        conseillers.filter(c=>c!=='Tous').map(c=>CE('span',{key:c,style:{display:'inline-flex',alignItems:'center',gap:4,background:'#f1f5f9',borderRadius:12,padding:'2px 8px',opacity:filtreConum==='Tous'||filtreConum===c?1:0.35}},
          CE('span',{style:{display:'inline-block',width:10,height:10,borderRadius:'50%',background:conseillerColor(c),flexShrink:0}}),c.split(' ')[0]
        ))
      );

  return CE('div',null,
    CE('div',{style:{display:'flex',justifyContent:'flex-end',marginBottom:8}},CE('button',{className:'btn btn-print btn-sm',onClick:()=>window.print()},'🖨️ Imprimer')),
    CE('div',{className:'card'},
      CE('h2',null,'🗺️ Carte des communes'),
      // Barre de filtres
      CE('div',{style:{display:'flex',gap:10,marginBottom:12,flexWrap:'wrap',alignItems:'center'}},
        // Mode
        CE('div',{style:{display:'flex',gap:4}},
          CE('button',{onClick:()=>setModeAffichage('realisation'),style:{fontSize:11,padding:'4px 10px',borderRadius:6,border:'none',background:modeAffichage==='realisation'?'#1e3a8a':'#e5e7eb',color:modeAffichage==='realisation'?'#fff':'#374151',cursor:'pointer',fontWeight:modeAffichage==='realisation'?700:400}},'📊 Réalisation'),
          CE('button',{onClick:()=>setModeAffichage('conum'),style:{fontSize:11,padding:'4px 10px',borderRadius:6,border:'none',background:modeAffichage==='conum'?'#1e3a8a':'#e5e7eb',color:modeAffichage==='conum'?'#fff':'#374151',cursor:'pointer',fontWeight:modeAffichage==='conum'?700:400}},'👤 Par conum')
        ),
        // Filtre conum (visible dans les 2 modes)
        CE('div',{className:'chip-bar',style:{margin:0}},
          conseillers.map(c=>CE('span',{key:c,className:'chip'+(c==='Tous'?' chip-all':'')+(filtreConum===c?' active':''),style:c!=='Tous'?{color:conseillerColor(c)}:{},onClick:()=>setFiltreConum(p=>p===c&&c!=='Tous'?'Tous':c)},
            CE('span',{className:'chip-dot',style:c!=='Tous'?{background:conseillerColor(c)}:{}}),c))
        )
      ),
      // Légende
      CE('div',{style:{marginBottom:10}},legende),
      CE('div',{id:'map-container'})
    )
  );
}

// ═══════════════════════════════════════════════════════════
// VUE BINGO — par commune
// ═══════════════════════════════════════════════════════════

// ── Conflits matériel — helpers partagés (Anomalies + Frise) ────────────────
// Portés depuis ATELIERS_NEWGEN. estConflitPasse/periodePretMateriel/
// getPretsMateriel/totauxParJourMateriel/findOrdinateursConflicts vivent
// dans logic.js (chargé avant, en global navigateur).
// 'AM' | 'PM' | 'AM+PM' → libellé lisible. Le créneau change la correction à
// apporter : un dépassement l'après-midi seulement se règle en déplaçant un
// atelier le matin, pas en renonçant à du matériel.
function libelleDemi(d){return d==='AM'?'le matin':d==='PM'?'l\'après-midi':'toute la journée';}
// Plage horaire du dépassement (AG-022) quand elle ne couvre pas la journée.
function quandConflitOrdi(g){return g.de!=null&&!(g.de===0&&g.a===1440)?'de '+hhmm(g.de)+' à '+hhmm(g.a):libelleDemi(g.demi);}
function titreConflitOrdi(g){return '📅 '+fmtPeriode(g.date,g.dateFin)+' '+quandConflitOrdi(g)+' — jusqu\'à '+g.total+' ordinateurs demandés au même moment sur '+STOCK_ORDINATEURS+' en stock';}
// findMobileClassConflicts pousse l'entry brute dans chaque groupe : nb_
// ordinateurs/date_retour_materiel sont déjà là, pas besoin de les recalculer.
function itemConflitMobile(onEdit){
  return e=>CE('div',{key:e._id,style:{display:'flex',flexDirection:'column',gap:2,fontSize:12,padding:'4px 0'}},
    CE('div',{style:{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap'}},
      CE('span',{style:{fontWeight:600,color:conseillerColor(e.conseiller)}},e.conseiller||'—'),
      CE('span',{style:{color:'#6b7280'}},e.thematique||''),
      CE('span',{style:{color:'#9ca3af'}},e.commune||''),
      onEdit&&CE('button',{onClick:()=>onEdit(e._id),style:{fontSize:11,padding:'2px 8px',borderRadius:4,border:'1px solid #3b82f6',background:'#eff6ff',color:'#1d4ed8',cursor:'pointer',marginLeft:'auto'}},'✏️ Ouvrir')
    ),
    (parseInt(e.nb_ordinateurs)>0)&&CE('div',{style:{color:'#9ca3af',fontSize:11}},
      '🖥️ '+e.nb_ordinateurs+' ordinateur(s)'+(e.date_retour_materiel?' — retour prévu '+fmtDate(e.date_retour_materiel):''))
  );
}
function itemConflitOrdi(onEdit){
  return e=>CE('div',{key:e._id,style:{display:'flex',flexDirection:'column',gap:2,fontSize:12,padding:'4px 0'}},
    CE('div',{style:{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap'}},
      CE('span',{style:{fontWeight:600,color:conseillerColor(e.conseiller)}},e.conseiller||'—'),
      CE('span',{style:{color:'#6b7280'}},e.qte+' ordinateur(s)'),
      onEdit&&CE('button',{onClick:()=>onEdit(e._id),style:{fontSize:11,padding:'2px 8px',borderRadius:4,border:'1px solid #3b82f6',background:'#eff6ff',color:'#1d4ed8',cursor:'pointer',marginLeft:'auto'}},'✏️ Ouvrir')
    ),
    CE('div',{style:{color:'#9ca3af',fontSize:11}}, ([e.commune,e.lieu].filter(Boolean).join(' · ')||'—')+' — '+fmtPeriode(e.dateDebut,e.dateFin))
  );
}
// Rendu d'une liste de groupes de conflits (par date) — réutilisé par les
// deux catégories de VueAnomalies (Classe mobile même jour / stock
// ordinateurs). renderTitre(g) et renderItem(e,g) laissent chaque catégorie
// personnaliser son contenu, seule la coquille (état vide vs liste) est
// commune. Une fois la date de l'atelier passée, plus rien à décider — le
// conflit bascule dans une section "Historique" séparée (grisée), sous les
// conflits encore actifs/à venir, plutôt que de rester mélangé avec eux.
function BlocConflits({groupes,vide,bg,border,titreColor,renderTitre,renderItem}){
  if(groupes.length===0)return CE('div',{style:{textAlign:'center',padding:'40px 0',color:'#16a34a',fontSize:14}},
    CE('div',{style:{fontSize:32,marginBottom:8}},'✅'), vide
  );
  const today=todayLocal();
  const actifs=groupes.filter(g=>!estConflitPasse(g,today));
  const historique=groupes.filter(g=>estConflitPasse(g,today));
  const carte=(g,muted)=>CE('div',{key:g.date,style:{background:muted?'#f8fafc':bg,border:'1px solid '+(muted?'#e2e8f0':border),borderRadius:8,padding:'10px 14px',opacity:muted?.75:1}},
    CE('div',{style:{fontWeight:700,fontSize:12,color:muted?'#64748b':titreColor,marginBottom:6}},renderTitre(g)),
    CE('div',{style:{display:'flex',flexDirection:'column',gap:4}}, g.entries.map(e=>renderItem(e,g)))
  );
  return CE('div',{style:{display:'flex',flexDirection:'column',gap:8}},
    actifs.length===0
      ?CE('div',{style:{textAlign:'center',padding:'16px 0',color:'#16a34a',fontSize:13}},'✅ Aucun conflit actif ou à venir')
      :actifs.map(g=>carte(g,false)),
    historique.length>0&&CE('div',{style:{marginTop:4}},
      CE('div',{style:{fontSize:11,fontWeight:700,color:'#9ca3af',textTransform:'uppercase',letterSpacing:'.04em',margin:'4px 0 6px'}},'🗄️ Historique — dates passées'),
      CE('div',{style:{display:'flex',flexDirection:'column',gap:8}}, historique.map(g=>carte(g,true)))
    )
  );
}
// Frise/Gantt du parc d'ordinateurs : une ligne par prêt Classe mobile, une
// barre du prélèvement au retour sur un axe de dates — les chevauchements
// sautent aux yeux visuellement, plus besoin de lire chaque carte de
// conflit une par une. Fenêtre de 28 jours navigable (± 1 semaine par clic).
const FRISE_NB_JOURS=28;
function FriseMateriel({entries,onEdit,dateInitiale}){
  // Ouverte depuis l'alerte d'une tuile (05/10/2026) : démarre au jour de l'atelier.
  const[offset,setOffset]=React.useState(()=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(dateInitiale||''))return 0;const[y1,m1,j1]=todayLocal().split('-').map(Number),[y2,m2,j2]=dateInitiale.split('-').map(Number);return Math.round((Date.UTC(y2,m2-1,j2)-Date.UTC(y1,m1-1,j1))/86400000);});
  const[agrandi,setAgrandi]=React.useState(false);
  const[exportEnCours,setExportEnCours]=React.useState(false);
  const today=todayLocal();
  const jourDebut=addJoursIso(today,offset);
  const jours=React.useMemo(()=>Array.from({length:FRISE_NB_JOURS},(_,i)=>addJoursIso(jourDebut,i)),[jourDebut]);
  const jourFin=jours[jours.length-1];
  const prets=React.useMemo(()=>getPretsMateriel(entries),[entries]);
  const pretsVisibles=React.useMemo(()=>prets.filter(p=>p.fin>=jourDebut&&p.debut<=jourFin).sort((a,b)=>a.debut<b.debut?-1:a.debut>b.debut?1:0),[prets,jourDebut,jourFin]);
  // Détail par demi-journée : c'est lui qui décide du dépassement, la case
  // n'affichant que la pointe de la journée (le max des deux).
  const detail=React.useMemo(()=>totauxParDemiJourneeMateriel(prets,jours),[prets,jours]);
  // Pointe de la journée à l'heure près (AG-022) : c'est elle qui colore la
  // case et marque les prêts en conflit, comme la liste des conflits.
  const analyse=React.useMemo(()=>{const r={};jours.forEach(j=>{r[j]=analyseJourMateriel(prets,j,STOCK_ORDINATEURS);});return r;},[prets,jours]);
  const totaux=React.useMemo(()=>{const t={};jours.forEach(j=>{t[j]=analyse[j].pointe;});return t;},[analyse,jours]);
  // Index (0-based) d'un jour dans la fenêtre visible, clampé aux bornes —
  // une barre qui déborde de la fenêtre est simplement tronquée à l'affichage.
  const colIdx=d=>d<jourDebut?0:d>jourFin?jours.length-1:jours.indexOf(d);
  const MOIS_ABREGE=['jan','fév','mar','avr','mai','jun','jul','aoû','sep','oct','nov','déc'];
  const jourLabel=d=>{const[y,m,j]=d.split('-');return{num:parseInt(j,10),mois:MOIS_ABREGE[parseInt(m,10)-1],weekend:[0,6].includes(new Date(parseInt(y,10),parseInt(m,10)-1,parseInt(j,10)).getDay())};};
  // Sélecteur de date (05/10/2026) : la frise démarre au jour choisi.
  const allerAu=d=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(d||''))return;const[y1,m1,j1]=today.split('-').map(Number),[y2,m2,j2]=d.split('-').map(Number);setOffset(Math.round((Date.UTC(y2,m2-1,j2)-Date.UTC(y1,m1-1,j1))/86400000));};
  const navBoutons=CE('div',{style:{display:'flex',gap:6,flexWrap:'wrap',alignItems:'center'}},
    CE('input',{type:'date','aria-label':'Aller au jour',title:'Afficher la frise à partir de ce jour',value:jourDebut,onChange:e=>allerAu(e.target.value),style:{width:130,flex:'0 0 auto',padding:'3px 6px',border:'1px solid #e2e8f0',borderRadius:6,fontSize:12,background:'#fff',color:'#1a202c'}}),
    CE('button',{onClick:()=>setOffset(o=>o-7),style:{padding:'4px 10px',border:'1px solid #e2e8f0',borderRadius:6,background:'#fff',cursor:'pointer',fontSize:12}},'◀ Semaine'),
    CE('button',{onClick:()=>setOffset(0),style:{padding:'4px 10px',border:'1px solid #e2e8f0',borderRadius:6,background:offset===0?'#eff6ff':'#fff',color:offset===0?'#1d4ed8':'#1a202c',cursor:'pointer',fontSize:12}},'Aujourd\'hui'),
    CE('button',{onClick:()=>setOffset(o=>o+7),style:{padding:'4px 10px',border:'1px solid #e2e8f0',borderRadius:6,background:'#fff',cursor:'pointer',fontSize:12}},'Semaine ▶')
  );
  // colWidth/tailleTexte paramétrables : version compacte dans la carte,
  // version agrandie dans le panneau plein écran (au clic sur 🔍 Agrandir).
  // printable=true uniquement sur l'appel compact : c'est lui la cible de
  // l'impression (position:fixed est peu fiable à l'impression selon les
  // navigateurs, le panneau plein écran est donc explicitement masqué en
  // print — voir plus bas — et ne doit pas recevoir les mêmes classes, sinon
  // les deux grilles se superposeraient sur le papier si les deux étaient
  // montées en même temps).
  function renderGrille(colWidth,tailleTexte,printable){
    const gridTemplate='140px repeat('+jours.length+',minmax('+colWidth+'px,1fr))';
    if(pretsVisibles.length===0)return CE('div',{style:{textAlign:'center',padding:'24px 0',color:'#16a34a',fontSize:13}},'✅ Aucun prêt Classe mobile sur cette période');
    return CE('div',{className:printable?'frise-grid-wrap':undefined,style:{minWidth:jours.length*colWidth+140}},
      // En-tête jours
      CE('div',{className:printable?'frise-grid-row':undefined,style:{display:'grid',gridTemplateColumns:gridTemplate,gap:1}},
        CE('div',null),
        jours.map(d=>{const l=jourLabel(d);const estAujourdhui=d===today;
          return CE('div',{key:d,style:{textAlign:'center',fontSize:tailleTexte,color:estAujourdhui?'#1d4ed8':l.weekend?'#cbd5e0':'#9ca3af',fontWeight:estAujourdhui?700:400,padding:'2px 0',borderBottom:estAujourdhui?'2px solid #1d4ed8':'2px solid transparent'}},l.num+' '+l.mois);
        })
      ),
      // Ligne stock cumulé
      CE('div',{className:printable?'frise-grid-row':undefined,style:{display:'grid',gridTemplateColumns:gridTemplate,gap:1,marginBottom:6}},
        CE('div',{style:{fontSize:tailleTexte+1,fontWeight:700,color:'#718096',alignSelf:'center'}},'Stock ('+STOCK_ORDINATEURS+')'),
        jours.map(d=>{const dt=detail[d]||{AM:0,PM:0};const an=analyse[d];const t=an?an.pointe:0;
          const depasse=!!(an&&an.depassement);
          const quand=depasse?' — stock dépassé de '+hhmm(an.depassement.de)+' à '+hhmm(an.depassement.a):dt.AM===dt.PM?'':' (matin '+dt.AM+' · après-midi '+dt.PM+' sur la demi-journée)';
          return CE('div',{key:d,title:'Au plus '+t+' ordinateur(s) au même moment'+quand,style:{height:colWidth<32?14:22,background:t===0?'#f1f5f9':depasse?'#dc2626':'#86efac',borderRadius:2,fontSize:tailleTexte,color:depasse?'#fff':'#166534',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700}},t>0?t:'');
        })
      ),
      // Une ligne par conseiller (05/10/2026, demande de l'utilisateur : une
      // ligne par prêt répétait le même nom). Ses prêts sont posés côte à côte
      // sur la même ligne ; deux prêts du même conseiller qui se chevauchent
      // à l'affichage s'empilent sur une sous-ligne, sans répéter le nom.
      CE('div',{style:{display:'flex',flexDirection:'column',gap:colWidth<32?3:6}},
        (()=>{
          // Séances du même conseiller sur la même période de prêt (G1 à 9 h,
          // G2 à 10 h 30…) : un seul jeu d'ordinateurs, une seule barre
          // (05/10/2026, demande de l'utilisateur) — comme le calcul des
          // conflits, qui compte un conseiller au max de ses quantités.
          const barres=[];
          pretsVisibles.forEach(p=>{
            const cle=(p.conseiller||'—')+'|'+p.debut+'|'+p.fin;
            const b=barres.find(x=>x.cle===cle);
            if(b){b.seances.push(p);b.qte=Math.max(b.qte,p.qte);}
            else barres.push({cle,conseiller:p.conseiller,debut:p.debut,fin:p.fin,dateAtelier:p.dateAtelier,_id:p._id,qte:p.qte,seances:[p]});
          });
          const parCons=[];
          barres.forEach(p=>{
            let g=parCons.find(x=>x.nom===(p.conseiller||'—'));
            if(!g){g={nom:p.conseiller||'—',voies:[]};parCons.push(g);}
            const d=colIdx(p.debut),f=colIdx(p.fin);
            let v=g.voies.findIndex(fin=>fin<d);
            if(v<0){v=g.voies.length;g.voies.push(f);}else g.voies[v]=f;
            (g.prets=g.prets||[]).push({p,voie:v});
          });
          return parCons.map(g=>{
            const cCol=conseillerColor(g.nom);
            const nbVoies=g.voies.length;
            const ecartLignes=colWidth<32?6:10;
            // Séances « incluses » (demande de l'utilisateur, 02/11/2026) : une
            // séance qui demande moins d'ordinateurs que la barre puise dans
            // les mêmes machines (le total ne change pas, règle du max). Sans
            // repère, elle disparaît dans « 5 · 3 séances » et ressemble à un
            // oubli : un petit repère en pointillé, sous la barre, le jour de
            // la séance. Rendu seul : aucun chiffre de la frise n'en dépend.
            const puces=g.prets.flatMap(({p,voie})=>{
              const parJour={};
              p.seances.forEach(x=>{if(x.qte<p.qte&&x.dateAtelier>=jourDebut&&x.dateAtelier<=jourFin)(parJour[x.dateAtelier]=parJour[x.dateAtelier]||[]).push(x);});
              return Object.keys(parJour).map(j=>({p,voie,jour:j,seances:parJour[j]}));
            });
            const voiesAvecPuce=new Set(puces.map(x=>x.voie));
            const ligneBarre=[],lignePuce=[];let nbLignes=0;
            for(let v=0;v<nbVoies;v++){ligneBarre[v]=++nbLignes;if(voiesAvecPuce.has(v))lignePuce[v]=++nbLignes;}
            return CE('div',{key:g.nom,className:printable?'frise-grid-row':undefined,style:{display:'grid',gridTemplateColumns:gridTemplate,gridTemplateRows:'repeat('+nbLignes+',auto)',columnGap:1,rowGap:ecartLignes,alignItems:'center',paddingTop:colWidth<32?4:6,borderTop:'1px dashed #e2e8f0'}},
              CE('div',{style:{gridColumn:'1',gridRow:'1 / span '+nbLignes,alignSelf:'center',fontSize:tailleTexte+2,fontWeight:600,color:cCol,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis',paddingRight:4}},g.nom),
              ...puces.map(({p,voie,jour,seances})=>{
                const n=Math.max(...seances.map(x=>x.qte));
                const libelles=seances.map(x=>(x.thematique||'Atelier')+(x.creneau&&x.creneau.heure?' à '+hhmm(x.creneau.de):'')).join(' · ');
                return CE('div',{key:p._id+'_inclus_'+jour,title:'Le '+fmtDate(jour)+' : '+n+' ordinateur(s) pris parmi les '+p.qte+' du prêt, pas en plus — '+libelles,onClick:()=>onEdit&&onEdit(seances[0]._id),style:{gridColumn:(colIdx(jour)+2)+' / '+(colIdx(jour)+3),gridRow:String(lignePuce[voie]),justifySelf:'center',marginTop:-(ecartLignes-2),padding:'0 4px',border:'1.5px dotted '+cCol,borderRadius:6,fontSize:tailleTexte,lineHeight:1.3,fontWeight:700,color:cCol,whiteSpace:'nowrap',cursor:onEdit?'pointer':'default'}},'↳ '+n);
              }),
              ...g.prets.flatMap(({p,voie})=>{
                const debutIdx=colIdx(p.debut),finIdx=colIdx(p.fin),atelierIdx=colIdx(p.dateAtelier);
                // Le marquage ⚠️ suit l'occupation réelle, pas la barre dessinée :
                // le jour du retour est affiché mais ne réserve plus le stock.
                const conflit=jours.some(d=>analyse[d]&&p.seances.some(x=>analyse[d].enConflit.has(x)));
                const communes=[...new Set(p.seances.map(x=>x.commune).filter(Boolean))].join(', ');
                const detail=p.seances.map(x=>(x.thematique||'Atelier')+(x.creneau&&x.creneau.heure?' à '+hhmm(x.creneau.de):'')).join(' · ');
                // Barre teintée dans la couleur du conum ; le conflit reste
                // visible (bordure rouge épaissie + ⚠️ + texte rouge).
                return [
                  CE('div',{key:p._id,style:{gridColumn:(debutIdx+2)+' / '+(finIdx+3),gridRow:String(ligneBarre[voie]),background:cCol+'22',border:(conflit?'2px solid #dc2626':'1px solid '+cCol),borderRadius:6,padding:'2px 6px',fontSize:tailleTexte+1,color:conflit?'#7f1d1d':cCol,fontWeight:600,cursor:onEdit?'pointer':'default',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'},onClick:()=>onEdit&&onEdit(p._id),title:detail+' · '+communes+' · '+p.qte+' ordinateur(s) · '+fmtPeriode(p.debut,p.fin)+(p.seances.length>1?' — ouvre la première séance':'')},
                    (conflit?'⚠️ ':'')+p.qte+' 🖥️ '+communes+(p.seances.length>1?' · '+p.seances.length+' séances':'')),
                  // Repère du jour de l'atelier, superposé sans bloquer le clic.
                  CE('div',{key:p._id+'_mark',title:'Atelier le '+fmtDate(p.dateAtelier),style:{gridColumn:(atelierIdx+2)+' / '+(atelierIdx+3),gridRow:String(ligneBarre[voie]),alignSelf:'start',justifySelf:'center',pointerEvents:'none',fontSize:tailleTexte+3,lineHeight:1,color:'#1a202c',transform:'translateY(-70%)'}},'▼')
                ];
              })
            );
          });
        })()
      )
    );
  }
  const legende=CE('div',{style:{fontSize:10,color:'#94a3b8',marginBottom:8}},'▼ = jour de l\'atelier · ↳ pointillé = ordinateurs pris parmi ceux de la barre, pas en plus');
  return CE(React.Fragment,null,
    CE('div',{className:'card',style:{maxWidth:'100%',margin:'0 auto 16px',overflowX:'auto'}},
      CE('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:4,flexWrap:'wrap',gap:8}},
        CE('div',{style:{display:'flex',alignItems:'center',gap:8}},
          CE('span',{style:{fontSize:18}},'📊'),
          CE('h3',{style:{margin:0,fontSize:14,fontWeight:700}},'Frise du parc — '+fmtPeriode(jourDebut,jourFin))
        ),
        CE('div',{className:'no-print',style:{display:'flex',gap:6,alignItems:'center'}},
          navBoutons,
          CE('button',{onClick:()=>setAgrandi(true),title:'Agrandir la frise',style:{padding:'4px 10px',border:'1px solid #3b82f6',borderRadius:6,background:'#eff6ff',color:'#1d4ed8',cursor:'pointer',fontSize:12,fontWeight:600}},'🔍 Agrandir'),
          pretsVisibles.length>0&&CE('button',{className:'btn btn-print btn-sm',disabled:exportEnCours,onClick:async()=>{
            setExportEnCours(true);
            try{
              await exporterElementPDF('.frise-grid-wrap','Frise du parc — '+fmtPeriode(jourDebut,jourFin),'frise-du-parc-'+jourDebut+'.pdf');
            }catch(e){
              alert('Export PDF impossible : '+e.message);
            }finally{
              setExportEnCours(false);
            }
          },title:'Exporter la frise en PDF (paysage A4)'},exportEnCours?'⏳ Export…':'📄 Export PDF')
        )
      ),
      legende,
      renderGrille(22,9,true)
    ),
    // Panneau plein écran monté via portail dans document.body : le wrapper
    // .view-anim (animation d'entrée d'onglet) laisse un
    // transform:translateY(0) actif en permanence après coup (fill-mode
    // "both", @keyframes fadeSlideIn), ce qui en fait la containing block de
    // tout position:fixed à l'intérieur — le panneau se retrouverait coincé
    // dans la largeur du contenu au lieu de l'écran entier. Le portail sort
    // du sous-arbre .view-anim et échappe au problème (même bug/correctif
    // que sur ATELIERS_NEWGEN, 8964b53 — vérifié : NextStep a la même
    // définition CSS .view-anim/fadeSlideIn).
    // Masqué à l'impression (no-print) plutôt qu'adapté : position:fixed
    // imprime de façon peu fiable selon les navigateurs. La cible
    // d'impression est la grille compacte ci-dessus (printable=true).
    agrandi&&ReactDOM.createPortal(
      CE(React.Fragment,null,
        CE('div',{className:'side-panel-overlay no-print',onClick:()=>setAgrandi(false)}),
        CE('div',{className:'no-print',style:{position:'fixed',top:'4%',left:'4%',right:'4%',bottom:'4%',background:'#fff',borderRadius:14,padding:'20px 24px',zIndex:1000,overflow:'auto',boxShadow:'0 10px 40px rgba(0,0,0,.35)'}},
          CE('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:16,flexWrap:'wrap',gap:8}},
            CE('h3',{style:{margin:0,fontSize:18,fontWeight:700}},'📊 Frise du parc — '+fmtPeriode(jourDebut,jourFin)),
            CE('div',{style:{display:'flex',gap:8,alignItems:'center'}},
              navBoutons,
              CE('button',{onClick:()=>setAgrandi(false),style:{padding:'4px 12px',border:'1px solid #e2e8f0',borderRadius:6,background:'#fff',cursor:'pointer',fontSize:13}},'✕ Fermer')
            )
          ),
          legende,
          renderGrille(48,12,false)
        )
      ),
      document.body
    )
  );
}

// ─── VueGestionOrdi ────────────────────────────────────────────────────────
// Onglet dédié à la gestion du matériel partagé : Classe mobile (même jour,
// matériel indivisible) et stock d'ordinateurs (période de prêt, divisible).
// Contrairement à VueAnomalies (champs manquants/communes invalides), pas de
// filtre par conseiller ni d'autres catégories — le stock est partagé par
// tous, chacun doit voir l'ensemble des conflits.
// Sélecteur « aller à la date » des vues Planning, Agenda, Calendrier et de
// la frise (05/10/2026) : champ compact, largeur fixe.
function ChoixDate({value,onChange,titre}){
  return CE('input',{type:'date','aria-label':titre||'Aller à la date',title:titre||'Aller à la date',value:value||'',
    onChange:e=>{const v=e.target.value;if(/^\d{4}-\d{2}-\d{2}$/.test(v))onChange(v);},
    style:{width:130,flex:'0 0 auto',padding:'3px 6px',border:'1px solid #e2e8f0',borderRadius:6,fontSize:12,background:'#fff',color:'#1a202c'}});
}
function VueGestionOrdi({entries,onEdit,onDelete,onDuplicate,canDelete,dateInitiale}){
  // Un clic (frise ou « Ouvrir ») ouvre le volet latéral, comme le Planning
  // (05/10/2026) ; « Éditer complet » y mène au formulaire.
  const[selectedEntry,setSelectedEntry]=React.useState(null);
  const[confirmDel,setConfirmDel]=React.useState(null);
  const ouvrir=id=>{const e=(entries||[]).find(x=>x._id===id);if(e)setSelectedEntry(e);else if(onEdit)onEdit(id);};
  // Décision de l'utilisateur du 05/10/2026 : seul le stock d'ordinateurs
  // compte ; la Classe mobile n'est plus un objet unique à se disputer.
  const conflitsOrdi=React.useMemo(()=>findOrdinateursConflicts(entries),[entries]);
  // Compteurs des tuiles : conflits actifs/à venir uniquement — l'historique
  // (dates passées) est visible plus bas dans chaque bloc, pas dans le total.
  const today=todayLocal();
  const nbActifsOrdi=conflitsOrdi.filter(g=>!estConflitPasse(g,today)).length;
  return CE(React.Fragment,null,
    CE(FriseMateriel,{entries,onEdit:ouvrir,dateInitiale}),
    CE('div',{className:'card',style:{maxWidth:900,margin:'0 auto'}},
      CE('div',{style:{display:'flex',alignItems:'center',gap:12,marginBottom:16}},
        CE('span',{style:{fontSize:22}},'🖥️'),
        CE('div',null,
          CE('h2',{style:{margin:0,fontSize:16,fontWeight:700}},'Gestion ordi'),
          CE('p',{style:{margin:0,fontSize:12,color:'#6b7280'}},'Stock de '+STOCK_ORDINATEURS+' ordinateurs prêtés aux participants')
        )
      ),
      CE('div',{style:{display:'flex',gap:10,marginBottom:16,flexWrap:'wrap'}},
        CE('div',{style:{background:'#fee2e2',borderRadius:8,padding:'8px 14px',flex:'1',minWidth:120}},
          CE('div',{style:{fontSize:20,fontWeight:700,color:'#991b1b'}},nbActifsOrdi),
          CE('div',{style:{fontSize:11,color:'#7f1d1d'}},'🖥️ Stock ordinateurs dépassé')
        )
      ),
      CE('div',{style:{margin:'0 0 8px',fontSize:12,fontWeight:700,color:'#991b1b'}},'Stock ordinateurs'),
      CE(BlocConflits,{
        groupes:conflitsOrdi, vide:'Aucun dépassement de stock',
        bg:'#fef2f2', border:'#fecaca', titreColor:'#991b1b',
        renderTitre:titreConflitOrdi,
        renderItem:itemConflitOrdi(ouvrir)
      })
    ),
    CE(PanneauAtelier,{panel:selectedEntry,onClose:()=>setSelectedEntry(null),entries,onEdit,onDuplicate,canDelete,
      onAskDelete:e=>setConfirmDel({id:e._id,label:`${fmtDate(e.date)} — ${e.thematique||e.commune||e._id}`})}),
    confirmDel&&CE(ConfirmModal,{
      item:confirmDel,
      onConfirm:async()=>{if(onDelete)await onDelete(confirmDel.id);setConfirmDel(null);},
      onCancel:()=>setConfirmDel(null)
    })
  );
}

// ─── VueAnomalies ──────────────────────────────────────────────────────────
function VueAnomalies({entries,onEdit,communes:communesProp,apiFetch,showToast,addLog}){
  const CE=React.createElement;
  const CHAMPS_OBL=['statut','date','horaire','commune','lieu','thematique','conseiller','orienteur','public'];
  const LABELS={statut:'Statut',date:'Date',horaire:'Horaire',ampm:'AM/PM',commune:'Commune',lieu:'Lieu',thematique:'Thématique',conseiller:'Conseiller',orienteur:'Orienteur',public:'Public',inscrits:'Inscrits',presents:'Présents'};
  const[filter,setFilter]=React.useState('all');
  const[saving,setSaving]=React.useState(null);
  const[corrections,setCorrections]=React.useState({});
  const[saved,setSaved]=React.useState({});
  const[filtreConum,setFiltreConum]=React.useState('Tous');
  const[communes,setCommunes]=React.useState(COMMUNES_47_CACHE||(communesProp&&communesProp.length>0?communesProp:[]));
  // Liste de secours de loadCommunes47 (codes « 47??? ») : la liste officielle n'est pas arrivée (AG-056).
  const listeSecours=communes.length>0&&communes.every(c=>c.cp==='47???');
  // Calendrier scolaire (AG-057) : null = jamais lu (getAll sans calendrier) → catégorie suspendue.
  const vacCal=calendrierScolaire();
  // Ateliers de collège datés hors du calendrier connu : dits à part, jamais comptés comme « sans anomalie » (Codex).
  const nbHorsCal=vacCal?(entries||[]).filter(e=>atelierCollegeHorsCalendrier(e,vacCal)).length:0;
  const[loadingCommunes,setLoadingCommunes]=React.useState(!COMMUNES_47_CACHE||COMMUNES_47_CACHE.length===0);
  React.useEffect(()=>{
    if(communes&&communes.length>0){setLoadingCommunes(false);return;}
    loadCommunes47().then(d=>{setCommunes(d);setLoadingCommunes(false);}).catch(()=>setLoadingCommunes(false));
  },[]);
  const anomaliesBrutes=React.useMemo(()=>{
    if(!entries||!Array.isArray(entries))return[];
    const nomsCommunesOff=new Set(communes.map(c=>cleCommune(c.nom)));
    const today=jourParis();   // jour de Paris, pas celui de l'appareil (AG-061, Codex)
    return entries.map(e=>{
      const champsVides=[
        ...CHAMPS_OBL.filter(k=>!e[k]||!String(e[k]).trim()),
        ...(e.inscrits===''||e.inscrits===null||e.inscrits===undefined?['inscrits']:[]),
        ...(e.statut==='Réalisé'&&(e.presents===''||e.presents===null||e.presents===undefined)?['presents']:[]),
      ];
      let communeInvalide=false,communeSugg=null;
      // Liste de secours (geo.api.gouv.fr hors délai) : contrôle suspendu, pas de fausses alertes (AG-056).
      if(e.commune&&communes.length>0&&!listeSecours){
        const q=cleCommune(e.commune.replace(/\s*\(\d+\)\s*/g,''));
        if(!nomsCommunesOff.has(q)){
          communeInvalide=true;
          function lev(a,b){const m=a.length,n=b.length;const dp=Array.from({length:m+1},(_,i)=>Array.from({length:n+1},(_,j)=>i===0?j:j===0?i:0));for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)dp[i][j]=a[i-1]===b[j-1]?dp[i-1][j-1]:1+Math.min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1]);return dp[m][n];}
          const scored=communes.map(c=>({nom:c.nom,d:lev(q,cleCommune(c.nom))})).sort((a,b)=>a.d-b.d);   // même normalisation des deux côtés (AG-056, Codex)
          if(scored.length>0&&scored[0].d<=3)communeSugg=scored[0].nom;
        }
      }
      // Présents > inscrits : contrôle repris de l'Admin (ménage du 25/09/2026).
      const chiffres=typeof presentsSuperieursInscrits==='function'&&presentsSuperieursInscrits(e);
      const ordiSansMobile=typeof ordiSansClasseMobile==='function'&&ordiSansClasseMobile(e);
      const tard=typeof debutApres1530==='function'&&debutApres1530(e);
      // Jour férié (AG-054) : libellé du férié, '' sinon.
      const ferie=typeof atelierUnJourFerie==='function'&&atelierUnJourFerie(e)?ferieDe(normalizeDate(e.date)):'';
      // Vacances scolaires, atelier de collège (AG-057) : libellé de la période, '' sinon.
      const vacances=vacCal&&atelierEnVacancesCollege(e,vacCal)?vacancesDe(normalizeDate(e.date),vacCal):'';
      // Durée vide et « Planifié » à date passée (AG-061) : ce que le bilan compte par défaut et ce que le mail du matin rappelle.
      const duree=typeof dureeVide==='function'&&dureeVide(e);
      const retard=typeof planifiePasse==='function'&&planifiePasse(e,today);
      if(champsVides.length===0&&!communeInvalide&&!chiffres&&!ordiSansMobile&&!tard&&!ferie&&!vacances&&!duree&&!retard)return null;
      return{e,champsVides,communeInvalide,communeSugg,chiffres,ordiSansMobile,tard,ferie,vacances,duree,retard};
    }).filter(Boolean);
  },[entries,communes]);
  // Validation d'une anomalie vérifiée (AG-044, 04/11/2026) : un couple (atelier, catégorie) validé sort
  // de la liste et des compteurs tant que la valeur concernée (empreinte) ne change pas. Aucun autre
  // calcul n'en tient compte (stock, conflits, indicateurs, bilans, exports).
  const CATS_ANO=['manquants','communes','chiffres','ordi','tard','ferie','vacances','duree','retard'];
  const LIB_CAT_ANO={manquants:'Champs manquants',communes:'Commune invalide',chiffres:'Présents > inscrits',ordi:'Ordinateurs sans Classe mobile',tard:'Début après 15h30',ferie:'Jour férié',vacances:'Vacances scolaires (collège)',duree:'Durée vide',retard:'Planifié, date passée'};
  const[validees,setValidees]=React.useState({});
  const[valEnCours,setValEnCours]=React.useState('');
  // Lecture des validations : « pas encore lue » ou « échec de lecture » n'est pas « aucune validation »
  // (Codex, AG-044) : les compteurs ne sont donnés pour établis qu'après une lecture réussie.
  const[etatLecture,setEtatLecture]=React.useState(apiFetch?'chargement':'ok');
  // Mutations déjà réussies pendant la lecture : une réponse de lecture plus ancienne ne les défait pas.
  const mutations=React.useRef({});
  const lireValidees=React.useCallback(()=>{
    if(!apiFetch)return;
    setEtatLecture('chargement');
    apiFetch('getAnomaliesValidees').then(r=>{
      if(!r||!r.ok||!Array.isArray(r.validees)){setEtatLecture('erreur');return;}
      const m={};r.validees.forEach(v=>{m[v.atelier_id+'|'+v.categorie]=v;});
      Object.entries(mutations.current).forEach(([k,x])=>{if(x.t==='set')m[k]=x.v;else delete m[k];});
      setValidees(m);setEtatLecture('ok');
    }).catch(()=>setEtatLecture('erreur'));
  },[]);
  React.useEffect(()=>{lireValidees();},[]);
  const empreinteAno=(a,c)=>c==='duree'?(String(a.e.duree==null?'':a.e.duree).trim()||'(vide)'):c==='retard'?normalizeDate(a.e.date):c==='manquants'?a.champsVides.join(','):c==='communes'?String(a.e.commune||''):c==='chiffres'?(a.e.presents+'/'+a.e.inscrits):c==='ordi'?String(a.e.nb_ordinateurs):(c==='ferie'||c==='vacances')?normalizeDate(a.e.date):String(a.e.horaire||'');
  const catActive=(a,c)=>c==='duree'?!!a.duree:c==='retard'?!!a.retard:c==='manquants'?a.champsVides.length>0:c==='communes'?!!a.communeInvalide:c==='chiffres'?!!a.chiffres:c==='ordi'?!!a.ordiSansMobile:c==='ferie'?!!a.ferie:c==='vacances'?!!a.vacances:!!a.tard;
  const estValidee=(a,c)=>{const v=validees[a.e._id+'|'+c];return!!v&&v.empreinte===empreinteAno(a,c);};
  const anomalies=React.useMemo(()=>anomaliesBrutes.map(a=>{
    const m={...a};
    if(estValidee(a,'manquants'))m.champsVides=[];
    if(estValidee(a,'communes'))m.communeInvalide=false;
    if(estValidee(a,'chiffres'))m.chiffres=false;
    if(estValidee(a,'ordi'))m.ordiSansMobile=false;
    if(estValidee(a,'tard'))m.tard=false;
    if(estValidee(a,'ferie'))m.ferie='';
    if(estValidee(a,'vacances'))m.vacances='';
    if(estValidee(a,'duree'))m.duree=false;
    if(estValidee(a,'retard'))m.retard=false;
    return m;
  }).filter(m=>m.champsVides.length>0||m.communeInvalide||m.chiffres||m.ordiSansMobile||m.tard||m.ferie||m.vacances||m.duree||m.retard),[anomaliesBrutes,validees]);
  async function validerAno(a,c){
    if(!apiFetch)return;
    if(!window.confirm('Valider cette anomalie ('+LIB_CAT_ANO[c]+') ? Elle sort de la liste tant que la valeur concernée ne change pas.'))return;
    const cle=a.e._id+'|'+c,emp=empreinteAno(a,c);
    setValEnCours(cle);
    try{
      const r=await apiFetch('validerAnomalie',{_id:a.e._id,categorie:c,empreinte:emp});
      if(r&&r.ok){const v={atelier_id:a.e._id,categorie:c,empreinte:emp,valide_le:r.valide_le||'',par:r.par||''};mutations.current[cle]={t:'set',v};setValidees(m=>({...m,[cle]:v}));if(showToast)showToast('✅ Anomalie validée');if(addLog)addLog('Anomalie validée : '+a.e._id+' ('+c+')','ok');}
      else if(showToast)showToast('⚠️ '+((r&&r.error)||'Erreur serveur'));
    }catch(err){if(showToast)showToast('⚠️ Erreur : '+err.message);}
    setValEnCours('');
  }
  const boutonValider=(a,c)=>apiFetch&&CE('button',{disabled:valEnCours===a.e._id+'|'+c,onClick:()=>validerAno(a,c),title:'Anomalie vérifiée : la sortir de la liste',style:{fontSize:11,padding:'2px 8px',borderRadius:4,border:'1px solid #16a34a',background:'#f0fdf4',color:'#15803d',cursor:'pointer',marginLeft:8}},'✅ Valider');
  const anomaliesFiltrees=filtreConum==='Tous'?anomalies:anomalies.filter(a=>a.e.conseiller===filtreConum||a.e.co_animateur===filtreConum);
  const filtered=filter==='duree'?anomaliesFiltrees.filter(a=>a.duree):filter==='retard'?anomaliesFiltrees.filter(a=>a.retard):filter==='manquants'?anomaliesFiltrees.filter(a=>a.champsVides.length>0):filter==='communes'?anomaliesFiltrees.filter(a=>a.communeInvalide):filter==='chiffres'?anomaliesFiltrees.filter(a=>a.chiffres):filter==='ordi'?anomaliesFiltrees.filter(a=>a.ordiSansMobile):filter==='tard'?anomaliesFiltrees.filter(a=>a.tard):filter==='ferie'?anomaliesFiltrees.filter(a=>a.ferie):filter==='vacances'?anomaliesFiltrees.filter(a=>a.vacances):anomaliesFiltrees;
  async function handleSaveCommune(entry,valeur){
    if(!valeur||!valeur.trim())return;
    setSaving(entry._id);
    try{
      const updated={...entry,commune:valeur.trim()};
      const res=await apiFetch('saveEntry',{entry:updated});
      if(res&&res.ok){setSaved(s=>({...s,[entry._id]:true}));entreeSauvegardee(updated);if(showToast)showToast('✅ Commune corrigée');if(addLog)addLog('Commune corrigée : '+entry._id,'ok');}
      else{if(showToast)showToast('⚠️ Erreur sauvegarde');}
    }catch(err){if(showToast)showToast('⚠️ Erreur : '+err.message);}
    setSaving(null);
  }
  const nbTotal=anomaliesFiltrees.length,nbManquants=anomaliesFiltrees.filter(a=>a.champsVides.length>0).length,nbCommunes=anomaliesFiltrees.filter(a=>a.communeInvalide).length,nbChiffres=anomaliesFiltrees.filter(a=>a.chiffres).length,nbOrdi=anomaliesFiltrees.filter(a=>a.ordiSansMobile).length,nbTard=anomaliesFiltrees.filter(a=>a.tard).length,nbFerie=anomaliesFiltrees.filter(a=>a.ferie).length,nbVacances=anomaliesFiltrees.filter(a=>a.vacances).length,nbDuree=anomaliesFiltrees.filter(a=>a.duree).length,nbRetard=anomaliesFiltrees.filter(a=>a.retard).length;
  // Puces construites sur TOUTES les anomalies, validées ou non : un conseiller dont tout est validé reste choisissable (Codex, AG-044).
  const conumsList=['Tous',...Array.from(new Set([...anomaliesBrutes.map(a=>a.e.conseiller),...(filtreConum!=='Tous'?[filtreConum]:[])].filter(Boolean))).sort()];
  return CE('div',{className:'card',style:{maxWidth:900,margin:'0 auto'}},
    CE('div',{style:{display:'flex',alignItems:'center',gap:12,marginBottom:16}},
      CE('span',{style:{fontSize:22}},'⚠️'),
      CE('div',null,
        CE('h2',{style:{margin:0,fontSize:16,fontWeight:700}},'Anomalies BDD'),
        CE('p',{style:{margin:0,fontSize:12,color:'#6b7280'}},nbTotal+' entrée(s) avec anomalie(s) non validée(s) sur '+entries.length+' ateliers des années chargées'+(filtreConum!=='Tous'?' (conseiller : '+filtreConum+')':''))
      )
    ),
    CE('div',{style:{display:'flex',gap:10,marginBottom:12,flexWrap:'wrap'}},
      CE('div',{style:{background:'#fef9c3',borderRadius:8,padding:'8px 14px',flex:'1',minWidth:120,cursor:'pointer',border:filter==='all'?'2px solid #ca8a04':'2px solid transparent'},onClick:()=>setFilter('all')},
        CE('div',{style:{fontSize:20,fontWeight:700,color:'#92400e'}},nbTotal),
        CE('div',{style:{fontSize:11,color:'#78350f'}},'Total anomalies')
      ),
      CE('div',{style:{background:'#fee2e2',borderRadius:8,padding:'8px 14px',flex:'1',minWidth:120,cursor:'pointer',border:filter==='manquants'?'2px solid #dc2626':'2px solid transparent'},onClick:()=>setFilter('manquants')},
        CE('div',{style:{fontSize:20,fontWeight:700,color:'#b91c1c'}},nbManquants),
        CE('div',{style:{fontSize:11,color:'#7f1d1d'}},'Champs manquants')
      ),
      CE('div',{style:{background:'#ede9fe',borderRadius:8,padding:'8px 14px',flex:'1',minWidth:120,cursor:'pointer',border:filter==='communes'?'2px solid #7c3aed':'2px solid transparent'},onClick:()=>setFilter('communes')},
        CE('div',{style:{fontSize:20,fontWeight:700,color:'#6d28d9'}},listeSecours?'—':nbCommunes),
        CE('div',{style:{fontSize:11,color:'#4c1d95'}},loadingCommunes?'⏳ Chargement…':listeSecours?'Communes : liste officielle indisponible, contrôle suspendu — rechargez la page':'Communes invalides')
      ),
      CE('div',{style:{background:'#ffedd5',borderRadius:8,padding:'8px 14px',flex:'1',minWidth:120,cursor:'pointer',border:filter==='chiffres'?'2px solid #ea580c':'2px solid transparent'},onClick:()=>setFilter('chiffres')},
        CE('div',{style:{fontSize:20,fontWeight:700,color:'#c2410c'}},nbChiffres),
        CE('div',{style:{fontSize:11,color:'#7c2d12'}},'Présents > inscrits')
      ),
      CE('div',{style:{background:'#e0f2fe',borderRadius:8,padding:'8px 14px',flex:'1',minWidth:120,cursor:'pointer',border:filter==='ordi'?'2px solid #0284c7':'2px solid transparent'},onClick:()=>setFilter('ordi')},
        CE('div',{style:{fontSize:20,fontWeight:700,color:'#0369a1'}},nbOrdi),
        CE('div',{style:{fontSize:11,color:'#0c4a6e'}},'Ordinateurs sans Classe mobile')
      ),
      CE('div',{style:{background:'#fce7f3',borderRadius:8,padding:'8px 14px',flex:'1',minWidth:120,cursor:'pointer',border:filter==='tard'?'2px solid #db2777':'2px solid transparent'},onClick:()=>setFilter('tard')},
        CE('div',{style:{fontSize:20,fontWeight:700,color:'#be185d'}},nbTard),
        CE('div',{style:{fontSize:11,color:'#831843'}},'Début après 15h30')
      ),
      CE('div',{style:{background:'#fef2f2',borderRadius:8,padding:'8px 14px',flex:'1',minWidth:120,cursor:'pointer',border:filter==='ferie'?'2px solid #b91c1c':'2px solid transparent'},onClick:()=>setFilter('ferie')},
        CE('div',{style:{fontSize:20,fontWeight:700,color:'#b91c1c'}},nbFerie),
        CE('div',{style:{fontSize:11,color:'#7f1d1d'}},'Jour férié')
      ),
      CE('div',{style:{background:'#ecfdf5',borderRadius:8,padding:'8px 14px',flex:'1',minWidth:120,cursor:'pointer',border:filter==='vacances'?'2px solid #047857':'2px solid transparent'},onClick:()=>setFilter('vacances')},
        CE('div',{style:{fontSize:20,fontWeight:700,color:'#047857'}},vacCal?nbVacances:'—'),
        CE('div',{style:{fontSize:11,color:'#064e3b'}},vacCal?'Vacances scolaires (collège)'+(nbHorsCal?' · '+nbHorsCal+' non vérifiable(s) : calendrier publié jusqu\'au '+fmtDate(vacCal.au):''):'Vacances scolaires : calendrier indisponible, contrôle suspendu')
      ),
      CE('div',{style:{background:'#fef3c7',borderRadius:8,padding:'8px 14px',flex:'1',minWidth:120,cursor:'pointer',border:filter==='duree'?'2px solid #b45309':'2px solid transparent'},onClick:()=>setFilter('duree')},
        CE('div',{style:{fontSize:20,fontWeight:700,color:'#b45309'}},nbDuree),
        CE('div',{style:{fontSize:11,color:'#78350f'}},'Durée vide (comptée 1 h 30)')
      ),
      CE('div',{style:{background:'#dbeafe',borderRadius:8,padding:'8px 14px',flex:'1',minWidth:120,cursor:'pointer',border:filter==='retard'?'2px solid #1d4ed8':'2px solid transparent'},onClick:()=>setFilter('retard')},
        CE('div',{style:{fontSize:20,fontWeight:700,color:'#1d4ed8'}},nbRetard),
        CE('div',{style:{fontSize:11,color:'#1e3a8a'}},'Planifié, date passée')
      )
    ),
    CE('div',{className:'chip-bar',style:{marginBottom:12}},
      conumsList.map(c=>CE('span',{key:c,className:'chip'+(c==='Tous'?' chip-all':'')+(filtreConum===c?' active':''),style:c!=='Tous'?{color:conseillerColor(c)}:{},onClick:()=>setFiltreConum(p=>p===c&&c!=='Tous'?'Tous':c)},
        CE('span',{className:'chip-dot',style:c!=='Tous'?{background:conseillerColor(c)}:{}}),c))
    ),
    apiFetch&&etatLecture==='chargement'&&CE('div',{role:'status',style:{marginBottom:10,padding:'6px 10px',borderRadius:6,background:'#f3f4f6',fontSize:12,color:'#4b5563'}},'⏳ Lecture des anomalies déjà validées… les comptes ci-dessous ne sont pas encore définitifs.'),
    apiFetch&&etatLecture==='erreur'&&CE('div',{role:'alert',style:{marginBottom:10,padding:'8px 10px',borderRadius:6,background:'#fef2f2',border:'1px solid #fecaca',fontSize:12,color:'#991b1b',display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}},
      '⚠️ Les validations n\'ont pas pu être lues : cette liste peut contenir des anomalies déjà validées.',
      CE('button',{onClick:lireValidees,style:{fontSize:11,padding:'2px 8px',borderRadius:4,border:'1px solid #dc2626',background:'#fff',color:'#991b1b',cursor:'pointer'}},'↻ Réessayer')),
    filtered.length===0
      // Contrôle des communes suspendu : pas de « ✅ aucune anomalie », le contrôle n'a pas eu lieu (AG-056, Codex).
      ?(filter==='vacances'&&(!vacCal||nbHorsCal>0)
        ?CE('div',{style:{textAlign:'center',padding:'40px 0',color:'#047857',fontSize:14}},
            CE('div',{style:{fontSize:32,marginBottom:8}},'⏸️'),
            !vacCal?'Contrôle des vacances scolaires suspendu : calendrier indisponible — rechargez la page'
              :nbHorsCal+' atelier(s) de collège non vérifiable(s) : calendrier officiel publié jusqu\'au '+fmtDate(vacCal.au)+' seulement')
        :filter==='communes'&&listeSecours
        ?CE('div',{style:{textAlign:'center',padding:'40px 0',color:'#6d28d9',fontSize:14}},
            CE('div',{style:{fontSize:32,marginBottom:8}},'⏸️'),
            'Contrôle des communes suspendu : liste officielle indisponible — rechargez la page')
        :CE('div',{style:{textAlign:'center',padding:'40px 0',color:'#16a34a',fontSize:14}},
          CE('div',{style:{fontSize:32,marginBottom:8}},'✅'),
          'Aucune anomalie dans cette catégorie'
        ))
      :CE('div',{style:{display:'flex',flexDirection:'column',gap:8}},
          filtered.map(a=>{
            const{e,champsVides,communeInvalide,communeSugg,chiffres,ordiSansMobile,tard,ferie,vacances,duree,retard}=a;
            const corrVal=corrections[e._id]?.commune!==undefined?corrections[e._id].commune:(communeSugg||e.commune||'');
            const estCorrige=saved[e._id];
            return CE('div',{key:e._id,style:{background:estCorrige?'#f0fdf4':'#fff',border:'1px solid '+(estCorrige?'#86efac':'#e5e7eb'),borderRadius:8,padding:'10px 14px'}},
              CE('div',{style:{display:'flex',alignItems:'center',gap:8,marginBottom:6,flexWrap:'wrap'}},
                CE('span',{style:{fontWeight:700,fontSize:12,color:'#374151',flex:1}},[e.thematique,e.commune,fmtDate(e.date),e.orienteur&&'Orienteur : '+e.orienteur].filter(Boolean).join(' — ')||e._id),
                estCorrige&&CE('span',{style:{fontSize:11,color:'#16a34a',fontWeight:600}},'✅ Corrigé'),
                onEdit&&CE('button',{onClick:()=>onEdit(e._id),style:{fontSize:11,padding:'2px 8px',borderRadius:4,border:'1px solid #3b82f6',background:'#eff6ff',color:'#1d4ed8',cursor:'pointer'}},'✏️ Ouvrir')
              ),
              retard&&CE('div',{style:{fontSize:11,color:'#1d4ed8',fontWeight:600,marginBottom:6}},
                '⏳ Encore « Planifié » le '+fmtDate(e.date)+', date passée — statut à mettre à jour via ✏️ Ouvrir, ou en statut groupé dans l\'Historique',boutonValider(a,'retard')),
              duree&&CE('div',{style:{fontSize:11,color:'#b45309',fontWeight:600,marginBottom:6}},
                '⏱ Durée vide : comptée 1 h 30 dans le planning et les bilans — à renseigner via ✏️ Ouvrir',boutonValider(a,'duree')),
              tard&&CE('div',{style:{fontSize:11,color:'#be185d',fontWeight:600,marginBottom:6}},
                '🕓 Commence à '+e.horaire+', après 15h30 — à vérifier via ✏️ Ouvrir',boutonValider(a,'tard')),
              ferie&&CE('div',{style:{fontSize:11,color:'#b91c1c',fontWeight:600,marginBottom:6}},
                '📅 Le '+fmtDate(e.date)+' est férié ('+ferie+') — à déplacer via ✏️ Ouvrir, ou à valider s\'il est maintenu',boutonValider(a,'ferie')),
              vacances&&CE('div',{style:{fontSize:11,color:'#047857',fontWeight:600,marginBottom:6}},
                '🏫 Atelier avec un collège le '+fmtDate(e.date)+', pendant les vacances scolaires ('+vacances+', académie de Bordeaux) — à déplacer via ✏️ Ouvrir, ou à valider s\'il est maintenu',boutonValider(a,'vacances')),
              ordiSansMobile&&CE('div',{style:{fontSize:11,color:'#0369a1',fontWeight:600,marginBottom:6}},
                '🖥️ '+e.nb_ordinateurs+' ordinateur(s) prêté(s) sans « Classe mobile » cochée : non compté(s) dans le stock — ✏️ Ouvrir pour cocher la case ou vider le nombre',boutonValider(a,'ordi')),
              chiffres&&CE('div',{style:{fontSize:11,color:'#c2410c',fontWeight:600,marginBottom:(champsVides.length>0||communeInvalide)?6:0}},
                '📊 '+e.presents+' présent(s) pour '+e.inscrits+' inscrit(s) — à corriger via ✏️ Ouvrir',boutonValider(a,'chiffres')),
              champsVides.length>0&&CE('div',{style:{marginBottom:communeInvalide?6:0}},
                CE('div',{style:{fontSize:11,color:'#9ca3af',marginBottom:4}},'Champs obligatoires vides :',boutonValider(a,'manquants')),
                CE('div',{style:{display:'flex',gap:4,flexWrap:'wrap'}},
                  champsVides.map(k=>CE('span',{key:k,style:{background:'#fee2e2',color:'#b91c1c',fontSize:11,padding:'1px 7px',borderRadius:10,fontWeight:600}},LABELS[k]||k))
                )
              ),
              communeInvalide&&!estCorrige&&CE('div',{style:{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap',marginTop:4}},
                CE('div',{style:{fontSize:11,color:'#9ca3af',whiteSpace:'nowrap'}},'Commune invalide :'),
                CE('span',{style:{background:'#ede9fe',color:'#6d28d9',fontSize:11,padding:'1px 7px',borderRadius:10,fontWeight:600}},e.commune),
                apiFetch&&CE(React.Fragment,null,
                  CE('span',{style:{fontSize:11,color:'#9ca3af'}},'→ Corriger :'),
                  CE('input',{type:'text',value:corrVal||normCommune(e.commune),list:'communes-datalist-ano',placeholder:'Commune officielle…',style:{fontSize:11,padding:'2px 6px',borderRadius:4,border:'1px solid #d1d5db',minWidth:220,flex:1},onChange:ev=>setCorrections(s=>({...s,[e._id]:{...(s[e._id]||{}),commune:ev.target.value}}))}),
                  CE('datalist',{id:'communes-datalist-ano'},(communes||[]).slice(0,300).map(c=>CE('option',{key:c.nom,value:c.nom}))),
                  CE('button',{disabled:saving===e._id||!corrVal.trim(),onClick:()=>handleSaveCommune(e,corrVal),style:{fontSize:11,padding:'2px 8px',borderRadius:4,border:'none',background:saving===e._id?'#e5e7eb':'#7c3aed',color:saving===e._id?'#6b7280':'#fff',cursor:saving===e._id?'default':'pointer'}},saving===e._id?'…':'💾 Sauver')
                ),
                boutonValider(a,'communes')
              )
            );
          })
        )
  );
}

function VueBingo({entries}){
  const[selected,setSelected]=React.useState(null);
  const communes=React.useMemo(()=>{
    const byC={};
    entries.forEach(e=>{const c=normalizeCommune(e.commune)||'Inconnue';if(!byC[c])byC[c]={total:0,realises:0,annules:0,ateliers:[]};byC[c].total++;if(e.statut==='Réalisé')byC[c].realises++;if(e.statut==='Annulé')byC[c].annules++;byC[c].ateliers.push(e);});
    return Object.entries(byC).sort((a,b)=>b[1].total-a[1].total).map(([nom,d])=>({nom,total:d.total,realises:d.realises,annules:d.annules,pct:d.total>0?Math.round(d.realises/d.total*100):0,ateliers:[...d.ateliers].sort((a,b)=>a.date>b.date?1:-1)}));
  },[entries]);
  function getCircleColor(pct){if(pct>=70)return{stroke:'#22c55e',text:'#166534',bg:'#dcfce7'};if(pct>=40)return{stroke:'#f97316',text:'#9a3412',bg:'#ffedd5'};return{stroke:'#3b82f6',text:'#1d4ed8',bg:'#dbeafe'};}
  const BADGE_COLORS={'Réalisé':'#dcfce7','Annulé':'#fee2e2','Planifié':'#dbeafe','Reporté':'#fef3c7','Non réalisé':'#f1f5f9'};
  const BADGE_TEXT={'Réalisé':'#166534','Annulé':'#991b1b','Planifié':'#1d4ed8','Reporté':'#92400e','Non réalisé':'#475569'};
  const BORDER_C={'Réalisé':'#22c55e','Annulé':'#ef4444','Planifié':'#3b82f6','Reporté':'#f59e0b','Non réalisé':'#94a3b8'};
  const sel=selected?communes.find(c=>c.nom===selected):null;
  return CE('div',null,
    CE('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}},
      CE('div',{style:{fontSize:13,color:'#718096'}},
        CE('span',{style:{marginRight:16}},CE('span',{style:{display:'inline-block',width:10,height:10,borderRadius:'50%',background:'#22c55e',border:'2px solid #22c55e',marginRight:4}}),'≥70% réalisés'),
        CE('span',{style:{marginRight:16}},CE('span',{style:{display:'inline-block',width:10,height:10,borderRadius:'50%',background:'#ffedd5',border:'2px solid #f97316',marginRight:4}}),'40-70%'),
        CE('span',null,CE('span',{style:{display:'inline-block',width:10,height:10,borderRadius:'50%',background:'#dbeafe',border:'2px solid #3b82f6',marginRight:4}}),'<40%')
      ),
      CE('button',{className:'btn btn-print btn-sm',onClick:()=>window.print()},'🖨️ Imprimer')
    ),
    CE('div',{className:'bingo-grid'},communes.map((c,ci)=>{const col=getCircleColor(c.pct);return CE(FadeItem,{key:c.nom,delay:ci*0.04},CE('div',{className:'bingo-card'+(selected===c.nom?' selected':''),style:{background:col.bg+'44',borderColor:col.stroke+'66'},onClick:()=>setSelected(selected===c.nom?null:c.nom)},CE('div',{className:'bingo-circle',style:{background:col.bg,borderColor:col.stroke,color:col.text,boxShadow:'0 0 0 4px '+col.stroke+'22'}},c.total),CE('div',{className:'bingo-nom'},c.nom),CE('div',{className:'bingo-pct',style:{color:col.text}},c.pct+'% réalisés')));})),
    sel&&CE('div',{className:'card'},
      CE('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}},
        CE('h2',{style:{borderBottom:'none',marginBottom:0,paddingBottom:0}},CE('span',{style:{color:'#1e3a8a'}},'📍 '+sel.nom),CE('span',{style:{fontSize:13,fontWeight:400,color:'#718096',marginLeft:8}},'— '+sel.total+' atelier(s)')),
        CE('button',{onClick:()=>setSelected(null),style:{background:'none',border:'none',fontSize:18,cursor:'pointer',color:'#718096'}},'✕')
      ),
      CE('div',{className:'bingo-list'},sel.ateliers.map((e,i)=>CE('div',{key:i,className:'bingo-list-item'},CE('span',{className:'bingo-dot',style:{background:BORDER_C[e.statut]||'#94a3b8'}}),CE('span',{className:'bingo-list-date'},fmtDate(e.date)),CE('span',{className:'bingo-list-theme'},e.thematique),CE('span',{className:'bingo-list-badge',style:{background:BADGE_COLORS[e.statut]||'#f1f5f9',color:BADGE_TEXT[e.statut]||'#475569'}},e.statut))))
    )
  );
}

// ═══════════════════════════════════════════════════════════
// VUE ACCUEIL — frontend uniquement
// ═══════════════════════════════════════════════════════════
// ── Pensée du jour (pensees.js) — même phrase pour tous, change à minuit (Paris) ──
function PenseeDuJour(){
  const[,relire]=React.useState(0);
  React.useEffect(()=>{
    const s=document.querySelector('script[data-pensees]');
    if(window.PENSEES||!s) return;
    const f=()=>relire(n=>n+1);
    s.addEventListener('load',f);
    return()=>s.removeEventListener('load',f);
  },[]);
  const L=window.PENSEES;
  if(!L||!L.length) return null;
  const[a,m,j]=jourParis().split('-').map(Number);
  const phrase=L[(Date.UTC(a,m-1,j)/864e5)%L.length];
  // Vitesse constante (~90 px/s) : la durée suit la longueur de la phrase.
  const duree=Math.round((phrase.length*10+300)/90)+'s';
  return React.createElement('div',{className:'pensee-jour',style:{display:'flex',gap:10,alignItems:'center',background:'var(--surface)',color:'var(--text)',border:'1px solid var(--border)',borderLeft:'4px solid #f59e0b',borderRadius:12,padding:'14px 16px',margin:'0 0 12px',fontSize:19,fontWeight:600,lineHeight:1.45,textAlign:'left'}},
    React.createElement('span',{style:{fontSize:28},'aria-hidden':true},'🥋'),
    React.createElement('div',{className:'pensee-piste'},
      React.createElement('div',{className:'pensee-texte',style:{animationDuration:duree}},phrase)));
}

function VueAccueil({conseillers,onChoix,loading}){
  const[choix,setChoix]=React.useState('');
  const hasConseillers=Array.isArray(conseillers)&&conseillers.length>0;
  return CE('div',{className:'accueil-wrap'},
    CE('div',{className:'accueil-card'},
      CE('div',{className:'accueil-logo'},'🖥️'),
      CE('div',{className:'accueil-title'},'Ateliers Inclusion Numérique'),
      CE('div',{className:'accueil-sub'},'Conseil Départemental du Lot-et-Garonne'),
      CE('label',{className:'accueil-label'},'Qui êtes-vous ?'),
      loading&&!hasConseillers
        ? CE('div',{style:{display:'flex',alignItems:'center',gap:8,padding:'10px 14px',background:'#f0f4f8',borderRadius:8,marginBottom:20,fontSize:13,color:'#718096'}},
            CE('span',{className:'spinner',style:{borderTopColor:'#1e3a8a',borderColor:'#e2e8f0'}}),
            'Chargement de la liste…')
        : CE('select',{className:'accueil-select',value:choix,onChange:e=>setChoix(e.target.value)},
            CE('option',{value:''},'— Sélectionner votre nom —'),
            conseillers.map(c=>CE('option',{key:c,value:c},c))
          ),
      CE('button',{className:'accueil-btn',disabled:!choix||(loading&&!hasConseillers),onClick:()=>onChoix(choix)},
        (loading&&!hasConseillers)?CE('span',null,CE('span',{className:'spinner'}),'Chargement…'):'📋 Accéder à mes ateliers'),
      CE('button',{className:'accueil-skip',disabled:false,onClick:()=>onChoix(null)},'Voir tous les ateliers')
    )
  );
}

// ════════════════════════════════════════════════════════════
// ── ConfirmModal — Modale de confirmation de suppression ────
// ════════════════════════════════════════════════════════════
function ConfirmModal({item,onConfirm,onCancel}){
  if(!item)return null;
  // La fenêtre reste ouverte jusqu'à la réponse de onConfirm : sans ça, 3 à
  // 25 s sans aucun signe que la suppression est partie (23/09/2026).
  const[enCours,setEnCours]=React.useState(false);
  const confirmer=async()=>{ if(enCours)return; setEnCours(true); try{ await onConfirm(); }finally{ setEnCours(false); } };
  const annuler=()=>{ if(!enCours)onCancel(); };
  const refs=React.useRef({});refs.current={confirmer,annuler};
  React.useEffect(()=>{
    function onKey(e){if(e.key==='Escape')refs.current.annuler();if(e.key==='Enter')refs.current.confirmer();}
    window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey);
  },[]);
  return CE('div',{className:'confirm-overlay',onClick:annuler},
    CE('div',{className:'confirm-card',onClick:e=>e.stopPropagation()},
      CE('h3',null,'🗑️ Supprimer cet atelier ?'),
      CE('p',null,item.label),
      CE('div',{className:'confirm-actions'},
        CE('button',{
          onClick:annuler,disabled:enCours,
          style:{padding:'8px 18px',border:'1px solid #e2e8f0',borderRadius:8,background:'#f8fafc',cursor:enCours?'not-allowed':'pointer',fontSize:13,fontWeight:600,color:'#4a5568',opacity:enCours?.5:1}
        },'Annuler'),
        CE('button',{
          onClick:confirmer,autoFocus:true,disabled:enCours,
          style:{padding:'8px 18px',border:'none',borderRadius:8,background:'#dc2626',cursor:enCours?'wait':'pointer',fontSize:13,fontWeight:700,color:'#fff',boxShadow:'0 2px 8px rgba(220,38,38,.3)'}
        },enCours?CE('span',null,CE('span',{className:'spinner'}),'Suppression en cours…'):'Supprimer')
      ),
      enCours&&CE('p',{style:{fontSize:11,color:'#718096',marginTop:10,marginBottom:0}},'Suppression en cours — ne fermez pas la page.')
    )
  );
}
// ════════════════════════════════════════════════════════════
// ── VueAgendaSemaine — Planning hebdo AM/PM ─────────────────
// ════════════════════════════════════════════════════════════
function VueAgendaSemaine({entries,onEdit,onDelete,onDuplicate,canDelete,initConseiller,accentColor,onNouveau}){
  const[weekOffset,setWeekOffset]=React.useState(0);
  // « Tous » par défaut (demande du 07/10/2026), comme le Calendrier.
  const[filterConseiller,setFilterConseiller]=React.useState('Tous');
  const[selectedEntry,setSelectedEntry]=React.useState(null);
  const[confirmDel,setConfirmDel]=React.useState(null);

  // ── Calcul semaine ──────────────────────────────────────────
  function getMondayOfWeek(offset){
    const t=new Date();const day=t.getDay();
    const diff=day===0?-6:1-day;
    const m=new Date(t);m.setDate(t.getDate()+diff+offset*7);m.setHours(0,0,0,0);return m;
  }
  const monday=getMondayOfWeek(weekOffset);
  const weekDays=Array.from({length:5},(_,i)=>{const d=new Date(monday);d.setDate(monday.getDate()+i);return d;});
  const dk=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const firstDay=dk(weekDays[0]);const lastDay=dk(weekDays[4]);

  // ── Filtres ─────────────────────────────────────────────────
  const conseillers=[...new Set(entries.map(e=>e.conseiller).filter(Boolean))].sort();
  const weekEntries=entries.filter(e=>e.date>=firstDay&&e.date<=lastDay);
  const filtered=filterConseiller==='Tous'?weekEntries:weekEntries.filter(e=>e.conseiller===filterConseiller);

  // ── AM/PM ───────────────────────────────────────────────────
  function isAM(e){
    if(e.ampm)return e.ampm==='AM';
    const h=e.horaire?parseInt(String(e.horaire).replace(/[Hh]/,':').split(':')[0])||9:9;
    return h<12;
  }

  // ── Slots par jour ──────────────────────────────────────────
  const slots={};
  weekDays.forEach(d=>{const k=dk(d);slots[k]={AM:[],PM:[]};});
  filtered.forEach(e=>{if(slots[e.date])slots[e.date][isAM(e)?'AM':'PM'].push(e);});

  // ── Libellés ────────────────────────────────────────────────
  const MOIS_LONG=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
  function fmtWeekLabel(){
    const d1=weekDays[0];const d5=weekDays[4];
    if(d1.getMonth()===d5.getMonth())return`${d1.getDate()} – ${d5.getDate()} ${MOIS_LONG[d5.getMonth()]} ${d5.getFullYear()}`;
    return`${d1.getDate()} ${MOIS_LONG[d1.getMonth()]} – ${d5.getDate()} ${MOIS_LONG[d5.getMonth()]} ${d5.getFullYear()}`;
  }

  // ── KPIs semaine ────────────────────────────────────────────
  const todayStr=todayLocal();
  const totalW=filtered.length;
  const planifies=filtered.filter(e=>e.statut==='Planifié').length;
  const realises=filtered.filter(e=>e.statut==='Réalisé').length;
  const retards=filtered.filter(e=>isRetard(e)).length;
  const inscritsW=kpiHistorique(filtered).inscrits;
  const presentsW=kpiHistorique(filtered).presents;

  // ── Card atelier ────────────────────────────────────────────
  function renderCard(e){
    const color=conseillerColor(e.conseiller);
    const statColor=STATUT_COLORS[e.statut]||'#94a3b8';
    const retard=isRetard(e);
    return CE('div',{
      key:e._id,
      onClick:ev=>{ev.stopPropagation();setSelectedEntry(e);},
      style:{
        background:'var(--surface)',borderRadius:8,borderLeft:`4px solid ${color}`,
        padding:'6px 8px',marginBottom:4,cursor:'pointer',
        boxShadow:'0 1px 4px rgba(0,0,0,.09)',fontSize:11,
        transition:'box-shadow .15s, transform .12s',
        outline: retard?`1.5px solid #fca5a5`:'none'
      }
    },
      CE('div',{style:{display:'flex',alignItems:'center',gap:4,marginBottom:2}},
        CE('span',{style:{width:6,height:6,borderRadius:'50%',background:statColor,flexShrink:0,display:'inline-block'}}),
        CE('span',{style:{fontWeight:700,color,fontSize:10,flex:1,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}},e.conseiller||'—')
      ),
      CE('div',{style:{fontWeight:600,color:'var(--text)',lineHeight:1.25,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',marginBottom:1}},
        e.thematique||e.commune||'—'),
      e.commune&&e.thematique&&CE('div',{style:{color:'var(--text-2)',fontSize:10,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}},e.commune),
      e.orienteur&&CE('div',{title:'Orienteur',style:{color:'var(--text-2)',fontSize:10,fontStyle:'italic',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}},'🤝 '+e.orienteur),
      e.horaire&&CE('div',{style:{color:'var(--text-3)',fontSize:10,marginTop:1}},e.horaire),
      retard&&CE('div',{style:{color:'#dc2626',fontSize:9,fontWeight:700,marginTop:2,animation:'blink-retard 1.4s ease-in-out infinite'}},'⚠ À mettre à jour')
    );
  }


  return CE('div',null,
    CE('div',{className:'card'},

      // ── Barre navigation ───────────────────────────────────
      CE('div',{style:{display:'flex',alignItems:'center',gap:8,marginBottom:14,flexWrap:'wrap'}},
        CE('div',{style:{display:'flex',gap:4}},
          CE('button',{className:'btn btn-secondary btn-sm',onClick:()=>setWeekOffset(w=>w-1)},'← Préc.'),
          CE('button',{className:'btn btn-secondary btn-sm',onClick:()=>setWeekOffset(0),disabled:weekOffset===0,style:{opacity:weekOffset===0?.4:1}},'Auj.'),
          CE('button',{className:'btn btn-secondary btn-sm',onClick:()=>setWeekOffset(w=>w+1)},'Suiv. →'),
          CE(ChoixDate,{titre:'Aller à la semaine de cette date',value:firstDay,onChange:v=>setWeekOffset(semainesEntre(todayLocal(),v))})
        ),
        CE('h2',{style:{margin:0,flex:1,textAlign:'center',fontSize:14,fontWeight:700,color:'#1a202c'}},
          '🗓️ Semaine du '+fmtWeekLabel()),
        CE('div',{style:{display:'flex',gap:5,flexWrap:'wrap'}},
          CE('span',{style:{fontSize:11,background:'#f1f5f9',borderRadius:20,padding:'3px 10px',color:'#475569'}},totalW+' atelier'+(totalW!==1?'s':'')),
          planifies>0&&CE('span',{style:{fontSize:11,background:'#dbeafe',borderRadius:20,padding:'3px 10px',color:'#1d4ed8'}},planifies+' planifié'+(planifies>1?'s':'')),
          realises>0&&CE('span',{style:{fontSize:11,background:'#dcfce7',borderRadius:20,padding:'3px 10px',color:'#166534'}},realises+' réalisé'+(realises>1?'s':'')),
          retards>0&&CE('span',{style:{fontSize:11,background:'#fee2e2',borderRadius:20,padding:'3px 10px',color:'#991b1b',fontWeight:700}},'⚠ '+retards+' retard'+(retards>1?'s':''))
        )
      ),

      // ── Chips conseillers ──────────────────────────────────
      CE('div',{className:'chip-bar',style:{marginBottom:10}},
        CE('span',{className:'chip chip-all'+(filterConseiller==='Tous'?' active':''),onClick:()=>setFilterConseiller('Tous')},
          CE('span',{className:'chip-dot'}),'Tous'),
        conseillers.map(c=>CE('span',{
          key:c,className:'chip'+(filterConseiller===c?' active':''),
          style:{color:conseillerColor(c)},
          onClick:()=>setFilterConseiller(f=>f===c?'Tous':c)
        },CE('span',{className:'chip-dot',style:{background:conseillerColor(c)}}),c))
      ),

      // ── KPIs semaine ──────────────────────────────────────
      CE('div',{key:firstDay,className:'tuiles-agenda',style:{display:'flex',gap:8,flexWrap:'wrap',marginBottom:14}},
        CE('div',{className:'kpi-mini',style:{flex:'1 1 70px',borderLeft:'3px solid #1e3a8a',background:'#f0f4ff',animationDelay:'.00s'}},CE('div',{className:'v',style:{color:'#1e3a8a',fontSize:20}},CE(NombreAnime,{retard:20,valeur:totalW})),CE('div',{className:'l'},'Ateliers')),
        CE('div',{className:'kpi-mini',style:{flex:'1 1 70px',borderLeft:'3px solid #16a34a',background:'#f0fdf4',animationDelay:'.07s'}},CE('div',{className:'v',style:{color:'#166534',fontSize:20}},CE(NombreAnime,{retard:90,valeur:realises})),CE('div',{className:'l'},'Réalisés')),
        CE('div',{className:'kpi-mini',style:{flex:'1 1 70px',borderLeft:'3px solid #2563eb',background:'#eff6ff',animationDelay:'.14s'}},CE('div',{className:'v',style:{color:'#2563eb',fontSize:20}},CE(NombreAnime,{retard:160,valeur:planifies})),CE('div',{className:'l'},'Planifiés')),
        CE('div',{className:'kpi-mini',style:{flex:'1 1 70px',borderLeft:'3px solid #7c3aed',background:'#faf5ff',animationDelay:'.21s'}},CE('div',{className:'v',style:{color:'#7c3aed',fontSize:20}},CE(NombreAnime,{retard:230,valeur:inscritsW})),CE('div',{className:'l'},'Inscrits')),
        CE('div',{className:'kpi-mini',style:{flex:'1 1 70px',borderLeft:'3px solid #0891b2',background:'#ecfeff',animationDelay:'.28s'}},CE('div',{className:'v',style:{color:'#0891b2',fontSize:20}},CE(NombreAnime,{retard:300,valeur:aDesParticipationsSaisies(filtered)?presentsW:'—'})),CE('div',{className:'l'},'Participations'))
      ),

      // ── Grille ────────────────────────────────────────────
      CE('div',{style:{overflowX:'auto'}},
        CE('table',{style:{width:'100%',borderCollapse:'separate',borderSpacing:'4px 0',tableLayout:'fixed',minWidth:580}},
          CE('thead',null,
            CE('tr',null,
              CE('th',{style:{width:36,border:'none',background:'transparent'}}),
              weekDays.map(d=>{
                const dkey=dk(d);const isToday=dkey===todayStr;
                const ferie=joursFeries(d.getFullYear())[dkey];
                const count=(slots[dkey]?slots[dkey].AM.length+slots[dkey].PM.length:0);
                const acc=isToday?accentColor:'#6b7280';
                return CE('th',{key:dkey,className:'ag-jour',style:{
                  padding:'10px 6px 8px',textAlign:'center',border:'none',
                  background:isToday?accentColor+'15':ferie?'#fef2f2':'#f8fafc',
                  borderRadius:'12px 12px 0 0',fontWeight:400
                }},
                  CE('div',{style:{fontSize:10,fontWeight:800,textTransform:'uppercase',letterSpacing:'.08em',color:acc}},JOURS[d.getDay()]),
                  CE('div',{className:'ag-num',style:{fontSize:26,fontWeight:800,lineHeight:1.1,color:isToday?accentColor:'#1a202c',margin:'2px 0'}},d.getDate()),
                  CE('div',{style:{fontSize:10,color:'#9ca3af',marginBottom:4}},MOIS[d.getMonth()]),
                  ferie&&CE('div',{style:{fontSize:10,fontWeight:700,color:'#b91c1c',marginBottom:4}},ferie),
                  count>0&&CE('span',{style:{
                    display:'inline-block',background:isToday?accentColor:'#e2e8f0',
                    color:isToday?'#fff':'#4a5568',borderRadius:20,
                    fontSize:10,fontWeight:700,padding:'1px 8px'
                  }},count)
                );
              })
            )
          ),
          CE('tbody',null,
            ['AM','PM'].map((slot,si)=>CE('tr',{key:slot},
              CE('td',{style:{
                textAlign:'center',fontWeight:800,fontSize:11,
                color:slot==='AM'?'#2563eb':'#d97706',
                background:slot==='AM'?'#eff6ff':'#fffbeb',
                borderRadius:8,padding:'6px 2px',verticalAlign:'middle',width:36
              }},slot),
              weekDays.map(d=>{
                const dkey=dk(d);const isToday=dkey===todayStr;
                const items=slots[dkey]?slots[dkey][slot]:[];
                const ferie=joursFeries(d.getFullYear())[dkey];
                return CE('td',{key:dkey+slot,className:'ag-case'+(si===1?' ag-case-pm':''),onClick:onNouveau?()=>onNouveau(dkey):undefined,title:onNouveau?'Cliquer pour saisir un atelier le '+fmtDate(dkey):undefined,style:{cursor:onNouveau?'pointer':undefined,
                  verticalAlign:'top',padding:4,
                  background:isToday
                    ?(slot==='AM'?accentColor+'12':accentColor+'08')
                    :ferie?'#fef2f2':(slot==='AM'?'#f8fafc':'#fafafa'),
                  borderBottom:si===0?`1px dashed ${isToday?accentColor+'40':'#e2e8f0'}`:'none',
                  borderRadius:si===1?'0 0 10px 10px':'0',
                  border:isToday&&si===1?`1px solid ${accentColor}30`:'',
                  minHeight:70
                }},
                  items.length>0
                    ?items.map(e=>renderCard(e))
                    :CE('div',{style:{height:66,display:'flex',alignItems:'center',justifyContent:'center'}},
                        CE('span',{style:{fontSize:14,color:'#e2e8f0'}},slot==='AM'?'☀️':'🌙')
                      )
                );
              })
            ))
          )
        )
      )
    ),

    // Même volet que l'Historique (modifiable), demande de l'utilisateur 26/09/2026.
    CE(PanneauAtelier,{panel:selectedEntry,onClose:()=>setSelectedEntry(null),entries,onEdit,onDuplicate,canDelete,
      onAskDelete:e=>setConfirmDel({id:e._id,label:`${fmtDate(e.date)} — ${e.thematique||e.commune||e._id}`})}),

    confirmDel&&CE(ConfirmModal,{
      item:confirmDel,
      onConfirm:async()=>{if(onDelete)await onDelete(confirmDel.id);setConfirmDel(null);},
      onCancel:()=>setConfirmDel(null)
    })
  );
}
// ════════════════════════════════════════════════════════════
// ── VuePlanning — frise hebdomadaire par conseiller (03/10/2026) ──
// Une ligne par conseiller, les jours ouvrés en colonnes, chaque atelier à
// son heure et sur sa durée (1 h 30 si non saisie). Deux ateliers d'un même
// conseiller qui se chevauchent s'empilent (voiesPlanning). Clic : le volet
// latéral, comme l'Agenda. Essai à côté de l'Agenda avant de le remplacer.
// ════════════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════
// CRÉNEAUX LIBRES (11/10/2026) — dans le Planning. Demi-journées sans atelier
// d'un conseiller sur les jours choisis (calcul : creneauxLibres, logic.js).
// Index : le conseiller connecté seulement ; Admin : au choix.
// ═══════════════════════════════════════════════════════════
// Lien « #olk= » reçu par mail (AG-058) : lu en mémoire au chargement, retiré
// aussitôt de l'adresse (même en cas d'erreur), jamais écrit sans confirmation.
window.OLK_RECU=(function(){try{
  const h=location.hash||'';if(!h.startsWith('#olk='))return null;
  history.replaceState(null,'',location.pathname+location.search);
  return decoderOlk(decodeURIComponent(h.slice(5)))||{erreur:true};
}catch(_){return {erreur:true};}})();
// Années de la période non chargées (13/10/2026) : leurs ateliers sont absents
// d'`entries`, les jours paraîtraient libres à tort. Disponibilités et Planning.
function BandeauAnneesNonChargees({annees,du,au,effet}){
  if(!annees||!du||!au)return null;
  const ch=anneesConnues(annees,window.ANNEES_BASE,du,au),manque=[];
  for(let y=+du.slice(0,4);y<=+au.slice(0,4);y++)if(!ch.includes(String(y)))manque.push(y);
  if(!manque.length)return null;
  // Ne demander de cocher que ce que le sélecteur propose.
  const proposees=anneesProposees(window.ANNEES_BASE,annees),cochables=manque.filter(y=>proposees.includes(String(y)));
  return CE('div',{role:'status',style:{fontSize:13,fontWeight:600,color:'#b45309',background:'#fffbeb',border:'1px solid #fcd34d',borderRadius:8,padding:'8px 10px',marginBottom:10}},
    '⚠️ Ateliers de '+manque.join(' et ')+' non chargés : '+effet+'.'+(cochables.length?' Cochez '+cochables.join(' et ')+' dans le choix des années, en haut.':manque.some(y=>y>+jourParis().slice(0,4))?' Cette année sera proposée à partir d’octobre.':''));
}

function CreneauxLibres({annees,entries,conseillers,conseillerFixe,onNouveau,onCycle,onFermer,ac}){
  const JOURS_SEM=[[1,'Lun'],[2,'Mar'],[3,'Mer'],[4,'Jeu'],[5,'Ven']];
  const NOMS_JOURS=['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'];
  const auj=todayLocal();
  const[jours,setJours]=React.useState([1,2,3,4,5]);
  const[moments,setMoments]=React.useState(['AM','PM']);
  const[du,setDu]=React.useState(auj);
  const[au,setAu]=React.useState(addJoursIso(auj,27));
  const[cons,setCons]=React.useState(conseillerFixe||(conseillers||[])[0]||'');
  // Sélection pour un cycle (11/10/2026) : clés « date|AM » ou « date|PM ».
  const[sel,setSel]=React.useState([]);
  // Rendez-vous Outlook (12/10/2026) : demi-journées occupées lues dans un
  // export .ics, gardées sur cet appareil seulement (dates, sans titre).
  // Clé commune à NEWGEN et NextStep (12/10/2026, sans préfixe lsKey) : un
  // import fait dans l'une sert à l'autre dans le même navigateur ; l'ancienne
  // clé préfixée est reprise une fois.
  const CLE_OLK='ateliers_dispo_outlook';
  const lireOlk=()=>{try{
    const v=localStorage.getItem(CLE_OLK);if(v)return JSON.parse(v);
    // Ancien import, fait dans l'une ou l'autre appli (clés préfixées).
    for(const k of ['nextstep:dispo_outlook','newgen:dispo_outlook']){
      const ancien=localStorage.getItem(k);
      if(ancien){localStorage.setItem(CLE_OLK,ancien);localStorage.removeItem(k);return JSON.parse(ancien);}
    }
    return null;}catch(_){return null;}};
  const[olk,setOlk]=React.useState(lireOlk);
  const olkActif=olk&&olk.conseiller===cons?olk:null;
  function importerOlk(f){
    if(!f)return;const r=new FileReader();
    r.onload=()=>{const res=demiJourneesOccupeesICS(String(r.result||''));
      const v={conseiller:cons,le:todayLocal(),occupees:res.occupees,ignores:res.ignores,couvre:res.couvre||null};
      setOlk(v);try{localStorage.setItem(CLE_OLK,JSON.stringify(v));}catch(_){}
      showToast('✅ '+res.occupees.length+' demi-journée(s) occupée(s) lue(s) dans Outlook'+(res.ignores?' — '+res.ignores+' série(s) non lue(s)':''));};
    r.readAsText(f);
  }
  function retirerOlk(){setOlk(null);try{localStorage.removeItem(CLE_OLK);}catch(_){}}
  // AG-058 : envoi au téléphone par un mail à soi-même (lien sans nom ni titre).
  function envoyerOlk(){
    const code=olkActif&&encoderOlk(olkActif,auj);
    const lien=code&&location.origin+location.pathname+'#olk='+code;
    const mail=lien&&'mailto:?subject='+encodeURIComponent('Mes rendez-vous Outlook — Disponibilités')
      +'&body='+encodeURIComponent('Ouvrez ce lien sur votre téléphone pour y retrouver vos rendez-vous Outlook dans Planning → Disponibilités :\n\n'+lien);
    if(!mail||mail.length>1900){showToast('⚠️ Trop de demi-journées occupées à envoyer : exportez depuis Outlook une période plus courte, puis recommencez.',false);return;}
    location.href=mail;
    showToast('✉️ Votre messagerie s\'ouvre : envoyez-vous ce mail, puis ouvrez le lien sur votre téléphone.');
  }
  const[recu,setRecu]=React.useState(()=>window.OLK_RECU);
  function finRecu(){window.OLK_RECU=null;setRecu(null);}
  function enregistrerRecu(){
    const v={conseiller:cons,le:recu.le||auj,occupees:recu.occupees,ignores:recu.ignores,couvre:recu.couvre};
    setOlk(v);try{localStorage.setItem(CLE_OLK,JSON.stringify(v));}catch(_){}
    showToast('✅ '+recu.occupees.length+' demi-journée(s) occupée(s) enregistrée(s) pour '+cons);finRecu();
  }
  const cocher=k=>setSel(l=>l.includes(k)?l.filter(x=>x!==k):[...l,k]);
  const bascule=(liste,set,v)=>set(liste.includes(v)?liste.filter(x=>x!==v):[...liste,v].sort());
  const libres=React.useMemo(()=>creneauxLibres(entries,{conseiller:cons,du,au,jours,moments,bloques:olkActif?olkActif.occupees:[],
    annees:annees&&du&&au?anneesConnues(annees,window.ANNEES_BASE,du,au):null,
    estFerie:d=>joursFeries(+d.slice(0,4))[d]||''}),[entries,annees,cons,du,au,jours,moments,olkActif]);
  // Demi-journées prises (20/10/2026) : le partenaire affiché à côté du créneau libre.
  const pris=React.useMemo(()=>creneauxPris(entries,{conseiller:cons,du,au,bloques:olkActif?olkActif.occupees:[]}),[entries,cons,du,au,olkActif]);
  // Sélection active (13/10/2026) : « Copier » ne prend que les cases cochées.
  const choisis=libres.filter(c=>sel.includes(c.date+'|'+c.demi));
  const grouper=liste=>{const g=[];liste.forEach(c=>{const l=g[g.length-1];if(l&&l.date===c.date)l.demis.push(c.demi);else g.push({date:c.date,demis:[c.demi]});});return g;};
  const parDate=grouper(libres);
  const libJour=iso=>{const[y,m,j]=iso.split('-').map(Number);return NOMS_JOURS[new Date(y,m-1,j).getDay()]+' '+String(j).padStart(2,'0')+'/'+String(m).padStart(2,'0');};
  const libDemis=d=>d.length===2?'matin et après-midi':d[0]==='AM'?'matin':'après-midi';
  function copier(){
    const g=choisis.length?grouper(choisis):parDate;
    const txt=g.map(x=>libJour(x.date)+' — '+libDemis(x.demis)).join('\n');
    const ok=()=>showToast('✅ '+(choisis.length?'Sélection':'Liste')+' copiée ('+g.length+' jour'+(g.length>1?'s':'')+')');
    try{navigator.clipboard.writeText(txt).then(ok,()=>showToast('Copie impossible sur cet appareil',false));}catch(_){showToast('Copie impossible sur cet appareil',false);}
  }
  const puce=(actif,lib,onClick,key)=>CE('button',{key,type:'button',onClick,style:{padding:'4px 10px',borderRadius:14,fontSize:12,fontWeight:700,cursor:'pointer',
    border:'1.5px solid '+(actif?ac:'var(--border,#e2e8f0)'),background:actif?ac:'transparent',color:actif?'#fff':'var(--text-3,#64748b)'}},lib);
  const champ={padding:'4px 8px',border:'1.5px solid var(--border,#e2e8f0)',borderRadius:6,fontSize:12,width:'auto',flex:'0 0 auto'};
  return CE('div',{className:'card',style:{marginBottom:12}},
    CE('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:10}},
      CE('h2',{style:{margin:0,fontSize:15}},'🔍 Disponibilités'),
      CE('button',{className:'btn btn-secondary btn-sm',onClick:onFermer},'✕ Fermer')),
    CE('div',{style:{display:'flex',flexWrap:'wrap',gap:8,alignItems:'center',marginBottom:8}},
      conseillerFixe
        ?CE('span',{style:{fontSize:12,fontWeight:700,color:conseillerColor(conseillerFixe)}},'👤 '+conseillerFixe)
        :CE('select',{value:cons,onChange:e=>setCons(e.target.value),style:champ},(conseillers||[]).map(c=>CE('option',{key:c,value:c},c))),
      CE('span',{style:{fontSize:12,color:'var(--text-3,#64748b)'}},'du'),CE('input',{type:'date',value:du,onChange:e=>setDu(e.target.value),style:champ}),
      CE('span',{style:{fontSize:12,color:'var(--text-3,#64748b)'}},'au'),CE('input',{type:'date',value:au,onChange:e=>setAu(e.target.value),style:champ}),
      CE('button',{type:'button',className:'btn btn-secondary btn-sm',style:{fontSize:12},title:'Revenir à la période par défaut : aujourd\'hui + 4 semaines',
        onClick:()=>{setDu(auj);setAu(addJoursIso(auj,27));}},'Aujourd\'hui')),
    CE('div',{style:{display:'flex',flexWrap:'wrap',gap:6,alignItems:'center',marginBottom:12}},
      JOURS_SEM.map(([n,l])=>puce(jours.includes(n),l,()=>bascule(jours,setJours,n),'j'+n)),
      CE('span',{style:{width:10}}),
      puce(moments.includes('AM'),'Matin',()=>bascule(moments,setMoments,'AM'),'am'),
      puce(moments.includes('PM'),'Après-midi',()=>bascule(moments,setMoments,'PM'),'pm')),
    CE('div',{style:{display:'flex',flexWrap:'wrap',gap:8,alignItems:'center',marginBottom:12,fontSize:12}},
      CE('label',{className:'btn btn-secondary btn-sm',style:{cursor:'pointer',fontSize:12}},olkActif?'📥 Recharger mes rendez-vous Outlook':'📥 Mes rendez-vous Outlook',
        CE('input',{type:'file',accept:'.ics,text/calendar',style:{display:'none'},onChange:e=>{importerOlk(e.target.files[0]);e.target.value='';}})),
      olkActif
        ?CE(React.Fragment,null,
          CE('span',{style:{color:'#166534',fontWeight:600}},'✅ Outlook du '+fmtDate(olkActif.le)+' : '+olkActif.occupees.length+' demi-journée(s) occupée(s) retirée(s)'
            +(olkActif.ignores?' · '+olkActif.ignores+' série(s) non lue(s)':'')),
          CE('button',{className:'btn btn-secondary btn-sm',style:{fontSize:11},onClick:envoyerOlk},'✉️ M\'envoyer le lien (téléphone)'),
          CE('button',{className:'btn btn-secondary btn-sm',style:{fontSize:11},onClick:retirerOlk},'Retirer'))
        :CE('span',{style:{color:'var(--text-3,#64748b)'}},'Dans Outlook : Fichier → Enregistrer le calendrier → « Disponibilité uniquement » → fichier .ics.'),
      CE('span',{style:{flexBasis:'100%',color:'#92400e'}},'Congés et absences : dans Outlook, réglez « Afficher en tant que » sur « Absent(e) » — un événement laissé en « Libre » n\'est pas exporté. L\'import reste sur cet appareil : après un effacement des cookies et données du site, rechargez votre fichier. Pour le retrouver sur votre téléphone : « ✉️ M\'envoyer le lien ».')),
    // Rendez-vous reçus par le lien du mail (AG-058) : confirmation et choix du conseiller avant toute écriture.
    recu&&CE('div',{style:{fontSize:13,background:recu.erreur?'#fef2f2':'#eff6ff',border:'1px solid '+(recu.erreur?'#fecaca':'#bfdbfe'),borderRadius:8,padding:'8px 10px',marginBottom:10,display:'flex',flexWrap:'wrap',gap:8,alignItems:'center'}},
      recu.erreur
        ?CE('span',{style:{color:'#991b1b',fontWeight:600}},'⚠️ Lien de rendez-vous Outlook illisible ou d\'une ancienne version : rien n\'a été enregistré. Renvoyez-le depuis le PC.')
        :CE('span',{style:{fontWeight:600}},'📱 Rendez-vous Outlook reçus (import du '+(recu.le?fmtDate(recu.le):'?')+') : '+recu.occupees.length+' demi-journée(s) occupée(s)'
          +(recu.couvre?' du '+fmtDate(recu.couvre.de)+' au '+fmtDate(recu.couvre.a):', période de l\'export inconnue')+(recu.ignores?' · '+recu.ignores+' série(s) non lue(s)':'')+'. Les enregistrer pour '+(cons||'—')+' ?'),
      !recu.erreur&&cons&&CE('button',{className:'btn btn-primary btn-sm',style:{fontSize:12},onClick:enregistrerRecu},'Enregistrer pour '+cons),
      CE('button',{className:'btn btn-secondary btn-sm',style:{fontSize:12},onClick:finRecu},recu.erreur?'Fermer':'Ignorer')),
    // Export Outlook plus court que la période (20/10/2026) : Outlook n'exporte
    // par défaut que la journée en cours, les jours suivants paraissaient libres.
    (()=>{const c=olkActif&&olkActif.couvre;if(!c||!du||!au||(du>=c.de&&au<=c.a))return null;
      return CE('div',{style:{fontSize:13,fontWeight:600,color:'#b45309',background:'#fffbeb',border:'1px solid #fcd34d',borderRadius:8,padding:'8px 10px',marginBottom:10}},
        '⚠️ Votre export Outlook ne couvre que '+(c.de===c.a?'le '+fmtDate(c.de):'du '+fmtDate(c.de)+' au '+fmtDate(c.a))+' : vos rendez-vous en dehors sont inconnus et ces jours peuvent paraître libres à tort. Dans Outlook : Fichier → Enregistrer le calendrier → Plus d\'options → Plage de dates « Spécifier les dates » (du '+fmtDate(du)+' au '+fmtDate(au)+'), puis rechargez le fichier ici.');})(),
    CE(BandeauAnneesNonChargees,{annees,du,au,effet:'ces jours ne sont pas proposés'}),
    !cons?CE('p',{style:{fontSize:13}},'Choisissez un conseiller.')
    :!parDate.length?CE('p',{style:{fontSize:13,color:'var(--text-3,#64748b)'}},'Aucun créneau libre sur cette période.')
    :CE(React.Fragment,null,
      CE('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:6}},
        CE('span',{style:{fontSize:12,color:'var(--text-3,#64748b)'}},libres.length+' demi-journée'+(libres.length>1?'s':'')+' libre'+(libres.length>1?'s':'')+' sur '+parDate.length+' jour'+(parDate.length>1?'s':'')),
        CE('div',{style:{display:'flex',gap:6,flexWrap:'wrap'}},
          onCycle&&CE('button',{className:'btn btn-sm',disabled:!sel.filter(k=>libres.some(c=>c.date+'|'+c.demi===k)).length,
            style:{background:ac,color:'#fff',border:'none',opacity:sel.length?1:.5},
            onClick:()=>{const l=libres.filter(c=>sel.includes(c.date+'|'+c.demi));if(l.length)onCycle(l,cons);}},
            '🔄 Créer un cycle avec la sélection ('+sel.filter(k=>libres.some(c=>c.date+'|'+c.demi===k)).length+')'),
          sel.length>0&&CE('button',{className:'btn btn-secondary btn-sm',onClick:()=>setSel([])},'Vider'),
          CE('button',{className:'btn btn-secondary btn-sm',onClick:copier},choisis.length?'📋 Copier la sélection ('+choisis.length+')':'📋 Copier la liste'))),
      // Colonnes fixes (20/10/2026) : matin et après-midi toujours au même
      // endroit d'une ligne à l'autre ; une demi-journée prise = pastille 🔒,
      // le partenaire au survol (PC) ou au toucher (bandeau, téléphone).
      CE('div',{style:{maxHeight:320,overflowY:'auto',overflowX:'auto',border:'1px solid var(--border,#e2e8f0)',borderRadius:8}},
        parDate.map(x=>CE('div',{key:x.date,style:{display:'grid',gridTemplateColumns:'7.5em '+moments.map(()=>'9.5em').join(' '),alignItems:'center',gap:8,padding:'6px 10px',borderBottom:'1px solid var(--border,#e2e8f0)'}},
          CE('span',{style:{fontSize:13,fontWeight:700,whiteSpace:'nowrap'}},libJour(x.date)),
          moments.map(dm=>!x.demis.includes(dm)?CE('span',{key:dm,style:{display:'inline-flex',alignItems:'center',gap:3}},
            pris[x.date+'|'+dm]&&CE(React.Fragment,null,
              onCycle&&CE('span',{style:{width:16,flex:'0 0 16px'}}),
              CE('button',{type:'button',title:pris[x.date+'|'+dm],'aria-label':(dm==='AM'?'Matin':'Après-midi')+' pris : '+pris[x.date+'|'+dm],
                onClick:()=>showToast('🔒 '+libJour(x.date)+', '+(dm==='AM'?'matin':'après-midi')+' : '+pris[x.date+'|'+dm]),
                style:{padding:'3px 10px',borderRadius:12,fontSize:12,cursor:'help',border:'1px solid #cbd5e1',background:'#f1f5f9',color:'#64748b',whiteSpace:'nowrap'}},
                '🔒 '+(dm==='AM'?'Matin':'Après-midi'))))
          :CE('span',{key:dm,style:{display:'inline-flex',alignItems:'center',gap:3,whiteSpace:'nowrap'}},
            onCycle&&CE('input',{type:'checkbox',checked:sel.includes(x.date+'|'+dm),onChange:()=>cocher(x.date+'|'+dm),
              title:'Ajouter au cycle','aria-label':'Ajouter '+libJour(x.date)+' '+(dm==='AM'?'matin':'après-midi')+' au cycle',style:{width:16,height:16,margin:0,cursor:'pointer'}}),
            CE('button',{type:'button',disabled:!onNouveau,title:onNouveau?'Saisir un atelier ce '+(dm==='AM'?'matin':'après-midi'):undefined,
            onClick:()=>onNouveau&&onNouveau(x.date,cons,dm),
            style:{padding:'3px 10px',borderRadius:12,fontSize:12,cursor:onNouveau?'pointer':'default',border:'1px solid '+(dm==='AM'?'#93c5fd':'#fcd34d'),
              background:dm==='AM'?'#eff6ff':'#fffbeb',color:dm==='AM'?'#1d4ed8':'#92400e'}},dm==='AM'?'☀️ Matin':'🌙 Après-midi')))))),
      CE('p',{style:{fontSize:11,color:'var(--text-3,#94a3b8)',margin:'6px 0 0'}},
        'Libre = aucun atelier saisi dans l\'outil (hors annulés et reportés)'+(olkActif?' ni rendez-vous dans l\'export Outlook importé — réimportez-le quand votre agenda change':' ; congés et réunions Outlook inconnus tant que vous n\'importez pas votre agenda')+'. Clic : saisir un atelier à cette date'+(onCycle?' ; cases cochées : un cycle.':'.')))
  );
}

function VuePlanning({annees,entries,onEdit,onDelete,onDuplicate,canDelete,accentColor,conseillers,onNouveau,onCycle,conseillerFixe}){
  const[weekOffset,setWeekOffset]=React.useState(0);
  const[selectedEntry,setSelectedEntry]=React.useState(null);
  const[confirmDel,setConfirmDel]=React.useState(null);
  const[survol,setSurvol]=React.useState(null);   // infobulle : {x, e, debut, fin}
  // Vue Mois (09/10/2026) : une case par conseiller et par jour ouvré,
  // coupée en matin / après-midi. Mois par défaut (09/10/2026) ; le choix
  // Semaine est retenu sur l'appareil.
  const[mode,setModeBrut]=React.useState(()=>{try{return localStorage.getItem(lsKey('planning_mode'))==='semaine'?'semaine':'mois';}catch(_){return 'mois';}});
  const setMode=m=>{setModeBrut(m);try{localStorage.setItem(lsKey('planning_mode'),m);}catch(_){}};
  const[moisOffset,setMoisOffset]=React.useState(0);
  const[choix,setChoix]=React.useState(null);     // plusieurs ateliers dans une demi-case : {x, y, liste}
  const[creneauxOuvert,setCreneauxOuvert]=React.useState(true);   // Disponibilités ouvertes à l'arrivée (12/10/2026), « ✕ Fermer » pour les replier
  const ac=accentColor||'#1e3a8a';
  const dk=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const lundi=(()=>{const t=new Date();const j=t.getDay();const m=new Date(t);m.setDate(t.getDate()+(j===0?-6:1-j)+weekOffset*7);m.setHours(0,0,0,0);return m;})();
  const jours=Array.from({length:5},(_,i)=>{const d=new Date(lundi);d.setDate(lundi.getDate()+i);return d;});
  const cles=jours.map(dk);
  const aujourdhui=todayLocal();
  const MOIS_LONG=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
  const libSemaine=jours[0].getMonth()===jours[4].getMonth()
    ?`${jours[0].getDate()} – ${jours[4].getDate()} ${MOIS_LONG[jours[4].getMonth()]} ${jours[4].getFullYear()}`
    :`${jours[0].getDate()} ${MOIS_LONG[jours[0].getMonth()]} – ${jours[4].getDate()} ${MOIS_LONG[jours[4].getMonth()]} ${jours[4].getFullYear()}`;

  const semaine=entries.filter(e=>{const d=normalizeDate(e.date);return d>=cles[0]&&d<=cles[4];});
  const items=[],sansHoraire=[];
  semaine.forEach(e=>{
    const debut=minutesHoraire(e.horaire);
    if(debut==null){sansHoraire.push(e);return;}
    items.push({e,jour:normalizeDate(e.date),nom:e.conseiller||'—',debut,fin:debut+(parseInt(e.duree)>0?parseInt(e.duree):DUREE_DEFAUT)});
  });
  // L'équipe active, même sans atelier cette semaine (on voit qui est
  // disponible) ; un conseiller qui n'a encore aucun atelier n'apparaît pas.
  const ontAtelier=new Set((entries||[]).map(e=>e.conseiller).filter(Boolean));
  const noms=[...new Set([...(conseillers||[]).filter(c=>ontAtelier.has(c)),...items.map(x=>x.nom)])].filter(Boolean);
  // ── Mois : jours ouvrés du mois affiché, ateliers rangés par demi-journée.
  const debutMois=(()=>{const t=new Date();return new Date(t.getFullYear(),t.getMonth()+moisOffset,1);})();
  const joursMois=[];
  for(let d=new Date(debutMois);d.getMonth()===debutMois.getMonth();d.setDate(d.getDate()+1)){const j=d.getDay();if(j!==0&&j!==6)joursMois.push(new Date(d));}
  const clesMois=joursMois.map(dk);
  const prefixeMois=dk(debutMois).slice(0,7);
  const duMois=entries.filter(e=>normalizeDate(e.date).startsWith(prefixeMois));
  const demiDe=e=>{const m=minutesHoraire(e.horaire);if(m!=null)return m<720?'AM':'PM';return e.ampm==='PM'?'PM':'AM';};
  const parDemi={};
  duMois.forEach(e=>{const k=(e.conseiller||'—')+'|'+normalizeDate(e.date)+'|'+demiDe(e);(parDemi[k]=parDemi[k]||[]).push(e);});
  Object.values(parDemi).forEach(l=>l.sort((a,b)=>String(a.horaire||'').localeCompare(String(b.horaire||''))));
  const nomsMois=[...new Set([...(conseillers||[]).filter(c=>ontAtelier.has(c)),...duMois.map(e=>e.conseiller||'—')])].filter(Boolean);
  const LM=34;
  // Ouverture sur aujourd'hui (09/10/2026) : sur téléphone, seule une partie
  // de la semaine ou du mois tient à l'écran ; le tableau se place sur le jour
  // courant au lieu du début (atelier cru absent le 07/10, il était à droite).
  const defilRef=React.useRef(null);
  React.useEffect(()=>{
    const el=defilRef.current;if(!el)return;
    if((mode==='mois'?moisOffset:weekOffset)!==0){el.scrollLeft=0;return;}   // autre période : depuis le début
    // Week-end ou jour férié hors grille : le jour ouvré suivant, sinon le dernier.
    const c=mode==='mois'?clesMois:cles,k=c.findIndex(j=>j>=aujourdhui),i=k<0?c.length-1:k;
    el.scrollLeft=i>0?i*(mode==='mois'?LM:LJ)-(mode==='mois'?2*LM:0):0;
  },[mode,moisOffset,weekOffset]);
  // Plage horaire : 8 h – 18 h, élargie si un atelier en sort.
  const hMin=Math.min(480,...items.map(x=>Math.floor(x.debut/60)*60));
  const hMax=Math.max(1080,...items.map(x=>Math.ceil(x.fin/60)*60));
  const span=hMax-hMin;
  // NOM : 130 depuis le 20/10/2026 (104 coupait « Cynthia Pineau »).
  const LJ=150,NOM=130,VOIE=30;
  const parCase={};
  items.forEach(x=>{const k=x.nom+'|'+x.jour;(parCase[k]=parCase[k]||[]).push(x);});
  const nbVoies={};
  Object.keys(parCase).forEach(k=>{nbVoies[k]=voiesPlanning(parCase[k]);});
  const heures=[];for(let h=hMin;h<=hMax;h+=120)heures.push(h);
  const pos=m=>(m-hMin)/span*LJ;
  const grille=`repeating-linear-gradient(to right,var(--border,#e2e8f0) 0 1px,transparent 1px ${LJ*60/span}px)`;
  const STYLE_STATUT={'Annulé':{opacity:.4,textDecoration:'line-through'},'Non réalisé':{opacity:.45},'Reporté':{opacity:.55}};

  function barre(x){
    const e=x.e,c=conseillerColor(e.conseiller),retard=isRetard(e);
    const montrer=ev=>setSurvol({x:ev.clientX,y:ev.clientY,e,debut:x.debut,fin:x.fin});
    return CE('div',{key:e._id,onClick:()=>{setSurvol(null);setSelectedEntry(e);},onMouseEnter:montrer,onMouseMove:montrer,onMouseLeave:()=>setSurvol(null),style:{
      position:'absolute',left:pos(x.debut)+1,width:Math.max(8,pos(x.fin)-pos(x.debut)-2),top:4+x.voie*VOIE,height:VOIE-4,
      background:e.statut==='Réalisé'?c:c+'cc',borderRadius:6,boxSizing:'border-box',cursor:'pointer',boxShadow:'0 1px 3px rgba(0,0,0,.18)',
      outline:retard?'2px solid #dc2626':'none',...(STYLE_STATUT[e.statut]||{})},
      // Pas de texte : une barre d'1 h 30 fait ~22 px (LJ fixe), tout libellé y
      // était tronqué. Détails au survol (infobulle) ou au clic.
      'aria-label':(e.horaire||'')+' '+(e.thematique||'')+' — '+(e.commune||'')});
  }

  function demiCase(nom,j,demi){
    // AG-051 : seuls les ateliers actifs ; sans actif, la case reste vide (décision du 05/11/2026).
    const {visibles}=ateliersDemiCase(parDemi[nom+'|'+j+'|'+demi]);
    if(!visibles.length)return CE('div',{style:{height:18}});
    const e=visibles[0],c=conseillerColor(e.conseiller),retard=visibles.some(isRetard);
    return CE('div',{
      title:visibles.map(x=>(x.horaire||(demi==='AM'?'matin':'après-midi'))+' '+(x.thematique||'—')+' — '+(x.commune||'')+' ('+(x.statut||'')+')').join('\n'),
      // Liste au clic : les mêmes ateliers que la case (un annulé à côté d'un actif n'y figure plus, demande du 05/11/2026).
      onClick:ev=>{setSurvol(null);if(visibles.length===1)setSelectedEntry(e);else setChoix({x:ev.clientX,y:ev.clientY,liste:visibles});},
      style:{height:16,margin:'1px 2px',borderRadius:4,cursor:'pointer',background:visibles.some(x=>x.statut==='Réalisé')?c:c+'cc',
        color:'#fff',fontSize:10,fontWeight:800,lineHeight:'16px',textAlign:'center',
        outline:retard?'2px solid #dc2626':'none',outlineOffset:-1}},
      visibles.length>1?visibles.length:'');
  }
  const navMois=CE('div',{style:{display:'flex',gap:4}},
    CE('button',{className:'btn btn-secondary btn-sm',onClick:()=>setMoisOffset(m=>m-1)},'← Préc.'),
    CE('button',{className:'btn btn-secondary btn-sm',onClick:()=>setMoisOffset(0),disabled:moisOffset===0,style:{opacity:moisOffset===0?.4:1}},'Auj.'),
    CE('button',{className:'btn btn-secondary btn-sm',onClick:()=>setMoisOffset(m=>m+1)},'Suiv. →'));
  const bascule=CE('div',{style:{display:'flex',gap:6,alignItems:'center'}},
    CE('button',{className:'btn btn-secondary btn-sm',style:{fontSize:12,background:creneauxOuvert?ac:undefined,color:creneauxOuvert?'#fff':undefined},onClick:()=>setCreneauxOuvert(o=>!o)},'🔍 Disponibilités'),
    CE('div',{style:{display:'flex',border:'1px solid var(--border,#e2e8f0)',borderRadius:8,overflow:'hidden'}},
    [['semaine','Semaine'],['mois','Mois']].map(([m,l])=>CE('button',{key:m,onClick:()=>{setMode(m);setChoix(null);setSurvol(null);},
      style:{border:'none',padding:'4px 12px',fontSize:12,fontWeight:700,cursor:'pointer',background:mode===m?ac:'transparent',color:mode===m?'#fff':'var(--text-3,#64748b)'}},l))));
  const vueMois=CE('div',{className:'card'},
    CE('div',{style:{display:'flex',alignItems:'center',gap:8,marginBottom:12,flexWrap:'wrap'}},
      navMois,
      // Choix direct du mois (13/10/2026) : de janvier de l'année précédente à
      // décembre de la suivante, élargi aux années chargées (01/01/2027 : 2026
      // manquait alors qu'elle l'était), plus le mois affiché s'il en sort.
      CE('h2',{style:{margin:0,flex:1,textAlign:'center',fontSize:14,fontWeight:700}},'📊 Planning — ',
        (()=>{const t=new Date(),an=t.getFullYear(),chargees=annees?anneesListe(annees).map(Number):[],offs=[];
          const base=(Math.min(an-1,...chargees)-an)*12-t.getMonth(),fin=(Math.max(an+1,...chargees)-an+1)*12-t.getMonth();
          for(let o=base;o<fin;o++)offs.push(o);
          if(!offs.includes(moisOffset))offs.push(moisOffset);offs.sort((x,y)=>x-y);
          return CE('select',{value:moisOffset,'aria-label':'Mois affiché',onChange:e=>{setMoisOffset(parseInt(e.target.value,10));setChoix(null);setSurvol(null);},
              style:{fontSize:14,fontWeight:700,padding:'2px 6px',borderRadius:6,border:'1.5px solid var(--border,#e2e8f0)',background:'transparent',color:'inherit',width:'auto',cursor:'pointer'}},
            offs.map(o=>{const d=new Date(t.getFullYear(),t.getMonth()+o,1);return CE('option',{key:o,value:o},MOIS_LONG[d.getMonth()]+' '+d.getFullYear());}));})()),
      bascule,
      CE('span',{style:{fontSize:11,background:'#f1f5f9',borderRadius:20,padding:'3px 10px',color:'#475569'}},duMois.length+' atelier'+(duMois.length!==1?'s':''))),
    CE('div',{ref:defilRef,style:{overflowX:'auto',border:'1px solid var(--border,#e2e8f0)',borderRadius:10}},
      CE('div',{style:{width:NOM+clesMois.length*LM,minWidth:'100%'}},
        CE('div',{style:{display:'flex',borderBottom:'1px solid var(--border,#e2e8f0)'}},
          CE('div',{style:{width:NOM,flexShrink:0,position:'sticky',left:0,zIndex:2,background:'var(--surface,#fff)'}}),
          joursMois.map((d,i)=>{const j=clesMois[i],auj=j===aujourdhui,ferie=joursFeries(d.getFullYear())[j],lundi=d.getDay()===1;
            return CE('div',{key:j,title:ferie||undefined,style:{width:LM,flexShrink:0,borderLeft:(lundi?'2px':'1px')+' solid var(--border,#e2e8f0)',textAlign:'center',padding:'3px 0',
              background:auj?ac+'14':ferie?'#fef2f2':'var(--surface-2,#f8fafc)'}},
              CE('div',{style:{fontSize:9,color:ferie?'#b91c1c':'var(--text-3,#94a3b8)'}},JOURS[d.getDay()].slice(0,2)),
              CE('div',{style:{fontSize:12,fontWeight:800,color:auj?ac:ferie?'#b91c1c':'var(--text,#1a202c)'}},d.getDate()));})),
        nomsMois.map(nom=>CE('div',{key:nom,style:{display:'flex',borderBottom:'1px solid var(--border,#e2e8f0)'}},
          CE('div',{style:{width:NOM,flexShrink:0,position:'sticky',left:0,zIndex:2,background:'var(--surface,#fff)',display:'flex',alignItems:'center',gap:6,padding:'0 8px',fontSize:11,fontWeight:700,color:conseillerColor(nom)}},
            CE('span',{style:{width:8,height:8,borderRadius:'50%',background:conseillerColor(nom),flexShrink:0}}),
            CE('span',{style:{overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}},nom)),
          joursMois.map((d,i)=>{const j=clesMois[i],ferie=joursFeries(d.getFullYear())[j];
            return CE('div',{key:j,style:{width:LM,flexShrink:0,padding:'2px 0',borderLeft:(d.getDay()===1?'2px':'1px')+' solid var(--border,#e2e8f0)',
              background:j===aujourdhui?ac+'0d':ferie?'#fef2f2':'transparent'}},
              demiCase(nom,j,'AM'),CE('div',{style:{borderTop:'1px dashed var(--border,#e2e8f0)',margin:'0 3px'}}),demiCase(nom,j,'PM'));}))))),
    CE('p',{style:{fontSize:11,color:'var(--text-3,#94a3b8)',margin:'8px 0 0'}},
      'Haut de case : matin ; bas : après-midi ; chiffre : plusieurs ateliers ; contour rouge : à mettre à jour ; annulés, non réalisés et reportés non affichés (voir Historique ou vue Semaine). Clic : détails.'));

  return CE('div',null,
    creneauxOuvert&&CE(CreneauxLibres,{annees,entries,conseillers:noms,conseillerFixe,onNouveau,onCycle,onFermer:()=>setCreneauxOuvert(false),ac}),
    CE(BandeauAnneesNonChargees,{annees,du:mode==='mois'?clesMois[0]:cles[0],au:mode==='mois'?clesMois[clesMois.length-1]:cles[4],effet:'les cases vides peuvent être déjà prises'}),
    mode==='mois'?vueMois:CE('div',{className:'card'},
      CE('div',{style:{display:'flex',alignItems:'center',gap:8,marginBottom:12,flexWrap:'wrap'}},
        CE('div',{style:{display:'flex',gap:4}},
          CE('button',{className:'btn btn-secondary btn-sm',onClick:()=>setWeekOffset(w=>w-1)},'← Préc.'),
          CE('button',{className:'btn btn-secondary btn-sm',onClick:()=>setWeekOffset(0),disabled:weekOffset===0,style:{opacity:weekOffset===0?.4:1}},'Auj.'),
          CE('button',{className:'btn btn-secondary btn-sm',onClick:()=>setWeekOffset(w=>w+1)},'Suiv. →'),
          CE(ChoixDate,{titre:'Aller à la semaine de cette date',value:cles[0],onChange:v=>setWeekOffset(semainesEntre(todayLocal(),v))})),
        CE('h2',{style:{margin:0,flex:1,textAlign:'center',fontSize:14,fontWeight:700}},'📊 Planning — semaine du '+libSemaine),
        bascule,
        CE('span',{style:{fontSize:11,background:'#f1f5f9',borderRadius:20,padding:'3px 10px',color:'#475569'}},semaine.length+' atelier'+(semaine.length!==1?'s':''))),
      CE('div',{ref:defilRef,style:{overflowX:'auto',border:'1px solid var(--border,#e2e8f0)',borderRadius:10}},
        CE('div',{style:{width:NOM+5*LJ,minWidth:'100%'}},
          // En-tête : jours et heures
          CE('div',{style:{display:'flex',borderBottom:'1px solid var(--border,#e2e8f0)'}},
            CE('div',{style:{width:NOM,flexShrink:0,position:'sticky',left:0,zIndex:2,background:'var(--surface,#fff)'}}),
            jours.map((d,i)=>{const auj=cles[i]===aujourdhui,ferie=ferieDe(cles[i]);return CE('div',{key:cles[i],title:ferie||undefined,style:{width:LJ,flexShrink:0,borderLeft:'1px solid var(--border,#e2e8f0)',background:auj?ac+'14':ferie?'#fef2f2':'var(--surface-2,#f8fafc)',padding:'4px 0 2px'}},
              CE('div',{style:{textAlign:'center',fontSize:12,fontWeight:800,color:auj?ac:ferie?'#b91c1c':'var(--text,#1a202c)'}},JOURS[d.getDay()]+' '+d.getDate()+' '+MOIS[d.getMonth()]+(ferie?' — férié':'')),
              CE('div',{style:{position:'relative',height:14}},heures.map(h=>CE('span',{key:h,style:{position:'absolute',left:pos(h),transform:h===hMin?'none':'translateX(-50%)',fontSize:9,color:'var(--text-3,#94a3b8)'}},(h/60)+'h'))));})),
          // Une ligne par conseiller
          noms.map(nom=>{
            const h=Math.max(1,...cles.map(j=>nbVoies[nom+'|'+j]||0))*VOIE+8;
            return CE('div',{key:nom,style:{display:'flex',borderBottom:'1px solid var(--border,#e2e8f0)'}},
              CE('div',{style:{width:NOM,flexShrink:0,position:'sticky',left:0,zIndex:2,background:'var(--surface,#fff)',display:'flex',alignItems:'center',gap:6,padding:'0 8px',fontSize:11,fontWeight:700,color:conseillerColor(nom),boxShadow:'1px 0 0 var(--border,#e2e8f0)'}},
                CE('span',{style:{width:8,height:8,borderRadius:'50%',background:conseillerColor(nom),flexShrink:0}}),
                CE('span',{style:{overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}},nom)),
              cles.map(j=>CE('div',{key:j,style:{width:LJ,flexShrink:0,height:h,position:'relative',borderLeft:'1px solid var(--border,#e2e8f0)',backgroundImage:grille,backgroundColor:j===aujourdhui?ac+'0d':ferieDe(j)?'#fef2f2':'transparent'}},
                (parCase[nom+'|'+j]||[]).map(barre))));
          }))),
      CE('p',{style:{fontSize:11,color:'var(--text-3,#94a3b8)',margin:'8px 0 0'}},
        'Barre = durée de l\'atelier (1 h 30 si non saisie) ; contour rouge : à mettre à jour ; estompé : annulé, non réalisé ou reporté. Clic : détails.'
        +(sansHoraire.length?` ${sansHoraire.length} atelier(s) sans horaire non placé(s).`:''))),
    // Infobulle au survol (03/10/2026) : le détail sans ouvrir le volet.
    survol&&(()=>{const e=survol.e,hm=m=>Math.floor(m/60)+'h'+String(m%60).padStart(2,'0');
      const ligne=(l,v)=>v!==''&&v!=null&&CE('div',{style:{display:'flex',gap:6}},CE('span',{style:{color:'#94a3b8',minWidth:70}},l),CE('span',null,String(v)));
      const gauche=survol.x>window.innerWidth-280;
      return CE('div',{style:{position:'fixed',left:gauche?survol.x-266:survol.x+14,top:Math.min(survol.y+14,window.innerHeight-230),zIndex:3000,width:252,
        background:'#1e293b',color:'#f8fafc',borderRadius:8,padding:'8px 10px',fontSize:11,lineHeight:1.5,boxShadow:'0 6px 18px rgba(0,0,0,.3)',pointerEvents:'none'}},
        CE('div',{style:{fontWeight:700,fontSize:12,marginBottom:4,color:conseillerColor(e.conseiller)}},e.thematique||'—'),
        ligne('Date',fmtDate(e.date)+' · '+hm(survol.debut)+' – '+hm(survol.fin)),
        ligne('Durée',fmtDuree(survol.fin-survol.debut)+(parseInt(e.duree)>0?'':' (par défaut)')),
        ligne('Conseiller',e.conseiller),
        ligne('Statut',e.statut),
        ligne('Commune',e.commune),
        ligne('Lieu',e.lieu),
        ligne('Orienteur',e.orienteur),
        ligne('Public',e.public),
        ligne('Inscrits',e.inscrits),
        ligne('Présents',e.presents),
        isRetard(e)&&CE('div',{style:{color:'#fca5a5',fontWeight:700,marginTop:3}},'⚠ À mettre à jour'));})(),
    // Plusieurs ateliers dans une même demi-journée (vue Mois) : on choisit.
    choix&&CE('div',{onClick:()=>setChoix(null),style:{position:'fixed',inset:0,zIndex:2999}},
      CE('div',{onClick:ev=>ev.stopPropagation(),style:{position:'fixed',left:Math.min(choix.x,window.innerWidth-250),top:Math.min(choix.y+8,window.innerHeight-40-choix.liste.length*34),width:240,
        background:'var(--surface,#fff)',border:'1px solid var(--border,#e2e8f0)',borderRadius:8,boxShadow:'0 6px 18px rgba(0,0,0,.2)',padding:4}},
        choix.liste.map(e=>CE('button',{key:e._id,onClick:()=>{setChoix(null);setSelectedEntry(e);},
          style:{display:'block',width:'100%',textAlign:'left',border:'none',background:'transparent',padding:'6px 8px',fontSize:12,cursor:'pointer',borderRadius:6,color:'var(--text,#1a202c)'}},
          (e.horaire||'—')+' · '+(e.thematique||'—')+(e.commune?' · '+e.commune:'')+(STATUTS_INACTIFS.includes(e.statut)?' · '+e.statut:''))))),
    CE(PanneauAtelier,{panel:selectedEntry,onClose:()=>setSelectedEntry(null),entries,onEdit,onDuplicate,canDelete,
      onAskDelete:e=>setConfirmDel({id:e._id,label:`${fmtDate(e.date)} — ${e.thematique||e.commune||e._id}`})}),
    confirmDel&&CE(ConfirmModal,{
      item:confirmDel,
      onConfirm:async()=>{if(onDelete)await onDelete(confirmDel.id);setConfirmDel(null);},
      onCancel:()=>setConfirmDel(null)
    })
  );
}
// ── VueRoadmap — Timeline & Densité par conseiller ──────────
// ════════════════════════════════════════════════════════════
function VueRoadmap({entries,annee,conseillers}){
  const[filterConseiller,setFilterConseiller]=React.useState('Tous');
  const[filterStatut,setFilterStatut]=React.useState('Tous');
  const[hoveredItem,setHoveredItem]=React.useState(null);
  const[tooltipPos,setTooltipPos]=React.useState({x:0,y:0});
  const[viewMode,setViewMode]=React.useState('gantt');
  const[tooltip,setTooltip]=React.useState(null);
  const[dateFrom,setDateFrom]=React.useState(annee+'-01-01');
  const[dateTo,setDateTo]=React.useState(annee+'-12-31');

  // Resync période quand l'année sidebar change
  React.useEffect(()=>{setDateFrom(annee+'-01-01');setDateTo(annee+'-12-31');},[annee]);

  const MOIS_FR=['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc'];

  const STATUT_STYLE={
    'Réalisé':    {bg:'#16a34a',border:'#15803d',label:'✓'},
    'Planifié':   {bg:'#2563eb',border:'#1d4ed8',label:'◷'},
    'Annulé':     {bg:'#dc2626',border:'#b91c1c',label:'✕'},
    'Non réalisé':{bg:'#d97706',border:'#b45309',label:'!'},
    'Reporté':    {bg:'#9333ea',border:'#7e22ce',label:'↺'},
  };

  // Raccourcis de période
  const PRESETS=[
    {label:'Année',from:annee+'-01-01',to:annee+'-12-31'},
    {label:'T1',from:annee+'-01-01',to:annee+'-03-31'},
    {label:'T2',from:annee+'-04-01',to:annee+'-06-30'},
    {label:'T3',from:annee+'-07-01',to:annee+'-09-30'},
    {label:'T4',from:annee+'-10-01',to:annee+'-12-31'},
    {label:'S1',from:annee+'-01-01',to:annee+'-06-30'},
    {label:'S2',from:annee+'-07-01',to:annee+'-12-31'},
  ];
  const activePreset=PRESETS.find(p=>p.from===dateFrom&&p.to===dateTo)||null;

  // Validation : from <= to
  const dateError=dateFrom&&dateTo&&dateFrom>dateTo;

  const rangeEntries=React.useMemo(()=>entries.filter(e=>{
    if(!e.date)return false;
    const d=String(e.date).slice(0,10);
    return d>=dateFrom&&d<=dateTo;
  }),[entries,dateFrom,dateTo]);

  const filtered=React.useMemo(()=>rangeEntries.filter(e=>{
    if(filterConseiller!=='Tous'&&e.conseiller!==filterConseiller)return false;
    if(filterStatut!=='Tous'&&e.statut!==filterStatut)return false;
    return true;
  }),[rangeEntries,filterConseiller,filterStatut]);

  const kpis=React.useMemo(()=>{
    const total=filtered.length;
    const realises=filtered.filter(e=>e.statut==='Réalisé').length;
    const presents=kpiHistorique(filtered).presents;
    const taux=total>0?Math.round(realises/total*100):0;
    return{total,realises,presents,taux};
  },[filtered]);

  // posPercent basé sur la période sélectionnée
  function posPercent(dateStr){
    try{
      const d=new Date(String(dateStr).slice(0,10)+'T00:00:00');
      const start=new Date(dateFrom+'T00:00:00');
      const end=new Date(dateTo+'T00:00:00');
      const span=end-start||1;
      return Math.max(0,Math.min(100,((d-start)/span)*100));
    }catch{return 0;}
  }

  // Marqueurs de mois dans la plage sélectionnée
  const monthMarkers=React.useMemo(()=>{
    const markers=[];
    const start=new Date(dateFrom+'T00:00:00');
    const end=new Date(dateTo+'T00:00:00');
    const cur=new Date(Date.UTC(start.getFullYear(),start.getMonth(),1));
    while(cur<=end){
      const label=MOIS_FR[cur.getMonth()]+(cur.getFullYear()!==parseInt(annee)?' '+String(cur.getFullYear()).slice(2):'');
      const ds=cur.getFullYear()+'-'+String(cur.getMonth()+1).padStart(2,'0')+'-01';
      markers.push({label,pos:posPercent(ds)});
      cur.setMonth(cur.getMonth()+1);
    }
    return markers;
  },[dateFrom,dateTo,annee]);

  const todayStr=new Date().toISOString().slice(0,10);
  const todayInRange=todayStr>=dateFrom&&todayStr<=dateTo;
  const todayPos=todayInRange?posPercent(todayStr):null;

  const displayedConseillers=filterConseiller==='Tous'
    ?(conseillers&&conseillers.length>0?conseillers:[...new Set(rangeEntries.map(e=>e.conseiller).filter(Boolean))])
    :[filterConseiller];

  function handleMouseMove(e){setTooltipPos({x:e.clientX,y:e.clientY});}

  return CE('div',{onMouseMove:handleMouseMove},

    // ── KPIs + Filtres ──────────────────────────────────────
    CE('div',{className:'card',style:{marginBottom:12}},

      // Titre + toggle vue
      CE('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:10,marginBottom:14}},
        CE('h2',{style:{margin:0}},'🛣️ Roadmap '+annee),
        CE('div',{style:{display:'flex',background:'#f1f5f9',borderRadius:8,padding:3,gap:2}},
          [['gantt','📊 Timeline'],['densite','🔥 Densité']].map(([v,l])=>
            CE('button',{key:v,onClick:()=>setViewMode(v),style:{
              padding:'5px 14px',borderRadius:6,border:'none',cursor:'pointer',
              fontSize:12,fontWeight:600,
              background:viewMode===v?'#1e3a8a':'transparent',
              color:viewMode===v?'#fff':'#718096',transition:'all .2s'
            }},l)
          )
        )
      ),

      // ── Sélecteur de période ────────────────────────────────
      CE('div',{style:{
        display:'flex',gap:10,alignItems:'center',flexWrap:'wrap',
        background:'#f8fafc',borderRadius:8,padding:'10px 14px',
        ...(dateError?{border:'1px solid #fca5a5'}:{}),
        marginBottom:14
      },className:'neon-bloc road-periode'},
        CE('span',{style:{fontSize:11,fontWeight:700,color:'#4a5568',whiteSpace:'nowrap'}},'📅 Période'),
        // Raccourcis
        CE('div',{style:{display:'flex',gap:4,flexWrap:'wrap'}},
          PRESETS.map(p=>CE('button',{key:p.label,onClick:()=>{setDateFrom(p.from);setDateTo(p.to);},style:{
            padding:'3px 9px',borderRadius:6,cursor:'pointer',fontSize:11,fontWeight:600,
            border:'1.5px solid '+(activePreset&&activePreset.label===p.label?'#1e3a8a':'#e2e8f0'),
            background:activePreset&&activePreset.label===p.label?'#1e3a8a':'#fff',
            color:activePreset&&activePreset.label===p.label?'#fff':'#4a5568',
            transition:'all .15s'
          }},p.label))
        ),
        // Séparateur
        CE('div',{style:{width:1,height:24,background:'#e2e8f0',flexShrink:0}}),
        // Inputs date
        CE('div',{style:{display:'flex',gap:6,alignItems:'center',flexWrap:'wrap'}},
          CE('input',{type:'date',value:dateFrom,
            onChange:e=>{setDateFrom(e.target.value);},
            style:{
              padding:'4px 8px',border:'1.5px solid '+(dateError?'#fca5a5':'#e2e8f0'),
              borderRadius:6,fontSize:12,color:'#1a202c',background:'#fff',cursor:'pointer',outline:'none'
            }
          }),
          CE('span',{style:{fontSize:12,color:'#9ca3af',fontWeight:600}},'→'),
          CE('input',{type:'date',value:dateTo,
            onChange:e=>{setDateTo(e.target.value);},
            style:{
              padding:'4px 8px',border:'1.5px solid '+(dateError?'#fca5a5':'#e2e8f0'),
              borderRadius:6,fontSize:12,color:'#1a202c',background:'#fff',cursor:'pointer',outline:'none'
            }
          }),
          dateError&&CE('span',{style:{fontSize:11,color:'#dc2626',fontWeight:600}},'⚠ Date de début > fin')
        )
      ),

      // KPIs
      CE('div',{style:{display:'grid',gap:10,marginBottom:14},className:'tuiles-4'},
        [
          {label:'Ateliers',value:kpis.total,color:'#1e3a8a'},
          {label:'Réalisés',value:kpis.realises,color:'#16a34a'},
          {label:'Participations',value:aDesParticipationsSaisies(filtered)?kpis.presents:'—',color:'#d97706'},
          {label:'Taux réalisation',value:kpis.taux+'%',color:kpis.taux>=75?'#16a34a':kpis.taux>=50?'#d97706':'#dc2626'},
        ].map(k=>CE('div',{key:k.label,className:'neon-tuile',style:{
          '--nc':k.color,background:'#f8fafc',borderRadius:8,padding:'10px 14px',
          borderLeft:'3px solid '+k.color
        }},
          CE('div',{className:'v',style:{fontSize:28,fontWeight:800,color:k.color}},k.value),
          CE('div',{className:'l',style:{fontSize:11,color:'#718096',marginTop:2}},k.label)
        ))
      ),

      // Filtres conseiller + statut
      CE('div',{style:{display:'flex',gap:12,flexWrap:'wrap',alignItems:'center'}},
        CE('div',{className:'chip-bar',style:{margin:0}},
          ['Tous',...(conseillers||[])].map(c=>CE('span',{key:c,className:'chip'+(c==='Tous'?' chip-all':'')+(filterConseiller===c?' active':''),style:c!=='Tous'?{color:conseillerColor(c)}:{},onClick:()=>setFilterConseiller(p=>p===c&&c!=='Tous'?'Tous':c)},
            CE('span',{className:'chip-dot',style:c!=='Tous'?{background:conseillerColor(c)}:{}}),c))
        ),
        CE('div',{style:{display:'flex',gap:5,alignItems:'center',flexWrap:'wrap'}},
          CE('span',{style:{fontSize:11,color:'#9ca3af',fontWeight:600}},'Statut :'),
          ['Tous',...Object.keys(STATUT_STYLE)].map(s=>CE('button',{key:s,onClick:()=>setFilterStatut(s),style:{
            padding:'3px 10px',borderRadius:20,cursor:'pointer',fontSize:11,
            fontWeight:filterStatut===s?700:400,
            border:'1.5px solid '+(filterStatut===s?(STATUT_STYLE[s]?.bg||'#1e3a8a'):'#e2e8f0'),
            background:filterStatut===s?(STATUT_STYLE[s]?.bg||'#1e3a8a')+'18':'transparent',
            color:filterStatut===s?(STATUT_STYLE[s]?.bg||'#1e3a8a'):'#4a5568',
            transition:'all .15s'
          }},s))
        )
      )
    ),

    // ── GANTT ────────────────────────────────────────────────
    viewMode==='gantt'&&CE('div',{className:'card road-frise',style:{padding:0,overflow:'hidden'}},
      // En-tête mois
      CE('div',{style:{display:'flex',borderBottom:'1px solid var(--border)',background:'var(--surface-2)'}},
        CE('div',{style:{width:170,minWidth:170,padding:'8px 16px',fontSize:10,fontWeight:700,color:'#9ca3af',textTransform:'uppercase',letterSpacing:'.08em',borderRight:'1px solid var(--border)'}},'Conseiller'),
        CE('div',{style:{flex:1,position:'relative',height:32}},
          monthMarkers.map((m,i)=>CE('div',{key:i,style:{
            position:'absolute',left:m.pos+'%',top:0,height:'100%',
            borderLeft:'1px dashed var(--border)',display:'flex',alignItems:'center',paddingLeft:5
          }},CE('span',{style:{fontSize:10,fontWeight:700,color:'#9ca3af',whiteSpace:'nowrap'}},m.label))),
          todayPos!==null&&CE('div',{style:{
            position:'absolute',left:todayPos+'%',top:0,height:'100%',
            borderLeft:'2px solid #dc2626',pointerEvents:'none'
          }},CE('span',{style:{
            position:'absolute',top:6,left:4,fontSize:9,color:'#dc2626',
            fontWeight:700,whiteSpace:'nowrap',background:'var(--surface)',padding:'0 2px',borderRadius:2
          }},'Auj.'))
        )
      ),
      // Lignes conseillers
      displayedConseillers.map((conseiller,ci)=>{
        const col=conseillerColor(conseiller)||'#1e3a8a';
        const items=filtered.filter(e=>e.conseiller===conseiller);
        return CE('div',{key:conseiller,style:{
          display:'flex',background:ci%2===0?'var(--surface)':'var(--surface-2)',
          borderBottom:'1px solid var(--border)',minHeight:58
        }},
          CE('div',{style:{
            width:170,minWidth:170,padding:'10px 16px',
            borderRight:'1px solid var(--border)',
            display:'flex',alignItems:'center',gap:8
          }},
            CE('div',{style:{width:8,height:8,borderRadius:'50%',background:col,flexShrink:0,boxShadow:'0 0 4px '+col+'88'}}),
            CE('div',null,
              CE('div',{style:{fontSize:12,fontWeight:700,color:'var(--text)',lineHeight:1.2}},conseiller.split(' ')[0]),
              CE('div',{style:{fontSize:10,color:'#9ca3af'}},conseiller.split(' ').slice(1).join(' '))
            ),
            CE('span',{style:{
              marginLeft:'auto',fontSize:10,fontWeight:700,
              background:col+'18',color:col,padding:'2px 7px',
              borderRadius:20,border:'1px solid '+col+'30'
            }},items.length)
          ),
          CE('div',{style:{flex:1,position:'relative',minHeight:58}},
            monthMarkers.map((m,i)=>CE('div',{key:i,style:{
              position:'absolute',left:m.pos+'%',top:0,height:'100%',
              borderLeft:'1px dashed var(--border)',pointerEvents:'none'
            }})),
            todayPos!==null&&CE('div',{style:{
              position:'absolute',left:todayPos+'%',top:0,height:'100%',
              borderLeft:'1px solid #dc262633',pointerEvents:'none'
            }}),
            items.map(item=>{
              const pos=posPercent(item.date);
              const st=STATUT_STYLE[item.statut]||{bg:'#9ca3af',border:'#6b7280',label:'?'};
              const isH=hoveredItem&&hoveredItem._id===item._id;
              return CE('div',{
                key:item._id||item.date+item.conseiller+Math.random(),
                onMouseEnter:()=>setHoveredItem(item),
                onMouseLeave:()=>setHoveredItem(null),
                style:{
                  position:'absolute',left:'calc('+pos+'% - 9px)',
                  top:'50%',transform:'translateY(-50%) scale('+(isH?1.35:1)+')',
                  width:18,height:18,borderRadius:5,
                  background:st.bg,border:'2px solid '+st.border,
                  cursor:'pointer',zIndex:isH?20:1,
                  boxShadow:isH?'0 0 10px '+st.bg+'88':'none',
                  transition:'transform .12s,box-shadow .12s',
                  display:'flex',alignItems:'center',justifyContent:'center',
                  fontSize:8,color:'#fff',fontWeight:700,userSelect:'none'
                }
              },st.label);
            })
          )
        );
      }),
      // Légende
      CE('div',{style:{display:'flex',gap:14,padding:'10px 16px',background:'var(--surface-2)',borderTop:'1px solid var(--border)',flexWrap:'wrap'}},
        Object.entries(STATUT_STYLE).map(([s,st])=>CE('div',{key:s,style:{display:'flex',alignItems:'center',gap:5,fontSize:11,color:'var(--text-2)'}},
          CE('div',{style:{width:14,height:14,borderRadius:3,background:st.bg,display:'flex',alignItems:'center',justifyContent:'center',fontSize:7,color:'#fff',fontWeight:700}},st.label),
          s
        )),
        filtered.length===0&&CE('span',{style:{fontSize:12,color:'#9ca3af',marginLeft:'auto'}},'Aucun atelier pour cette période')
      )
    ),

    // ── DENSITÉ ──────────────────────────────────────────────
    viewMode==='densite'&&(()=>{
      // Calcul des mois visibles dans la plage dateFrom → dateTo
      const visibleMonths=[];
      const cur=new Date(dateFrom+'T00:00:00');
      const endD=new Date(dateTo+'T00:00:00');
      // On démarre au 1er du mois de dateFrom
      cur.setDate(1);
      while(cur<=endD){
        visibleMonths.push({
          year:cur.getFullYear(),
          month:cur.getMonth()+1, // 1-12
          label:MOIS_FR[cur.getMonth()]+(cur.getFullYear()!==parseInt(annee)?' '+String(cur.getFullYear()).slice(2):'')
        });
        cur.setMonth(cur.getMonth()+1);
      }

      // max global sur tous conseillers/mois pour harmoniser les barres
      const allCounts=displayedConseillers.flatMap(conseiller=>{
        const items=filtered.filter(e=>e.conseiller===conseiller);
        return visibleMonths.map(({year,month})=>
          items.filter(e=>{
            const d=String(e.date||'');
            return parseInt(d.slice(0,4))===year&&parseInt(d.slice(5,7))===month;
          }).length
        );
      });
      const globalMax=Math.max(...allCounts,1);

      return CE('div',{className:'card road-frise'},
        CE('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:16,flexWrap:'wrap',gap:8}},
          CE('h3',{style:{margin:0,fontSize:14,color:'var(--text)'}},'Ateliers par mois & conseiller'),
          CE('div',{style:{display:'flex',gap:12,fontSize:11,color:'#9ca3af'}},
            CE('span',null,'▪ Clair = planifiés/autres'),
            CE('span',null,'▪ Plein = réalisés')
          )
        ),
        visibleMonths.length===0
          ?CE('p',{style:{color:'#9ca3af',fontSize:13}},'Aucune période sélectionnée.')
          :CE('div',{style:{overflowX:'auto'}},
            CE('table',{style:{width:'100%',borderCollapse:'collapse',minWidth:Math.max(400,visibleMonths.length*52+140)}},
              CE('thead',null,CE('tr',null,
                CE('th',{style:{width:140,minWidth:140,textAlign:'left',padding:'6px 10px',fontSize:11,fontWeight:700,color:'#9ca3af',borderBottom:'2px solid var(--border)'}},'Conseiller'),
                visibleMonths.map(({label},i)=>CE('th',{key:i,style:{textAlign:'center',padding:'6px 8px',fontSize:11,fontWeight:700,color:'#9ca3af',borderBottom:'2px solid var(--border)',whiteSpace:'nowrap'}},label))
              )),
              CE('tbody',null,
                displayedConseillers.map(conseiller=>{
                  const col=conseillerColor(conseiller)||'#1e3a8a';
                  const items=filtered.filter(e=>e.conseiller===conseiller);
                  const byMonth=visibleMonths.map(({year,month})=>{
                    const inMonth=items.filter(e=>{
                      const d=String(e.date||'');
                      return parseInt(d.slice(0,4))===year&&parseInt(d.slice(5,7))===month;
                    });
                    return{count:inMonth.length,realises:inMonth.filter(e=>e.statut==='Réalisé').length};
                  });
                  return CE('tr',{key:conseiller},
                    CE('td',{style:{padding:'8px 10px',borderBottom:'1px solid var(--border)',whiteSpace:'nowrap'}},
                      CE('div',{style:{display:'flex',alignItems:'center',gap:6}},
                        CE('div',{style:{width:8,height:8,borderRadius:'50%',background:col,flexShrink:0}}),
                        CE('span',{style:{fontSize:12,fontWeight:700,color:'var(--text)'}},conseiller.split(' ')[0])
                      )
                    ),
                    byMonth.map((m,mi)=>{
                      const mLabel=visibleMonths[mi].label;
                      const planifies=m.count-m.realises;
                      return CE('td',{key:mi,style:{
                        padding:'8px 4px',borderBottom:'1px solid var(--border)',
                        verticalAlign:'bottom',textAlign:'center',position:'relative',cursor:m.count>0?'pointer':'default'
                      },
                      onMouseEnter:m.count>0?e=>{const r=e.currentTarget.getBoundingClientRect();setTooltip({conseiller,mois:mLabel,total:m.count,realises:m.realises,planifies,col,x:r.left+r.width/2,y:r.top});}:null,
                      onMouseLeave:()=>setTooltip(null)
                      },
                        CE('div',{style:{display:'flex',flexDirection:'column',alignItems:'center',gap:2}},
                          CE('div',{style:{
                            width:26,background:col+'28',borderRadius:'4px 4px 0 0',
                            height:Math.max(4,Math.round(m.count/globalMax*52))+'px',
                            position:'relative',overflow:'hidden'
                          }},
                            CE('div',{style:{
                              position:'absolute',bottom:0,left:0,right:0,
                              height:(m.count>0?Math.round(m.realises/m.count*100):0)+'%',
                              background:col,borderRadius:'4px 4px 0 0'
                            }})
                          ),
                          m.count>0&&CE('span',{style:{fontSize:10,fontWeight:700,color:col}},m.count)
                        )
                      );
                    })
                  );
                })
              )
            )
          ),
        tooltip&&CE('div',{style:{
          position:'fixed',zIndex:9999,
          left:Math.min(tooltip.x,window.innerWidth-160)+'px',
          top:(tooltip.y-88)+'px',
          transform:'translateX(-50%)',
          background:'#1a202c',color:'#fff',
          borderRadius:10,padding:'10px 14px',
          fontSize:12,pointerEvents:'none',
          boxShadow:'0 4px 20px rgba(0,0,0,.3)',
          minWidth:140,lineHeight:1.7
        }},
          CE('div',{style:{fontWeight:700,color:tooltip.col,marginBottom:4}},tooltip.conseiller.split(' ')[0]+' — '+tooltip.mois),
          CE('div',null,React.createElement(React.Fragment,null,'📦 Total : ',CE('strong',null,tooltip.total))),
          CE('div',null,React.createElement(React.Fragment,null,'✅ Réalisés : ',CE('strong',{style:{color:'#4ade80'}},tooltip.realises))),
          CE('div',null,React.createElement(React.Fragment,null,'📅 Planifiés : ',CE('strong',{style:{color:'#93c5fd'}},tooltip.planifies)))
        )
      );
    })(),

    // ── Tooltip opaque ───────────────────────────────────────
    hoveredItem&&CE('div',{style:{
      position:'fixed',
      left:Math.min(tooltipPos.x+16,window.innerWidth-255)+'px',
      top:(tooltipPos.y+18)+'px',
      background:'#1a202c',
      border:'1px solid #2d3748',
      borderRadius:10,padding:'12px 16px',
      boxShadow:'0 8px 24px rgba(0,0,0,.6)',
      zIndex:9999,minWidth:230,
      pointerEvents:'none',color:'#e2e8f0',
    }},
      CE('div',{style:{fontWeight:700,fontSize:13,color:'#fff',marginBottom:8,paddingBottom:8,borderBottom:'1px solid #2d3748'}},
        hoveredItem.thematique||'—'),
      CE('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'4px 10px',marginBottom:10}},
        [
          ['📅',String(hoveredItem.date||'—').slice(0,10)],
          ['📍',hoveredItem.commune||'—'],
          ['🏢',hoveredItem.lieu||'—'],
          ['👤',(hoveredItem.conseiller||'—').split(' ')[0]],
          ['📋',(hoveredItem.inscrits||'—')+' inscrits'],
          ['✅',(hoveredItem.presents||'—')+' présents'],
        ].map(([ico,val])=>CE('div',{key:ico,style:{fontSize:11,display:'flex',gap:4,alignItems:'center'}},
          CE('span',null,ico),
          CE('span',{style:{color:'#cbd5e1',fontWeight:600}},String(val))
        ))
      ),
      CE('div',{style:{
        display:'inline-block',padding:'3px 10px',borderRadius:20,
        background:(STATUT_STYLE[hoveredItem.statut]||{bg:'#6b7280'}).bg,
        color:'#fff',fontSize:11,fontWeight:700
      }},
        (STATUT_STYLE[hoveredItem.statut]||{label:'?'}).label+' '+(hoveredItem.statut||'—')
      )
    )
  );
}

function VueDashboard({entries}){
  if(!window.echarts)return CE('div',{className:'card'},CE('p',{style:{color:'#718096',textAlign:'center',padding:'40px 0'}},'⚠️ ECharts non chargé.'));

  const[periodeIdx,setPeriodeIdx]=React.useState(0); // défaut : tout
  const[selectedMonths,setSelectedMonths]=React.useState([]); // mois sélectionnés (1-12)
  const MOIS_LABELS=['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc'];
  function toggleMonth(m){ setSelectedMonths(s=>s.includes(m)?s.filter(x=>x!==m):[...s,m]); }
  const now=new Date();
  const todayStr=now.toISOString().slice(0,10);
  const todayYM=now.toISOString().slice(0,7);

  function getDateFrom(idx){
    if(idx===0)return '';
    const d=new Date(now);
    if(idx===1){d.setDate(1);return d.toISOString().slice(0,10);}
    if(idx===2){d.setMonth(d.getMonth()-3);return d.toISOString().slice(0,10);}
    if(idx===3){d.setMonth(d.getMonth()-6);return d.toISOString().slice(0,10);}
    if(idx===4){d.setFullYear(d.getFullYear()-1);return d.toISOString().slice(0,10);}
    return '';
  }
  const dateFrom=getDateFrom(periodeIdx);
  const filtered=React.useMemo(()=>{
    let r=dateFrom?entries.filter(e=>e.date&&e.date>=dateFrom):entries;
    if(selectedMonths.length>0) r=r.filter(e=>e.date&&selectedMonths.includes(parseInt(e.date.slice(5,7))));
    return r;
  },[entries,dateFrom,selectedMonths]);

  // Période précédente (même durée) pour tendances
  const prevFiltered=React.useMemo(()=>{
    if(periodeIdx===0)return[];
    const df=new Date(dateFrom);const prevTo=new Date(dateFrom);prevTo.setDate(prevTo.getDate()-1);
    const prevFrom=new Date(df);
    if(periodeIdx===1)prevFrom.setMonth(prevFrom.getMonth()-1);
    if(periodeIdx===2)prevFrom.setMonth(prevFrom.getMonth()-3);
    if(periodeIdx===3)prevFrom.setMonth(prevFrom.getMonth()-6);
    if(periodeIdx===4)prevFrom.setFullYear(prevFrom.getFullYear()-1);
    const pf=prevFrom.toISOString().slice(0,10);const pt=prevTo.toISOString().slice(0,10);
    return entries.filter(e=>e.date&&e.date>=pf&&e.date<=pt);
  },[entries,periodeIdx,dateFrom]);

  function mkTrend(curr,prev){
    if(periodeIdx===0||prev===0)return undefined;
    return Math.round((curr-prev)/prev*100);
  }

  // KPIs
  const realises=filtered.filter(e=>e.statut==='Réalisé');
  const annules=filtered.filter(e=>e.statut==='Annulé');
  const planifies=filtered.filter(e=>e.statut==='Planifié'&&e.date>=todayStr);
  const presents=realises.reduce((s,e)=>s+(parseInt(e.presents)||0),0);
  const inscrits=realises.reduce((s,e)=>s+(parseInt(e.inscrits)||0),0);
  const presence=tauxPresence(realises),txPresence=presence.tx;
  const txAnnul=filtered.length>0?Math.round(annules.length/filtered.length*100):0;
  const prevR=prevFiltered.filter(e=>e.statut==='Réalisé');
  const prevPresents=prevR.reduce((s,e)=>s+(parseInt(e.presents)||0),0);

  // Statuts donut
  const STATUS_COLORS={'Réalisé':'#16a34a','Planifié':'#2563eb','Annulé':'#dc2626','Non réalisé':'#d97706','Reporté':'#9683EC'};
  const byStat={};filtered.forEach(e=>{byStat[e.statut]=(byStat[e.statut]||0)+1;});
  const dataStat=Object.entries(byStat).map(([label,value])=>({label,value}));

  // Activité mensuelle empilée
  const byMoisAct={};filtered.forEach(e=>{
    const m=e.date?e.date.slice(0,7):'?';
    if(m==='?')return;
    if(!byMoisAct[m])byMoisAct[m]={realises:0,annules:0,planifies:0};
    if(e.statut==='Réalisé')byMoisAct[m].realises++;
    else if(e.statut==='Annulé')byMoisAct[m].annules++;
    else if(e.statut==='Planifié')byMoisAct[m].planifies++;
  });

  // Top communes
  const byCommune={};realises.forEach(e=>{const c=normalizeCommune(e.commune);if(c)byCommune[c]=(byCommune[c]||0)+1;});   // normalisées (AG-032)
  const topCommunes=Object.entries(byCommune).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([label,value])=>({label,value}));

  // Thématiques
  const byTheme={};realises.forEach(e=>{const t=e.thematique||'Autre';byTheme[t]=(byTheme[t]||0)+1;});
  const dataTheme=Object.entries(byTheme).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([label,value])=>({label,value}));

  // Public
  const byPublic={};realises.forEach(e=>{const p=e.public||'Autres';byPublic[p]=(byPublic[p]||0)+1;});
  const dataPublic=Object.entries(byPublic).sort((a,b)=>b[1]-a[1]).map(([label,value])=>({label,value}));

  const PERIODES=[{l:'Tout'},{l:'Ce mois'},{l:'3 mois'},{l:'6 mois'},{l:'12 mois'}];
  const accent='#1e3a8a';

  return CE('div',null,

    // ── Barre période ──
    CE('div',{className:'card',style:{marginBottom:12,padding:'12px 16px'}},
      CE('div',{style:{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap'}},
        CE('span',{style:{fontSize:12,fontWeight:700,color:'#718096'}},'Période :'),
        PERIODES.map((p,i)=>CE('button',{key:i,onClick:()=>setPeriodeIdx(i),style:{
          padding:'4px 13px',borderRadius:20,fontSize:12,fontWeight:600,cursor:'pointer',
          border:`1.5px solid ${periodeIdx===i?accent:'#e2e8f0'}`,
          background:periodeIdx===i?accent:'#fff',
          color:periodeIdx===i?'#fff':'#718096',transition:'all .15s'
        }},p.l)),
        CE('span',{style:{marginLeft:'auto',fontSize:11,color:'#9ca3af'}},filtered.length+' ateliers · '+now.toLocaleDateString('fr-FR'))
      ),
      CE('div',{style:{display:'flex',alignItems:'center',gap:6,flexWrap:'wrap',marginTop:8,paddingTop:8,borderTop:'1px solid #f1f5f9'}},
        CE('span',{style:{fontSize:12,fontWeight:700,color:'#718096'}},'Mois :'),
        MOIS_LABELS.map((m,i)=>{const mo=i+1;return CE('button',{key:mo,onClick:()=>toggleMonth(mo),style:{
          padding:'3px 10px',borderRadius:20,fontSize:11,fontWeight:600,cursor:'pointer',
          border:`1.5px solid ${selectedMonths.includes(mo)?accent:'#e2e8f0'}`,
          background:selectedMonths.includes(mo)?accent:'#fff',
          color:selectedMonths.includes(mo)?'#fff':'#718096',transition:'all .15s'
        }},m);}),
        selectedMonths.length>0&&CE('button',{onClick:()=>setSelectedMonths([]),style:{
          padding:'3px 10px',borderRadius:20,fontSize:11,cursor:'pointer',
          border:'1.5px solid #fca5a5',background:'#fff',color:'#ef4444',fontWeight:600
        }},'✕ Effacer')
      )
    ),

    // ── KPIs ──
    CE('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))',gap:12,marginBottom:16}},
      CE(KpiCard,{val:realises.length,lbl:'Ateliers réalisés',icon:'✅',color:'#16a34a',bgColor:'#f0fdf4',trend:mkTrend(realises.length,prevR.length)}),
      CE(KpiCard,{val:planifies.length,lbl:'Planifiés à venir',icon:'📅',color:'#2563eb',bgColor:'#eff6ff'}),
      CE(KpiCard,{val:aDesParticipationsSaisies(realises)?presents:'—',lbl:'Participations',sub:'Présences renseignées, cumulées',icon:'👥',color:'#7c3aed',bgColor:'#faf5ff',trend:aDesParticipationsSaisies(realises)&&aDesParticipationsSaisies(prevR)?mkTrend(presents,prevPresents):undefined}),
      CE(KpiCard,{val:inscrits,lbl:'Inscrits total',icon:'📝',color:'#0891b2',bgColor:'#ecfeff'}),
      CE(KpiCard,{val:presence.inscrits>0?txPresence+' %':'—',lbl:'Taux de présence',sub:`Calculé sur ${presence.ateliers} / ${realises.length} ateliers réalisés`,icon:'🎯',
        color:!presence.inscrits?'#64748b':txPresence>=70?'#16a34a':txPresence>=50?'#d97706':'#dc2626',
        bgColor:!presence.inscrits?'#f8fafc':txPresence>=70?'#f0fdf4':txPresence>=50?'#fffbeb':'#fef2f2'}),
      CE(KpiCard,{val:filtered.length?txAnnul+'%':'—',lbl:'Taux d\'annulation',icon:'❌',
        color:txAnnul<=10?'#16a34a':txAnnul<=20?'#d97706':'#dc2626',
        bgColor:txAnnul<=10?'#f0fdf4':txAnnul<=20?'#fffbeb':'#fef2f2'})
    ),

    // ── Ligne 1 : Activité mensuelle + Donut statuts ──
    CE('div',{style:{display:'flex',flexWrap:'wrap',gap:16,marginBottom:16}},
      CE('div',{className:'card',style:{flex:'2 1 400px',minWidth:0}},
        CE('h2',null,'📈 Activité mensuelle'),
        CE(StackedActivityChart,{data:byMoisAct})
      ),
      CE('div',{className:'card',style:{flex:'1 1 220px',minWidth:0}},
        CE('h2',null,'🔵 Répartition statuts'),
        CE(DonutChart,{data:dataStat,colors:dataStat.map(d=>STATUS_COLORS[d.label]||'#718096'),height:220})
      )
    ),

    // ── Ligne 2 : Par conseiller (pleine largeur) ──
    CE('div',{className:'card',style:{marginBottom:16}},
      CE('h2',null,'👤 Performance par conseiller'),
      CE(ConseillerBarChart,{entries:filtered})
    ),

    // ── Ligne 3 : Communes + Thématiques ──
    // Côte à côte, l'un sous l'autre quand chacun n'a plus 240 px : sur
    // téléphone (demande du 25/10/2026).
    CE('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(max(240px,calc(50% - 8px)),1fr))',gap:16,marginBottom:16}},
      CE('div',{className:'card'},
        CE('h2',null,'📍 Top communes (réalisés)'),
        CE(BarChart,{data:topCommunes,colors:['#1e3a8a','#2563eb','#3b82f6','#60a5fa','#93c5fd']})
      ),
      CE('div',{className:'card'},
        CE('h2',null,'📚 Par thématique'),
        CE(BarChart,{data:dataTheme,colors:['#7c3aed','#8b5cf6','#a78bfa','#c4b5fd']})
      )
    ),

    // ── Ligne 4 : Public + AM/PM ──
    CE('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}},
      CE('div',{className:'card'},
        CE('h2',null,'🧑‍🤝‍🧑 Par type de public'),
        CE(BarChart,{data:dataPublic,colors:['#DB2777','#ec4899','#f472b6','#fbcfe8']})
      ),
      CE('div',{className:'card'},
        CE('h2',null,'🌅 Matin vs Après-midi'),
        CE(DonutChart,{
          data:[
            {label:'Matin (AM)',value:filtered.filter(e=>e.ampm==='AM'||(!e.ampm&&e.horaire&&parseInt(e.horaire)<12)).length},
            {label:'Après-midi (PM)',value:filtered.filter(e=>e.ampm==='PM'||(!e.ampm&&e.horaire&&parseInt(e.horaire)>=12)).length}
          ],
          colors:['#f97316','#0891b2'],height:200
        })
      )
    )
  );
}


// ── Bilans — mois ou trimestre (AG-037, 28/10/2026) ─────────────────────
// Fusion du bilan mensuel et du bilan trimestriel (CR « option 1 », module D,
// 04/10/2026). Un seul calcul, bilanPeriode (logic.js), pour l'écran et
// l'impression. Les avis viennent de l'action bilanAvis, appelée à
// l'ouverture de l'onglet et au changement de période, jamais au démarrage.
const BILAN_LIBELLES={niveau:'Niveau du groupe',objectif:'Objectif atteint',difficultes:'Difficultés rencontrées',supports:'Supports utilisés',suite:'Suite à donner'};
// opts.avisHorsChargement : avis reçus pour des ateliers de la période absents
// des données chargées (AG-032, BT-01) ; opts.groupe : document « un bilan par
// conseiller » (mention de la coanimation).
function htmlBilan(b,titre,remarques,avisErreur,opts={}){
  const e=htmlEsc,pc=(n,t)=>t?Math.round(n/t*100)+' %':'—';
  const repartition=(compte,ordre,total)=>{
    const cles=[...ordre.filter(k=>compte[k]),...Object.keys(compte).filter(k=>!ordre.includes(k))];
    if(!cles.length)return '<div class="bt-vide">Aucune réponse</div>';
    return cles.map(k=>`<div class="bt-barre"><span class="bt-lib">${e(k)}</span><span class="bt-fond"><span style="width:${total?Math.round(compte[k]/total*100):0}%"></span></span><span class="bt-val">${compte[k]} · ${pc(compte[k],total)}</span></div>`).join('');
  };
  const a=b.activite,f=b.fiches,v=b.avis;
  const chiffre=(n,l)=>`<div class="bt-kpi"><b>${n===null||n===undefined?'—':e(String(n))}</b><span>${e(l)}</span></div>`;
  // Programmation de la période (demande du 26/10/2026) : tous les ateliers
  // datés de la période, puis un chiffre par statut (les 5 usuels même à 0).
  const ORDRE_STATUTS=['Réalisé','Planifié','Reporté','Annulé','Non réalisé'];
  const programmes=Object.values(a.statuts).reduce((x,n)=>x+n,0);
  const parStatut=[...ORDRE_STATUTS,...Object.keys(a.statuts).filter(k=>!ORDRE_STATUTS.includes(k))].map(k=>chiffre(a.statuts[k]||0,k.toLowerCase()+(k.endsWith('é')&&(a.statuts[k]||0)>1?'s':''))).join('');
  const reste=a.planifiesPasses!==undefined?a.planifiesPasses:(a.statuts['Planifié']||0);
  // Bilan à date et « À venir » séparés (AG-038, 28/10/2026).
  const va=b.aVenir||{ateliers:0};
  const enCours=b.aujourdhui&&b.aujourdhui>=b.debut&&b.aujourdhui<=b.fin;
  let avenir='';
  if(va.ateliers){
    const autres=Object.keys(va.statuts).filter(k=>k!=='Planifié').map(k=>`${va.statuts[k]} ${k.toLowerCase()}`).join(', ');
    avenir=`<h2>À venir (au ${fmtDate(b.aujourdhui)})</h2><div class="bt-note">Ateliers datés d'aujourd'hui (encore « Planifié ») ou après : faits saisis, aucune estimation.</div>`
      +`<div class="bt-kpis">${chiffre(va.planifies,'ateliers planifiés')}</div>`
      +(autres?`<div class="bt-note">Déjà décidés pour plus tard : ${e(autres)}.</div>`:'')
      +(va.planifies?'<div class="bt-note">Répartitions ci-dessous sur les ateliers « Planifié » seulement.</div>':'')+(va.parConseiller.length>1&&!opts.groupe?`<div class="bt-note">Par conseiller (co-animation comprise) : ${va.parConseiller.map(c=>e(c.conseiller)+' '+c.ateliers).join(', ')}.</div>`:'')
      +(va.parTheme.length?`<div class="bt-note">Thématiques : ${va.parTheme.map(t=>e(t.theme)+' '+t.ateliers).join(', ')}.</div>`:'')
      +(va.parCommune.length?`<div class="bt-note">Communes : ${va.parCommune.map(c=>e(c.commune)+' '+c.ateliers).join(', ')}.</div>`:'');
  }
  let h=`<h1>${e(titre)}</h1><div class="bt-sous">Du ${fmtDate(b.debut)} au ${fmtDate(b.fin)}${enCours?` — bilan au ${fmtDate(b.aujourdhui)}, ateliers à venir à part`:''} — programmation : ateliers à date ; autres statistiques : ateliers « Réalisé »</div>`;
  // Période entièrement à venir : pas de bilan, la programmation seule.
  if(b.aujourdhui&&b.debut>b.aujourdhui)return h+(avenir||'<div class="bt-note">Rien de programmé sur cette période.</div>');
  h+=`<h2>Programmation à date</h2><div class="bt-kpis">${chiffre(programmes,'ateliers à date')}${parStatut}${chiffre(a.tauxRealisation===null||a.tauxRealisation===undefined?null:a.tauxRealisation+' %','réalisation')}</div>`;
  h+=`<h2>Activité</h2><div class="bt-kpis">${chiffre(a.realises,'ateliers réalisés')}${chiffre(a.inscrits,'inscriptions')}${chiffre(a.presents,'participations')}${chiffre(a.tauxPresence===null?null:a.tauxPresence+' %','taux de présence')}${chiffre(String(a.heures).replace('.',','),'heures d\'animation')}${chiffre(a.communes,'communes')}</div>`;
  h+='<div class="bt-note">Participations : présences cumulées aux ateliers, pas de personnes uniques.</div>';
  // Couvertures (décision du 26/10/2026, AG-032) : ce qui n'est pas saisi n'est pas compté comme 0.
  if(a.presentsSaisis!==undefined&&a.presentsSaisis<a.realises)h+=`<div class="bt-note">Participations sur ${a.presentsSaisis} atelier${a.presentsSaisis>1?'s':''} réalisé${a.presentsSaisis>1?'s':''} sur ${a.realises} : présents non saisis sur ${a.realises-a.presentsSaisis}.</div>`;
  if(a.presence&&a.tauxPresence!==null)h+=`<div class="bt-note">Taux de présence calculé sur ${a.presence.ateliers} / ${a.realises} atelier${a.realises>1?'s':''} réalisé${a.realises>1?'s':''} (inscrits et présents saisis).</div>`;
  if(a.dureesParDefaut)h+=`<div class="bt-note">Heures : ${a.dureesParDefaut} atelier${a.dureesParDefaut>1?'s':''} sans durée saisie, compté${a.dureesParDefaut>1?'s':''} 1 h 30.</div>`;
  if(opts.groupe)h+='<div class="bt-note">Un atelier co-animé figure dans le bilan de chacun de ses animateurs : les bilans individuels ne s\'additionnent pas.</div>';
  if(reste)h+=`<div class="bt-alerte">⚠️ ${reste} atelier${reste>1?'s':''} déjà passé${reste>1?'s':''} encore « Planifié » : statut à mettre à jour, sinon ${reste>1?'ils manquent':'il manque'} au bilan.</div>`;
  h+=`<h2>Fiches bilan</h2><div class="bt-note">${f.remplies} fiche${f.remplies>1?'s':''} remplie${f.remplies>1?'s':''} sur ${a.realises} atelier${a.realises>1?'s':''} réalisé${a.realises>1?'s':''}${a.realises>f.remplies?` (${a.realises-f.remplies} sans fiche)`:''}. Pourcentages sur les fiches remplies${BILAN_MULTIPLES.length?' ; plusieurs réponses possibles pour les difficultés et les supports':''}.</div><div class="bt-grille">`;
  Object.keys(BILAN_CHOIX).forEach(k=>{h+=`<div class="bt-bloc"><h3>${e(BILAN_LIBELLES[k]||k)}</h3>${repartition(f[k],BILAN_CHOIX[k],f.remplies)}${k==='difficultes'&&f.autres.length?`<div class="bt-note">« Autre » : ${f.autres.map(e).join(' ; ')}</div>`:''}</div>`;});
  h+=`</div><h2>Avis des stagiaires</h2>`;
  if(opts.avisHorsChargement)h+=`<div class="bt-alerte">⚠️ ${opts.avisHorsChargement} avis concernent des ateliers de la période qui ne sont pas chargés : ajoutez l'année dans le sélecteur d'années, sinon le bilan est incomplet.</div>`;
  if(avisErreur)h+=`<div class="bt-alerte">Avis non chargés : ${e(avisErreur)}</div>`;
  else{
    h+=`<div class="bt-kpis">${chiffre(v.n,'avis reçus')}${chiffre(v.ateliers,'ateliers concernés')}${chiffre(v.attentes===null?null:String(v.attentes).replace('.',',')+'/5','attentes')}${chiffre(v.clarte===null?null:String(v.clarte).replace('.',',')+'/5','clarté')}</div>`;
    if(v.n){
      h+='<div class="bt-grille">';
      // Base : tous les avis, non-réponses affichées (décision du 26/10/2026, AG-032).
      // Attentes et clarté sont des moyennes, déjà dans les chiffres ci-dessus :
      // en répartition, elles s'affichaient « Aucune réponse » (vu le 28/10/2026).
      AVIS_QUESTIONS.filter(([k])=>v[k]&&typeof v[k]==='object').forEach(([k,lib,ordre])=>{const sr=(v.sansReponse||{})[k]||0;h+=`<div class="bt-bloc"><h3>${e(lib)}</h3>${repartition(sr?{...v[k],'Sans réponse':sr}:v[k],ordre,v.n)}${k==='sujet'?'<div class="bt-note">Plusieurs choix possibles par avis : le total peut dépasser 100 %.</div>':''}</div>`;});
      h+='</div>';
      if((remarques||[]).length)h+=`<h3>Remarques (anonymes)</h3><ul class="bt-rem">${remarques.map(r=>`<li>« ${e(r)} »</li>`).join('')}</ul>`;
    }
  }
  if(b.parTheme.length){
    h+=`<h2>Par thématique</h2><table class="bt-table"><thead><tr><th>Thématique</th><th>Ateliers</th><th>Participations</th><th>Avis</th><th>Attentes</th></tr></thead><tbody>`;
    // Avis inconnus (erreur de lecture, résultats masqués) : « — », jamais 0 (AG-032, BT-05).
    b.parTheme.forEach(t=>{h+=`<tr><td>${e(t.theme)}</td><td>${t.ateliers}</td><td>${t.presents}</td><td>${avisErreur?'—':t.avis}</td><td>${avisErreur||t.attentes===null?'—':String(t.attentes).replace('.',',')+'/5'}</td></tr>`;});
    h+='</tbody></table>';
  }
  // Ventilations (AG-037) : sur les ateliers réalisés ; par conseiller, animé
  // ou co-animé, donc des lignes qui ne s'additionnent pas.
  const tableau=(titreT,cols,lignes)=>lignes.length?`<h2>${titreT}</h2><table class="bt-table"><thead><tr>${cols.map(c=>`<th>${e(c)}</th>`).join('')}</tr></thead><tbody>${lignes.map(l=>`<tr>${l.map(x=>`<td>${e(String(x))}</td>`).join('')}</tr>`).join('')}</tbody></table>`:'';
  const part=x=>x.presentsSaisis?x.presents:'—';
  if(!opts.groupe&&(b.parConseiller||[]).length>1){
    h+=tableau('Par conseiller',['Conseiller','Programmés','Réalisés','Annulés','Participations','Réalisation'],b.parConseiller.map(c=>[c.conseiller,c.programmes,c.realises,c.annules,part(c),c.tauxRealisation===null?'—':c.tauxRealisation+' %']));
    h+='<div class="bt-note">Un atelier co-animé compte pour chacun de ses animateurs : les lignes ne s\'additionnent pas.</div>';
  }
  h+=tableau('Par organisme orienteur',['Orienteur','Ateliers réalisés','Participations'],(b.parOrienteur||[]).map(o=>[o.orienteur,o.ateliers,part(o)]));
  h+=tableau('Par commune',['Commune','Ateliers réalisés','Participations'],(b.parCommune||[]).map(c=>[c.commune,c.ateliers,part(c)]));
  return h+avenir;
}
const BILAN_TRIM_CSS=`.bt h1{font-size:20px;color:#0f766e;margin:0 0 2px}.bt h2{font-size:15px;color:#0f766e;border-bottom:2px solid #ccfbf1;padding-bottom:3px;margin:18px 0 8px}.bt h3{font-size:13px;margin:0 0 6px;color:#334155}
.bt-sous{font-size:12px;color:#64748b}.bt-kpis{display:flex;flex-wrap:wrap;gap:8px}.bt-kpi{flex:1 1 110px;background:#f0fdfa;border-radius:8px;padding:8px 10px;text-align:center}.bt-kpi b{display:block;font-size:20px;color:#0f766e}.bt-kpi span{font-size:11px;color:#475569}
.bt-note{font-size:12px;color:#64748b;margin:6px 0}.bt-alerte{font-size:12px;background:#fff7ed;color:#9a3412;border-radius:6px;padding:6px 8px;margin:6px 0}.bt-vide{font-size:12px;color:#94a3b8}
.bt-grille{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}.bt-bloc{border:1px solid #e2e8f0;border-radius:8px;padding:8px 10px;break-inside:avoid}
.bt-barre{display:grid;grid-template-columns:42% 1fr auto;gap:6px;align-items:center;font-size:12px;margin:3px 0}.bt-lib{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bt-fond{background:#f1f5f9;border-radius:4px;height:9px;overflow:hidden}.bt-fond span{display:block;height:100%;background:#14b8a6}.bt-val{color:#475569;white-space:nowrap}
.bt-rem{font-size:12px;color:#475569;font-style:italic;padding-left:18px}.bt-table{width:100%;border-collapse:collapse;font-size:12px}.bt-table th,.bt-table td{border-bottom:1px solid #e2e8f0;padding:5px 6px;text-align:left}.bt-table th{background:#f8fafc}
@media print{.bt *{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
@media screen{.bt{overflow-x:auto}}`;
const MOIS_LONGS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
// Titre d'une période : « Bilan d'octobre 2026 », « Bilan du 4e trimestre 2026 ».
function titrePeriode(mode,annee,n){
  if(mode==='mois'){const m=MOIS_LONGS[n-1];return `Bilan ${/^[aeiou]/.test(m)?"d'":'de '}${m} ${annee}`;}
  return `Bilan du ${n===1?'1er':n+'e'} trimestre ${annee}`;
}
function bornesMois(a,m){
  const mm=String(m).padStart(2,'0');
  return [`${a}-${mm}-01`,`${a}-${mm}-${String(new Date(Date.UTC(a,m,0)).getUTCDate()).padStart(2,'0')}`];
}
// Répartition d'une question (fiche bilan, avis) en barres, base donnée.
// Les barres se remplissent à l'apparition et rejouent au retour à l'écran,
// comme les graphiques (quandVisible) ; immobiles si « réduire les animations ».
function RepartitionBilan({compte,ordre,total,couleur}){
  const ref=React.useRef(null);
  const[plein,setPlein]=React.useState(false);
  React.useEffect(()=>{
    if(!ref.current)return;
    return quandVisible(ref.current,(premier,sansAnim)=>{
      if(sansAnim||mouvementReduit()){setPlein(true);return;}
      setPlein(false);requestAnimationFrame(()=>requestAnimationFrame(()=>setPlein(true)));
    });
  },[]);
  const cles=[...ordre.filter(k=>compte[k]),...Object.keys(compte).filter(k=>!ordre.includes(k))];
  if(!cles.length)return CE('div',{ref,style:{fontSize:12,color:'#94a3b8'}},'Aucune réponse');
  return CE('div',{ref},cles.map(k=>{
    const p=total?Math.round(compte[k]/total*100):0;
    return CE('div',{key:k,style:{display:'grid',gridTemplateColumns:'42% 1fr auto',gap:6,alignItems:'center',fontSize:12,margin:'4px 0'}},
      CE('span',{style:{overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'},title:k},k),
      CE('span',{style:{background:'rgba(148,163,184,.2)',borderRadius:4,height:9,overflow:'hidden'}},CE('span',{style:{display:'block',height:'100%',width:(plein?Math.min(p,100):0)+'%',background:couleur||'#14b8a6',transition:plein?'width .8s cubic-bezier(.33,1,.68,1)':'none'}})),
      CE('span',{style:{whiteSpace:'nowrap',opacity:.8}},compte[k]+' · '+(total?p+' %':'—')));
  }));
}
// Chiffre d'une tuile qui monte de 0 à sa valeur (demande du 28/10/2026), à
// l'apparition et au retour à l'écran, comme les graphiques ; toutes les tuiles
// KPI de l'appli l'utilisent (même jour) ; garde le format
// (« 63 % », « 7,5 ») ; immobile si « réduire les animations » ou à l'impression.
function NombreAnime({valeur,retard=0}){
  const txt=String(valeur);
  const m=txt.match(/^(\d+)(?:([.,])(\d+))?(.*)$/);
  const ref=React.useRef(null),courant=React.useRef(0),vu=React.useRef(false);
  const[aff,setAff]=React.useState(m?'0'+(m[3]?m[2]+'0'.repeat(m[3].length):'')+m[4]:txt);
  React.useEffect(()=>{
    // « — » (aucune base) : le chiffre suivant repart de 0, pas de l'ancien (2027 → 2026, 28/10/2026).
    if(!m||!ref.current){setAff(txt);courant.current=0;return;}
    const cible=parseFloat(m[1]+(m[3]?'.'+m[3]:'')),dec=m[3]?m[3].length:0;
    const ecrire=x=>{courant.current=x;setAff((dec?x.toFixed(dec).replace('.',m[2]):String(Math.round(x)))+m[4]);};
    let raf=0,att=0;
    // retard : tuile qui entre en fondu (FadeItem) ; sans lui, la montée se
    // jouait pendant qu'elle était encore transparente (28/10/2026).
    const anim=de=>{cancelAnimationFrame(raf);clearTimeout(att);if(mouvementReduit()){ecrire(cible);return;}
      if(de===0&&retard>0){ecrire(0);att=setTimeout(()=>{retard=0;anim(0);},retard);return;}
      const t0=performance.now();
      const pas=t=>{const k=Math.max(0,Math.min(1,(t-t0)/800));ecrire(de+(cible-de)*(1-Math.pow(1-k,3)));if(k<1)raf=requestAnimationFrame(pas);};
      ecrire(de);raf=requestAnimationFrame(pas);};
    // Valeur changée (filtre) : glisse depuis la valeur affichée, sans repartir de 0.
    const dejaVu=vu.current;
    if(dejaVu)anim(courant.current);
    const stop=quandVisible(ref.current,(premier,sansAnim)=>{
      if(sansAnim){cancelAnimationFrame(raf);ecrire(cible);vu.current=true;return;}
      if(premier&&dejaVu)return;
      vu.current=true;anim(0);
    });
    return()=>{stop();cancelAnimationFrame(raf);clearTimeout(att);};
  },[txt]);
  return CE('span',{ref,'aria-label':txt,style:{fontVariantNumeric:'tabular-nums'}},aff);
}
// Barres du bloc « À venir » : longueur relative au plus grand nombre de la
// liste, remplissage à l'apparition et au retour à l'écran (comme RepartitionBilan).
function BarresAVenir({lignes,couleur}){
  const ref=React.useRef(null);
  const[plein,setPlein]=React.useState(false);
  React.useEffect(()=>{
    if(!ref.current)return;
    return quandVisible(ref.current,(premier,sansAnim)=>{
      if(sansAnim||mouvementReduit()){setPlein(true);return;}
      setPlein(false);requestAnimationFrame(()=>requestAnimationFrame(()=>setPlein(true)));
    });
  },[]);
  const max=Math.max(1,...lignes.map(l=>l.n));
  return CE('div',{ref},lignes.map(l=>CE('div',{key:l.nom,style:{display:'grid',gridTemplateColumns:'minmax(0,45%) 1fr auto',gap:8,alignItems:'center',fontSize:12,margin:'5px 0'}},
    CE('span',{style:{overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'},title:l.nom},l.nom),
    CE('span',{style:{background:'rgba(148,163,184,.22)',borderRadius:5,height:10,overflow:'hidden'}},
      CE('span',{style:{display:'block',height:'100%',borderRadius:5,width:(plein?Math.round(l.n/max*100):0)+'%',background:`linear-gradient(90deg,${couleur}99,${couleur})`,transition:plein?'width .8s cubic-bezier(.33,1,.68,1)':'none'}})),
    CE('b',{style:{color:couleur,minWidth:18,textAlign:'right'}},l.n))));
}
function VueBilans({entries,moi,anneesChargees}){
  const auj=todayLocal();
  const[mode,setMode]=React.useState('mois');
  const[annee,setAnnee]=React.useState(parseInt(auj.slice(0,4),10));
  const[mois,setMois]=React.useState(parseInt(auj.slice(5,7),10));
  const[t,setT]=React.useState(trimestreCourant(auj).t);
  const[av,setAv]=React.useState(null);
  const[debut,fin]=mode==='mois'?bornesMois(annee,mois):bornesTrimestre(annee,t);
  // Ateliers réalisés de la période : les avis sont relus quand cet ensemble
  // change (synchronisation), pas seulement au changement de période (AG-032, BT-04).
  // Avis lus sur la seule partie à date (AG-038, Codex n° 2) : borne
  // min(fin, aujourd'hui), avant le seuil d'anonymat ; aucun pour une période future.
  const finAvis=fin<auj?fin:auj;
  const idsPeriode=(entries||[]).filter(e=>e.statut==='Réalisé'&&(d=>d&&d>=debut&&d<=finAvis)(normalizeDate(e.date))).map(e=>e._id);
  const clePeriode=[...idsPeriode].sort().join('|');
  React.useEffect(()=>{let vivant=true;setAv(null);
    if(debut>auj){setAv({avis:[],remarques:[],remarquesAteliers:[]});return;}
    (async()=>{try{
      // format '2' : sujets en tableau (AG-035) ; une page plus ancienne est invitée à recharger.
      const r=await apiFetch('bilanAvis',moi?{du:debut,au:finAvis,moi:'1',format:'2'}:{du:debut,au:finAvis,format:'2'});
      if(vivant)setAv(r&&r.ok?(r.masque?{avis:[],remarques:[],erreur:`moins de ${r.seuil||3} avis sur la période, résultats masqués pour que personne ne soit reconnu`}:{avis:r.avis,remarques:r.remarques,remarquesAteliers:r.remarques_ateliers||null}):{erreur:(r&&r.error)||'Erreur'});
    }catch(e){if(vivant)setAv({erreur:e.message||'Erreur réseau'});}})();
    return()=>{vivant=false;};},[debut,finAvis,clePeriode]);
  // L'année précédente reste proposée (bilan de décembre en janvier) ; une
  // année non chargée affiche un message au lieu de faux zéros (AG-032, BT-01).
  const anneeNonChargee=anneesChargees?!anneesListe(anneesChargees).includes(String(annee)):false;
  const annees=[...new Set([annee,new Date().getFullYear(),new Date().getFullYear()-1,...(entries||[]).map(e=>parseInt(String(normalizeDate(e.date)||'').slice(0,4))).filter(Boolean)])].sort((x,y)=>y-x);
  // Filtre par conseiller (Admin, 26/10/2026) : ateliers animés ou co-animés,
  // avis et remarques de ces seuls ateliers (lien remarque-atelier : Admin seul).
  const[conum,setConum]=React.useState('');
  const conums=moi?[]:[...new Set((entries||[]).flatMap(e=>[e.conseiller,e.co_animateur]).filter(Boolean))].sort((x,y)=>x.localeCompare(y));
  const entriesF=conum?(entries||[]).filter(e=>e.conseiller===conum||e.co_animateur===conum):entries;
  const idsF=new Set((entriesF||[]).map(e=>e._id));
  const remarques=!av?[]:!conum?av.remarques:av.remarquesAteliers?av.remarquesAteliers.filter(r=>idsF.has(r.atelier_id)).map(r=>r.remarque):[];
  const libPeriode=titrePeriode(mode,annee,mode==='mois'?mois:t)+(auj>=debut&&auj<=fin?' — au '+fmtDate(auj):'');
  const titre=`${libPeriode} — Ateliers numériques`+(conum?` — ${conum}`:'');
  const b=bilanPeriode(entriesF,debut,fin,av&&av.avis||[],auj);
  const setPeriode=new Set(idsPeriode);
  const avisHorsChargement=av&&av.avis?av.avis.filter(x=>!setPeriode.has(x.atelier_id)).length:0;
  const pied=`<div class="bt-note" style="margin-top:16px">Édité le ${fmtDate(todayLocal())}. Avis des stagiaires anonymes.</div>`;
  function ouvrir(titreDoc,corps){
    const w=window.open('','_blank');if(!w){showToast('Autorisez les fenêtres pour ce site',false);return;}
    w.document.write(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><title>${htmlEsc(titreDoc)}</title><style>body{font-family:Arial,sans-serif;margin:24px;color:#0f172a}${BILAN_TRIM_CSS}</style></head><body>${corps}<script>window.print();<\/script></body></html>`);
    w.document.close();
  }
  // Impression : document sobre, mêmes chiffres que l'écran (même résultat b).
  function imprimer(){
    if(!av||anneeNonChargee)return;
    ouvrir(titre,`<div class="bt">${htmlBilan(b,titre,remarques,av.erreur,{avisHorsChargement})}${pied}</div>`);
  }
  // Un bilan par conseiller, à la suite, une page chacun (demande du 26/10/2026) :
  // les conseillers qui ont au moins un atelier daté de la période.
  const conumsPeriode=conums.filter(c=>(entries||[]).some(e=>(e.conseiller===c||e.co_animateur===c)&&(d=>d&&d>=debut&&d<=fin)(normalizeDate(e.date))));
  function imprimerParConum(){
    if(!av||anneeNonChargee||!conumsPeriode.length)return;
    const pages=conumsPeriode.map(c=>{
      const ent=(entries||[]).filter(e=>e.conseiller===c||e.co_animateur===c);
      const ids=new Set(ent.map(e=>e._id));
      const rem=av.remarquesAteliers?av.remarquesAteliers.filter(r=>ids.has(r.atelier_id)).map(r=>r.remarque):[];
      return `<div class="bt" style="page-break-after:always;break-after:page">${htmlBilan(bilanPeriode(ent,debut,fin,av.avis||[],auj),`${libPeriode} — Ateliers numériques — ${c}`,rem,av.erreur,{groupe:true})}${pied}</div>`;
    }).join('');
    ouvrir(`Bilans par conseiller — ${libPeriode}`,pages);
  }

  // Charte du tableau de bord (bandeau, tuiles, cartes), sombre ou clair.
  const isDark=document.documentElement.getAttribute('data-theme')==='dark';
  const BG=isDark?'#1a1d27':'#ffffff',BG2=isDark?'#252836':'#f3f4f6',BORD=isDark?'#2d3148':'#e5e7eb',TXT=isDark?'#e2e8f0':'#111827',TXT2=isDark?'#94a3b8':'#6b7280';
  // Fond pastel de la couleur de la tuile, comme dans l'Analyse et la Synthèse (28/10/2026).
  const kpi=(label,value,sub,color,icon)=>CE('div',{key:label,className:'neon-bloc',style:{'--nc':color,background:`linear-gradient(${color}${isDark?'24':'14'},${color}${isDark?'24':'14'}),${BG}`,borderRadius:6,padding:14,borderLeft:`4px solid ${color}`,boxShadow:'0 1px 6px rgba(0,0,0,.15)',minWidth:0}},
    CE('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:6}},
      CE('div',{style:{minWidth:0}},
        CE('div',{style:{fontSize:10,color:TXT2,fontWeight:700,textTransform:'uppercase',letterSpacing:'.06em',marginBottom:5}},label),
        CE('div',{style:{fontSize:28,fontWeight:800,color:TXT,lineHeight:1}},CE(NombreAnime,{valeur:value})),
        sub&&CE('div',{style:{fontSize:11,color:TXT2,marginTop:4}},sub)),
      CE('div',{style:{width:38,height:38,flexShrink:0,borderRadius:8,background:color+'22',display:'flex',alignItems:'center',justifyContent:'center',fontSize:20}},icon)));
  // Cartouches avec du relief (demande du 28/10/2026, comme « À venir ») : une
  // couleur et une icône par sujet, fond teinté, titre coloré ; sans liseré (28/10/2026).
  const TEINTES=[['Programmation','#16a34a','📊'],['Ateliers par mois','#2563eb','📅'],['Thématiques','#7c3aed','🏷️'],['Par thématique','#7c3aed','🏷️'],
    ['Organismes','#f97316','🤝'],['Participations par commune','#db2777','📍'],['Par conseiller','#2563eb','👤'],['Fiches bilan','#65a30d','📝'],['Avis des stagiaires','#f97316','💬']];
  const carte=(titreC,...enfants)=>{const[,c,ico]=TEINTES.find(([d])=>titreC.startsWith(d))||['','#64748b','▪️'];
    return CE('div',{key:titreC,className:'neon-bloc',style:{'--nc':c,borderRadius:10,padding:14,minWidth:0,color:TXT,boxShadow:'0 1px 6px rgba(0,0,0,.1)',
      background:isDark?`linear-gradient(135deg,${c}29,${BG} 70%)`:`linear-gradient(135deg,${c}14,#ffffff 70%)`}},
      CE('div',{style:{display:'flex',alignItems:'center',gap:6,fontSize:11,fontWeight:800,color:isDark?'#e2e8f0':c,textTransform:'uppercase',letterSpacing:'.06em',marginBottom:12,paddingBottom:8,borderBottom:`1px solid ${c}33`}},
        CE('span',{style:{fontSize:15}},ico),titreC),...enfants);};
  const note=(txt,alerte)=>CE('div',{style:alerte?{fontSize:12,background:'#fff7ed',color:'#9a3412',borderRadius:6,padding:'6px 8px',margin:'6px 0'}:{fontSize:12,color:TXT2,margin:'6px 0'}},txt);
  const tt={backgroundColor:'#111827',borderColor:'#374151',textStyle:{color:'#f1f5f9',fontSize:11},extraCssText:'border-radius:8px;padding:10px 14px;box-shadow:none'};
  const axe={axisLine:{show:false},axisTick:{show:false},axisLabel:{color:'#94a3b8',fontSize:9}};
  const grille={splitLine:{lineStyle:{color:'#2d3250',type:'dashed'}},axisLabel:{color:'#94a3b8',fontSize:9},axisLine:{show:false},axisTick:{show:false}};
  // Même données = même objet d'option : l'arrivée des avis redessinait la
  // page et coupait l'animation d'entrée des barres (constat du 28/10/2026).
  const cacheOpt=React.useRef({});
  const aVenirRef=React.useRef(null);
  const avisRef=React.useRef(null),hAvis=React.useRef(0);
  React.useLayoutEffect(()=>{if(av&&avisRef.current)hAvis.current=avisRef.current.offsetHeight;});
  const memoOpt=(nom,donnees,construire)=>{const k=JSON.stringify(donnees)+isDark;const c=cacheOpt.current[nom];if(c&&c.k===k)return c.o;const o=construire();cacheOpt.current[nom]={k,o};return o;};
  const barresH=(nom,lignes,val,couleur)=>CE(EChart,{height:Math.max(140,lignes.length*24),option:memoOpt(nom,lignes,()=>({backgroundColor:'transparent',
    grid:{top:8,right:40,bottom:8,left:8,containLabel:true},tooltip:{trigger:'axis',axisPointer:{type:'none'},...tt},
    xAxis:{...grille,minInterval:1},yAxis:{type:'category',inverse:true,data:lignes.map(l=>l.nom.length>22?l.nom.slice(0,22)+'…':l.nom),...axe},
    series:[{type:'bar',barMaxWidth:14,data:lignes.map(val),itemStyle:{color:couleur,borderRadius:[0,4,4,0]},label:{show:true,position:'right',color:'#94a3b8',fontSize:9,fontWeight:'bold'}}]}))});

  const sel={padding:'6px 8px',border:`1.5px solid ${BORD}`,borderRadius:6,fontSize:13,background:BG,color:TXT,width:'auto',maxWidth:'100%'};
  const btnMode=m=>CE('button',{key:m,type:'button',onClick:()=>setMode(m),'aria-pressed':mode===m,
    // Bien visible (demande du 28/10/2026) : couleur d'accent pour le choix actif.
    style:{padding:'8px 20px',border:'none',cursor:'pointer',fontSize:14,fontWeight:700,background:mode===m?'var(--accent,#2563eb)':BG2,color:mode===m?'#fff':TXT}},m==='mois'?'📅 Mois':'🗓️ Trimestre');
  const a=b.activite,f=b.fiches,v=b.avis;
  // Bloc « À venir » (AG-038) : faits saisis seulement, aucune estimation.
  // Cartouche « À venir » avec du relief (demande du 28/10/2026) : fond teinté,
  // liseré, barres animées proportionnelles au plus grand nombre de chaque liste.
  const aVenirCarte=()=>{const va=b.aVenir;
    const autres=Object.keys(va.statuts).filter(k=>k!=='Planifié');
    const liste=(titreL,ico,l,cle,couleur)=>l.length>0&&CE('div',{className:'neon-bloc',style:{'--nc':couleur,minWidth:0,background:BG,borderRadius:8,padding:'10px 12px',boxShadow:'0 1px 4px rgba(0,0,0,.08)'}},
      CE('div',{style:{fontSize:12,fontWeight:700,marginBottom:6,color:couleur}},ico+' '+titreL),
      CE(BarresAVenir,{lignes:l.slice(0,8).map(x=>({nom:x[cle],n:x.ateliers})),couleur}));
    return CE('div',{className:'neon-bloc',style:{'--nc':'#6366f1',borderRadius:10,padding:14,color:TXT,boxShadow:'0 1px 6px rgba(0,0,0,.1)',
      background:isDark?'linear-gradient(135deg,rgba(59,130,246,.16),rgba(139,92,246,.16))':'linear-gradient(135deg,#eff6ff,#f5f3ff)'}},
      CE('div',{style:{display:'flex',alignItems:'center',gap:8,marginBottom:12,flexWrap:'wrap'}},
        CE('span',{style:{fontSize:20}},'🔭'),
        CE('span',{style:{fontSize:15,fontWeight:800,color:isDark?'#c7d2fe':'#4338ca'}},'À venir'),
        CE('span',{style:{fontSize:12,color:TXT2}},'au '+fmtDate(auj))),
      va.ateliers?CE(React.Fragment,null,
        CE('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,170px),1fr))',gap:10,marginBottom:10}},
          kpi('Ateliers planifiés',va.planifies,'à partir d\'aujourd\'hui','#6366f1','📅')),
        autres.length>0&&note('Déjà décidés pour plus tard : '+autres.map(k=>va.statuts[k]+' '+k.toLowerCase()).join(', ')+'.'),
        CE('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,220px),1fr))',gap:12}},
          !moi&&liste('Par conseiller (co-animation comprise)','👤',va.parConseiller,'conseiller','#2563eb'),liste('Thématiques','🏷️',va.parTheme,'theme','#7c3aed'),liste('Communes','📍',va.parCommune,'commune','#db2777')),
        (va.parConseiller.length+va.parTheme.length+va.parCommune.length)>0&&note('Répartitions sur les ateliers « Planifié » seulement.'),
        note('Faits saisis seulement : aucune estimation de participations.'))
      :note('Rien de programmé après aujourd\'hui sur cette période.'));};
  const ORDRE_STATUTS=['Réalisé','Planifié','Reporté','Annulé','Non réalisé'];
  const cles=[...ORDRE_STATUTS.filter(k=>a.statuts[k]),...Object.keys(a.statuts).filter(k=>!ORDRE_STATUTS.includes(k))];
  const pct=(n,tot)=>tot?Math.round(n/tot*100)+' %':'—';
  const virgule=x=>String(x).replace('.',',');
  const part=x=>x.presentsSaisis?x.presents:'—';

  return CE('div',{style:{fontFamily:"'Segoe UI',system-ui,sans-serif"}},
    // Bandeau et choix de la période
    // Bandeau clair (demande du 28/10/2026 : le noir ne plaisait pas).
    CE('div',{className:'neon-bloc',style:{background:BG,borderTop:'3px solid var(--accent,#2563eb)',borderBottom:`1px solid ${BORD}`,borderRadius:'6px 6px 0 0',padding:'10px 14px',display:'flex',alignItems:'center',gap:10,flexWrap:'wrap'}},
      CE('div',{style:{flex:'1 1 180px',minWidth:0}},
        CE('span',{style:{fontSize:14,fontWeight:700,color:isDark?'#93c5fd':'#1e3a8a'}},libPeriode+(conum?' — '+conum:'')),
        CE('span',{style:{fontSize:11,color:TXT2}},' · Ateliers Inclusion Numérique')),
      CE('div',{role:'group','aria-label':'Période',style:{display:'flex',border:'1.5px solid var(--accent,#2563eb)',borderRadius:8,overflow:'hidden'}},btnMode('mois'),btnMode('trimestre'))),
    CE('div',{style:{display:'flex',gap:8,flexWrap:'wrap',alignItems:'center',padding:'10px 14px',background:BG,borderBottom:`1px solid ${BORD}`}},
      mode==='mois'
        ?CE('select',{value:mois,onChange:e=>setMois(parseInt(e.target.value)),style:sel,'aria-label':'Mois'},MOIS_LONGS.map((m,i)=>CE('option',{key:m,value:i+1},m.charAt(0).toUpperCase()+m.slice(1))))
        // État de chaque trimestre dans la liste (demande du 28/10/2026) : révolu =
        // bilan seul, en cours = bilan à date + « À venir », à venir = programmation seule.
        :CE('select',{value:t,onChange:e=>setT(parseInt(e.target.value)),style:sel,'aria-label':'Trimestre'},[1,2,3,4].map(n=>{const[d,f]=bornesTrimestre(annee,n);
          return CE('option',{key:n,value:n},`${n===1?'1er':n+'e'} trimestre — ${f<auj?'révolu':d>auj?'à venir':'en cours'}`);})),
      CE('select',{value:annee,onChange:e=>setAnnee(parseInt(e.target.value)),style:sel,'aria-label':'Année'},annees.map(n=>CE('option',{key:n,value:n},n))),
      !moi&&conums.length>0&&CE('select',{value:conum,onChange:e=>setConum(e.target.value),style:sel,'aria-label':'Conseiller'},
        CE('option',{value:''},'Tous les conseillers'),conums.map(c=>CE('option',{key:c,value:c},c))),
      CE('button',{type:'button',className:'btn btn-primary btn-sm',disabled:!av||anneeNonChargee,onClick:imprimer},'🖨️ Imprimer / PDF'),
      !moi&&conumsPeriode.length>1&&CE('button',{type:'button',className:'btn btn-sm',disabled:!av||anneeNonChargee,onClick:imprimerParConum,title:'Un bilan par conseiller, une page chacun, dans un seul document'},`🖨️ Un bilan par conseiller (${conumsPeriode.length})`)),

    // key : changer de période (ou de conseiller) recrée graphiques et barres,
    // qui rejouent leur entrée même quand les valeurs sont identiques (28/10/2026).
    CE('div',{key:debut+'|'+fin+'|'+conum,style:{padding:14,background:isDark?'#0f1117':BG2,borderRadius:'0 0 6px 6px'}},
      anneeNonChargee?CE('div',{style:{padding:14,background:'#fef3c7',borderRadius:8,color:'#92400e',fontSize:13}},`L'année ${annee} n'est pas chargée : ajoutez-la dans le sélecteur d'années en haut de la page pour faire ce bilan.`)
      :CE(React.Fragment,null,
        CE('div',{style:{fontSize:12,color:TXT2,marginBottom:10}},debut>auj?`Du ${fmtDate(debut)} au ${fmtDate(fin)}.`:`Du ${fmtDate(debut)} au ${fmtDate(fin)} — programmation : ateliers à date ; autres chiffres : ateliers « Réalisé »`+(b.aVenir.ateliers?' ; les ateliers à venir sont à part, plus bas ':'.'),
          // Lien vers le bloc « À venir », loin sous les tuiles sur téléphone (28/10/2026).
          debut<=auj&&b.aVenir.ateliers>0&&CE('button',{type:'button',onClick:()=>{if(aVenirRef.current)aVenirRef.current.scrollIntoView({behavior:mouvementReduit()?'auto':'smooth',block:'start'});},
            style:{border:'none',background:'none',padding:0,color:'#2563eb',fontWeight:700,fontSize:12,cursor:'pointer',textDecoration:'underline'}},`↓ ${b.aVenir.ateliers} à venir`)),
        // Période entièrement à venir (AG-038) : pas de bilan, la programmation seule.
        debut>auj?CE(React.Fragment,null,note('Période à venir : pas encore de bilan, seulement ce qui est programmé.'),aVenirCarte()):CE(React.Fragment,null,
        // Tuiles
        CE('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(max(150px,calc(25% - 10px)),1fr))',gap:10,marginBottom:12}},
          kpi('Ateliers à date',a.programmes,a.realises+' réalisé'+(a.realises>1?'s':''),'#2563EB','🖥️'),
          kpi('Réalisation',a.tauxRealisation===null?'—':a.tauxRealisation+' %',a.realises+' / '+a.programmes+' ateliers à date','#16a34a','✅'),
          kpi('Participations',a.presentsSaisis?a.presents:'—',a.inscrits+' inscriptions aux réalisés','#7C3AED','👥'),
          kpi('Présence',a.tauxPresence===null?'—':a.tauxPresence+' %',`Calculé sur ${a.presence.ateliers} / ${a.realises} ateliers réalisés`,'#d97706','📊'),
          kpi('Heures d\'animation',virgule(a.heures),a.dureesParDefaut?a.dureesParDefaut+' sans durée, comptés 1 h 30':'durées saisies','#0891b2','⏱️'),
          kpi('Communes',a.communes,'ateliers réalisés','#db2777','📍'),
          kpi('Fiches bilan',f.remplies,'sur '+a.realises+' réalisé'+(a.realises>1?'s':''),'#65a30d','📝'),
          // Pendant la relecture des avis : même hauteur de tuile, pas de saut.
          kpi('Avis reçus',!av?'…':av.erreur?'—':v.n,!av?'chargement…':av.erreur||v.attentes===null?'sans note':'attentes '+virgule(v.attentes)+'/5','#f97316','💬')),
        note('Participations : présences cumulées aux ateliers, pas de personnes uniques.'),
        // Couvertures (AG-032) : ce qui n'est pas saisi n'est pas compté comme 0.
        a.presentsSaisis<a.realises&&note(`Participations sur ${a.presentsSaisis} atelier${a.presentsSaisis>1?'s':''} réalisé${a.presentsSaisis>1?'s':''} sur ${a.realises} : présents non saisis sur ${a.realises-a.presentsSaisis}.`),
        a.planifiesPasses>0&&note(`⚠️ ${a.planifiesPasses} atelier${a.planifiesPasses>1?'s':''} déjà passé${a.planifiesPasses>1?'s':''} encore « Planifié » : statut à mettre à jour, sinon ${a.planifiesPasses>1?'ils manquent':'il manque'} au bilan.`,true),
        avisHorsChargement>0&&note(`⚠️ ${avisHorsChargement} avis concernent des ateliers de la période qui ne sont pas chargés : ajoutez l'année dans le sélecteur d'années, sinon le bilan est incomplet.`,true),
        b.aVenir.ateliers>0&&CE('div',{ref:aVenirRef,style:{margin:'14px 0',scrollMarginTop:70}},aVenirCarte()),
        // Graphiques
        CE('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,300px),1fr))',gap:10,margin:'12px 0'}},
          carte('Programmation à date par statut',
            cles.length?CE(EChart,{height:170,option:memoOpt('statuts',a.statuts,()=>({backgroundColor:'transparent',tooltip:{trigger:'item',...tt},
              series:[{type:'pie',radius:['42%','65%'],center:['50%','50%'],label:{show:false},itemStyle:{borderRadius:4,borderColor:BG,borderWidth:2},
                data:cles.map(k=>({name:k,value:a.statuts[k],itemStyle:{color:STATUT_COLORS[k]||'#94a3b8'}}))}]}))}):note('Aucun atelier sur la période.'),
            CE('div',{style:{display:'flex',flexWrap:'wrap',gap:6,justifyContent:'center',marginTop:6,fontSize:11}},
              cles.map(k=>CE('span',{key:k,style:{display:'inline-flex',alignItems:'center',gap:4}},CE('span',{style:{width:8,height:8,borderRadius:'50%',background:STATUT_COLORS[k]||'#94a3b8'}}),k+' : ',CE('b',null,a.statuts[k]))))),
          b.parMois.length>1&&carte('Ateliers par mois — période complète, à venir compris',
            CE(EChart,{height:190,option:memoOpt('mois',b.parMois,()=>({backgroundColor:'transparent',grid:{top:8,right:4,bottom:36,left:0,containLabel:true},tooltip:{trigger:'axis',axisPointer:{type:'none'},...tt},
              legend:{data:['Réalisés','Planifiés','Annulés'],textStyle:{color:'#94a3b8',fontSize:9},bottom:0,icon:'roundRect',itemWidth:8,itemHeight:6},
              xAxis:{data:b.parMois.map(m=>MOIS_LONGS[parseInt(m.mois.slice(5),10)-1]),...axe},yAxis:{...grille,minInterval:1},
              series:[['Réalisés','Réalisé'],['Planifiés','Planifié'],['Annulés','Annulé']].map(([nom,st])=>({name:nom,type:'bar',barMaxWidth:18,data:b.parMois.map(m=>m.statuts[st]||0),itemStyle:{color:STATUT_COLORS[st],borderRadius:[3,3,0,0]}}))}))})),
          b.parTheme.length>0&&carte('Thématiques — ateliers réalisés',barresH('themes',b.parTheme.slice(0,10).map(x=>({nom:x.theme,n:x.ateliers})),l=>l.n,'#6366f1')),
          b.parOrienteur.length>0&&carte('Organismes orienteurs — ateliers réalisés',barresH('orienteurs',b.parOrienteur.slice(0,8).map(x=>({nom:x.orienteur,n:x.ateliers})),l=>l.n,'#f97316')),
          b.parCommune.length>0&&carte('Participations par commune',barresH('communes',b.parCommune.slice(0,8).map(x=>({nom:x.commune,n:x.presentsSaisis?x.presents:null})),l=>l.n,'#7c3aed'),
            b.parCommune.some(x=>!x.presentsSaisis)&&note('Communes sans présents saisis : pas de barre.'))),
        // Par conseiller (Admin) : animé ou co-animé, lignes non additionnables.
        !moi&&!conum&&b.parConseiller.length>0&&CE('div',{style:{marginBottom:12}},carte('Par conseiller',
          CE('div',{style:{overflowX:'auto'}},CE('table',{style:{width:'100%',borderCollapse:'collapse',fontSize:12}},
            CE('thead',null,CE('tr',{style:{background:BG2}},['Conseiller','Programmés','Réalisés','Annulés','Participations','Réalisation'].map(h=>CE('th',{key:h,style:{padding:'6px 8px',textAlign:'left',color:TXT2,fontSize:10,whiteSpace:'nowrap'}},h)))),
            CE('tbody',null,b.parConseiller.map((c,i)=>CE('tr',{key:c.conseiller,style:{background:i%2?BG2:BG}},
              CE('td',{style:{padding:'6px 8px',fontWeight:600}},c.conseiller),CE('td',{style:{padding:'6px 8px'}},c.programmes),
              CE('td',{style:{padding:'6px 8px',color:'#16a34a',fontWeight:600}},c.realises),CE('td',{style:{padding:'6px 8px',color:'#dc2626'}},c.annules),
              CE('td',{style:{padding:'6px 8px'}},part(c)),CE('td',{style:{padding:'6px 8px'}},c.tauxRealisation===null?'—':c.tauxRealisation+' %')))))),
          note('Un atelier co-animé compte pour chacun de ses animateurs : les lignes ne s\'additionnent pas.'))),
        // Fiches bilan
        carte('Fiches bilan',
          note(`${f.remplies} fiche${f.remplies>1?'s':''} remplie${f.remplies>1?'s':''} sur ${a.realises} atelier${a.realises>1?'s':''} réalisé${a.realises>1?'s':''}${a.realises>f.remplies?` (${a.realises-f.remplies} sans fiche)`:''}. Pourcentages sur les fiches remplies ; plusieurs réponses possibles pour les difficultés et les supports.`),
          f.remplies>0&&CE('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(min(100%,250px),1fr))',gap:12}},
            Object.keys(BILAN_CHOIX).map(k=>CE('div',{key:k},CE('div',{style:{fontSize:12,fontWeight:700,marginBottom:4}},BILAN_LIBELLES[k]||k),
              CE(RepartitionBilan,{compte:f[k],ordre:BILAN_CHOIX[k],total:f.remplies,couleur:'#65a30d'}),
              k==='difficultes'&&f.autres.length>0&&note('« Autre » : '+f.autres.join(' ; ')))))),
        CE('div',{style:{height:12}}),
        // Avis des stagiaires — base : tous les avis, non-réponses affichées (AG-032).
        // Hauteur gardée pendant la relecture : la page ne se replie pas.
        CE('div',{ref:avisRef,style:{minHeight:!av&&hAvis.current?hAvis.current:undefined}},carte('Avis des stagiaires',
          !av?note('Chargement des avis…'):av.erreur?note('Avis non chargés : '+av.erreur,true)
          :CE(React.Fragment,null,
            note(`${v.n} avis sur ${v.ateliers} atelier${v.ateliers>1?'s':''} · attentes ${v.attentes===null?'—':virgule(v.attentes)+'/5'} · clarté ${v.clarte===null?'—':virgule(v.clarte)+'/5'}`),
            v.n>0&&CE('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(min(100%,250px),1fr))',gap:12}},
              AVIS_QUESTIONS.filter(([k])=>v[k]&&typeof v[k]==='object').map(([k,lib,ordre])=>{const sr=(v.sansReponse||{})[k]||0;
                return CE('div',{key:k},CE('div',{style:{fontSize:12,fontWeight:700,marginBottom:4}},lib),
                  CE(RepartitionBilan,{compte:sr?{...v[k],'Sans réponse':sr}:v[k],ordre,total:v.n,couleur:'#f97316'}),
                  k==='sujet'&&note('Plusieurs choix possibles par avis : le total peut dépasser 100 %.'));})),
            v.n>0&&(remarques||[]).length>0&&CE('div',{style:{marginTop:10}},CE('div',{style:{fontSize:12,fontWeight:700}},'Remarques (anonymes)'),
              CE('ul',{style:{fontSize:12,fontStyle:'italic',paddingLeft:18,margin:'6px 0'}},remarques.map((r,i)=>CE('li',{key:i},'« '+r+' »'))))))),
        // Par thématique : avis inconnus = « — », jamais 0 (AG-032, BT-05).
        b.parTheme.length>0&&CE('div',{style:{marginTop:12}},carte('Par thématique',
          CE('div',{style:{overflowX:'auto'}},CE('table',{style:{width:'100%',borderCollapse:'collapse',fontSize:12}},
            CE('thead',null,CE('tr',{style:{background:BG2}},['Thématique','Ateliers','Participations','Avis','Attentes'].map(h=>CE('th',{key:h,style:{padding:'6px 8px',textAlign:'left',color:TXT2,fontSize:10}},h)))),
            CE('tbody',null,b.parTheme.map((x,i)=>CE('tr',{key:x.theme,style:{background:i%2?BG2:BG}},
              CE('td',{style:{padding:'6px 8px'}},x.theme),CE('td',{style:{padding:'6px 8px'}},x.ateliers),CE('td',{style:{padding:'6px 8px'}},x.presents),
              CE('td',{style:{padding:'6px 8px'}},!av||av.erreur?'—':x.avis),CE('td',{style:{padding:'6px 8px'}},!av||av.erreur||x.attentes===null?'—':virgule(x.attentes)+'/5'))))))))
      ))));
}

// ── Avis par atelier (demande du 04/10/2026) ──────────────────────────────
// Récapitulatif des avis des stagiaires atelier par atelier, à tout moment
// (le bilan trimestriel, lui, porte sur un trimestre clos). Action de
// lecture avisParAtelier, appelée à l'ouverture de l'onglet et au changement
// de période, jamais au démarrage.
// Admin seulement (04/10/2026) : les avis d'un atelier un par un, chacun
// supprimable (remarque qui cite une personne, faux avis). Journalisé côté
// API avec le seul numéro de l'avis.
function DetailAvisAdmin({atelierId,onSupprime}){
  const[liste,setListe]=React.useState(null);
  const[envoi,setEnvoi]=React.useState(null);
  async function charger(){
    try{const r=await apiFetch('avisAtelier',{_id:atelierId});setListe(r&&r.ok?r.avis:{erreur:(r&&r.error)||'Erreur'});}
    catch(e){setListe({erreur:e.message||'Erreur réseau'});}
  }
  React.useEffect(()=>{charger();},[atelierId]);
  async function supprimer(a){
    if(!confirm(`Supprimer définitivement cet avis${a.remarque?` (« ${trunc(a.remarque,60)} »)`:''} ?`))return;
    setEnvoi(a.id);
    try{
      const r=await apiFetch('supprimerAvis',{_id:String(a.id)});
      if(!r||!r.ok)throw new Error((r&&r.error)||'Erreur');
      showToast('✅ Avis supprimé');await charger();onSupprime&&onSupprime();
    }catch(e){showToast('❌ '+(e.message||'Erreur réseau'),false);}
    finally{setEnvoi(null);}
  }
  if(!liste)return CE('div',{style:{color:'#64748b'}},'Chargement des avis…');
  if(liste.erreur)return CE('div',{style:{color:'#b91c1c'}},'❌ '+liste.erreur);
  if(!liste.length)return CE('div',{style:{color:'#64748b'}},'Aucun avis.');
  const champ=(l,v)=>v===null||v===undefined||v===''?null:`${l} : ${v}`;
  return CE('div',{style:{display:'grid',gap:6}},liste.map((a,i)=>CE('div',{key:a.id,style:{display:'flex',gap:8,alignItems:'flex-start',background:'#fff',border:'1px solid #e2e8f0',borderRadius:8,padding:'6px 8px'}},
    CE('div',{style:{flex:1,fontStyle:'normal',color:'#334155'}},
      CE('div',{style:{fontSize:11,color:'#94a3b8'}},`Avis ${i+1} · ${fmtDate(a.cree_le)} · ${a.source==='papier'?'papier':'QR code'}`),
      CE('div',null,[champ('Attentes',a.attentes&&a.attentes+'/5'),champ('Clarté',a.clarte&&a.clarte+'/5'),champ('Rythme',a.rythme),champ('À l\'aise',a.aise),champ('Refaire seul',a.autonomie),champ('Sujets',(Array.isArray(a.sujet)?a.sujet:(a.sujet?[a.sujet]:[])).map(s=>s==='Autre'&&a.sujet_autre?'Autre — '+a.sujet_autre:s).join(', '))].filter(Boolean).join(' · ')||'—'),
      a.remarque&&CE('div',{style:{fontStyle:'italic',color:'#475569'}},'« '+a.remarque+' »')),
    CE('button',{type:'button',className:'btn btn-danger btn-sm',disabled:envoi===a.id,onClick:e=>{e.stopPropagation();supprimer(a);}},envoi===a.id?'…':'🗑️ Supprimer'))));
}

// Vue en graphes (AG-063, 19/11/2026, demande de l'utilisateur) : mêmes avis que
// le tableau (resumeAvisAteliers), une forme par question : radar « profil »,
// colonnes pour les étoiles, donuts pour les réponses uniques, barres pour les
// sujets (plusieurs choix par avis : un camembert serait faux).
// Par atelier (extension d'AG-063) : « Tous les ateliers » ou un seul ; atelier masqué non choisissable.
// Impression (19/11/2026) : les mêmes options et les mêmes textes servent l'écran et le PDF.
const AVIS_G_GRIS='#94a3b8';
const AVIS_G_COUL={rythme:{'Trop lent':'#3b82f6','Adapté':'#22c55e','Trop rapide':'#f97316'},
  aise:{'Non':'#ef4444','Un peu':'#eab308','Oui':'#22c55e'},autonomie:{'Oui':'#22c55e','Avec de l\'aide':'#eab308','Non':'#ef4444'}};
const AVIS_G_ETOILES=['#ef4444','#f97316','#eab308','#84cc16','#22c55e'];
// Libellés courts autour du radar : « Refaire seul(e) » débordait à 390 px.
const AVIS_G_COURT={attentes:'Attentes',clarte:'Clarté',rythme:'Rythme',aise:'À l\'aise',autonomie:'Refaire seul'};
const libAvisQ=q=>{const t=AVIS_QUESTIONS.find(x=>x[0]===q);return t?t[1].replace(' (étoiles)',''):q;};
// Textes communs à l'écran et à l'impression. libSel : libellé de l'atelier choisi, '' pour la période.
function textesGraphesAvis(r,libSel,du,au){
  const virg=v=>String(v).replace('.',',');
  return{
    entete:libSel?`${r.n} avis — ${libSel}. Pourcentages sur l'ensemble des avis de l'atelier, « Sans réponse » à part.`
      :`${r.n} avis sur ${r.ateliers} atelier${r.ateliers>1?'s':''}, du ${fmtDate(du)} au ${fmtDate(au)}. Pourcentages sur l'ensemble des avis, « Sans réponse » à part.`,
    masques:!libSel&&r.masques.avis>0?`${r.masques.avis} avis de ${r.masques.ateliers} atelier${r.masques.ateliers>1?'s':''} à moins de 3 avis ne sont pas comptés, pour que personne ne soit reconnu.`:'',
    titre:q=>{const m=r.questions[q]&&r.questions[q].moyenne;return libAvisQ(q)+(m===null||m===undefined?'':' — moyenne '+virg(m)+'/5');},
    // Un axe sans répondant : pas de polygone (ECharts tracerait l'absence au centre, comme un 0 : Codex, AG-063).
    radarTrace:r.radar.every(x=>x.pct!==null),
    radarNonTrace:'Profil non tracé : au moins une question n\'a reçu aucune réponse sur la période.',
    radarLignes:r.radar.map(x=>({q:x.q,lib:AVIS_G_COURT[x.q],txt:(x.pct===null?'non calculable (aucune réponse)':`${x.fav}/${x.rep} favorables (${x.pct} %)`)+(x.sans?` · ${x.sans} sans réponse`:'')})),
    noteRadar:'Part des réponses favorables (4 ou 5 étoiles, rythme adapté, plus à l\'aise « Oui », refaire seul « Oui »), sur les seuls avis qui ont répondu : la base diffère de celle des donuts.',
    noteSujet:'Plusieurs choix possibles par avis : le total peut dépasser 100 %.'};
}
// Options ECharts des sept graphes. impression : sans infobulle, texte plus foncé, bordures blanches.
function optionsGraphesAvis(r,impression){
  const TXT=impression?'#334155':AVIS_G_GRIS,GRIS=AVIS_G_GRIS;
  const pc=c=>r.n?Math.round(c/r.n*100)+' %':'—';
  const axe={axisLine:{show:false},axisTick:{show:false},axisLabel:{color:TXT,fontSize:10}};
  const tt=impression?{show:false}:{trigger:'item',...EC_TT};
  const colonnes=q=>{const c=r.questions[q].compte,s=r.questions[q].sans;
    const cats=['1','2','3','4','5'].map(k=>k+' ★').concat(s?['Sans rép.']:[]);
    const vals=['1','2','3','4','5'].map((k,i)=>({value:c[k],itemStyle:{color:AVIS_G_ETOILES[i],borderRadius:[4,4,0,0]}})).concat(s?[{value:s,itemStyle:{color:GRIS,borderRadius:[4,4,0,0]}}]:[]);
    return{backgroundColor:'transparent',grid:{top:22,right:4,bottom:4,left:0,containLabel:true},tooltip:{...tt,formatter:p=>`${htmlEsc(p.name)} : ${p.value} avis (${pc(p.value)})`},
      xAxis:{type:'category',data:cats,...axe,axisLabel:{...axe.axisLabel,interval:0}},yAxis:{type:'value',minInterval:1,splitLine:{lineStyle:{color:'rgba(148,163,184,.25)',type:'dashed'}},axisLabel:{color:TXT,fontSize:9}},
      series:[{type:'bar',barMaxWidth:34,data:vals,label:{show:true,position:'top',color:TXT,fontSize:9,formatter:p=>p.value?p.value+' · '+pc(p.value):''}}]};};
  const sujets=()=>{const c=r.questions.sujet.compte,s=r.questions.sujet.sans;
    const l=AVIS_GRAPHES_CHOIX.sujet.map(k=>({k,v:c[k],col:'#6366f1'})).concat(s?[{k:'Sans sujet',v:s,col:GRIS}]:[]).reverse();
    return{backgroundColor:'transparent',grid:{top:4,right:56,bottom:4,left:0,containLabel:true},tooltip:{...tt,formatter:p=>`${htmlEsc(p.name)} : ${p.value} avis (${pc(p.value)})`},
      xAxis:{type:'value',show:false},yAxis:{type:'category',data:l.map(x=>x.k),...axe},
      series:[{type:'bar',barMaxWidth:16,data:l.map(x=>({value:x.v,itemStyle:{color:x.col,borderRadius:[0,4,4,0]}})),label:{show:true,position:'right',color:TXT,fontSize:9,formatter:p=>p.value+' · '+pc(p.value)}}]};};
  // Donut : même dessin que DonutChart (Bilans), construit ici pour servir aussi l'impression.
  const donut=q=>{const c=r.questions[q].compte,s=r.questions[q].sans;
    const data=AVIS_GRAPHES_CHOIX[q].filter(k=>c[k]>0).map(k=>({name:k,value:c[k],itemStyle:{color:AVIS_G_COUL[q][k]}})).concat(s?[{name:'Sans réponse',value:s,itemStyle:{color:GRIS}}]:[]);
    return{backgroundColor:'transparent',tooltip:{...tt,formatter:p=>`${htmlEsc(p.name)} : ${p.value} avis (${pc(p.value)})`},
      legend:{orient:'horizontal',bottom:0,textStyle:{color:TXT,fontSize:11},icon:'circle',itemWidth:8,itemHeight:8,formatter:name=>{const d=data.find(x=>x.name===name);return d?name+' · '+pc(d.value):name;}},
      series:[{type:'pie',radius:['38%','65%'],center:['50%','44%'],itemStyle:{borderRadius:5,borderColor:impression?'#fff':'#1a1d27',borderWidth:3},
        label:{show:true,position:'inside',color:'#fff',fontSize:10,fontWeight:'bold',formatter:p=>p.percent>6?pc(p.value):''},data,emphasis:{scale:!impression,scaleSize:5}}]};};
  const radar={backgroundColor:'transparent',
    tooltip:{...tt,formatter:()=>r.radar.map(x=>`${htmlEsc(libAvisQ(x.q))} : ${x.pct===null?'aucune réponse':x.pct+' % ('+x.fav+'/'+x.rep+')'}`).join('<br/>')},
    radar:{indicator:r.radar.map(x=>({name:AVIS_G_COURT[x.q]+'\n'+(x.pct===null?'—':x.pct+' %'),max:100})),radius:'56%',center:['50%','54%'],
      axisName:{color:TXT,fontSize:10},splitLine:{lineStyle:{color:'rgba(148,163,184,.35)'}},splitArea:{show:false},axisLine:{lineStyle:{color:'rgba(148,163,184,.35)'}}},
    series:[{type:'radar',symbolSize:5,data:[{value:r.radar.map(x=>x.pct),name:'Réponses favorables',areaStyle:{color:'rgba(13,148,136,.25)'},lineStyle:{color:'#0d9488',width:2},itemStyle:{color:'#0d9488'}}]}]};
  return{radar,attentes:colonnes('attentes'),clarte:colonnes('clarte'),rythme:donut('rythme'),aise:donut('aise'),autonomie:donut('autonomie'),sujet:sujets()};
}
// Impression / PDF des graphes affichés : SVG rendu par ECharts dans la page (vectoriel, sans réseau).
function imprimerGraphesAvis(r,libSel,du,au){
  if(!r||r.erreur||!r.n||!window.echarts){showToast('Aucun graphe à imprimer',false);return;}
  const w=window.open('','_blank');if(!w){showToast('Autorisez les fenêtres pour ce site',false);return;}
  const e=htmlEsc,t=textesGraphesAvis(r,libSel,du,au),o=optionsGraphesAvis(r,true);
  const svg=(opt,h)=>{const c=window.echarts.init(null,null,{renderer:'svg',ssr:true,width:340,height:h});c.setOption({...opt,animation:false});const s=c.renderToSVGString();c.dispose();return s;};
  const carte=(titre,corps,note)=>`<div class="carte"><h3>${e(titre)}</h3>${corps}${note?`<div class="note">${e(note)}</div>`:''}</div>`;
  const radar=(t.radarTrace?svg(o.radar,260):`<div class="alerte">${e(t.radarNonTrace)}</div>`)+`<div class="lignes">${t.radarLignes.map(l=>`<div><b>${e(l.lib)} :</b> ${e(l.txt)}</div>`).join('')}</div>`;
  const corps=carte('Profil des avis',radar,t.noteRadar)+carte(t.titre('attentes'),svg(o.attentes,210))+carte(t.titre('clarte'),svg(o.clarte,210))
    +carte(libAvisQ('rythme'),svg(o.rythme,220))+carte(libAvisQ('aise'),svg(o.aise,220))+carte(libAvisQ('autonomie'),svg(o.autonomie,220))
    +carte(libAvisQ('sujet'),svg(o.sujet,Math.max(170,(AVIS_GRAPHES_CHOIX.sujet.length+1)*26)),t.noteSujet);
  w.document.write(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><title>Avis des stagiaires — graphes</title><style>body{font-family:Arial,sans-serif;margin:20px;color:#0f172a}h1{font-size:18px;color:#0f766e;margin:0 0 6px}.sous{font-size:12px;color:#475569;margin-bottom:10px}.grille{display:grid;grid-template-columns:1fr 1fr;gap:10px}.carte{border:1px solid #e2e8f0;border-radius:8px;padding:8px;break-inside:avoid;page-break-inside:avoid}h3{font-size:13px;margin:0 0 4px}svg{max-width:100%;height:auto;display:block;margin:0 auto}.note,.lignes{font-size:10.5px;color:#475569;margin-top:4px}.alerte{font-size:12px;color:#b45309;margin:6px 0}@page{margin:12mm}</style></head><body><h1>Avis des stagiaires — graphes</h1><div class="sous">${e(t.entete)}${t.masques?'<br>'+e(t.masques):''}</div><div class="grille">${corps}</div><p class="note">Avis anonymes. Édité le ${fmtDate(todayLocal())}.</p><script>window.print();<\/script></body></html>`);
  w.document.close();
}
function GraphesAvis({ateliers,du,au,choix,sel,setSel}){
  const ligneSel=sel?(ateliers||[]).find(a=>a.atelier_id===sel&&!a.masque):null;   // période changée : retour à « Tous »
  const r=React.useMemo(()=>resumeAvisAteliers(ligneSel?[ligneSel]:ateliers),[ateliers,ligneSel]);
  const libSel=ligneSel?(((choix||[]).find(c=>c.id===ligneSel.atelier_id)||{}).lib||'atelier choisi'):'';
  const selecteur=(choix||[]).length>1&&CE('label',{style:{display:'flex',gap:6,alignItems:'center',flexWrap:'wrap',fontSize:13,marginBottom:8}},'Atelier :',
    CE('select',{value:ligneSel?sel:'',onChange:e=>setSel(e.target.value),style:{padding:'6px 8px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:13,maxWidth:'100%',flex:'1 1 220px',minWidth:0}},
      CE('option',{value:''},'Tous les ateliers de la période'),
      choix.map(c=>CE('option',{key:c.id,value:c.id,disabled:c.masque},c.lib+(c.masque?' (moins de 3 avis)':' — '+c.n+' avis')))));
  const opts=React.useMemo(()=>r&&!r.erreur&&r.n?optionsGraphesAvis(r,false):null,[r]);
  if(r.erreur)return CE('div',null,selecteur,CE('div',{style:{padding:16,color:'#b45309'}},'⚠️ Graphes indisponibles : la page et le serveur ne sont pas à la même version. Rechargez la page dans quelques minutes.'));
  const t=textesGraphesAvis(r,libSel,du,au);
  const masques=t.masques&&CE('div',{style:{fontSize:12,color:'#64748b',marginTop:4}},t.masques);
  if(!r.n)return CE('div',null,selecteur,CE('div',{style:{padding:30,color:'#64748b',textAlign:'center'}},'Aucun avis à représenter sur cette période.',masques));
  const carte=(titre,contenu,note)=>CE('div',{style:{border:'1px solid var(--border,#e2e8f0)',borderRadius:10,padding:10,minWidth:0}},
    CE('div',{style:{fontSize:13,fontWeight:700,marginBottom:4}},titre),contenu,note&&CE('div',{style:{fontSize:11,color:'#64748b',marginTop:4}},note));
  return CE('div',null,selecteur,
    CE('div',{style:{fontSize:12,color:'#64748b',marginBottom:8}},t.entete,masques),
    CE('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,280px),1fr))',gap:10}},
      carte('Profil des avis',CE(React.Fragment,null,t.radarTrace?CE(EChart,{option:opts.radar,height:260})
        :CE('div',{style:{fontSize:12,color:'#b45309',margin:'4px 0 6px'}},t.radarNonTrace),
        // Base de chaque axe visible : favorables / répondants, sans-réponse (Codex, AG-063).
        CE('div',{style:{fontSize:11,color:'#475569',display:'grid',gap:2,marginTop:4}},t.radarLignes.map(l=>CE('div',{key:l.q},CE('b',null,l.lib+' : '),l.txt)))),
        t.noteRadar),
      carte(t.titre('attentes'),CE(EChart,{option:opts.attentes,height:210})),
      carte(t.titre('clarte'),CE(EChart,{option:opts.clarte,height:210})),
      carte(libAvisQ('rythme'),CE(EChart,{option:opts.rythme,height:220})),
      carte(libAvisQ('aise'),CE(EChart,{option:opts.aise,height:220})),
      carte(libAvisQ('autonomie'),CE(EChart,{option:opts.autonomie,height:220})),
      carte(libAvisQ('sujet'),CE(EChart,{option:opts.sujet,height:Math.max(170,(AVIS_GRAPHES_CHOIX.sujet.length+1)*26)}),t.noteSujet)));
}

function VueAvisAteliers({entries,moi}){
  // Suppression d'un avis : page Admin seulement (demande du 04/10/2026).
  const surAdmin=!moi&&window.location.pathname.indexOf('admin.html')>-1;
  const[rev,setRev]=React.useState(0);
  const auj=todayLocal();
  const[du,setDu]=React.useState(addJoursIso(auj,-90));
  const[au,setAu]=React.useState(auj);
  const[res,setRes]=React.useState(null);
  const[ouvert,setOuvert]=React.useState({});
  const[vue,setVue]=React.useState('tableau');   // 'tableau' | 'graphes' (AG-063)
  const[selGraphe,setSelGraphe]=React.useState('');   // atelier choisi dans la vue en graphes, '' = tous
  React.useEffect(()=>{let vivant=true;setRes(null);
    if(!du||!au||du>au){setRes({erreur:'Période invalide'});return;}
    (async()=>{try{
      const r=await apiFetch('avisParAtelier',moi?{du,au,moi:'1'}:{du,au});
      if(vivant)setRes(r&&r.ok?{ateliers:r.ateliers||[]}:{erreur:(r&&r.error)||'Erreur'});
    }catch(e){if(vivant)setRes({erreur:e.message||'Erreur réseau'});}})();
    return()=>{vivant=false;};},[du,au,rev]);
  const parId=Object.fromEntries((entries||[]).map(e=>[e._id,e]));
  const lignes=(res&&res.ateliers||[]).map(a=>({...a,e:parId[a.atelier_id]||{}}))
    .sort((x,y)=>String(normalizeDate(y.e.date)||'').localeCompare(String(normalizeDate(x.e.date)||'')));
  const totalAvis=lignes.reduce((t,l)=>t+l.n,0);
  const note=v=>v===null||v===undefined?'—':String(v).replace('.',',')+'/5';
  const part=(o,n)=>n?`${o}/${n}`:'—';
  // Détail de chaque réponse à choix (06/10/2026), réponse attendue en tête :
  // « 2 adapté · 1 trop lent » plutôt que « 2/4 ».
  const DETAIL={rythme:[['Adapté','adapté'],['Trop lent','trop lent'],['Trop rapide','trop rapide']],
    aise:[['Oui','oui'],['Un peu','un peu'],['Non','non']],
    autonomie:[['Oui','oui'],['Avec de l\'aide','avec aide'],['Non','non']]};
  const detail=(l,q,o,n)=>{const d=l.detail&&l.detail[q];if(!d)return part(o,n);
    const t=DETAIL[q].filter(([v])=>d[v]>0).map(([v,lib])=>d[v]+' '+lib);return t.length?t.join(' · '):'—';};
  const COLS=['Date','Thématique','Commune','Partenaire','Conseiller','Avis','Attentes','Clarté','Rythme','À l\'aise','Refaire seul'];
  const cellules=l=>[fmtDate(l.e.date),l.e.thematique||'—',l.e.commune||'—',l.e.orienteur||'—',l.e.conseiller||'—',l.n+(l.papier?` (dont ${l.papier} papier)`:'')+(l.masque?' — résultats à partir de 3':''),note(l.attentes),note(l.clarte),detail(l,'rythme',l.rythme_ok,l.rythme_n),detail(l,'aise',l.aise_oui,l.aise_n),detail(l,'autonomie',l.autonomie_oui,l.autonomie_n)];
  // Export CSV pour Excel (06/10/2026) : « ; » et virgule décimale, BOM pour
  // les accents, une colonne par réponse possible.
  function exporterCsv(){
    const nb=v=>v===null||v===undefined?'':String(v).replace('.',',');
    const tete=['Date','Thématique','Commune','Partenaire','Conseiller','Avis','Dont papier','Attentes (/5)','Clarté (/5)']
      .concat(...Object.keys(DETAIL).map(q=>DETAIL[q].map(([v])=>({rythme:'Rythme',aise:'À l\'aise',autonomie:'Refaire seul'})[q]+' : '+v)),['Remarques']);
    const ligne=l=>[fmtDate(l.e.date),l.e.thematique||'',l.e.commune||'',l.e.orienteur||'',l.e.conseiller||'',l.n,l.papier||0,nb(l.attentes),nb(l.clarte)]
      .concat(...Object.keys(DETAIL).map(q=>DETAIL[q].map(([v])=>(l.detail&&l.detail[q]&&l.detail[q][v])||0)),[l.remarques.join(' | ')]);
    // Une remarque anonyme qui commence par = + - @ serait lue comme une formule
    // par le tableur : apostrophe devant (audit Codex du 06/10/2026, n° 11).
    const champCsv=c=>{let t=String(c);if(/^[=+\-@\t\r]/.test(t))t="'"+t;return /[;"\n\r]/.test(t)?'"'+t.replace(/"/g,'""')+'"':t;};
    const csv='\ufeff'+[tete].concat(lignes.map(ligne)).map(r=>r.map(champCsv).join(';')).join('\r\n');
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
    a.download=`avis-par-atelier_${du}_${au}.csv`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  }
  // Liste des ateliers de la vue en graphes : date, thématique, commune, orienteur (demande du 19/11/2026).
  const choixGraphe=lignes.map(l=>({id:l.atelier_id,n:l.n,masque:!!l.masque,lib:[fmtDate(l.e.date),l.e.thematique,l.e.commune,l.e.orienteur].filter(Boolean).join(' — ')||'Atelier'}));
  function imprimer(){
    // Vue en graphes : imprimer les graphes affichés (période ou atelier choisi), pas le tableau.
    if(vue==='graphes'&&res&&res.ateliers){
      const ligneSel=selGraphe?res.ateliers.find(a=>a.atelier_id===selGraphe&&!a.masque):null;
      const libSel=ligneSel?((choixGraphe.find(c=>c.id===ligneSel.atelier_id)||{}).lib||'atelier choisi'):'';
      imprimerGraphesAvis(resumeAvisAteliers(ligneSel?[ligneSel]:res.ateliers),libSel,du,au);return;
    }
    const w=window.open('','_blank');if(!w){showToast('Autorisez les fenêtres pour ce site',false);return;}
    const e=htmlEsc;
    const corps=lignes.map(l=>`<tr>${cellules(l).map(c=>`<td>${e(String(c))}</td>`).join('')}</tr>`+(l.remarques.length?`<tr><td></td><td colspan="${COLS.length-1}" class="rem">${l.remarques.map(r=>'« '+e(r)+' »').join('<br>')}</td></tr>`:'')).join('');
    w.document.write(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><title>Avis des stagiaires par atelier</title><style>body{font-family:Arial,sans-serif;margin:24px;color:#0f172a}h1{font-size:18px;color:#0f766e}table{width:100%;border-collapse:collapse;font-size:11px}th,td{border-bottom:1px solid #e2e8f0;padding:4px 5px;text-align:left;vertical-align:top}th{background:#f8fafc}.rem{font-style:italic;color:#475569}</style></head><body><h1>Avis des stagiaires par atelier</h1><p style="font-size:12px;color:#64748b">Ateliers du ${fmtDate(du)} au ${fmtDate(au)} — ${lignes.length} atelier(s), ${totalAvis} avis. Avis anonymes. Édité le ${fmtDate(auj)}.</p><table><thead><tr>${COLS.map(c=>`<th>${e(c)}</th>`).join('')}</tr></thead><tbody>${corps}</tbody></table><script>window.print();<\/script></body></html>`);
    w.document.close();
  }
  const champ={padding:'6px 8px',border:'1.5px solid #e2e8f0',borderRadius:6,fontSize:13};
  const td={padding:'6px 8px',borderBottom:'1px solid #e2e8f0',fontSize:12,verticalAlign:'top',whiteSpace:'nowrap'};
  return CE('div',{className:'card'},
    CE('div',{style:{display:'flex',gap:8,flexWrap:'wrap',alignItems:'center',marginBottom:12}},
      CE('label',{style:{fontSize:13}},'Du ',CE('input',{type:'date',value:du,onChange:e=>setDu(e.target.value),style:champ})),
      CE('label',{style:{fontSize:13}},'Au ',CE('input',{type:'date',value:au,onChange:e=>setAu(e.target.value),style:champ})),
      CE('button',{type:'button',className:'btn btn-primary btn-sm',disabled:!lignes.length,onClick:imprimer},'🖨️ Imprimer / PDF'),
      CE('button',{type:'button',className:'btn btn-secondary btn-sm',disabled:!lignes.length,onClick:exporterCsv},'⬇️ Export CSV'),
      CE('button',{type:'button',className:'btn btn-secondary btn-sm',disabled:!lignes.length,'aria-pressed':vue==='graphes',onClick:()=>setVue(v=>v==='graphes'?'tableau':'graphes')},vue==='graphes'?'📋 Tableau':'📊 Graphes')),
    !res?CE('div',{style:{padding:30,color:'#64748b',textAlign:'center'}},'Chargement des avis…')
    :res.erreur?CE('div',{style:{color:'#b91c1c',padding:16}},'❌ '+res.erreur)
    :!lignes.length?CE('div',{style:{padding:30,color:'#64748b',textAlign:'center'}},'Aucun avis pour les ateliers de cette période.')
    :vue==='graphes'?CE(GraphesAvis,{ateliers:res.ateliers,du,au,choix:choixGraphe,sel:selGraphe,setSel:setSelGraphe})
    :CE(React.Fragment,null,
      CE('div',{style:{fontSize:12,color:'#64748b',marginBottom:8}},`${lignes.length} atelier${lignes.length>1?'s':''} avec des avis, ${totalAvis} avis en tout. `+(surAdmin?'Cliquez sur une ligne pour voir ses avis un par un et en supprimer un.':'Cliquez sur une ligne pour lire ses remarques.')),
      CE('div',{style:{overflowX:'auto'}},
        CE('table',{style:{width:'100%',borderCollapse:'collapse'}},
          CE('thead',null,CE('tr',null,COLS.map(c=>CE('th',{key:c,style:{...td,background:'#f8fafc',textAlign:'left',fontWeight:700}},c)))),
          CE('tbody',null,lignes.map(l=>CE(React.Fragment,{key:l.atelier_id},
            CE('tr',{onClick:()=>setOuvert(o=>({...o,[l.atelier_id]:!o[l.atelier_id]})),style:{cursor:surAdmin||l.remarques.length?'pointer':'default'}},
              cellules(l).map((c,i)=>CE('td',{key:i,style:td},i===0&&(surAdmin||l.remarques.length)?(ouvert[l.atelier_id]?'▾ ':'▸ ')+c:c))),
            ouvert[l.atelier_id]&&(surAdmin||l.remarques.length>0)&&CE('tr',null,CE('td',{colSpan:COLS.length,style:{...td,whiteSpace:'normal',fontStyle:'italic',color:'#475569',background:'#f8fafc'}},
              surAdmin?CE(DetailAvisAdmin,{atelierId:l.atelier_id,onSupprime:()=>setRev(n=>n+1)}):l.remarques.map((r,i)=>CE('div',{key:i},'« '+r+' »')))))))))));
}

// ── Mes bilans (page conseillers, 04/10/2026) ───────────────────────────
// Décision de l'utilisateur : les conseillers n'ont pas accès aux stats
// générales ; bilan mensuel, avis par atelier et bilan trimestriel sortent
// de Stats et ne portent que sur les ateliers que la personne connectée
// anime ou co-anime. Les avis sont filtrés par l'API (moi=1) ; les ateliers,
// eux, arrivent déjà tous par getAll : ici le filtre est d'affichage.
function VueMesBilans({entries,anneesChargees}){
  const moi=window.authToken.getMoi();
  const[tab,setTab]=React.useState('avis');
  const miens=React.useMemo(()=>(entries||[]).filter(e=>moi&&(e.conseiller===moi||e.co_animateur===moi)),[entries,moi]);
  // Bilan mensuel et trimestriel réunis en « Bilans » (AG-037, 28/10/2026).
  const TABS=[
    {id:'avis',      ico:'💬', label:'Avis par atelier'},
    {id:'bilans',    ico:'📈', label:'Bilans'},
  ];
  return CE('div',null,
    CE('div',{style:{fontSize:13,color:'#64748b',marginBottom:8}},`Ateliers que vous animez ou co-animez — ${moi||'?'}`),
    CE('div',{style:{display:'flex',boxShadow:'inset 0 -2px 0 #e5e7eb',marginBottom:16,gap:4,overflowX:'auto',overflowY:'hidden'}},
      TABS.map(t=>CE('button',{key:t.id,onClick:()=>setTab(t.id),style:{padding:'8px 18px',border:'none',background:'none',cursor:'pointer',fontSize:13,fontWeight:tab===t.id?700:400,fontFamily:'inherit',
        color:tab===t.id?'var(--accent,#0ea5e9)':'#6b7280',borderBottom:tab===t.id?'3px solid var(--accent,#0ea5e9)':'3px solid transparent',whiteSpace:'nowrap'}},t.ico+' '+t.label))),
    !moi?CE('div',{className:'card',style:{color:'#b91c1c'}},'Reconnectez-vous pour afficher vos bilans.')
    :CE(React.Fragment,null,
      tab==='avis'&&CE(VueAvisAteliers,{entries:miens,moi:true}),
      tab==='bilans'&&CE(VueBilans,{entries:miens,moi:true,anneesChargees})));
}

// ── VueDashboardTabs — Dashboard unifié (4 onglets) ──────────
function VueDashboardTabs({entries, conseillers, sansBilans, anneesChargees}){
  const[tab,setTab]=React.useState('dashboard');
  const TABS=[
    {id:'dashboard', ico:'🚀', label:'Synthèse'},
    {id:'graphiques', ico:'📊', label:'Analyse'},
    {id:'bilans',     ico:'📈', label:'Bilans'},   // mensuel et trimestriel réunis (AG-037)
    {id:'avis',       ico:'💬', label:'Avis par atelier'},
    {id:'collegues',  ico:'👥', label:'Collègues'},   // prototype du bac à sable : suivi des collègues
  ].filter(t=>!sansBilans||t.id==='dashboard'||t.id==='graphiques'||t.id==='collegues');
  // Plein écran (demande du 25/10/2026) : pour projeter le Dashboard sur une
  // télé ou un écran de réunion, sans barre d'adresse ni menus. Bouton absent
  // là où le navigateur ne le permet pas (iPhone). Échap pour sortir.
  const zoneRef=React.useRef(null);
  const[plein,setPlein]=React.useState(false);
  // Taille du texte sur la télé (A− / A+, 25/10/2026) : zoom de 100 à 300 %,
  // retenu sur l'appareil ; 150 % au premier passage sur un grand écran.
  const[zoom,setZoom]=React.useState(1);
  const lireZoom=()=>{try{const v=parseFloat(localStorage.getItem(lsKey('plein_zoom')));return v>=1&&v<=3?v:null;}catch(_){return null;}};
  const changerZoom=d=>setZoom(z=>{const n=Math.min(3,Math.max(1,Math.round((z+d)*100)/100));try{localStorage.setItem(lsKey('plein_zoom'),String(n));}catch(_){}return n;});
  React.useEffect(()=>{
    const f=()=>{
      const p=!!zoneRef.current&&document.fullscreenElement===zoneRef.current;
      setPlein(p);
      setZoom(p?(lireZoom()||(window.screen&&screen.width>=1200?1.5:1)):1);
    };
    document.addEventListener('fullscreenchange',f);
    return()=>{document.removeEventListener('fullscreenchange',f);window.__zoomGraphiques=1;};
  },[]);
  window.__zoomGraphiques=plein?zoom:1;
  const pleinPossible=!!document.fullscreenEnabled;
  const basculerPlein=()=>{
    if(document.fullscreenElement){document.exitFullscreen().catch(()=>{});return;}
    if(zoneRef.current&&zoneRef.current.requestFullscreen)zoneRef.current.requestFullscreen().catch(()=>{});
  };
  const btnPlein={flexShrink:0,padding:'5px 10px',marginBottom:4,borderRadius:6,border:'1px solid #e2e8f0',background:'var(--surface,#fff)',color:'#475569',fontSize:12,fontWeight:600,cursor:'pointer',whiteSpace:'nowrap'};
  return CE('div',{ref:zoneRef,style:plein?{background:'var(--bg,#f0f4f8)',overflowY:'auto',padding:16}:null},
   CE('div',{style:plein&&zoom!==1?{zoom}:null},
    CE('div',{style:{display:'flex',alignItems:'center',gap:8,marginBottom:16,boxShadow:'inset 0 -2px 0 #e5e7eb'}},
    CE('div',{style:{display:'flex',flex:1,minWidth:0,gap:4,overflowX:'auto',overflowY:'hidden'}},
      TABS.map(t=>CE('button',{
        key:t.id,
        onClick:()=>setTab(t.id),
        style:{
          padding:'8px 18px',border:'none',background:'none',cursor:'pointer',
          fontSize:13,fontWeight:tab===t.id?700:400,fontFamily:'inherit',
          color:tab===t.id?'var(--accent,#0ea5e9)':'#6b7280',
          borderBottom:tab===t.id?'3px solid var(--accent,#0ea5e9)':'3px solid transparent',
          whiteSpace:'nowrap',transition:'all .15s'
        }
      }, t.ico+' '+t.label))
    ),
    plein&&CE('button',{onClick:()=>changerZoom(-.25),disabled:zoom<=1,title:'Texte plus petit','aria-label':'Texte plus petit',className:'no-print',style:{...btnPlein,opacity:zoom<=1?.4:1}},'A−'),
    plein&&CE('span',{className:'no-print',style:{fontSize:12,fontWeight:700,color:'#475569',marginBottom:4,minWidth:38,textAlign:'center'}},Math.round(zoom*100)+' %'),
    plein&&CE('button',{onClick:()=>changerZoom(.25),disabled:zoom>=3,title:'Texte plus grand','aria-label':'Texte plus grand',className:'no-print',style:{...btnPlein,opacity:zoom>=3?.4:1}},'A+'),
    pleinPossible&&CE('button',{onClick:basculerPlein,title:plein?'Quitter le plein écran (Échap)':'Afficher en plein écran, pour une télé ou un écran de réunion',
      className:'no-print',style:btnPlein},
      plein?'✕ Quitter':'📺 Plein écran')
    ),
    // key : un changement de zoom redessine les graphiques à la bonne résolution.
    CE('div',{key:'zoom-'+(plein?zoom:1)},
      tab==='dashboard'  && CE(VueDashboard,{entries}),
      tab==='graphiques' && CE(VueGraphiques,{entries,anneesChargees}),
      tab==='bilans'     && CE(VueBilans,{entries,anneesChargees}),
      tab==='avis'       && CE(VueAvisAteliers,{entries}),
      tab==='collegues'  && CE(VueStatsCollegues,{entries}))
   )
  );
}

// ── Usage des onglets (29/09/2026) ─────────────────────────────────────────
// Compteurs ANONYMES d'ouverture des onglets, pour savoir lesquels servent
// (décision de l'utilisateur : pas de suivi nominatif). Aucun appel pendant
// l'utilisation : un seul envoi groupé quand la page passe en arrière-plan ou
// se ferme (sendBeacon). Le serveur ne garde que jour, site, page, onglet.
(function(){
  let page = null, vues = {};
  window.compterOnglet = function(p, onglet){
    if(!onglet || onglet === 'accueil' || !window.authToken || !window.authToken.get()) return;
    page = p; vues[onglet] = (vues[onglet] || 0) + 1;
  };
  function envoyer(){
    if(!page || !Object.keys(vues).length || !navigator.sendBeacon || !window.requeteServeur) return;
    const params = new URLSearchParams({action:'usageOnglets', site:APP_NS, page, vues:JSON.stringify(vues)});
    const {url, corps} = window.requeteServeur(params);
    try{ if(navigator.sendBeacon(url, new Blob([corps], {type:'application/x-www-form-urlencoded'}))) vues = {}; }catch(_){}
  }
  document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState === 'hidden') envoyer(); });
  window.addEventListener('pagehide', envoyer);
})();

// Tableau de l'Admin (onglet Connexions) : ouvertures par onglet sur les 12
// dernières semaines, par site. Anonyme : aucune colonne « qui ».
function VueUsageOnglets(){
  const[usage,setUsage] = React.useState(null);
  const[erreur,setErreur] = React.useState('');
  React.useEffect(()=>{
    window.apiFetch('getUsageOnglets').then(r=>{ if(r && r.ok) setUsage(r.usage||[]); else setErreur((r&&r.error)||'Lecture impossible'); })
      .catch(e=>setErreur(String(e&&e.message||e)));
  },[]);
  const lignes = React.useMemo(()=>{
    const m = {};
    (usage||[]).forEach(u=>{
      const k = u.page+'|'+u.onglet;
      if(!m[k]) m[k] = {page:u.page, onglet:u.onglet, newgen:0, nextstep:0, total:0};
      m[k][u.site] = (m[k][u.site]||0) + u.vues; m[k].total += u.vues;
    });
    return Object.values(m);
  },[usage]);
  // Tri au clic sur un en-tête (demande de l'utilisateur, 12/11/2026) : un
  // clic trie, un second inverse. Nombres d'abord décroissants, textes A → Z.
  // Égalité : total décroissant, puis onglet. Par défaut : total décroissant.
  const[tri,setTri] = React.useState({col:'total', sens:-1});
  const COLS = [['onglet','Onglet'],['page','Page'],['nextstep','NextStep'],['newgen','NEWGEN'],['total','Total']];
  const val = (l,c)=>c==='onglet'?l.onglet.replace(/_/g,' '):c==='page'?(l.page==='admin'?'Admin':'Index'):(l[c]||0);
  const triees = React.useMemo(()=>lignes.slice().sort((a,b)=>{
    const x = val(a,tri.col), y = val(b,tri.col);
    const d = typeof x==='number' ? x-y : String(x).localeCompare(String(y),'fr');
    return d*tri.sens || b.total-a.total || a.onglet.localeCompare(b.onglet,'fr');
  }),[lignes,tri]);
  const trier = c=>setTri(t=>t.col===c?{col:c, sens:-t.sens}:{col:c, sens:(c==='onglet'||c==='page')?1:-1});
  const cell = {padding:'6px 10px', borderBottom:'1px solid var(--border,#e2e8f0)', fontSize:13};
  const num = Object.assign({}, cell, {textAlign:'right', fontVariantNumeric:'tabular-nums'});
  return CE('div',{className:'card', style:{marginBottom:16}},
    CE('h2',null,'📊 Usage des onglets — 12 dernières semaines'),
    CE('p',{style:{fontSize:12, color:'var(--text2,#718096)', margin:'0 0 10px'}},
      'Nombre d’ouvertures de chaque onglet, sans nom ni heure (compteurs anonymes, depuis le 29/09/2026).'),
    erreur ? CE('p',{style:{color:'#b91c1c', fontSize:13}},erreur)
    : usage===null ? CE('p',{style:{fontSize:13}},'Chargement…')
    : !lignes.length ? CE('p',{style:{fontSize:13}},'Pas encore de données.')
    : CE('div',{style:{overflowX:'auto'}},CE('table',{style:{width:'100%', borderCollapse:'collapse'}},
        CE('thead',null,CE('tr',null,
          COLS.map(([c,t],i)=>CE('th',{key:c, onClick:()=>trier(c), title:'Trier par '+t, 'aria-sort':tri.col===c?(tri.sens>0?'ascending':'descending'):'none',
            style:Object.assign({}, i>1?num:cell, {fontWeight:700, cursor:'pointer', userSelect:'none', whiteSpace:'nowrap'})},
            t+(tri.col===c?(tri.sens>0?' ▲':' ▼'):''))))),
        CE('tbody',null, triees.map(l=>CE('tr',{key:l.page+l.onglet},
          CE('td',{style:cell},l.onglet.replace(/_/g,' ')),
          CE('td',{style:cell},l.page==='admin'?'Admin':'Index'),
          CE('td',{style:num},l.nextstep||'—'),
          CE('td',{style:num},l.newgen||'—'),
          CE('td',{style:Object.assign({}, num, {fontWeight:700})},l.total))))))
  );
}

// ═══════════════════════════════════════════════════════════
// NOUVEAUTÉS — rubrique d'information de l'équipe (01/10/2026)
// Remplace les mails d'annonce. Une entrée par changement qui modifie la
// façon de travailler (nouveau bouton, écran, comportement) — pas les
// correctifs invisibles. Rédigée pour l'équipe, pas en langage de commit.
// `id` croissant, jamais réutilisé : la pastille compte les id plus grands
// que le dernier vu sur cet appareil (nouveautesNonVues, utils.js).
// Id retirés, à ne pas reprendre : 25 et 26 le 04/10/2026 (renvoyaient à
// Stats, que les conseillers n'ont plus ; « Mes bilans » est en 27) ; 24 le
// même jour, fondu avec la 28 (avis des stagiaires par QR code).
// 29 le 04/10/2026 (conflits d'ordinateurs à l'heure près), à la demande
// de l'utilisateur : pas d'annonce.
// `date` : gardée sur chaque annonce mais plus affichée depuis le 13/10/2026
// (demande de l'utilisateur). Ne pas la supprimer : elle date l'annonce si
// on veut un jour la réafficher (ligne retirée : `fmtDate(n.date)` dans
// VueNouveautes, voir git log).
// ═══════════════════════════════════════════════════════════
const NOUVEAUTES=[
  {id:1,date:'2026-10-01',titre:'Votre nom proposé d\'office',texte:'Écran conseillers : à la création d\'un atelier, le champ Conseiller est déjà rempli avec votre nom. Il reste modifiable pour saisir pour un collègue.'},
  {id:2,date:'2026-10-01',titre:'Statut proposé selon la date',texte:'À la saisie, une date passée propose « Réalisé », une date à venir « Planifié ». Vous pouvez toujours choisir un autre statut.'},
  {id:4,date:'2026-10-01',titre:'Dupliquer une séance dans un cycle',texte:'Saisie par cycle : le bouton ⧉ au bout d\'une ligne la recopie juste en dessous, horaire vide. Pratique pour deux groupes le même jour (G1 de 14 h, G2 de 15 h) : il ne reste qu\'à taper l\'horaire.'},
  {id:7,date:'2026-10-02',titre:'Importer ses ateliers depuis Outlook',texte:'Saisie par cycle : « 📥 Importer depuis Outlook (.ics) ». Dans Outlook, mettez un même mot-clé dans le titre de vos ateliers (ex. « Atelier Convergence 2026-2027 »), puis Fichier → Enregistrer le calendrier → Plus d\'options : choisissez la plage de dates et « Tous les détails ». Dans l\'appli, choisissez le fichier et tapez le mot-clé : les rendez-vous correspondants remplissent le tableau (date, horaire, durée), séries comprises si elles ont une date de fin. Un rendez-vous tombant un jour férié est proposé décoché : cochez-le s\'il a vraiment lieu. La thématique arrive en « TBD », à remplacer ; vous complétez orienteur, commune, lieu et public une fois pour tous. Un rendez-vous déjà importé est reconnu et grisé. Le fichier reste sur votre appareil.'},
  {id:8,date:'2026-10-01',titre:'Périodicité dans la saisie par cycle',texte:'Saisie par cycle : le bouton « 🔁 Générer les dates par périodicité » remplit le tableau comme un rendez-vous Outlook — chaque semaine ou toutes les N semaines (un ou plusieurs jours), ou chaque mois (« le 2e mardi »), jusqu\'à un nombre de séances ou une date. Les jours fériés sont sautés. La thématique vaut « TBD » par défaut, à remplacer quand elle est connue. Chaque ligne reste modifiable ensuite.'},
  {id:9,date:'2026-09-25',titre:'Un atelier supprimé n\'est pas perdu',texte:'Tout atelier supprimé reste récupérable pendant 30 jours dans la « 🗑️ Corbeille », tel qu\'il était avant la suppression. Vous y retrouvez les ateliers que vous animiez ou co-animiez ; pour un autre, contactez l\'administrateur.'},
  {id:10,date:'2026-09-26',titre:'Modifier un atelier depuis le volet latéral',texte:'Historique, Calendrier et Agenda : cliquer sur un atelier ouvre un volet où l\'on modifie directement la date, l\'horaire, le public, la Classe mobile, le nombre d\'ordinateurs et les dates de prélèvement et de retour, sans repasser par le formulaire. Une alerte s\'affiche si le matériel est déjà pris sur ce créneau.'},
  {id:11,date:'2026-09-26',titre:'Historique : filtres repliables et public à choix multiples',texte:'Historique : le bloc des filtres se replie et affiche le nombre de filtres actifs ; « Effacer » les remet tous à zéro. Le filtre public accepte plusieurs catégories à la fois (« Tout afficher » pour tout reprendre).'},
  {id:13,date:'2026-09-25',titre:'L\'orienteur affiché dans le Calendrier et l\'Agenda',texte:'Calendrier : l\'orienteur apparaît sur sa propre ligne dans chaque atelier. Agenda : une ligne « 🤝 Orienteur » sous la commune. On sait pour quel partenaire est l\'atelier sans avoir à l\'ouvrir.'},
  {id:14,date:'2026-09-25',titre:'Rappels sur votre adresse professionnelle',texte:'Les mails de rappel des ateliers dont la date est dépassée sans mise à jour du statut arrivent désormais sur votre adresse mail professionnelle, et non plus sur Gmail. Ils partent chaque matin à 8 h.'},
  {id:15,date:'2026-10-02',titre:'Supprimer plusieurs ateliers d\'un coup',texte:'Historique : filtrez la liste si besoin (orienteur, thématique, dates… par exemple pour tout un cycle), cliquez sur « ☑ Sélectionner plusieurs ateliers », cochez les ateliers ou « Tout sélectionner », puis « 🗑 Supprimer la sélection ». Seuls les ateliers cochés et affichés sont supprimés ; ils restent récupérables 30 jours dans la Corbeille (pour un atelier que vous n\'animiez ni ne co-animiez, contactez l\'administrateur).'},
  {id:17,date:'2026-09-26',titre:'Conflit d\'ordinateurs signalé avant d\'enregistrer',texte:'Volet latéral (Historique, Calendrier, Agenda) : quand vous changez la date, le nombre d\'ordinateurs ou les dates de prélèvement et de retour d\'un atelier avec Classe mobile, un encadré orange prévient si le stock d\'ordinateurs est dépassé. Vous pouvez enregistrer quand même : le conflit reste visible dans « 🖥️ Gestion ordi » pour s\'arranger.'},
  {id:18,date:'2026-10-01',titre:'La rubrique Nouveautés',texte:'Les changements de l\'application sont annoncés ici, et non plus par mail. Une pastille signale les annonces que vous n\'avez pas encore lues ; elles sont classées de la plus récente à la plus ancienne.'},
  {id:20,date:'2026-10-02',titre:'Contribuer : vos idées et vos soucis',texte:'Nouvelle rubrique « 💬 Contribuer » : une idée d\'amélioration, un bug, une question ? Cliquez sur « ＋ Nouvelle contribution », choisissez le type et la gêne, décrivez en quelques lignes. L\'onglet où vous étiez est pré-rempli. Toute l\'équipe voit les contributions, ce qui évite les doublons ; la réponse s\'affiche dans la contribution, et une pastille vous prévient quand vous en avez une. Les contributions closes restent consultables dans « 🗄️ Archives ». Ne mettez aucune donnée d\'usager (nom, téléphone…).'},
  {id:21,date:'2026-10-05',titre:'Durée de l\'atelier',texte:'Formulaire « Nouveau » et saisie par cycle : une liste « Durée » par demi-heure, réglée sur 1 h 30 par défaut, à ajuster si besoin. L\'import Outlook reprend la durée de chaque rendez-vous. Les calendriers (.ics) envoyés aux partenaires affichent désormais la bonne heure de fin.'},
  {id:22,date:'2026-10-05',titre:'Planning : vue Mois et vue Semaine',texte:'Onglet « 📊 Planning » : une ligne par conseiller. Il s\'ouvre sur le mois : chaque jour ouvré est coupé en deux, le haut pour le matin, le bas pour l\'après-midi ; un chiffre indique plusieurs ateliers sur la même demi-journée. Le bouton « Semaine » montre le détail du lundi au vendredi, chaque atelier dessiné à son heure et sur sa durée ; votre choix est retenu sur votre appareil. Sur ordinateur, passez la souris sur un atelier pour voir son détail ; un clic (ou un appui sur téléphone) ouvre le volet pour le modifier. Contour rouge : atelier à mettre à jour ; annulé ou reporté : estompé en vue Semaine, absent de la vue Mois ; fond rose : jour férié. Sur téléphone, faites glisser le tableau vers la gauche pour voir la suite. L\'Agenda reste disponible pendant l\'essai.'},
  {id:23,date:'2026-10-05',titre:'Fiche bilan de l\'atelier',texte:'Volet de l\'atelier, onglet « 📊 Reporting » : la fiche bilan se remplit dès la fin de l\'atelier, sans attendre de le passer en « Réalisé ». Quelques clics suffisent : niveau du groupe, objectif atteint, difficultés rencontrées (avec une précision libre pour « Autre »), supports utilisés et suite à donner. Elle se relit et se corrige au même endroit, puis « 💾 Enregistrer ».'},
  {id:27,date:'2026-10-05',titre:'Vos bilans dans « Mes bilans »',texte:'Nouvel onglet « 📝 Mes bilans » : les avis des stagiaires atelier par atelier et vos bilans du mois ou du trimestre (onglet « 📈 Bilans »), limités aux ateliers que vous animez ou co-animez. Les avis d\'un atelier ne sont visibles que par son animateur et son co-animateur, y compris dans la fenêtre du QR code.'},
  {id:28,date:'2026-10-05',titre:'L\'avis des stagiaires par QR code',texte:'Volet de l\'atelier, onglet « 📊 Reporting » : « 📱 QR code des avis stagiaires » affiche le QR de l\'atelier, à projeter ou à imprimer. Les stagiaires répondent en une minute depuis leur téléphone, sans donner leur nom, du jour de l\'atelier à 30 jours après. Un seul avis par personne, et pas plus que de présents : mettez à jour le nombre de présents avant de projeter le QR. Sans smartphone : « ✍️ Saisir un avis papier ». Le résumé des avis reçus s\'affiche sous le QR.'},
  {id:30,date:'2026-10-05',admin:true,titre:'Bilan mensuel : la qualité des ateliers',texte:'Le bilan envoyé à la superviseure le 5 du mois comprend une rubrique « Qualité des ateliers réalisés » : fiches bilan remplies, objectif atteint, difficultés, suite à donner, nombre d\'avis des stagiaires et moyennes (attentes, clarté, plus à l\'aise, refaire seul). En chiffres seulement : ni remarque libre, ni détail par conseiller. Premier envoi le 01/11/2026, pour octobre.'},
  {id:31,date:'2026-10-05',admin:true,titre:'Supprimer un avis de stagiaire',texte:'Dashboard → « 💬 Avis par atelier » : cliquez sur la ligne d\'un atelier pour voir ses avis un par un, chacun avec un bouton « 🗑️ Supprimer » (confirmation demandée). Pour retirer une remarque qui cite une personne ou un faux avis. Réservé à l\'Admin ; le journal ne garde que le numéro de l\'avis supprimé, jamais son contenu.'},
  {id:32,date:'2026-10-05',admin:true,titre:'« Mes bilans » masquable',texte:'Admin → Visibilité des onglets : une ligne « 📝 Mes bilans » permet de masquer cet onglet aux conseillers (affiché par défaut). Masqué, il disparaît de leur barre ; la fenêtre du QR code continue de montrer à l\'animateur les avis de ses ateliers.'},
  {id:33,date:'2026-10-12',titre:'Vos disponibilités en un clic',texte:'Planning → « 🔍 Disponibilités » (ouvert à l\'arrivée) :\n• Vos matinées et après-midis libres : choisissez les jours, matin / après-midi et la période (bouton « Aujourd\'hui » pour revenir à 4 semaines). Week-ends et fériés exclus.\n• « 📋 Copier la liste » : à coller dans un mail pour un partenaire.\n• Clic sur un créneau : saisie avec la date remplie. Cases cochées + « 🔄 Créer un cycle » : saisie par cycle avec les dates en place.\n• « 📥 Mes rendez-vous Outlook » : vos rendez-vous sont retirés de la liste (Outlook → Fichier → Enregistrer le calendrier → « Disponibilité uniquement »). Congés en « Afficher en tant que : Absent(e) ». À recharger quand l\'agenda change ou après effacement des données du navigateur.\n• Après chaque création : « 📅 Télécharger le .ics » pour l\'ajouter à Outlook.\n• Une alerte orange signale une heure hors du créneau choisi ou un conseiller déjà pris sur la demi-journée.'},
  {id:34,date:'2026-10-13',titre:'Cycles : horaires remplis tout seuls',texte:'Nouveau → Saisie par cycle :\n• L\'horaire et la durée de la 1re séance se recopient sur les suivantes.\n• Cycle alterné : l\'horaire de la 1re séance du matin va sur les matins, celui de la 1re séance de l\'après-midi sur les après-midis.\n• Bouton ☀️ / 🌙 sur chaque ligne pour choisir matin ou après-midi.\n• Une séance corrigée à la main garde son horaire.'},
  {"id":35,"date":"2026-10-25","titre":"Votre saisie conservée pendant la navigation","texte":"Dans « Nouveau », votre atelier ou votre cycle en cours reste conservé quand vous consultez un autre onglet de l’application. Revenez dans « Nouveau » pour le retrouver. Une confirmation protège les abandons ou remplacements d’une saisie modifiée. Fermer ou recharger la page, se déconnecter ou laisser la session expirer efface cette saisie. Pour enregistrer vos ateliers, utilisez « Enregistrer l’atelier » ou « Créer … atelier(s) »."},
  {id:36,date:'2026-10-28',titre:'Bilans : le mois et le trimestre réunis',texte:'Dans « 📝 Mes bilans », les bilans mensuel et trimestriel ne font plus qu\'un onglet « 📈 Bilans » : choisissez Mois ou Trimestre, puis la période. Chiffres clés et graphiques comme dans le tableau de bord, avec vos fiches bilan et les avis des stagiaires. Un atelier co-animé compte pour vous deux. « 🖨️ Imprimer / PDF » donne le document à remettre.'},
  {id:37,date:'2026-11-04',titre:'« Ouvert à tous » sur chaque atelier',texte:'✏️ Nouveau : choisissez Oui ou Non sous « Type de public » (un seul choix pour un cycle ou un import Outlook). « Planifié » est maintenant coché d\'office.\n• Les ateliers déjà saisis sont à « Non » : passez à « Oui » ceux qui le sont.'},
  {id:38,date:'2026-11-05',titre:'Historique : changer le statut de plusieurs ateliers d\'un coup',texte:'« ☑ Sélectionner plusieurs ateliers », cochez-les, puis « Changer le statut… » et « Appliquer ».\n• En passant des ateliers en « Annulé », un bouton copie la liste des rendez-vous à supprimer dans votre agenda Outlook.'},
  {id:39,date:'2026-11-13',titre:'Connexion : votre gestionnaire de mots de passe reconnaît la page',texte:'Proton Pass (ou le gestionnaire de votre navigateur) propose maintenant d\'enregistrer votre mot de passe à la connexion, puis de le remplir tout seul les fois suivantes. Choisissez toujours votre nom dans la liste.\n• Sur Android : Paramètres → « Saisie automatique » doit désigner votre gestionnaire.'},
  {id:40,date:'2026-11-13',titre:'Jours fériés et vacances scolaires signalés',texte:'À l\'enregistrement d\'un atelier, une fenêtre vous prévient si la date tombe un jour férié, ou pendant les vacances scolaires (académie de Bordeaux) quand l\'atelier se fait avec un collège. Vous pouvez enregistrer quand même.'},
  {id:41,date:'2026-11-20',titre:'Volet : onglet « Reporting » et liens Partage47',texte:'Dans l\'Historique, le volet d\'un atelier a deux onglets : « 📋 Détail » (les informations de l\'atelier) et « 📊 Reporting ».\n• Reporting : le QR code des avis stagiaires, les liens Partage47 (feuille de présence, résultats de quiz…) et la fiche bilan.\n• Tout est accessible avant de passer l\'atelier en « Réalisé » : le QR pendant l\'atelier, la fiche bilan aussitôt après.\n• Liens : dans Partage47, « Partager » puis « Copier le lien », et collez-le dans le volet. 5 liens au maximum ; chaque ajout ou retrait est enregistré aussitôt. Vous pouvez aussi renommer un lien avec le bouton ✏️.'},
  {id:42,date:'2026-11-25',titre:'Co-animation avec une structure partenaire',texte:'Quand vous animez un atelier avec un organisme qui vous a invité (par exemple France Services Santé), choisissez-le dans « Co-animateur » : il apparaît dans le groupe « Structures partenaires », sous les conseillers. Un atelier a un seul co-animateur, conseiller ou structure. La structure n\'a aucun accès à l\'outil et ne compte pas dans les statistiques : l\'atelier reste compté pour vous. Il manque une structure ? Demandez-la à l\'administrateur.'},
  {id:43,date:'2026-12-26',titre:'Nouveau look',texte:'L\'application change de décor : fonds colorés, cartes aux contours lumineux, mise en page plus aérée, en thème clair comme en thème sombre. Rien ne change dans le fonctionnement.'},
];

// ═══════════════════════════════════════════════════════════
// IMPORT OUTLOOK — saisie par cycle (02/10/2026)
// Lit un export .ics d'Outlook dans le navigateur (rien n'est envoyé), garde
// les rendez-vous dont le titre contient le mot-clé, et remplit le tableau
// des dates. Calcul : evenementsOutlook / idOutlook (utils.js).
// Thématique toujours « TBD » (02/10/2026, demande de l'utilisateur) : le
// titre sert à filtrer (mot-clé), pas à décrire l'atelier.
// ═══════════════════════════════════════════════════════════
function ImportOutlook({entries,ac,acLight,onImporter,ouvertInit,onPreparation}){
  const lireMc=()=>{try{return localStorage.getItem(lsKey('outlook_motcle'))||'ATELIER';}catch(_){return 'ATELIER';}};
  const[ouvert,setOuvert]=React.useState(!!ouvertInit);
  const[texte,setTexte]=React.useState('');
  const[nomFichier,setNomFichier]=React.useState('');
  const[motCle,setMotCle]=React.useState(lireMc);
  const[aVenir,setAVenir]=React.useState(true);
  const[lieu,setLieu]=React.useState('');
  const[coches,setCoches]=React.useState({});
  const majMc=v=>{setMotCle(v);try{localStorage.setItem(lsKey('outlook_motcle'),v);}catch(_){}};
  const[cochesMaj,setCochesMaj]=React.useState({});
  const[envoiMaj,setEnvoiMaj]=React.useState(false);
  const preparationInitiale=React.useRef(true);
  React.useEffect(()=>{
    if(preparationInitiale.current){preparationInitiale.current=false;return;}
    if(onPreparation)onPreparation();
  },[texte,nomFichier,motCle,aVenir,lieu,coches,cochesMaj]);
  const res=React.useMemo(()=>texte?evenementsOutlook(texte,motCle,aVenir?todayLocal():''):{occurrences:[],ignores:[],periode:{}},[texte,motCle,aVenir]);
  // Réimport (03/10/2026) : ce qui a changé dans Outlook depuis l'import.
  const rap=React.useMemo(()=>rapprocherOutlook(res.occurrences,entries,res.periode,aVenir?todayLocal():''),[res,entries,aVenir]);
  const connus=React.useMemo(()=>new Set([...rap.identiques,...rap.modifies].map(x=>x.o.cle)),[rap]);
  const modifiables=rap.modifies.filter(m=>!m.bloque);
  const cocheMaj=(id,defaut)=>cochesMaj[id]!==undefined?cochesMaj[id]:defaut;
  const majChoisies=[...modifiables.filter(m=>cocheMaj(m.e._id,true)),...rap.supprimes.filter(x=>cocheMaj(x.e._id,false))];
  async function appliquerMaj(){
    // Seuls date, horaire, durée (et AM/PM qui en découle) ou le statut
    // « Annulé » changent ; inscrits, présents, remarques ne bougent pas.
    const chaine=e=>({...e,materiel:Array.isArray(e.materiel)?e.materiel.join('|'):(e.materiel||'')});
    const liste=majChoisies.map(x=>x.ch
      ?{...chaine(x.e),date:x.ch.date||x.e.date,horaire:x.ch.horaire||x.e.horaire,ampm:ampmDepuisHoraire(x.ch.horaire||x.e.horaire)||x.e.ampm,duree:x.ch.duree||parseInt(x.e.duree)||DUREE_DEFAUT}
      :{...chaine(x.e),statut:'Annulé'});
    // Dates déplacées par Outlook : même contrôle qu'à la saisie, fériés et vacances scolaires (Codex, AG-057).
    const alertesMaj=liste.filter(e=>e.statut!=='Annulé').flatMap(e=>alertesSaisie([],e,null));
    if(alertesMaj.length&&!window.confirm(alertesMaj.slice(0,8).join('\n')+(alertesMaj.length>8?'\n…':'')+'\n\nEnregistrer quand même ?'))return;
    setEnvoiMaj(true);
    try{
      const r=await apiFetch('saveMany',{entries:liste});
      if(!r||!r.ok)throw new Error((r&&r.error)||'Erreur');
      const parId={};(entries||[]).forEach(e=>{parId[e._id]=e;});
      liste.forEach(e=>entreeSauvegardee({...e,materiel:(parId[e._id]&&parId[e._id].materiel)||[]}));
      showToast(`✅ ${liste.length} atelier(s) mis à jour depuis Outlook`);setCochesMaj({});
    }catch(err){showToast('❌ '+(err.message||'Erreur réseau')+' — vous pouvez réappliquer, sans doublon.',false);}
    finally{setEnvoiMaj(false);}
  }
  const lieux=[...new Set(res.occurrences.map(o=>o.lieu).filter(Boolean))].sort();
  const visibles=res.occurrences.filter(o=>!lieu||o.lieu===lieu);
  const dejaLa=o=>connus.has(o.cle);
  const estModifie=o=>rap.modifies.some(m=>m.o.cle===o.cle);
  // Un rendez-vous tombant un jour férié est proposé décoché (02/10/2026).
  const coche=o=>coches[o.cle]!==undefined?coches[o.cle]:!o.ferie;
  const choisis=visibles.filter(o=>coche(o)&&!dejaLa(o));
  function lireFichier(f){
    if(!f)return;setNomFichier(f.name);setCoches({});setCochesMaj({});setLieu('');
    const r=new FileReader();r.onload=()=>setTexte(String(r.result||''));r.readAsText(f);
  }
  if(!ouvert)return CE('button',{type:'button',onClick:()=>setOuvert(true),style:{display:'flex',alignItems:'center',justifyContent:'center',gap:6,padding:10,background:'#fff',border:`2px solid ${ac}`,borderRadius:10,cursor:'pointer',fontSize:13,color:ac,fontWeight:700,width:'100%',marginBottom:12}},'📥 Importer depuis Outlook (.ics)');
  const champ={padding:'7px 9px',border:'2px solid #e2e8f0',borderRadius:8,fontSize:13,background:'#f8fafc',outline:'none',boxSizing:'border-box'};
  const cell={padding:'5px 6px',borderBottom:'1px solid #edf2f7',fontSize:12,textAlign:'left',verticalAlign:'top'};
  return CE('div',{style:{border:`2px solid ${ac}`,borderRadius:10,padding:12,marginBottom:12,background:'#fff'}},
    CE('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:8}},
      CE('span',{style:{fontSize:13,fontWeight:700,color:ac}},'📥 Importer depuis Outlook'),
      CE('button',{type:'button',onClick:()=>setOuvert(false),'aria-label':'Fermer',style:{background:'none',border:'none',fontSize:16,cursor:'pointer',color:'#718096'}},'×')),
    CE('div',{style:{fontSize:12,color:'#4a5568',marginBottom:10,lineHeight:1.5}},
      'Dans Outlook : Fichier → Enregistrer le calendrier → Plus d\'options → « Tous les détails » et la période voulue. Le fichier est lu sur cet appareil, rien n\'est envoyé : seuls les rendez-vous cochés deviennent des ateliers.'),
    CE('div',{style:{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap',marginBottom:10}},
      CE('label',{style:{...champ,cursor:'pointer',fontWeight:700,color:ac,background:acLight}},
        nomFichier?'📄 '+nomFichier:'Choisir le fichier .ics',
        CE('input',{type:'file',accept:'.ics,text/calendar',style:{display:'none'},onChange:e=>lireFichier(e.target.files&&e.target.files[0])})),
      CE('span',{style:{fontSize:12,color:'#718096'}},'Mot-clé du titre'),
      CE('input',{type:'text',value:motCle,onChange:e=>majMc(e.target.value),style:{...champ,width:120}}),
      lieux.length>1&&CE('select',{value:lieu,onChange:e=>setLieu(e.target.value),style:champ},
        CE('option',{value:''},'Tous les lieux'),lieux.map(l=>CE('option',{key:l,value:l},l))),
      CE('label',{style:{display:'flex',alignItems:'center',gap:4,fontSize:12,cursor:'pointer'}},
        CE('input',{type:'checkbox',checked:aVenir,onChange:e=>setAVenir(e.target.checked)}),'À venir seulement')),
    texte&&CE('div',{style:{fontSize:12,color:'#4a5568',marginBottom:6}},
      visibles.length?`${visibles.length} rendez-vous avec « ${motCle} » dans le titre.`:`Aucun rendez-vous avec « ${motCle} » dans le titre.`,
      res.ignores.length>0&&CE('div',{style:{color:'#b7791f',marginTop:2}},'Séries non importées (sans fin ou trop complexes) : '+[...new Set(res.ignores)].join(', '))),
    visibles.length>0&&CE('div',{style:{maxHeight:260,overflowY:'auto',border:'1px solid #e2e8f0',borderRadius:8,marginBottom:10}},
      CE('table',{style:{width:'100%',borderCollapse:'collapse'}},
        CE('tbody',null,visibles.map(o=>{const la=dejaLa(o);return CE('tr',{key:o.cle,style:{opacity:la?.5:1}},
          CE('td',{style:cell},CE('input',{type:'checkbox',disabled:la,checked:!la&&coche(o),onChange:e=>setCoches(c=>({...c,[o.cle]:e.target.checked})),'aria-label':'Importer '+o.titre})),
          CE('td',{style:{...cell,whiteSpace:'nowrap'}},fmtDate(o.date)+' '+o.horaire),
          CE('td',{style:cell},o.titre,la&&CE('span',{style:{color:estModifie(o)?'#c05621':'#718096'}},estModifie(o)?' — modifié dans Outlook (voir plus bas)':' — déjà dans les ateliers'),!la&&o.ferie&&CE('span',{style:{color:'#b7791f'}},` — férié (${o.ferie}), décoché`)),
          CE('td',{style:{...cell,color:'#718096'}},o.lieu));})))),
    CE('button',{type:'button',disabled:!choisis.length,onClick:()=>{if(onImporter(choisis.map(o=>({...o,thematique:'TBD',olkId:idOutlook(o.cleStable||o.cle)}))))setOuvert(false);},
      style:{padding:'10px 18px',border:'none',borderRadius:10,cursor:choisis.length?'pointer':'not-allowed',fontSize:13,fontWeight:700,color:'#fff',background:choisis.length?ac:'#94a3b8'}},
      `Remplir le tableau (${choisis.length})`),
    (rap.modifies.length>0||rap.supprimes.length>0)&&CE('div',{style:{marginTop:12,border:'1.5px solid #fbd38d',borderRadius:8,padding:10,background:'#fffaf0'}},
      CE('div',{style:{fontSize:13,fontWeight:700,color:'#c05621',marginBottom:6}},'🔄 Changements depuis Outlook'),
      CE('div',{style:{fontSize:11,color:'#718096',marginBottom:6}},'Seuls la date, l\'horaire et la durée sont repris, ou le statut « Annulé » pour un rendez-vous supprimé. Inscrits, présents et remarques ne changent pas.'),
      rap.modifies.map(m=>{const e=m.e,ch=m.ch;return CE('label',{key:e._id,style:{display:'flex',gap:6,alignItems:'flex-start',fontSize:12,padding:'3px 0',opacity:m.bloque?.55:1,cursor:m.bloque?'default':'pointer'}},
        CE('input',{type:'checkbox',disabled:m.bloque,checked:!m.bloque&&cocheMaj(e._id,true),onChange:ev=>setCochesMaj(c=>({...c,[e._id]:ev.target.checked}))}),
        CE('span',null,CE('strong',null,fmtDate(e.date)+' '+(e.horaire||'')+(ch.duree?' · '+fmtDuree(parseInt(e.duree)||DUREE_DEFAUT):'')),' → ',
          CE('strong',{style:{color:'#c05621'}},fmtDate(ch.date||e.date)+' '+(ch.horaire||e.horaire||'')+(ch.duree?' · '+fmtDuree(ch.duree):'')),
          ' — '+(e.thematique||'—'),m.bloque&&CE('em',null,' (réalisé : non modifié)')));}),
      rap.supprimes.map(x=>{const e=x.e;return CE('label',{key:e._id,style:{display:'flex',gap:6,alignItems:'flex-start',fontSize:12,padding:'3px 0',cursor:'pointer'}},
        CE('input',{type:'checkbox',checked:cocheMaj(e._id,false),onChange:ev=>setCochesMaj(c=>({...c,[e._id]:ev.target.checked}))}),
        CE('span',null,CE('strong',null,fmtDate(e.date)+' '+(e.horaire||'')),' — '+(e.thematique||'—')+' — ',CE('span',{style:{color:'#c53030'}},'absent d\'Outlook : passer en « Annulé »')));}),
      CE('button',{type:'button',disabled:!majChoisies.length||envoiMaj,onClick:appliquerMaj,style:{marginTop:8,padding:'8px 14px',border:'none',borderRadius:8,cursor:majChoisies.length?'pointer':'not-allowed',fontSize:12,fontWeight:700,color:'#fff',background:majChoisies.length?'#c05621':'#94a3b8'}},
        envoiMaj?'…':`Appliquer ${majChoisies.length} changement(s)`))
  );
}

// ═══════════════════════════════════════════════════════════
// PÉRIODICITÉ — encart de la saisie par cycle (01/10/2026)
// Génère les lignes du tableau des dates, à la manière d'Outlook ; chaque
// ligne reste modifiable ensuite. Calcul : genererDatesCycle (utils.js).
// ═══════════════════════════════════════════════════════════
const JOURS_COURTS=[{j:1,l:'Lun'},{j:2,l:'Mar'},{j:3,l:'Mer'},{j:4,l:'Jeu'},{j:5,l:'Ven'},{j:6,l:'Sam'}];
const JOURS_LONGS=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
function PeriodiciteCycle({entries,ac,acLight,onGenerer,onPreparation}){
  const[ouvert,setOuvert]=React.useState(false);
  const[p,setP]=React.useState({debut:'',horaire:'',thematique:'TBD',mode:'hebdo',intervalle:1,jours:[],rang:2,jourSemaine:2,typeFin:'nb',nb:6,jusquau:'',sauterFeries:true});
  const preparationInitiale=React.useRef(true);
  React.useEffect(()=>{
    if(preparationInitiale.current){preparationInitiale.current=false;return;}
    if(onPreparation)onPreparation();
  },[p]);
  const maj=(k,v)=>setP(x=>{
    const n={...x,[k]:v};
    // Le jour de la première séance est proposé d'office (comme Outlook).
    if(k==='debut'&&v){const js=new Date(v+'T12:00:00').getDay();if(!x.jours.length)n.jours=[js];n.jourSemaine=js;n.rang=Math.min(Math.ceil(parseInt(v.slice(8),10)/7),4);}
    return n;
  });
  const basculerJour=j=>setP(x=>({...x,jours:x.jours.includes(j)?x.jours.filter(y=>y!==j):[...x.jours,j]}));
  const res=genererDatesCycle({...p,nb:p.typeFin==='nb'?p.nb:0,jusquau:p.typeFin==='date'?p.jusquau:''});
  const champ={padding:'7px 9px',border:'2px solid #e2e8f0',borderRadius:8,fontSize:13,background:'#f8fafc',outline:'none',boxSizing:'border-box'};
  const lbl=t=>CE('span',{style:{fontSize:10,fontWeight:700,color:'#718096',textTransform:'uppercase',letterSpacing:'.06em',display:'block',marginBottom:3}},t);
  const puce=(actif,txt,onClick,key)=>CE('button',{key,type:'button',onClick,style:{padding:'6px 10px',borderRadius:8,border:`2px solid ${actif?ac:'#e2e8f0'}`,background:actif?acLight:'#fff',color:actif?ac:'#718096',fontWeight:700,fontSize:12,cursor:'pointer'}},txt);
  if(!ouvert)return CE('button',{type:'button',onClick:()=>setOuvert(true),style:{display:'flex',alignItems:'center',justifyContent:'center',gap:6,padding:10,background:'#fff',border:`2px solid ${ac}`,borderRadius:10,cursor:'pointer',fontSize:13,color:ac,fontWeight:700,width:'100%',marginBottom:12}},'🔁 Générer les dates par périodicité');
  return CE('div',{style:{border:`2px solid ${ac}`,borderRadius:10,padding:12,marginBottom:12,background:'#fff'}},
    CE('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:10}},
      CE('span',{style:{fontSize:13,fontWeight:700,color:ac}},'🔁 Périodicité'),
      CE('button',{type:'button',onClick:()=>setOuvert(false),'aria-label':'Fermer',style:{background:'none',border:'none',fontSize:16,cursor:'pointer',color:'#718096'}},'×')),
    // Première séance
    CE('div',{className:'sf-ligne-2',style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8,marginBottom:10}},
      CE('div',null,lbl('Première séance *'),CE('input',{type:'date',value:p.debut,onChange:e=>maj('debut',e.target.value),style:{...champ,width:'100%'}})),
      CE('div',null,lbl('Horaire'),CE('input',{type:'time',value:p.horaire,onChange:e=>maj('horaire',e.target.value),style:{...champ,width:'100%'}}))),
    CE('div',{style:{marginBottom:10}},lbl('Thématique (la même pour toutes les séances, « TBD » si pas encore définie)'),
      CE(ComboThematiqueFixed,{value:p.thematique,onChange:v=>maj('thematique',v),entries})),
    // Rythme
    CE('div',{style:{display:'flex',gap:6,marginBottom:8,flexWrap:'wrap'}},
      puce(p.mode==='hebdo','Hebdomadaire',()=>maj('mode','hebdo'),'h'),
      puce(p.mode==='mensuel','Mensuel',()=>maj('mode','mensuel'),'m')),
    p.mode==='hebdo'?CE('div',{style:{marginBottom:10}},
      CE('div',{style:{display:'flex',alignItems:'center',gap:6,fontSize:13,marginBottom:6,flexWrap:'wrap'}},'Toutes les',
        CE('input',{type:'number',min:1,max:8,value:p.intervalle,onChange:e=>maj('intervalle',e.target.value),style:{...champ,width:56,textAlign:'center'}}),'semaine(s), le :'),
      CE('div',{style:{display:'flex',gap:6,flexWrap:'wrap'}},JOURS_COURTS.map(d=>puce(p.jours.includes(d.j),d.l,()=>basculerJour(d.j),d.j))))
    :CE('div',{style:{display:'flex',alignItems:'center',gap:6,fontSize:13,marginBottom:10,flexWrap:'wrap'}},'Le',
      CE('select',{value:p.rang,onChange:e=>maj('rang',parseInt(e.target.value)),style:champ},
        [[1,'1er'],[2,'2e'],[3,'3e'],[4,'4e'],[-1,'dernier']].map(([v,t])=>CE('option',{key:v,value:v},t))),
      CE('select',{value:p.jourSemaine,onChange:e=>maj('jourSemaine',parseInt(e.target.value)),style:champ},
        [1,2,3,4,5,6].map(j=>CE('option',{key:j,value:j},JOURS_LONGS[j]))),
      'tous les',
      CE('input',{type:'number',min:1,max:12,value:p.intervalle,onChange:e=>maj('intervalle',e.target.value),style:{...champ,width:56,textAlign:'center'}}),'mois'),
    // Fin
    CE('div',{style:{display:'flex',alignItems:'center',gap:6,fontSize:13,marginBottom:6,flexWrap:'wrap'}},
      puce(p.typeFin==='nb','Fin après',()=>maj('typeFin','nb'),'fn'),
      p.typeFin==='nb'&&CE(React.Fragment,null,CE('input',{type:'number',min:1,max:52,value:p.nb,onChange:e=>maj('nb',e.target.value),style:{...champ,width:56,textAlign:'center'}}),'séances'),
      puce(p.typeFin==='date','Fin le',()=>maj('typeFin','date'),'fd'),
      p.typeFin==='date'&&CE('input',{type:'date',value:p.jusquau,onChange:e=>maj('jusquau',e.target.value),style:champ})),
    CE('label',{style:{display:'flex',alignItems:'center',gap:6,fontSize:13,marginBottom:10,cursor:'pointer'}},
      CE('input',{type:'checkbox',checked:p.sauterFeries,onChange:e=>maj('sauterFeries',e.target.checked)}),'Sauter les jours fériés'),
    // Aperçu + génération
    CE('div',{style:{fontSize:12,color:'#4a5568',marginBottom:8}},
      res.dates.length?`${res.dates.length} séance(s) : du ${fmtDate(res.dates[0])} au ${fmtDate(res.dates[res.dates.length-1])}`:'Renseignez la première séance, le rythme et la fin.',
      res.feries.length>0&&CE('div',{style:{color:'#b7791f',marginTop:2}},'Fériés sautés : '+res.feries.map(f=>`${fmtDate(f.date)} (${f.libelle})`).join(', ')),
      res.dates.length>=52&&CE('div',{style:{color:'#c53030',marginTop:2}},'Limité à 52 séances.')),
    CE('button',{type:'button',disabled:!res.dates.length,onClick:()=>{if(onGenerer(res.dates,p.horaire,p.thematique))setOuvert(false);},style:{padding:'10px 18px',border:'none',borderRadius:10,cursor:res.dates.length?'pointer':'not-allowed',fontSize:13,fontWeight:700,color:'#fff',background:res.dates.length?ac:'#94a3b8'}},`Générer ${res.dates.length||''} ligne(s)`)
  );
}

// AG-066 (21/11/2026) : le serveur garde la mémoire par personne (getAll → window.__lu), le navigateur reste
// un secours ; la valeur la plus haute des deux fait foi. Vider les données du site n'efface plus rien.
function cleLuNouveautes(){return window.location.pathname.indexOf('admin.html')>-1?'nouveautes_admin':'nouveautes_index';}
// Secours local propre à chaque PERSONNE connectée (Codex, AG-066) : sur un navigateur partagé, ce que A a lu
// ne masque rien à B. Les anciennes clés sans personne ne sont pas reprises : leur propriétaire est inconnu.
function cleLocaleLu(rubrique){const moi=window.authToken&&window.authToken.getMoi();return moi?lsKey(rubrique+':'+moi):null;}
function lireLocalLu(rubrique){const k=cleLocaleLu(rubrique);if(!k)return '';try{return localStorage.getItem(k)||'';}catch(_){return '';}}
function ecrireLocalLu(rubrique,v){const k=cleLocaleLu(rubrique);if(!k)return;try{localStorage.setItem(k,String(v));}catch(_){}}
function lireNouveautesVues(){
  return luFusion(parseInt(lireLocalLu('nouveautes_vues'))||0,window.__lu&&window.__lu[cleLuNouveautes()]);
}
// Écrit au serveur seulement ce qu'il ne sait pas déjà ; un échec n'est pas bloquant (le secours local
// reste), et la prochaine ouverture de la rubrique réessaie puisque la valeur connue n'a pas bougé.
function envoyerLu(cle,valeur){
  const connue=window.__lu&&window.__lu[cle];
  if(!luAEnvoyer(valeur,connue))return;
  const moi=window.authToken.getMoi();   // la réponse d'une autre session (changement de compte en vol) est ignorée
  Promise.resolve().then(()=>window.apiFetch('marquerLu',{cle,valeur:String(valeur)})).then(r=>{
    if(r&&r.ok&&r.lu&&window.authToken.getMoi()===moi){window.__lu=r.lu;try{window.dispatchEvent(new Event('ateliers:lu'));}catch(_){}}
  }).catch(()=>{});
}
// Annonces de la page courante : celles marquées `admin` seulement sur admin.html.
function nouveautesDeLaPage(){return nouveautesPourPage(NOUVEAUTES,window.location.pathname.indexOf('admin.html')>-1);}
// [nombre non vues, marquer tout comme vu]
function useNouveautes(){
  const[vu,setVu]=React.useState(lireNouveautesVues);
  // getAll arrive après le premier rendu : la mémoire du serveur remet la pastille à jour.
  React.useEffect(()=>{const f=()=>setVu(lireNouveautesVues());window.addEventListener('ateliers:lu',f);return()=>window.removeEventListener('ateliers:lu',f);},[]);
  const marquer=React.useCallback(()=>{
    // Plus grand numéro de CETTE page : une annonce Admin pas encore ouverte
    // reste « non lue » sur l'Admin même si Index a été consulté avant.
    const max=nouveautesDeLaPage().reduce((m,n)=>Math.max(m,n.id),0);
    ecrireLocalLu('nouveautes_vues',Math.max(max,parseInt(lireLocalLu('nouveautes_vues'))||0));
    setVu(v=>Math.max(v,max));
    envoyerLu(cleLuNouveautes(),max);
  },[]);
  return[nouveautesNonVues(nouveautesDeLaPage(),vu),marquer];
}

// Clignotement de la pastille (demande du 01/10/2026) : animation injectée
// ici pour ne pas toucher aux quatre feuilles de style ; coupée si le
// système demande moins d'animations.
if(typeof document!=='undefined'&&!document.getElementById('nouv-blink-css')){
  const st=document.createElement('style');st.id='nouv-blink-css';
  st.textContent='@keyframes nouvBlink{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.25;transform:scale(1.25)}}.nouv-blink{animation:nouvBlink 1.1s ease-in-out infinite}@media (prefers-reduced-motion:reduce){.nouv-blink{animation:none}}';
  (document.head||document.documentElement).appendChild(st);
}
// Pastille rouge : style en ligne pour servir aux deux mises en page
// (barre latérale NextStep, barre du haut NEWGEN) sans toucher aux CSS.
function PastilleNouveautes({nb,libelle}){
  return nb>0&&CE('span',{className:'nouv-blink','aria-label':nb+' '+(libelle||'nouveauté(s) non lue(s)'),style:{position:'absolute',top:2,right:2,minWidth:16,height:16,padding:'0 4px',borderRadius:8,background:'#dc2626',color:'#fff',fontSize:10,fontWeight:800,lineHeight:'16px',textAlign:'center',boxShadow:'0 0 0 2px rgba(255,255,255,.85)',pointerEvents:'none'}},nb);
}

// ═══════════════════════════════════════════════════════════
// SIGNALER — tickets de l'équipe (02/10/2026, AG-016 amendé)
// Bug, amélioration, question : chaque conseiller crée un ticket et voit
// ceux de toute l'équipe (évite les doublons) ; admin et superviseur
// répondent, changent le statut, rattachent un doublon (onglet Tickets de
// l'Admin). Les tickets clos (Résolu, Non retenu) passent dans « Archives ».
// L'id vient du client : un envoi rejoué ne crée pas de second ticket.
// ═══════════════════════════════════════════════════════════
const TICKET_TYPES=[['Bug','🐞'],['Amélioration','💡'],['Question','❓'],['Autre','💬']];
const TICKET_GENES=['bloquant','gênant','mineur'];
const TICKET_STATUTS=['Nouveau','Vu','En cours','Résolu','Non retenu'];
const TICKET_COULEURS={'Nouveau':'#dc2626','Vu':'#d97706','En cours':'#2563eb','Résolu':'#16a34a','Non retenu':'#6b7280'};
const ticketClos=t=>t.statut==='Résolu'||t.statut==='Non retenu';

// Pastille : Admin = tickets « Nouveau » ; Index = réponse reçue sur un de
// ses tickets depuis la dernière visite de la rubrique.
function useTicketsPastille(admin){
  const lire=()=>window.__ticketsResume||null;
  const[res,setRes]=React.useState(lire);
  const lireLu=()=>luFusionDate(lireLocalLu('tickets_lu'),window.__lu&&window.__lu.tickets);
  const[lu,setLu]=React.useState(lireLu);
  React.useEffect(()=>{const f=()=>setRes(lire());window.addEventListener('ateliers:tickets',f);return()=>window.removeEventListener('ateliers:tickets',f);},[]);
  // AG-066 : même mémoire serveur que les Nouveautés (la plus récente des deux fait foi).
  React.useEffect(()=>{const f=()=>setLu(lireLu());window.addEventListener('ateliers:lu',f);return()=>window.removeEventListener('ateliers:lu',f);},[]);
  // Acquittement sur le curseur de ce qui a été LIVRÉ (dernière réponse de la liste chargée), jamais sur le résumé
  // de getAll : une liste en échec, ou une réponse arrivée depuis, reste non lue (Codex, AG-066).
  // Les Nouveautés appellent sans curseur ; l'Admin n'a pas de réponses à acquitter (sa pastille vient du serveur).
  const marquer=React.useCallback((curseur)=>{
    if(admin||typeof curseur!=='string'||!curseur)return;
    ecrireLocalLu('tickets_lu',luFusionDate(lireLocalLu('tickets_lu'),curseur));
    setLu(l=>luFusionDate(l,curseur));
    envoyerLu('tickets',curseur);
  },[admin]);
  if(!res)return[0,marquer];
  if(admin)return[res.nouveaux||0,marquer];
  return[res.derniere_reponse&&res.derniere_reponse>lu?1:0,marquer];
}

function versionAppli(){
  const sc=[...document.querySelectorAll('script[src*="shared.js"]')].map(x=>x.getAttribute('src'))[0]||'';
  const m=sc.match(/v=(\d+)/);return (APP_NS||'')+(m?' v'+m[1]:'');
}
const appareilCourant=()=>{try{return window.matchMedia('(max-width: 768px)').matches?'Téléphone':'PC';}catch(_){return 'PC';}};
const genIdTicket=()=>`ticket_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;

// ticket fourni (AG-041, 03/11/2026) : modification d'un ticket encore
// « Nouveau » par n'importe quel membre de l'équipe ; l'API refuse dès que
// l'Admin a changé le statut.
function FormulaireTicket({onglets,ongletCourant,onCree,onAnnuler,ticket}){
  const[type,setType]=React.useState(ticket?ticket.type:'Bug');
  const[gene,setGene]=React.useState(ticket&&ticket.gene?ticket.gene:'gênant');
  const[onglet,setOnglet]=React.useState(ticket?(ticket.onglet||''):(ongletCourant||''));
  const[titre,setTitre]=React.useState(ticket?ticket.titre:'');
  const[description,setDescription]=React.useState(ticket?ticket.description:'');
  const[envoi,setEnvoi]=React.useState(false);
  // Gardé tant que l'envoi n'a pas réussi : un nouvel essai rejoue le même
  // ticket au lieu d'en créer un second.
  const idRef=React.useRef(genIdTicket());
  const champ={width:'100%',padding:'8px 10px',border:'1.5px solid var(--border,#e2e8f0)',borderRadius:8,fontSize:13,boxSizing:'border-box',background:'var(--surface,#fff)',color:'var(--text,#1a202c)'};
  const lbl=t=>CE('div',{style:{fontSize:11,fontWeight:700,color:'var(--text-3,#718096)',margin:'10px 0 4px',textTransform:'uppercase'}},t);
  async function envoyer(){
    if(!titre.trim()||!description.trim()){showToast('⚠️ Titre et description requis',false);return;}
    setEnvoi(true);
    try{
      if(ticket){
        const r=await window.apiFetch('modifierTicket',{_id:ticket.id,type,gene:type==='Bug'?gene:'',onglet,titre:titre.trim(),description:description.trim()});
        if(r&&r.ok){showToast('✅ Contribution modifiée');onCree&&onCree(r.ticket);}
        else showToast('❌ '+((r&&r.error)||'Erreur'),false);
        return;
      }
      const r=await window.apiFetch('creerTicket',{_id:idRef.current,type,gene:type==='Bug'?gene:'',onglet,titre:titre.trim(),description:description.trim(),version:versionAppli(),appareil:appareilCourant()});
      if(r&&r.ok){showToast('✅ Contribution envoyée, merci !');idRef.current=genIdTicket();onCree&&onCree(r.ticket);}
      else showToast('❌ '+((r&&r.error)||'Erreur'),false);
    }catch(e){showToast('❌ '+(e.message||'Erreur réseau')+' — réessayez, rien ne sera envoyé deux fois',false);}
    finally{setEnvoi(false);}
  }
  return CE('div',{style:{padding:'12px 14px',marginBottom:14,borderRadius:10,border:'1px solid var(--border,#e2e8f0)',background:'var(--surface-2,#f8fafc)'}},
    lbl('Type'),
    CE('div',{style:{display:'flex',gap:6,flexWrap:'wrap'}},TICKET_TYPES.map(([t,ico])=>CE('button',{key:t,type:'button',onClick:()=>setType(t),
      style:{padding:'6px 12px',borderRadius:16,fontSize:13,fontWeight:600,cursor:'pointer',border:'1.5px solid '+(type===t?'#1e3a8a':'var(--border,#e2e8f0)'),background:type===t?'#1e3a8a':'var(--surface,#fff)',color:type===t?'#fff':'var(--text-2,#4a5568)'}},ico+' '+t))),
    type==='Bug'&&CE(React.Fragment,null,lbl('Gêne'),
      CE('div',{style:{display:'flex',gap:6,flexWrap:'wrap'}},TICKET_GENES.map(g=>CE('button',{key:g,type:'button',onClick:()=>setGene(g),
        style:{padding:'5px 12px',borderRadius:16,fontSize:12,fontWeight:600,cursor:'pointer',border:'1.5px solid '+(gene===g?'#dc2626':'var(--border,#e2e8f0)'),background:gene===g?'#fef2f2':'var(--surface,#fff)',color:gene===g?'#991b1b':'var(--text-2,#4a5568)'}},g)))),
    lbl('Onglet concerné'),
    CE('select',{value:onglet,onChange:e=>setOnglet(e.target.value),style:champ},
      CE('option',{value:''},'— Général / je ne sais pas —'),
      // Onglet d'un ticket ancien absent de la liste actuelle : gardé, sinon
      // la modification l'effacerait sans qu'on le voie.
      [...(onglets||[]),...(onglet&&!(onglets||[]).includes(onglet)?[onglet]:[])].map(o=>CE('option',{key:o,value:o},o))),
    lbl('Titre'),
    CE('input',{type:'text',maxLength:120,value:titre,onChange:e=>setTitre(e.target.value),placeholder:type==='Bug'?'Ex : le Calendrier ne s\'affiche pas':'En une phrase',style:champ}),
    lbl('Description'),
    CE('textarea',{rows:5,maxLength:2000,value:description,onChange:e=>setDescription(e.target.value),placeholder:type==='Bug'?'Ce que vous faisiez, ce qui s\'est passé, ce que vous attendiez.':'Votre idée, votre question…',style:{...champ,resize:'vertical'}}),
    CE('div',{style:{fontSize:11,color:'#b45309',marginTop:4}},'⚠️ Visible par toute l\'équipe : n\'écrivez aucune donnée sur les usagers (nom, téléphone, situation…).'),
    CE('div',{style:{display:'flex',gap:8,marginTop:12}},
      CE('button',{type:'button',disabled:envoi,onClick:envoyer,style:{padding:'8px 18px',borderRadius:8,border:'none',background:'#1e3a8a',color:'#fff',fontWeight:700,fontSize:13,cursor:envoi?'progress':'pointer'}},envoi?'Envoi…':ticket?'💾 Enregistrer':'📨 Envoyer'),
      CE('button',{type:'button',onClick:onAnnuler,style:{padding:'8px 14px',borderRadius:8,border:'1px solid var(--border,#e2e8f0)',background:'var(--surface,#fff)',color:'var(--text-2,#4a5568)',fontSize:13,cursor:'pointer'}},'Annuler'))
  );
}

// Fil de discussion d'un ticket (25/11/2026) : messages de l'Admin (bleu) et de l'auteur (gris), du plus ancien au plus
// récent. Une API d'avant le fil ne livre pas `messages` : la réponse unique s'affiche comme avant.
function FilTicket({t,messages}){
  const liste=Array.isArray(messages)?messages:(t.reponse?[{id:'seule',cree_le:t.repondu_le||'',auteur:t.repondu_par||'',par_admin:1,texte:t.reponse}]:[]);
  if(!liste.length)return null;
  return CE('div',{style:{marginTop:8,display:'flex',flexDirection:'column',gap:6}},
    liste.map(m=>CE('div',{key:m.id,'data-message':m.par_admin?'admin':'auteur',style:{padding:'8px 10px',borderRadius:8,whiteSpace:'pre-wrap',fontSize:13,...(m.par_admin?{background:'#eff6ff',border:'1px solid #bfdbfe',color:'#1e3a8a'}:{background:'var(--surface-2,#f1f5f9)',border:'1px solid var(--border,#e2e8f0)',color:'var(--text-2,#334155)',marginLeft:16})}},
      CE('div',{style:{fontSize:11,fontWeight:700,marginBottom:2}},(m.par_admin?'Réponse de ':'')+(m.auteur||(m.par_admin?'l\'administrateur':'l\'auteur'))+(m.cree_le?' — '+fmtDate(String(m.cree_le).slice(0,10))+' '+String(m.cree_le).slice(11,16):'')),
      m.texte)));
}

// Zone de commentaire : l'Admin et l'auteur du ticket seulement (l'API refuse les autres). Ne change pas le statut.
function CommentaireTicket({t,moi,admin,onMaj}){
  const[texte,setTexte]=React.useState('');
  const[envoi,setEnvoi]=React.useState(false);
  const idRef=React.useRef(genIdTicket().replace('ticket_','msg_'));
  if(!admin&&!(moi&&t.auteur===moi))return null;
  async function envoyer(){
    if(!texte.trim())return;
    setEnvoi(true);
    try{
      const r=await window.apiFetch('commenterTicket',{_id:t.id,_mid:idRef.current,texte:texte.trim()});
      if(r&&r.ok){
        idRef.current=genIdTicket().replace('ticket_','msg_');setTexte('');
        const etat=!admin?'':({envoye:' — ✉️ mail envoyé à '+r.ticket.auteur,echec:' — ⚠️ le mail n\'a pas pu partir',sans_adresse:' — pas de mail : aucune adresse enregistrée',desactive:' — pas de mail : le mail au demandeur est désactivé',anonyme:' — pas de mail : auteur anonymisé',auteur:''}[r.mail]||'');
        showToast('✅ Message ajouté'+etat,!(r.mail==='echec'));
        onMaj(r.ticket,r.messages);
      }else showToast('❌ '+((r&&r.error)||'Erreur'),false);
    }catch(e){showToast('❌ '+(e.message||'Erreur réseau')+' — réessayez, rien ne sera envoyé deux fois',false);}
    finally{setEnvoi(false);}
  }
  return CE('div',{style:{marginTop:8}},
    CE('textarea',{rows:2,maxLength:2000,value:texte,'aria-label':'Ajouter un commentaire',onChange:e=>setTexte(e.target.value),placeholder:admin&&t.auteur!==moi?'Ajouter un commentaire (sans changer le statut)…':'Ajouter un commentaire…',style:{width:'100%',boxSizing:'border-box',resize:'vertical',padding:'6px 8px',border:'1.5px solid var(--border,#e2e8f0)',borderRadius:6,fontSize:13,background:'var(--surface,#fff)',color:'var(--text,#1a202c)'}}),
    CE('button',{type:'button',disabled:envoi||!texte.trim(),onClick:envoyer,style:{marginTop:4,padding:'5px 12px',borderRadius:6,border:'none',background:envoi||!texte.trim()?'#94a3b8':'#1e3a8a',color:'#fff',fontWeight:700,fontSize:12,cursor:envoi||!texte.trim()?'default':'pointer'}},envoi?'…':'💬 Envoyer'));
}

function ReponseTicket({t,tickets,onMaj,onSuppr}){
  const[statut,setStatut]=React.useState(t.statut==='Nouveau'?'Vu':t.statut);
  const[reponse,setReponse]=React.useState('');   // message facultatif envoyé avec le changement de statut (le fil garde l'historique)
  const[doublon,setDoublon]=React.useState(t.doublon_de||'');
  const[envoi,setEnvoi]=React.useState(false);
  async function enregistrer(){
    setEnvoi(true);
    try{
      const r=await window.apiFetch('repondreTicket',{_id:t.id,statut,...(reponse.trim()?{reponse:reponse.trim()}:{}),doublon_de:doublon});
      if(r&&r.ok){
        // Ce que l'API dit de l'envoi (AG-045) : jamais « mail envoyé » si le mail n'est pas parti.
        const etat={envoye:' — ✉️ mail envoyé à '+r.mail_a,echec:' — ⚠️ le mail à '+r.mail_a+' n\'a pas pu partir',sans_adresse:' — ⚠️ pas de mail : aucune adresse enregistrée pour '+r.mail_a,desactive:' — pas de mail : le mail au demandeur est désactivé (interrupteur en haut de la liste)',inchange:' — pas de mail : ni changement de statut ni nouvelle réponse à envoyer',auteur:' — pas de mail : vous êtes l\'auteur de ce ticket',anonyme:' — pas de mail : l\'auteur de ce ticket est anonymisé',deja:' — pas de mail : ces valeurs étaient déjà enregistrées, cet enregistrement n\'envoie rien de plus'}[r.mail]||'';
        showToast('✅ Ticket mis à jour'+etat,!(r.mail==='echec'||r.mail==='sans_adresse'));
        onMaj(r.ticket,r.messages);
      }
      else showToast('❌ '+((r&&r.error)||'Erreur'),false);
    }catch(e){showToast('❌ '+(e.message||'Erreur réseau'),false);}
    finally{setEnvoi(false);}
  }
  // Suppression définitive (test, envoi par erreur), 02/10/2026.
  async function supprimer(){
    if(!window.confirm('Supprimer définitivement le ticket « '+t.titre+' » ?\n\nIl disparaît pour toute l\'équipe, sans corbeille.'))return;
    setEnvoi(true);
    try{
      const r=await window.apiFetch('supprimerTicket',{_id:t.id});
      if(r&&r.ok){showToast('🗑 Ticket supprimé');onSuppr(t.id);}
      else showToast('❌ '+((r&&r.error)||'Erreur'),false);
    }catch(e){showToast('❌ '+(e.message||'Erreur réseau'),false);}
    finally{setEnvoi(false);}
  }
  const champ={padding:'6px 8px',border:'1.5px solid var(--border,#e2e8f0)',borderRadius:6,fontSize:12,background:'var(--surface,#fff)',color:'var(--text,#1a202c)'};
  return CE('div',{style:{marginTop:10,padding:'10px 12px',borderRadius:8,background:'var(--surface-2,#f8fafc)',border:'1px dashed var(--border,#cbd5e1)'}},
    CE('div',{style:{display:'flex',gap:8,flexWrap:'wrap',alignItems:'center',marginBottom:8}},
      CE('label',{style:{fontSize:12,fontWeight:700}},'Statut ',CE('select',{value:statut,onChange:e=>setStatut(e.target.value),style:champ},TICKET_STATUTS.map(x=>CE('option',{key:x,value:x},x)))),
      CE('label',{style:{fontSize:12,fontWeight:700}},'Doublon de ',CE('select',{value:doublon,onChange:e=>setDoublon(e.target.value),style:{...champ,maxWidth:240}},
        CE('option',{value:''},'—'),
        tickets.filter(x=>x.id!==t.id).map(x=>CE('option',{key:x.id,value:x.id},fmtDate(String(x.cree_le).slice(0,10))+' — '+x.titre))))),
    CE('textarea',{rows:3,maxLength:2000,value:reponse,onChange:e=>setReponse(e.target.value),placeholder:'Message avec le changement de statut (facultatif)…',style:{...champ,width:'100%',boxSizing:'border-box',resize:'vertical'}}),
    CE('div',{style:{display:'flex',gap:8,alignItems:'center',marginTop:8}},
      CE('button',{type:'button',disabled:envoi,onClick:enregistrer,style:{padding:'6px 14px',borderRadius:6,border:'none',background:'#1e3a8a',color:'#fff',fontWeight:700,fontSize:12,cursor:'pointer'}},envoi?'…':'💾 Enregistrer'),
      CE('button',{type:'button',disabled:envoi,onClick:supprimer,style:{marginLeft:'auto',padding:'6px 12px',borderRadius:6,border:'1.5px solid #fca5a5',background:'transparent',color:'#b91c1c',fontWeight:700,fontSize:12,cursor:'pointer'}},'🗑 Supprimer')));
}

// Dernière réponse reçue sur les tickets de la personne, parmi ceux livrés ('' = aucune).
function ticketsCurseurReponses(tickets,moi){
  return (tickets||[]).filter(t=>t&&t.auteur===moi&&t.repondu_le).map(t=>String(t.repondu_le)).sort().pop()||'';
}
function VueTickets({admin,onglets,ongletCourant,onVu}){
  const[tickets,setTickets]=React.useState(null);
  const[messages,setMessages]=React.useState(null);   // { idTicket: [message…] } ; null = API d'avant le fil
  const[moi,setMoi]=React.useState('');
  const[err,setErr]=React.useState('');
  const[filtre,setFiltre]=React.useState(admin?'ouverts':'ouverts');
  const[form,setForm]=React.useState(false);
  const[ouverts,setOuverts]=React.useState(()=>new Set());
  const[formsOuverts,setFormsOuverts]=React.useState(()=>new Set());   // Admin : formulaire de réponse d'un ticket clos, replié par défaut
  const[edition,setEdition]=React.useState('');   // id du ticket en cours de modification (AG-041)
  const[mailDem,setMailDem]=React.useState(null);
  // interrupteur « prévenir le demandeur par mail » (AG-045), Admin seulement
  React.useEffect(()=>{
    window.apiFetch('getTickets').then(r=>{if(r&&r.ok){setTickets(r.tickets||[]);setMessages(r.messages&&typeof r.messages==='object'?r.messages:null);setMoi(r.moi||'');
      // Curseur = dernière réponse reçue sur MES tickets, parmi ceux livrés (aucun acquittement si le chargement échoue).
      if(onVu)onVu(ticketsCurseurReponses(r.tickets,r.moi));if(typeof r.mail_demandeur==='boolean')setMailDem(r.mail_demandeur);}else setErr((r&&r.error)||'Erreur');})
      .catch(e=>setErr(e.message||'Erreur réseau'));},[]);
  const basculer=id=>setOuverts(o=>{const x=new Set(o);x.has(id)?x.delete(id):x.add(id);return x;});
  const remplacer=(t,fil)=>{setTickets(l=>{const a=(l||[]).filter(x=>x.id!==t.id);return [t,...a].sort((x,y)=>String(y.cree_le).localeCompare(String(x.cree_le)));});if(Array.isArray(fil))setMessages(m=>({...(m||{}),[t.id]:fil}));};
  const liste=(tickets||[]).filter(t=>filtre==='archives'?ticketClos(t):filtre==='miens'?t.auteur===moi:!ticketClos(t));
  const nb={ouverts:(tickets||[]).filter(t=>!ticketClos(t)).length,miens:(tickets||[]).filter(t=>t.auteur===moi).length,archives:(tickets||[]).filter(ticketClos).length};
  const onglet=(k,l)=>CE('button',{type:'button',onClick:()=>setFiltre(k),style:{padding:'6px 12px',borderRadius:16,fontSize:12,fontWeight:700,cursor:'pointer',border:'1.5px solid '+(filtre===k?'#1e3a8a':'var(--border,#e2e8f0)'),background:filtre===k?'#1e3a8a':'var(--surface,#fff)',color:filtre===k?'#fff':'var(--text-2,#4a5568)'}},l+' ('+nb[k]+')');
  return CE('div',{className:'card',style:{maxWidth:820}},
    CE('div',{style:{display:'flex',alignItems:'center',gap:10,flexWrap:'wrap',marginBottom:4}},
      CE('h2',{style:{margin:0,fontSize:18,flex:1}},admin?'🎫 Tickets de l\'équipe':'💬 Contribuer'),
      !form&&CE('button',{type:'button',onClick:()=>setForm(true),style:{padding:'8px 14px',borderRadius:8,border:'none',background:'#1e3a8a',color:'#fff',fontWeight:700,fontSize:13,cursor:'pointer'}},'＋ Nouvelle contribution')),
    CE('p',{style:{margin:'0 0 12px',fontSize:13,color:'var(--text-3)'}},'Une idée, un souci, une question ? Dites-le ici pour améliorer l\'outil ensemble. Toute l\'équipe voit les contributions, ce qui évite les doublons ; la réponse s\'affiche dans le ticket.'),
    admin&&mailDem!==null&&CE('label',{style:{display:'flex',alignItems:'center',gap:8,fontSize:12,margin:'0 0 10px',color:'var(--text-2)',cursor:'pointer'}},
      CE('input',{type:'checkbox',checked:mailDem,onChange:async e=>{
        const v=e.target.checked;setMailDem(v);
        try{const r=await window.apiFetch('setConfig',{key:'tickets_mail_demandeur',value:v?'true':'false'});
          if(!(r&&r.ok)){setMailDem(!v);showToast('❌ '+((r&&r.error)||'Erreur'),false);}
          else showToast(v?'✉️ Le demandeur sera prévenu par mail à chaque réponse ou changement de statut (s\'il a une adresse enregistrée)':'Mails au demandeur désactivés');
        }catch(err){setMailDem(!v);showToast('❌ '+(err.message||'Erreur réseau'),false);}
      }}),
      '✉️ Prévenir le demandeur par mail à chaque réponse ou changement de statut'),
    form&&CE(FormulaireTicket,{onglets,ongletCourant,onCree:t=>{remplacer(t);setForm(false);setFiltre('miens');},onAnnuler:()=>setForm(false)}),
    CE('div',{style:{display:'flex',gap:6,flexWrap:'wrap',marginBottom:10}},onglet('ouverts','Ouverts'),onglet('miens','Mes contributions'),onglet('archives','🗄️ Archives'),
      ouverts.size>0&&CE('button',{type:'button',onClick:()=>{setOuverts(new Set());setFormsOuverts(new Set());},style:{padding:'6px 12px',borderRadius:16,fontSize:12,fontWeight:700,cursor:'pointer',border:'1.5px dashed var(--border,#e2e8f0)',background:'transparent',color:'var(--text-2,#4a5568)',marginLeft:'auto'}},'▴ Tout replier')),
    err&&CE('p',{style:{color:'#c53030',fontSize:13}},err),
    tickets===null&&!err&&CE('p',{style:{fontSize:13}},'Chargement…'),
    tickets&&liste.length===0&&CE('p',{style:{fontSize:13,color:'var(--text-3)'}},filtre==='archives'?'Aucun ticket clos.':'Aucune contribution ici pour l\'instant.'),
    liste.map(t=>{
      const ico=(TICKET_TYPES.find(x=>x[0]===t.type)||['','💬'])[1];
      const ouvert=ouverts.has(t.id);
      const original=t.doublon_de&&(tickets||[]).find(x=>x.id===t.doublon_de);
      return CE('div',{key:t.id,style:{padding:'9px 12px',marginBottom:6,borderRadius:10,border:'1px solid var(--border)',borderLeft:'4px solid '+(TICKET_COULEURS[t.statut]||'#94a3b8'),background:'var(--surface)'}},
        CE('div',{role:'button',tabIndex:0,'aria-expanded':ouvert,onClick:()=>basculer(t.id),onKeyDown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();basculer(t.id);}},
            style:{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap',cursor:'pointer',userSelect:'none'}},
          CE('span',{style:{fontSize:12,color:'var(--text-3)',width:12}},ouvert?'▾':'▸'),
          CE('span',{style:{fontSize:12,color:'var(--text-3)',fontWeight:600}},fmtDate(String(t.cree_le).slice(0,10))),
          CE('span',{style:{fontSize:10,fontWeight:800,color:'#fff',background:TICKET_COULEURS[t.statut]||'#94a3b8',borderRadius:6,padding:'1px 6px'}},t.statut),
          t.gene&&CE('span',{style:{fontSize:10,fontWeight:700,color:'#991b1b',background:'#fef2f2',borderRadius:6,padding:'1px 6px'}},t.gene),
          CE('span',{style:{fontSize:14,fontWeight:700}},ico+' '+t.titre),
          // Admin : le dernier mot est à l'auteur, il attend une réponse.
          admin&&messages&&(messages[t.id]||[]).length>0&&!messages[t.id][messages[t.id].length-1].par_admin&&!ticketClos(t)&&CE('span',{style:{fontSize:10,fontWeight:800,color:'#92400e',background:'#fef3c7',borderRadius:6,padding:'1px 6px'}},'💬 à répondre'),
          CE('span',{style:{fontSize:12,color:'var(--text-3)',marginLeft:'auto'}},t.auteur)),
        ouvert&&edition===t.id&&CE('div',{style:{marginTop:8}},
          CE(FormulaireTicket,{onglets,ticket:t,onCree:x=>{remplacer(x);setEdition('');},onAnnuler:()=>setEdition('')})),
        ouvert&&edition!==t.id&&CE('div',{style:{paddingLeft:20,marginTop:6}},
          CE('div',{style:{fontSize:13,lineHeight:1.5,color:'var(--text-2)',whiteSpace:'pre-wrap'}},t.description),
          // Modifiable par toute l'équipe tant que l'Admin n'a pas changé le statut (AG-041).
          t.statut==='Nouveau'&&CE('button',{type:'button',onClick:()=>setEdition(t.id),style:{marginTop:6,padding:'4px 10px',borderRadius:6,border:'1px solid var(--border,#e2e8f0)',background:'var(--surface,#fff)',color:'var(--text-2,#4a5568)',fontSize:12,fontWeight:600,cursor:'pointer'}},'✏️ Modifier'),
          CE('div',{style:{fontSize:11,color:'var(--text-3)',marginTop:6}},[t.type,t.onglet&&('onglet '+t.onglet),t.appareil,t.version].filter(Boolean).join(' · ')),
          original&&CE('div',{style:{fontSize:12,marginTop:6,color:'var(--text-2)'}},'↪ Doublon de « '+original.titre+' » ('+original.statut+')'),
          CE(FilTicket,{t,messages:messages?messages[t.id]:null}),
          messages&&CE(CommentaireTicket,{t,moi,admin,onMaj:remplacer}),
          admin&&ticketClos(t)&&!formsOuverts.has(t.id)&&CE('button',{type:'button',onClick:()=>setFormsOuverts(o=>new Set(o).add(t.id)),style:{marginTop:6,padding:'4px 10px',borderRadius:6,border:'1px solid var(--border,#e2e8f0)',background:'var(--surface,#fff)',color:'var(--text-2,#4a5568)',fontSize:12,fontWeight:600,cursor:'pointer'}},'⚙️ Statut et réponse…'),
          admin&&(!ticketClos(t)||formsOuverts.has(t.id))&&CE(ReponseTicket,{key:t.id+t.statut,t,tickets:tickets||[],onMaj:remplacer,onSuppr:id=>setTickets(l=>(l||[]).filter(x=>x.id!==id).map(x=>x.doublon_de===id?{...x,doublon_de:''}:x))})));
    })
  );
}

// ── Corbeille (AG-014, 25/09/2026) ─────────────────────────────────────────
// Un atelier supprimé reste 30 jours côté serveur ; restaurer le remet tel
// quel (refusé si un atelier de même identifiant a été recréé entre-temps).
// Dans shared.js depuis le 02/10/2026 : l'Admin peut l'ouvrir sur Index
// (Admin → Visibilité), l'API n'ouvre alors que getCorbeille et sa restauration.
// peutPurger (13/10/2026, AG-024) : cases à cocher et suppression définitive,
// passés par l'Admin seulement ; l'API la refuse de toute façon aux conseillers.
function VueCorbeille({peutPurger}={}){
  const[liste,setListe]=React.useState(null);
  const[sel,setSel]=React.useState(()=>new Set());
  const[jours,setJours]=React.useState(30);
  // true quand l'API ne renvoie que les ateliers de la personne (AG-034).
  const[filtre,setFiltre]=React.useState(false);
  const[err,setErr]=React.useState('');
  const[enCours,setEnCours]=React.useState('');
  function charger(){
    setErr('');
    window.apiFetch('getCorbeille')
      .then(r=>{ if(r&&r.ok){ setListe(r.ateliers||[]); setJours(r.jours||30); setFiltre(r.filtre===true); } else setErr((r&&r.error)||'Erreur'); })
      .catch(e=>setErr(e.message||'Erreur réseau'));
  }
  React.useEffect(charger,[]);
  async function restaurer(a){
    if(!confirm('Restaurer l\'atelier du '+fmtDate(a.date)+' — '+(a.thematique||a.commune||a._id)+' ?')) return;
    setEnCours(a._id);
    try{
      const r=await window.apiFetch('restaurerCorbeille',{_id:a._id});
      if(r&&r.ok){
        if(window.__entreeSauvegardee) window.__entreeSauvegardee(r.entry);
        setListe(l=>l.filter(x=>x._id!==a._id));
        showToast('✅ Atelier restauré');
      } else showToast('❌ '+((r&&r.error)||'Erreur'),false);
    }catch(e){ showToast('❌ '+(e.message||'Erreur réseau'),false); }
    finally{ setEnCours(''); }
  }
  const cocher=id=>setSel(x=>{const n=new Set(x);n.has(id)?n.delete(id):n.add(id);return n;});
  async function purger(){
    const ids=(liste||[]).map(a=>a._id).filter(id=>sel.has(id));
    if(!ids.length) return;
    if(!confirm('Supprimer définitivement '+ids.length+' atelier'+(ids.length>1?'s':'')+' ?\n\nIls ne pourront plus être restaurés.')) return;
    setEnCours('purge');
    try{
      const r=await window.apiFetch('purgerCorbeille',{ids:JSON.stringify(ids)});
      if(r&&r.ok){
        setListe(l=>l.filter(x=>!ids.includes(x._id)));setSel(new Set());
        showToast('✅ '+r.supprimes+' atelier'+(r.supprimes>1?'s':'')+' supprimé'+(r.supprimes>1?'s':'')+' définitivement');
      } else showToast('❌ '+((r&&r.error)||'Erreur'),false);
    }catch(e){ showToast('❌ '+(e.message||'Erreur réseau'),false); }
    finally{ setEnCours(''); }
  }
  const th={padding:'6px 10px',textAlign:'left',fontSize:11,color:'var(--text-2,#718096)',borderBottom:'1px solid var(--border,#e2e8f0)'};
  const td={padding:'6px 10px',fontSize:12,borderBottom:'1px solid var(--border,#f0f0f0)'};
  return CE('div',{className:'card'},
    CE('h2',{style:{marginTop:0}},'🗑️ Corbeille'),
    CE('p',{style:{fontSize:12,color:'var(--text-2,#718096)',marginTop:0}},
      'Les ateliers supprimés sont gardés '+jours+' jours, puis effacés définitivement. « Restaurer » remet l\'atelier tel qu\'il était au moment de sa suppression, avec son numéro.'
        +(filtre?' Vous voyez les ateliers que vous animiez ou co-animiez ; pour un autre, demandez à l\'administrateur.':'')),
    err&&CE('p',{style:{color:'#c53030',fontSize:13}},err),
    liste===null&&!err&&CE('p',{style:{fontSize:13}},'Chargement…'),
    liste&&liste.length===0&&CE('p',{style:{fontSize:13,color:'var(--text-2,#718096)'}},'Aucun atelier supprimé.'),
    peutPurger&&liste&&liste.length>0&&CE('div',{style:{display:'flex',alignItems:'center',gap:10,flexWrap:'wrap',margin:'4px 0 10px'}},
      CE('label',{style:{fontSize:12,display:'flex',alignItems:'center',gap:6,cursor:'pointer'}},
        CE('input',{type:'checkbox',checked:sel.size>0&&sel.size===liste.length,onChange:e=>setSel(e.target.checked?new Set(liste.map(a=>a._id)):new Set())}),'Tout cocher'),
      CE('button',{disabled:!sel.size||!!enCours,onClick:purger,style:{padding:'5px 12px',fontSize:12,fontWeight:700,border:'1px solid #c53030',color:sel.size?'#fff':'#c53030',background:sel.size?'#c53030':'transparent',borderRadius:6,cursor:sel.size?'pointer':'default',opacity:sel.size?1:.5}},
        enCours==='purge'?'…':'🗑️ Supprimer définitivement ('+sel.size+')')),
    liste&&liste.length>0&&CE('div',{style:{overflowX:'auto'}},
      CE('table',{style:{width:'100%',borderCollapse:'collapse'}},
        CE('thead',null,CE('tr',null,[...(peutPurger?['']:[]),'Atelier','Commune','Conseiller','Supprimé le','Par',''].map((h,i)=>CE('th',{key:i,style:th},h)))),
        CE('tbody',null,liste.map(a=>CE('tr',{key:a._id},
          peutPurger&&CE('td',{style:{...td,width:28}},CE('input',{type:'checkbox','aria-label':'Cocher pour supprimer définitivement',checked:sel.has(a._id),onChange:()=>cocher(a._id)})),
          CE('td',{style:td},CE('strong',null,fmtDate(a.date)+(a.horaire?' '+a.horaire:'')),' — ',a.thematique||'—',
            // Détails pour repérer l'atelier (02/10/2026) : numéro, statut, lieu, orienteur, public.
            CE('div',{style:{fontSize:11,color:'var(--text-2,#718096)',marginTop:2}},
              [a._n?'#'+a._n:'',a.statut,a.lieu?'📍 '+a.lieu:'',a.orienteur?'🤝 '+a.orienteur:'',a.public].filter(Boolean).join(' · ')||'—')),
          CE('td',{style:td},a.commune||'—'),
          CE('td',{style:td},a.conseiller||'—'),
          CE('td',{style:td},fmtDate(String(a.supprime_le).slice(0,10))+' '+String(a.supprime_le).slice(11,16)),
          CE('td',{style:td},a.supprime_par||'—'),
          CE('td',{style:{...td,textAlign:'right'}},
            CE('button',{disabled:!!enCours,onClick:()=>restaurer(a),style:{padding:'4px 10px',fontSize:12,fontWeight:700,border:'1px solid #1e3a8a',color:'#1e3a8a',background:'transparent',borderRadius:6,cursor:'pointer'}},
              enCours===a._id?'…':'↩ Restaurer'))
        )))
      )
    ),
    CE(CorbeilleCollegueSeule,null)
  );
}


function VueNouveautes({onVu}){
  // Ce qui était non lu à l'ouverture reste marqué « Nouveau » le temps de
  // la visite ; la pastille, elle, s'éteint tout de suite.
  const vuAvant=React.useRef(lireNouveautesVues()).current;
  React.useEffect(()=>{if(onVu)onVu();},[]);
  // Du plus récent au plus ancien par date, puis par numéro (demande du 02/10/2026).
  const liste=nouveautesDeLaPage().sort((a,b)=>String(b.date).localeCompare(String(a.date))||b.id-a.id);
  // Titres repliables (02/10/2026) : clic sur le titre pour déplier/replier.
  // Toutes repliées à l'ouverture ; les non lues restent repérées par
  // l'étiquette « Nouveau » et la bordure rouge.
  const[ouverts,setOuverts]=React.useState(()=>new Set());
  const basculer=id=>setOuverts(o=>{const x=new Set(o);x.has(id)?x.delete(id):x.add(id);return x;});
  return CE('div',{className:'card',style:{maxWidth:760}},
    CE('h2',{style:{margin:'0 0 4px',fontSize:18}},'🆕 Nouveautés'),
    CE('p',{style:{margin:'0 0 16px',fontSize:13,color:'var(--text-3)'}},'Ce qui a changé dans l\'outil, du plus récent au plus ancien.'),
    liste.map(n=>CE('div',{key:n.id,style:{padding:'9px 12px',marginBottom:6,borderRadius:10,border:'1px solid var(--border)',borderLeft:`4px solid ${n.id>vuAvant?'#dc2626':'var(--border)'}`,background:'var(--surface)'}},
      CE('div',{role:'button',tabIndex:0,'aria-expanded':ouverts.has(n.id),onClick:()=>basculer(n.id),
          onKeyDown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();basculer(n.id);}},
          style:{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap',cursor:'pointer',userSelect:'none'}},
        CE('span',{style:{fontSize:12,color:'var(--text-3)',width:12}},ouverts.has(n.id)?'▾':'▸'),
        n.id>vuAvant&&CE('span',{style:{fontSize:10,fontWeight:800,color:'#fff',background:'#dc2626',borderRadius:6,padding:'1px 6px'}},'Nouveau'),
        CE('span',{style:{fontSize:14,fontWeight:700}},n.titre),
        n.admin&&CE('span',{style:{fontSize:10,fontWeight:700,color:'#1e3a8a',background:'#dbeafe',borderRadius:6,padding:'1px 6px'}},'Admin')
      ),
      ouverts.has(n.id)&&CE('div',{style:{fontSize:13,lineHeight:1.5,color:'var(--text-2)',marginTop:6,paddingLeft:20,whiteSpace:'pre-line'}},n.texte)
    ))
  );
}

// ── Bandeau « nouvelle version » (16/11/2026) ────────────────────────────────
// Le déploiement écrit version.json (scripts ?v= de index.html et admin.html) ;
// la page le lit hors cache et compare avec ce qu'elle a chargé (pagePerimee,
// utils.js). Pas un appel à l'API : getAll ne connaît pas la version des pages.
// Fichier absent (serveur de test) ou injoignable : rien à l'écran, la page
// reste utilisable. Le bandeau ne bloque rien ; « Recharger » refait la demande
// de la page au serveur, l'avertissement de saisie en cours s'applique.
function verifierPagePerimee(){
  try{
    if(typeof fetch!=='function'||typeof document==='undefined'||typeof pagePerimee!=='function')return;
    const page=/admin\.html$/.test(location.pathname)?'admin':'index';
    const chargees=Array.from(document.querySelectorAll('script[src*="?v="]')).map(s=>s.getAttribute('src'));
    fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(v=>{
      if(!v||!pagePerimee(chargees,v[page])||document.getElementById('bandeau-version'))return;
      const b=document.createElement('div');b.id='bandeau-version';b.setAttribute('role','status');
      b.style.cssText='position:fixed;top:0;left:0;right:0;z-index:99999;background:#1e3a8a;color:#fff;padding:10px 14px;font:600 13px/1.4 system-ui,sans-serif;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;box-shadow:0 2px 8px rgba(0,0,0,.25)';
      b.append('🔄 Une nouvelle version de l\u2019application est disponible.');
      const btn=document.createElement('button');btn.type='button';btn.textContent='Recharger';
      btn.style.cssText='background:#fff;color:#1e3a8a;border:none;border-radius:6px;padding:6px 14px;font:700 13px system-ui,sans-serif;cursor:pointer';
      btn.onclick=()=>location.reload();
      b.appendChild(btn);document.body.appendChild(b);
    }).catch(()=>{});
  }catch(_){}
}
if(typeof window!=='undefined'&&typeof document!=='undefined'){
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',verifierPagePerimee);else verifierPagePerimee();
}
