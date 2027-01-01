# Chantiers en cours — Ateliers CD47 NextStep

**Années chargées selon le mois (01/01/2027)** : janvier à septembre N-1 et N, octobre à décembre N et N+1 ; détail et bloc AG-081 dans NEWGEN. À confirmer à l'écran. Archives 2022-2025 (AG-080) en production le 01/01/2027 : sélecteur alimenté par les données ; import depuis l'Admin NEWGEN.

## À vérifier en session de codage — couverture historique des bilans (30/12/2026)

- Constat en production : `Admin → Dashboard → Bilans → Trimestre`, années 2025 et 2026 chargées, un filtre individuel appliqué. Les quatre trimestres 2025 affichent un résultat vide alors que 2026 contient de l’activité. Couverture réelle de 2025 inconnue ; aucun défaut de calcul établi. L'application a été créée en 2025 (déclaré par l'utilisateur) : 2024 hors périmètre, pas une anomalie.
- Contrôle à faire : dater le premier enregistrement effectif dans la BDD Alwaysdata (définition confirmée par l'utilisateur le 30/12/2026), distinguer date d'enregistrement et date de l'atelier le plus ancien, vérifier la fiabilité des métadonnées et les éventuels imports ; faire calculer un agrégat seul en lecture seule par l'utilisateur, sans lire les lignes ni les sauvegardes. Suivre `ChoixAnnees`, `VueBilans`, le filtre animateur/co-animateur et le chargement effectif des années (client `4db0a0c`, API commune NEWGEN). Distinguer année sans saisie, historique incomplet/non chargé et absence d'activité réelle ; vérifier sur jeux fictifs, et pour le réel uniquement par agrégats affichés (règles 33 et 59 MD-LIB).
- Si un écart de chiffres est démontré, ouvrir l'AGORA de NEWGEN avant correction (critère 7). Aucun chiffre individuel, fichier RH ou export conservé ici. Ne pas modifier le code sur la seule base du constat.

**État au 05/12/2026, 20:49 (Paris) — suivi des collègues, EN PRODUCTION.** Fiches partagées au serveur
(tables `collegues`, `collegues_passages`, `collegues_corbeille`), conservées 12 mois, Corbeille 30 jours restaurable par tout
conseiller (page « Collègues » et onglet 🗑️ Corbeille), année de naissance facultative, valeurs suggérées. Décisions de
l'utilisateur (05/12) : tout conseiller voit et modifie toutes les fiches comme les ateliers ; pas d'attente du DPD ; pas
d'interrupteur Admin ; confirmation sur la ✕ du volet. NEWGEN `main` : serveur `2f5b8c1` (API déployée ✅ ; pages relancées à la
main après une panne GitHub, ✅) puis écran porté `0c8c70b` (pages ✅) ; NextStep `main` `8dda8ea` (pages ✅). **Restent** :
inscription au registre RGPD (`ateliers-backups`) des tables `collegues*` (12 mois ; Corbeille 30 jours), séparation de la
copie locale par compte (Codex, AG-076), règle des homonymes sans année dans un collage, bouton « Supprimer la fiche » à
remonter en haut de la fiche (mobile). Annonce « Nouveautés » : après la démo du 08/12/2026, accord explicite sur le texte
requis. Aucun chiffre du suivi dans le bilan mensuel avant l'audit de la règle 33. Piège : ne jamais `git add -A` dans un
worktree où `node_modules` est un lien symbolique.

État au **29/11/2026** — Garde-fou cache-busting, base `main` `1032c44`. Le contrôle découvre les
références locales `?v=` dans les balises script/link des pages HTML à la racine, dont `ts.html`. Il
vérifie aussi l'appel différé de `xlsxstyle.js` dans `admin_app.js`, en plus de son préchargement
dans `admin.html`. Les chargements différés qui portent leur version dans `vendor/` restent hors
contrôle. Seules les références versionnées présentes aux deux extrémités de la plage sont comparées.
Test fictif exécuté avant le garde-fou en CI. Tests locaux sous Node 20 : 342 succès ; Playwright :
76 succès. Les deux mutations (retrait de `ts.html`, comparaison inversée) ont été rejetées après
un passage témoin réussi, puis les copies restaurées. Rejeu du tri : `d4a8193` est rejeté pour
`ts.html` ; la plage `d4a8193^..1032c44` passe après le rattrapage déjà publié. Aucun HTML à corriger.
Même garde-fou et même test dans NEWGEN, 5 écarts de parité existants et voulus.

État au **25/11/2026, 18:50** (Paris), `main` `a547830` (NEWGEN `e65a450`), pages ✅ 17:45 UTC, `shared.js` v331 : **Archives des tickets** (formulaire Admin des tickets clos replié, « ▴ Tout replier », même changement que NEWGEN) et étape « Attendre l'artefact Pages » dans `deploy.yml` (suivi dans le `CHANTIERS.md` de NEWGEN). Précédent : état au **25/11/2026, 18:15** (passation), base `main` `976461c` (NEWGEN `9efefbc` ; MD-LIB `7dfba7a`). **En ligne ici, ✅ 17:05** : fil de discussion des tickets (commentaires de l'Admin et de l'auteur, sans changer le statut), structures partenaires co-animatrices, volet corrigé (choisir un conseiller ne ferme plus le volet), annonce Nouveautés 42 ; le fil des tickets a besoin de l'API de NEWGEN (déployée ✅ 17:01). Le reste du suivi est dans le `CHANTIERS.md` de NEWGEN (état précis de la publication des pages NEWGEN, règles à approuver). **Ancien en-tête du 23/11 ci-dessous.** État au **23/11/2026** (relu par « pull »), base `main` `3c25c10` (NEWGEN `9a2907c` ; MD-LIB `8fb44d5`). **Arrivé depuis le 21/11** : mémoire « déjà lu » au serveur pour Nouveautés, tickets et pastille des nouveaux ateliers (AG-066, revue Codex corrigée, ouvert) ; ateliers ouverts depuis les mails de rappel ; commit indiqué dans `version.json`. Suivi dans le `CHANTIERS.md` de NEWGEN. **20/11, en production** : liens Partage47 (AG-065, clos), volet en onglets Détail / Reporting, QR visible sur téléphone, liens `/public.php` refusés, liste « Validées » des Anomalies retirée, pastille des nouveaux ateliers retenue d'une visite à l'autre ; suivi détaillé dans le `CHANTIERS.md` de NEWGEN. Avant : **AG-063 clos le 19/11** : « Avis par
atelier » en graphes (période ou atelier), même code que NEWGEN ; règles dans le `CHANTIERS.md` de NEWGEN.
**AG-065 (19/11)** : liens Partage47 dans le volet Détail, même code que NEWGEN (suivi là-bas). Le 17/11 :
annonce AGORA « publiée dans <dépôt> » et relecteur de l'autre éditeur (Claude ↔ Codex) dans `CLAUDE.md` et `AGENTS.md`.
Arrivé le 16/11 :
catégories « Durée vide » et « Planifié, date passée » dans Anomalies (AG-061, clos) ; bandeau « nouvelle version » (jamais vu en vrai, non annoncé) ; durées vides remplies à 1 h 30 dans la base
commune (AG-062, 168 sur 339, tous conseillers, clos) ; l'API garde la durée en base quand une page ancienne l'envoie vide.
`scripts/check-chantiers.sh` alerte aussi au-delà de 30 Ko (MD-LIB 8ter). Parité vérifiée (5 écarts voulus).
Avant (15/11) : CI en parallèle ; (13/11) vacances scolaires (AG-057), connexions reconnues par les gestionnaires de mots
de passe (règle 69), Nouveautés 39 et 40, rendez-vous Outlook au téléphone (AG-058), mot de passe imposé aussi à l'Admin (AG-059/060).
Avant : page TS sans filtre « Ouvert à tous » (AG-053), tuile « Copie de nuit » (AG-052, clos).

**Clôture Codex — 21/11/2026** : repartir d'un `main` propre, actualisé par
`fetch` puis `merge --ff-only`, sans réappliquer d'anciens brouillons. Relire
`AGENTS.md`, les consignes communes et le `CHANTIERS.md` de NEWGEN.
AG-061/062/063/065 sont clos, sans nouveau réaudit. **AG-066** : réponse amendée
dans `ATELIERS_NEWGEN/AGORA.md` (21/11) après examen de la livraison NEWGEN
`7ba83ef` : secours local par compte, acquittement après chargement des tickets,
validation des dates à corriger. Au contrôle de `8164798`, le nouveau client
AG-066 n'est pas encore sur ce `main` : portage puis parité à vérifier.
Suite : l'auteur corrige les écarts et livre le portage, sans nouveau tour
automatique de revue (règle 58). Aucun code modifié ni test produit NextStep
relancé par cette clôture ; contrôles NEWGEN et limites dans AGORA.
Aucune nouvelle règle convenue non écrite (règle 32) ; règles 73 à 75 de MD-LIB
relues, déjà inscrites. La suite du bilan mensuel reste dans NEWGEN.

**Consignes communes** : lire `MD-LIB/collaboration.md` et les consignes locales.
L'annonce **✅ TÂCHE TERMINÉE** est déjà dans cet `AGENTS.md` et dans MD-LIB
(`9c4f349`, règle 18) ; une session déjà ouverte doit relire explicitement les
sources. Les autres projets se mettent à jour au prochain pull, sans propagation groupée.
**Suite** : reprendre `ATELIERS_NEWGEN/CHANTIERS.md` et son `AGORA.md` actualisés ;
les vérifications, limites et blocages communs y sont tenus. Aucun test produit
relancé pour cette passation documentaire.

NextStep (équipe) et NEWGEN (utilisateur) parlent à
la même API Alwaysdata et à la même base depuis la bascule du 25/09/2026 :
**les restes communs** (registres, audit trimestriel, sauvegardes,
sécurité, import Outlook à valider, rubrique Nouveautés) et les
décisions partagées (AG-002 sur le prêt multi-jours, interrupteur « login »,
déconnexion à 30 min) **sont tenus dans `ATELIERS_NEWGEN/CHANTIERS.md`**.
Ici, seulement ce qui est propre à NextStep.
Passation à tenir à jour : retirer les tâches terminées en conservant les
invariants ; garder le fichier (`MD-LIB/collaboration.md`, règle 8ter).

**Ménages des 26/09, 16/10 et 26/10/2026** : époque GAS (banc, doublage,
relevés de pertes, AG-003 à AG-008, bascule), récit des livraisons et doublons
du `CLAUDE.md` retirés — `git log -p CHANTIERS.md`.

---

## Reste ouvert

- **Bac à sable NextStep** (AG-033, en ligne le 27/10/2026) :
  `…alwaysdata.net/sandbox/nextstep/`, publié par `deploy-sandbox.yml` de NEWGEN
  (mode d'emploi : section « Branche de travail » du `CLAUDE.md`). Vérifications
  restantes : `ATELIERS_NEWGEN/CHANTIERS.md`.
- **Parité avec NEWGEN (AG-015)** : 5 écarts au 16/10/2026, tous voulus
  (dont l'Historique : chacun garde son design, décision du 26/09). Suivi et
  **ordre de push (NextStep d'abord)** : `CHANTIERS.md` d'ATELIERS_NEWGEN,
  section parité — le compte fait foi là-bas, pas ici.
- **Lisibilité des couleurs de la Frise du parc** : jamais vérifiée à l'œil.

## ⚠️ Pièges connus

- **« Ordinateurs prêtés » vidé au premier enregistrement** (signalé le
  23/09 sur les deux projets, non reproduit, cause inconnue). Hypothèse non
  vérifiée : molette de la souris sur le champ numérique encore actif. Si ça
  revient : demander si le champ affiche vide ou « 0 ».
- **Un affichage peut calculer juste sur une mauvaise valeur** : le champ
  Admin « Stock ordinateurs » a affiché la valeur saisie pendant que tout le
  calcul tournait sur 10 (22/09, époque GAS). Après toute modification du
  stock ou de la config, vérifier qu'une alerte de conflit cite bien le
  nouveau nombre — aucune suite ne le voit.

## Points à ne pas défaire

- **Bilan trimestriel (AG-032, `6ba579d`, validé à l'écran le 26/10/2026)** :
  mêmes définitions que NEWGEN — couverture affichée, avis sur tous les avis
  avec « Sans réponse », communes normalisées, année non chargée = message sans
  chiffre. Détail : `ATELIERS_NEWGEN/CHANTIERS.md` et son `AGORA.md`.
- **`_id` fourni par le client et gardé tant que l'envoi n'a pas réussi** :
  rejouer une écriture remplace, ne duplique pas. Le cycle enregistré en
  double du 23/09 (16 lignes au lieu de 8, chaque clic tirait de nouveaux
  `_id`) ne peut plus se reproduire.
- Déjà dans `CLAUDE.md` (« Couche d'appel ») et verrouillés par les tests :
  écritures jamais doublées (lectures muettes doublées à 7 s), plafonds,
  aucun appel superflu — le drapeau maintenance voyage dans `getAll`, et
  `e2e/appels.test.js` verrouille aussi l'écran de maintenance.
- **Synchro de fond suspendue** quand l'onglet est caché (`app.js:543`,
  `admin_app.js:469`) : relancer dans le vide n'ajoute que des appels.
- **Stockage navigateur préfixé** (`APP_NS = 'nextstep'`, `utils.js:317`) :
  l'origine `maswaddpt47-cmyk.github.io` est partagée avec NEWGEN et GDINV2,
  et `localStorage` n'est pas cloisonné par chemin.
- **Logique du matériel dans `logic.js` seul** (`periodePretMateriel`,
  `occupeCreneauMateriel`…), chargée avant `shared.js` par les deux pages
  (NEWGEN aussi depuis le lot 0 d'AG-015).

## Pistes d'amélioration

Règle 22 de `MD-LIB/collaboration.md`. Ne pas reproposer une piste écartée sans fait nouveau.

**Proposées, en attente** : tenues dans `CHANTIERS.md` d'ATELIERS_NEWGEN (mêmes interfaces, même base).
CI accélérée **faite le 15/11/2026** (`e2e` en parallèle de `test`, ici et dans NEWGEN ; avant : 1 min 51 s, gain attendu ~15 s,
non mesuré) ; cache de Chromium non fait (12 s au mieux).

**Écartées** (date — piste — raison)
- 03/10/2026 — lien d'abonnement agenda pour les partenaires — « pour l'instant » (utilisateur).
- 03/10/2026 — tri des onglets d'après les compteurs d'usage — « pour l'instant ».
- 03/10/2026 — aide « Premiers pas » pour un nouvel arrivant — « pour l'instant ».

## Retest du 25/11/2026 — reprise de NextStep sur l'API et la base communes

Version testée : fb198587e501bf2a39b7ea06cf08f0913e2e1cae
Données : fictives
Verdict : partiel
Preuves :
- Diff ca0dded → fb19858 lu : aucun fichier d'import, d'export, de sauvegarde ou de stockage (0 sur `api/`, `scripts/`, `.sql`, copie, sauvegarde). Seuls changent le client (`shared.js` v331, `app.js`, `admin_app.js`, tests) et `deploy.yml` (étape « Attendre l'artefact Pages », permission `actions: read`). Restauration complète non rejouée : la chaîne de reprise n'est pas touchée ici.
- Tests à ce SHA : Node utils 171, logic 121, contract 14, reseau 14 ; navigateur 76 passés (dont `tickets-fil` et `structures`), 0 échec.
- Reprise commune : la restauration d'une base ancienne sous le code 6ebf0ad (API partagée) est prouvée dans le `CHANTIERS.md` de NEWGEN (14/14 sur données fictives). Les parcours de NextStep qui en dépendent (fil des tickets, structures partenaires) sont couverts par ses tests navigateur sur API simulée de forme complète (règle 74).
- Déploiement des pages relevé : run 544 ✅ (17:45 UTC, a547830, avec l'étape d'attente) ; fb19858 est un commit de documentation, sans déploiement attendu.
Limites :
- Pages github.io inaccessibles depuis cette session (proxy, 403) : accès Pages et CORS vers la production non éprouvés ; les parcours conseiller et admin n'ont pas été rejoués sur la production ni sur une base restaurée réelle (tests navigateur sur API simulée, pas sur l'API PHP restaurée).
- L'étape d'attente de l'artefact est non concluante : un déploiement ✅ ne prouve pas qu'elle ait servi (échecs intermittents par rafales).
- Bascule de reprise commune (Pages + API sur une même origine de secours) non essayée. Aucune « référence validée » : décision de l'utilisateur.

## Retest du 25/11/2026 (2ᵉ passage) — reprise de NextStep sur l'API et la base communes, version 238e3ac

Version testée : 238e3ac32a2ee407ad7b5cd6227f3ac3b1e13781
Données : fictives
Verdict : partiel
Preuves :
- Diff : depuis fb19858 (1er retest), seul `CHANTIERS.md` change (+15 lignes). Depuis ca0dded : client (`shared.js` v331, `app.js`, `admin_app.js`, tests) et `deploy.yml` ; aucun fichier d'import, d'export, de sauvegarde ou de stockage (0 sur `api/`, `scripts/`, `.sql`). Restauration complète non rejouée : la chaîne de reprise n'est pas touchée ici.
- Rejoué à ce SHA : Node utils 171, logic 121, contract 14, reseau 14 ; navigateur 76 passés, 0 échec.
- Reprise commune : restauration d'une base ancienne sous le code NEWGEN 39aee62 rejouée (14/14, voir le `CHANTIERS.md` de NEWGEN). Les parcours de NextStep qui en dépendent (fil des tickets, structures partenaires) sont couverts par ses tests navigateur sur API simulée de forme complète (règle 74).
Limites :
- `github.io` inaccessible depuis la session (proxy, 403) : accès Pages et CORS vers la production non éprouvés ; parcours conseiller et admin non rejoués sur l'API PHP restaurée (API simulée seulement) ni sur la production.
- Étape « Attendre l'artefact Pages » toujours non concluante ; bascule de reprise commune (Pages + API d'une origine de secours) non essayée.
- Aucune « référence validée » : décision de l'utilisateur.

## Retest du 26/11/2026 — reprise commune NEWGEN et NextStep en local

Version testée : 238e3ac32a2ee407ad7b5cd6227f3ac3b1e13781
Données : fictives
Verdict : partiel
Preuves :
- [V] Le 26/11/2026 vers 00 h 03 (Paris), base fictive créée avec NEWGEN `04095c1`, exportée par `mariadb-dump` puis restaurée dans une base MariaDB 10.11 neuve. Avant l'essai, la cible contenait le ticket fictif et la table `tickets_messages` était absente.
- [V] Chromium a ouvert NextStep `238e3ac` et utilisé l'API PHP NEWGEN `39aee62`, servie sur la même origine locale. Le parcours Admin a lu le ticket restauré et sa réponse d'avant sauvegarde, puis ajouté un commentaire. L'application a affiché le commentaire. Une requête MariaDB a confirmé une seule ligne correspondante dans la cible et l'absence de la table de messages dans la base source.
Limites :
- La reprise fonctionnelle commune est vérifiée en local pour ce parcours Admin. La récupération de la copie chiffrée hors site et la bascule sur l'hébergement de secours, dont CORS si les origines diffèrent, restent à vérifier. Les URL de test sont locales. La production et les références techniques sont conservées.

## Retest du 26/11/2026 — NextStep `4b50e37` sur l'API commune (D-016)

Version testée : 4b50e37fa1b194f1ef00a701560bb96164ca907e
Données : fictives
Verdict : partiel
Preuves :
- Diff `ca0dded` → `4b50e37` : le client envoie la structure partenaire séparément et lit le fil des tickets. Le déploiement Pages attend désormais la visibilité de son artefact, avec `actions: read`. Import, export et sauvegarde gardent leurs mécanismes existants. Depuis `238e3ac`, seul `CHANTIERS.md` évolue. L'étape d'attente est identique à celle éprouvée sur NEWGEN avec artefact visible au 3e appel et absent après 12 appels fictifs.
- Sur la même API PHP NEWGEN `067d0a8` et la même base MariaDB fictive, le conseiller NextStep a relu la structure enregistrée depuis NEWGEN et ajouté un commentaire au ticket historique. L'Admin NextStep a relu les trois messages, dont la réponse antérieure au fil et les ajouts effectués depuis les deux clients. Le statut est resté « En cours ». La base compte un atelier avec la structure, un ticket et trois messages distincts. Le contrôle de la base et des copies est consigné dans `ATELIERS_NEWGEN/CHANTIERS.md`.
- Pages Index et Admin répondent HTTP 200 en lecture seule. Les deux applications partagent l'origine `https://maswaddpt47-cmyk.github.io`. Avec cette origine Pages et l'origine API distincte, routées exclusivement vers localhost dans Chromium, les 10 requêtes observées ont reçu l'en-tête CORS attendu. La preuve d'accès HTTP porte sur les pages publiques actuelles.
Limites :
- Les droits de publication Pages du compte de secours et la bascule effective restent à vérifier. Si le secours utilise un autre hôte Pages, l'origine doit être autorisée par l'API et les deux clients doivent viser la bonne URL d'API avant l'essai. Première étape : vérifier les droits du compte de secours et les URL prévues, puis rejouer les parcours conseiller et Admin sur cet hébergement avec des données fictives.

## Retest du 26/11/2026 — exercice de secours NEWGEN et NextStep (renvoi)

Version testée : 238e3ac32a2ee407ad7b5cd6227f3ac3b1e13781
Données : fictives
Verdict : partiel
Preuves :
- Exercice commun, résultats **déclarés par l'utilisateur** et consignés dans le `CHANTIERS.md` de NEWGEN (bloc « Retest du 26/11/2026 — exercice de secours », `eb70f13`) : étapes 1 à 8 « OK » (déclaré, non vérifié par une session), étape 9 « aucune personne habilitée ».
- Concerne NextStep : étape 8, hébergement de secours préparé ; bascule = changer `API_PROD_URL` (`utils.js` de NextStep) et l'origine autorisée de la nouvelle API.
Limites :
- Bascule non essayée, seulement préparée ; accès Pages et CORS vers l'hébergement de secours non éprouvés.
- Risque « aucune personne habilitée autre que l'utilisateur » accepté par lui le 26/11/2026.
- Aucune « référence validée » : décision de l'utilisateur.

**29/11/2026 — tri par ordre de saisie dans l'Historique (même changement que NEWGEN)** : boutons « Date » et « Saisie » (tri sur `_n`). `d4a8193` + `50bcf97`, `utils.js` v73, `shared.js` v332, déploiement ✅ ; **validé à l'écran par l'utilisateur le 29/11**. Détail et pièges dans le `CHANTIERS.md` de NEWGEN.

## Retest du 02/12/2026 — reprise ciblée

Version testée : b490e15a71934843677462245e7a5f0562c7bfa6
Données : fictives
Verdict : partiel
Preuves : Le diff depuis 03ea8c0 touche l’Historique et le contrôle de déploiement. Les 179 tests Node passent, dont les quatre cas Git fictifs du garde-fou de cache. Sur API simulée et en Chromium isolé, le conseiller et l’admin voient les années 2026 et 2027 sur les tuiles et peuvent alterner les tris Date et Saisie. Les deux pages publiques répondent en HTTP 200, le manifeste Pages identifie le SHA testé et l’API commune annonce l’origine Pages actuelle dans son en-tête CORS.
Limites : Le diff ne change ni l’API et la base communes, ni les imports, exports ou sauvegardes. La restauration commune complète n’a donc pas été rejouée. Lors d’un exercice de bascule, vérifier les habilitations Pages et le CORS de l’origine de secours, puis rejouer les deux parcours sur la base de secours fictive.

**30/11/2026 — cloche « nouveaux ateliers » : chacun les siens, l'Admin tous (même changement que NEWGEN).** Index : seulement les nouveaux ateliers à son nom (animés ou co-animés) ; page Admin inchangée. Détail, limites et tests dans le `CHANTIERS.md` de NEWGEN.

## Retest du 06/12/2026 — reprise sur le delta du suivi des collègues
Version testée : e8d5e5ebbd069a69db4bf8d123c2f9a883945b85
Données : fictives
Verdict : échec
Testeur : Codex, session du 06/12/2026
Preuves : Lecture du delta depuis `b490e15`. CI verte pour [Node, e2e Playwright, test et garde-fou de cache](https://github.com/maswaddpt47-cmyk/ateliers-cd47_NextStep/actions/runs/47677661006) au SHA `e8d5e5ebbd069a69db4bf8d123c2f9a883945b85` et [api-tests PHP de l’API commune sur MySQL jetable](https://github.com/maswaddpt47-cmyk/ATELIERS_NEWGEN/actions/runs/47682037021) au SHA NEWGEN `44427255d5bc391d5af7037f3148a4274325f6e9`. Sur une seule instance MySQL 8 isolée et avec l’API NEWGEN commune, `mysqldump` et la restauration de la copie fictive issue du schéma `10d455a` ont rendu 0. À l’ouverture de la version actuelle, les tables du suivi passent de 0 à 3. Les 5 ateliers et leurs champs d’origine, les 3 comptes, la configuration témoin et la table de garde correspondent à la copie (`cmp` 0). Chromium sur les deux chemins Pages reproduits en HTTPS local a connecté les quatre profils testés (Conseiller et Admin dans chaque client), avec 5 ateliers relus en HTTP 200. CORS a permis la lecture depuis l’origine commune GitHub Pages et bloqué côté navigateur la lecture depuis l’origine tierce fictive malgré HTTP 200. Dans chaque client, une création et un rattachement par l’interface, puis le rejeu strict du rattachement depuis l’autre client, ont donné 1 fiche et 1 passage par cas sans doublon. Chaque client a supprimé une fiche et restauré celle supprimée par l’autre (HTTP 200, 1 passage restauré et 0 perdu dans chaque cas). État partagé final de ce parcours : 2 fiches, 2 passages, 0 en Corbeille. Le passage Chromium groupé a rendu 2 après interruption du harnais pendant l’attente du corps de la réponse de déconnexion. Le contrôle des déconnexions en série a rendu 0, avec HTTP 200 et 1 → 0 clé de copie nominative dans chaque client. Purge sur connexion réussie (code 0) : 4 → 2 fiches et passages de test, 2 → 1 entrée en Corbeille. Le cas récent et celui de l’atelier déplacé restent, le passage ancien d’atelier disparu et le passage ancien sans date sortent. Les 2 fiches témoins restent. Le mode local `scripts/durees-vides.php supprimer` a rendu 0 deux fois. Seule la table `durees_vides_20261116` disparaît, le journal gagne une ligne au total, les autres tables sont identiques (`cmp` 0), dont 1 durée vide sur 5. Cloche au premier chargement, avec le n° 1 déjà vu : Conseiller 2/2 (n° 2 et 4, animation et co-animation), Admin 3/4 (n° 2, 3 et 4). Le n° 5 attribué à l’Admin lui-même est filtré dans les deux clients (`utils.js:746`).
Limites : Exercice de secours hébergé non chronométré. Accès Pages, Alwaysdata, dépôt de copies et clé à confirmer par la personne habilitée. Aucune donnée réelle lue. Pages et CORS rejoués localement, sans bascule hébergée ni workflow SSH. Les suites déjà couvertes par la CI, les parcours d’import et d’export CSV, `bilan --chiffres` et l’arrivée de nouveaux ateliers pendant une session ouverte n’ont pas été rejoués.


## Retest du 06/12/2026 — correction de la cloche Admin
Version testée : 98766dc5cabf81dbf0f7dd3a0bdce61fbae40678
Données : fictives
Verdict : réussi
Testeur : Claude, session ccr-a3cd0f54-lu0ewj, 06/12/2026
Preuves : delta depuis 92c0e8a limité à utils.js, utils.test.js et la version de utils.js dans les pages (v87 → v88) ; CI de ce SHA citée sans relance : Semgrep, Push on main, Deploy to GitHub Pages : success ; `node --check utils.js` code 0 ; `node --test utils.test.js` code 0 (« cloche au premier chargement » : Admin 4 sur 4 [2, 3, 4, 5], Conseiller 2 sur 2 [2, 4], sans identité 0) ; mutation (exclusion `e.conseiller !== moi` rétablie dans `nouveauxDepuis`) : le test Admin échoue, copie restaurée (`git status` propre) ; reprise (migration, suivi des collègues, Corbeille, purge) : voir le bloc du 06/12/2026.
Limites : test unitaire sur jeu fictif seulement ; pas de rendu de la cloche au navigateur ni de parcours de bout en bout ; aucune donnée réelle ; page Admin sur téléphone non vue.

## Retest du 09/12/2026 — droits et connexion
Version testée : d96b07c94f97e97dd39a5cb3d4fb32a00e0d0252
Données : fictives
Verdict : échec
Testeur : Codex, session du 09/12/2026
Preuves : Delta depuis `98766dc`. Sur une seule base MySQL fictive avec l’API PHP commune, Chromium a ouvert les deux clients. Pour chaque client, une seule authentification HTTP 200 mène le conseiller vers Index, l’Admin et le superviseur vers Admin, sans second formulaire. Le superviseur figure dans le menu Index comme décidé le 08/12 (AG-079). Après retrait, le menu passe de 4 à 3 noms, le conseiller retiré ne peut plus se connecter et ses anciens jetons sont révoqués. L’Admin et le superviseur gardent leurs comptes même retirés de la liste d’activité. Pour chaque client, le conseiller et le superviseur obtiennent chacun 8 refus d’API (HTTP 200, `ok:false`) sur les actions dédiées de Listes, Sauvegardes, Connexions et purge de la Corbeille. L’Admin passe, purge 1 atelier fictif par client et crée une copie locale fictive, listée depuis l’autre client (intégrité de l’archive, `gzip -t` 0). **Écarts qui motivent l’échec** : le serveur accepte encore deux écritures génériques de Listes par le superviseur, avec modification constatée à la relecture depuis les deux clients (`api/lib/api.php:44–47,153–161,222–224` et `api/lib/ecriture.php:483–490` dans NEWGEN). Les valeurs fictives ont été remises à leur état initial. L’accueil Index écarte bien le superviseur (3 tuiles, 1 atelier). La Roadmap l’écarte du filtre mais affiche 9 participations au lieu de 2. Le Planning l’affiche en Mois et Semaine. Le Dashboard affiche sa barre (2 catégories au lieu de 1). Atelier témoin du superviseur : 7 participations. Roadmap `shared.js:6226–6238`, Planning `shared.js:6005,6017`, Dashboard `shared.js:6754,7527`. Premier passage code 2 sur des sélecteurs du harnais de Planning et Dashboard. Contrôles restants repris avec ces sélecteurs corrigés, code 1 pour écarts mesurés, aucun contrôle interrompu lors de cette reprise. CI verte citée sans relance : [Pages (Node, cache-busting, Playwright)](https://github.com/maswaddpt47-cmyk/ateliers-cd47_NextStep/actions/runs/48140439275) au SHA testé. API commune vérifiée côté NEWGEN au SHA `f93a57f80770571644cc4e206d1ca8c55378db2e` par la [CI du bac à sable sur MySQL jetable](https://github.com/maswaddpt47-cmyk/ATELIERS_NEWGEN/actions/runs/48140457277).
Limites : Aucun accès réel lu. Clients exécutés dans Chromium avec routage local, sans accès à Pages ni à Alwaysdata. Exercice de reprise, parcours général du suivi des collègues, restauration de Corbeille, accès Admin désactivé et changement de mot de passe non rejoués.

## Retest du 09/12/2026 — correction des droits de Listes et des vues d'activité
Version testée : 9551ed7e9dabba2c5afecc7abd466333cbe8aae3
Données : fictives
Verdict : échec
Testeur : Codex, session du 09/12/2026
Preuves : Delta depuis `d96b07c` : droits de Listes et vues d’activité, tests et versions de cache, avec documentation de retest et métadonnées de parité côté NEWGEN. Même base MySQL fictive avec les comptes conseiller, superviseur et Admin du premier retest. L’API commune fournit toujours les deux ateliers témoins (2 et 7 participations). Sur HTTP local, `setConfig` et `saveConfig` refusent la clé canonique testée au conseiller et au superviseur (2 refus chacun), l’Admin passe (2 écritures persistées). La lecture des chemins d’écriture de Listes accessibles par session n’a identifié que ces deux actions génériques. **Écart qui motive l’échec** : les deux actions acceptent encore des variantes de la clé que MySQL considère équivalentes. Les 4 écritures d’un superviseur sont acceptées et constatées à la relecture depuis chaque client (HTTP 200, `ok:true`). Le conseiller est refusé. La comparaison d’autorisation et la collation de la base diffèrent (`api/lib/api.php:166–170`, `api/lib/ecriture.php:478–489`, `api/lib/schema.sql:56–60`, dans NEWGEN). Les valeurs fictives initiales ont été restaurées et relues après chaque essai. Les trois vues passent dans Chromium, côté Index et Admin : Roadmap 2 participations, Planning 0 présence du superviseur en Mois et Semaine, Dashboard 1 catégorie et 2 participations. L’atelier témoin du superviseur contribue 0 dans les trois vues. `app.js:301,922–927` et `admin_app.js:242,738–742`. Premier passage code 2 avec écarts d’autorisation mesurés et une mesure des vues perturbée par l’initialisation de session et le temps d’animation. Reprise ciblée des seules vues restantes après correction du harnais, code 0. CI verte citée sans relance : [Pages (Node, Playwright, cache)](https://github.com/maswaddpt47-cmyk/ateliers-cd47_NextStep/actions/runs/48273148348) au SHA testé et [déploiement de l’API commune](https://github.com/maswaddpt47-cmyk/ATELIERS_NEWGEN/actions/runs/48273440284) au SHA NEWGEN `3c5ece19f18ad9c4e0d791eaa341e9bd6b56f594`, tests PHP, copie de l’API et vérification de réponse réussis.
Limites : Rejeu limité au delta des deux défauts, sur l’API et les clients locaux. Connexion unique, orientation par rôle, retrait d’un conseiller, droits Admin généraux et actions dédiées déjà vérifiés le 09/12. Aucune donnée réelle ni accès direct à Alwaysdata. Variantes de clés et cas d’animation en équipe hors du jeu testé non vérifiés.

## Retest du 09/12/2026 — correction des variantes de clé de Listes
Version testée : 6f9a00470863598d2b90648cb85da7ad7d20665d
Données : fictives
Verdict : réussi
Testeur : Codex, session du 09/12/2026
Preuves : Depuis `9551ed7`, le client gagne le lien « Espace conseiller » et la prise en charge de Mentimeter. Les droits restent appliqués par l’API commune, dont le correctif depuis `3c5ece1` touche `api/lib/api.php` et `api-tests/api.test.php`. Rejeu HTTP sur la même base MySQL fictive et les mêmes comptes actifs du premier retest, avec les deux identifiants de site. Pour chaque site et chaque action (`setConfig`, `saveConfig`), le conseiller et le superviseur ont chacun 10/10 refus explicites (HTTP 200, `ok:false`) sans changement de la table `config` : une clé canonique et neuf variantes, dont sept équivalentes en MySQL `utf8mb4_unicode_ci`. Le superviseur écrit les quatre clés exactes de la liste fermée (4/4) et se voit refuser les quatre variantes testées d’une clé de cette liste. Le conseiller est refusé sur les quatre clés autorisées au superviseur, conformément au contrôle de rôle. L’Admin passe 5/5, avec la clé de Listes témoin et les quatre clés de configuration. Écritures positives relues en SQL, valeurs fictives remises à l’état initial après chaque essai, table `config` strictement identique avant/après. Rejeu code 0, aucun écart. Lecture des chemins de clés dans NEWGEN : `api/lib/api.php:51,157–170,232–237` mène aux deux seules écritures génériques de Listes identifiées. `getConfig` filtre des clés en lecture (`api/lib/api.php:621–628`). `marquerLu` valide des clés pour la table `lectures` (`api/lib/lectures.php:83–88,119–123`). Le contrôle de clés dans `api/lib/import.php:333–335` valide le format d’import. CI verte citée sans relance : [Pages (Node, Playwright, cache)](https://github.com/maswaddpt47-cmyk/ateliers-cd47_NextStep/actions/runs/48329494385) au SHA testé et [déploiement de l’API commune](https://github.com/maswaddpt47-cmyk/ATELIERS_NEWGEN/actions/runs/48359720426) au SHA NEWGEN `42b52f46d5b26fadc69e701336a4413b9f2cd586`, tests PHP, copie de l’API et vérification de réponse réussis.
Limites : Contrôle des écritures via l’API HTTP locale. Les vues d’activité, les parcours de connexion et les actions dédiées déjà validés sont hors de ce rejeu. Vérification du déploiement API par GitHub Actions, sans accès direct à Alwaysdata. Aucune donnée réelle lue.
