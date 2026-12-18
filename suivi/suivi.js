/*
 * Suivi des cours – liaison entre une page de cours et l'application de suivi de Pierrick Briand (version 4.7.1).
 * À appeler en tête de page (avant le code du cours) :
 *   <script src="https://pierrickbriand.github.io/outils-ia-pedagogie/suivi/suivi.js"></script>
 * Ce que fait ce script, sans rien changer au cours lui-même :
 *  – à la première ouverture, il demande « Qui êtes-vous ? » et propose la liste de la classe (« Camille D. ») ;
 *    l'étudiant reçoit un code personnel (affiché, et envoyé par e-mail s'il donne son adresse), régénérable par e-mail ;
 *  – il ajoute ce code et la promotion à chaque envoi vers COURS.envoi_url, avec le titre et l'adresse du cours ;
 *  – il demande les dates des séances de la promotion de l'étudiant ;
 *  – il propose les noms de la classe dans les champs « NOM Prénom » du groupe ;
 *  – il affiche « Mes notes » (avec « Nouvelle note ») quand l'étudiant est identifié ;
 *  – version 3 : pour un étudiant identifié, il envoie au plus une fois par minute un signal de progression
 *    (séance, diapositive, avancement affiché par la page, onglet visible ou non). Jamais le contenu des réponses.
 *    L'étudiant en est informé (fenêtre « Qui êtes-vous ? », puis un message unique pour ceux déjà identifiés) ;
 *  – version 3.1 : à l'ouverture, les fenêtres du cours et du suivi s'affichent l'une après l'autre ;
 *  – version 3.2 : faute de frappe probable dans l'e-mail (outloook.fr, gmial.com…) : correction proposée avant l'envoi ;
 *  – version 3.3 : envoi réessayé tout seul quand l'Atelier est occupé (fin de séance) ; « Mes notes » limité au cours ; ancien code valable jusqu'à l'usage du nouveau.
 *  – version 3.4 : sur téléphone, le bouton « Mes notes » passe en bas à gauche (il ne cache plus le haut de la page).
 *  – version 3.5 : « C’est mon nom » (l’enseignant est prévenu) ; « Ce n’est pas moi » dans « Mes notes » ; durée de conservation annoncée.
 *  – version 3.6 : guidage par le formateur : quand il allume « Guider les étudiants », la page suit sa diapositive ; « Naviguer seul » pour décrocher.
 *  – version 3.7 : appel : quand le formateur ouvre l’appel, l’étudiant identifié signale sa présence (« Je suis là »).
 *  – version 4.5 : changement d’appareil. Sur un appareil vide, la copie de l’Atelier est reprise toute seule (sans fenêtre) : le moteur ne
 *    montre plus l’écran du groupe. Un appareil qui a déjà du travail garde la fenêtre « Retrouver votre travail ? ». L’Atelier renvoie un
 *    numéro de copie (rev) à chaque copie : window.SUIVI.etat().copie.rev le donne au moteur, qui le renvoie dans chaque envoi (champ base).
 *    window.SUIVI.copie() donne la copie reçue après identification. À l’écran du code, « Copier » et « Télécharger » (le jour de sa création).
 *  – version 4.4 : « Mon nom n’est pas dans la liste » ne ferme plus la fenêtre pour toujours : l’étudiant donne son nom, l’enseignant est prévenu,
 *    et la fenêtre revient à chaque ouverture tant qu’aucun nom n’est choisi. Mode test du formateur (?test=formateur : rien n’est enregistré,
 *    valable pour l’onglet). Interface pour le moteur : window.SUIVI (état, heure de la dernière copie réussie, rouvrir la fenêtre, « Ce n’est pas moi »)
 *    et l’évènement « suivi:etat » à chaque changement.
 *  – version 4.3.1 : en mode « Tous ensemble », la page interroge l'Atelier toutes les 2,5 s (4 s en guidage libre, 15 s sans guidage).
 *  – version 4.3 : guidage « Tous ensemble » (le formateur le déclenche ; la page suit son écran sans pouvoir s'en écarter) et invitation « Le rejoindre » pour un étudiant qui navigue seul quand le formateur change d'écran.
 *  – version 4.2.1 : guidage. Un étudiant dont la page s'ouvre (ou démarre) alors que le formateur guide déjà est placé sur son écran ; avant, il restait sur la couverture jusqu'au prochain changement d'écran du formateur.
 *  – version 4.2 : copie de sauvegarde. Pour un étudiant identifié, la page envoie à l'Atelier une copie de son travail (réponses, journal, groupe) : 30 secondes au plus entre deux envois, seulement si le contenu a changé. Sur un autre appareil ou un navigateur vide, l'étudiant peut reprendre sa copie (jamais d'écrasement sans son accord). Information unique pour tous les étudiants déjà identifiés.
 *  – version 4.1 : « Comment je serai évalué » rejoint les boutons du menu « Parcours » (Module, Journal, Sauvegarde) quand la page est fabriquée avec le moteur v82 ou plus ; les pages plus anciennes gardent le bouton en haut à droite.
 *  – version 4.0 : bouton « Comment je serai évalué » (critères et barème des travaux notés, pour tous) ; « Mes notes » montre les points critère par critère.
 *  – version 3.9 : lien « Vos données » (page d’information RGPD) dans « Qui êtes-vous ? », « Mes notes » et le message sur l’avancement.
 *  – version 3.8 : fenêtres au bandeau de l’Atelier du formateur (bleu clair et dessin) sur les pages à la charte Poppins ; les autres chartes ne changent pas.
 *  – 4.5.4 : textes plus courts dans « Qui êtes-vous ? » (introduction et e-mail) ; après « Prévenir mon enseignant », le message ne promet plus que l'étudiant peut travailler (certains cours exigent un nom de la liste). Aucun changement de fonctionnement.
 *  – 4.6.4 : sur téléphone (600 px et moins), les boutons du bas (« Mes notes », « ← Mes cours ») se posent juste au-dessus de la barre du bas du cours, à sa hauteur réelle (deux lignes comprises), au lieu d'un décalage fixe de 72 px qui la chevauchait ; sans barre (écran de départ), ils se posent près du bord.
 *  – 4.7.1 : compte d’essai du formateur : à la connexion, l’Atelier (5.348.0) lui envoie sa propre liste de la classe (son nom et deux
 *    coéquipiers fictifs) ; elle remplace la liste publique dans les champs du groupe, pour ce seul navigateur. Rien ne change pour les étudiants.
 *  – 4.7.0 : « Mes notes » : sous une note qui a une copie annotée (champs « code » et « copie » de l’Atelier 5.269.0), un bouton « Voir ma copie annotée » télécharge le PDF. L’Atelier ne le remet qu’à l’étudiant identifié, note publiée ; sans réponse valable, un message dit que la copie n’est pas disponible. Les cours à compte par e-mail la trouvent dans « Mon compte ».
 *  – 4.6.6 : étudiant connecté par son compte : plus jamais la liste des noms à sa place. Le 25 novembre, l’Atelier était occupé par les inscriptions d’une classe entière : la reconnaissance, tentée une seule fois, échouait et « Qui êtes-vous ? » s’ouvrait. Elle réessaie maintenant seule, sans fenêtre. Dans un cours à compte par e-mail (drapeau « compte » de la liste, Atelier 5.257.0), un étudiant sans nom voit un renvoi vers « Mon compte », la liste restant en second choix.
 *  – 4.6.5 : l’appel se ferme seul (Atelier 5.246.0). Dans les deux dernières minutes, le bandeau d’appel de l’étudiant qui ne s’est pas encore signalé passe à l’orange avec un compte à rebours, recalé à chaque relecture sur le temps restant donné par l’Atelier (jamais sur l’horloge de l’appareil). Un étudiant déjà signalé ne voit rien.
 *  – 4.6.3 : étudiant à compte par e-mail : une seule pastille « ← Mes cours » (avec un point quand une nouvelle note est publiée) ; « Mes notes » et le prénom ne sont plus dans le cours, les notes se lisent sur « Mon compte ». Les autres cours gardent la carte de 4.6.2.
 *  – 4.6.2 : les boutons du haut de page (« Mes cours », « Mes notes », « Comment je serai évalué ») sont réunis dans une seule carte, avec le prénom de l'étudiant connecté.
 *  – 4.6.1 : cours à compte par e-mail : un lien « Mes cours » (vers /compte) à côté de « Mes notes », pour revenir à la liste de ses cours.
 *  – 4.6.0 : cours à compte par e-mail. Si la page « Mon compte » du site a gardé le code personnel de l'étudiant dans ce navigateur, il est reconnu sans fenêtre « Qui êtes-vous ? » (un seul essai par cours et par navigateur). Sans compte dans le navigateur, rien ne change. Le lien « Vos données » ouvre maintenant la page des mentions du site (pierrickbriand.fr).
 *  – 4.5.2 : si l'Atelier répond « lien inconnu » (nom libéré, code supprimé), l'appareil se déconnecte seul, le travail reste sur l'appareil et la fenêtre « Qui êtes-vous ? » s'ouvre. Plus de faux « Atelier injoignable » dans ce cas.
 *  – 4.5.3 : habillage des fenêtres du suivi aux couleurs du site (verre, bouton arrondi, entrée en douceur, sans mouvement si l'appareil le demande). Aucun changement de fonctionnement.
 *  – 4.5.1 : le code d'un lien ?c=… est retiré de la barre d'adresse dès que l'Atelier a répondu (code reconnu ou non).
 * Les anciens liens personnels (?e=…) et ?p=… restent reconnus. Si ce script ne se charge pas, le cours fonctionne comme avant.
 */
(function () {
  'use strict';
  var q = {};
  try { new URLSearchParams(location.search).forEach(function (v, k) { q[k] = v; }); } catch (e) {}
  var C = function () { return window.COURS || {}; };
  // 4.4 : mode test du formateur. Valable pour l'onglet ouvert ; aucune identité lue ni écrite, aucun envoi.
  var TEST = false;
  try { if (q.test === 'formateur') sessionStorage.setItem('suivi-test', '1'); TEST = sessionStorage.getItem('suivi-test') === '1'; } catch (e) { TEST = q.test === 'formateur'; }
  var cle = function () { return 'suivi-lien-' + (C().app_id || C().cle || location.pathname); };
  var f0 = window.fetch;
  var LIEN_DONNEES = 'https://pierrickbriand.fr/mentions.html#donnees';
  var lienDonnees = function () { return ' <a href="' + LIEN_DONNEES + '" target="_blank" rel="noopener">Vos données</a>'; };

  function lire() {
    var o = {};
    if (TEST) return o;
    try { o = JSON.parse(localStorage.getItem(cle()) || '{}') || {}; } catch (e) { o = {}; }
    if (q.e && /^[a-z0-9]{6,20}$/i.test(q.e)) o.e = q.e;
    if (q.p) o.p = String(q.p).slice(0, 40);
    if (q.c && /^[a-z0-9]{6,12}$/i.test(q.c)) o.cNeuf = String(q.c).toUpperCase();
    return o;
  }
  function ecrire(o) { if (TEST) return; try { localStorage.setItem(cle(), JSON.stringify(o)); } catch (e) {} }
  function E() { return C().envoi_url || ''; }
  function poster(corps) {
    return f0.call(window, E(), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(corps), redirect: 'follow' })
      .then(function (r) { return r.json(); });
  }
  function lireGet(params) { return f0.call(window, E() + (E().indexOf('?') < 0 ? '?' : '&') + params).then(function (r) { return r.json(); }); }

  // Complète les envois et la lecture des séances, seulement vers l'adresse d'envoi du cours.
  if (typeof f0 === 'function') {
    window.fetch = function (url, opt) {
      try {
        var u = typeof url === 'string' ? url : '';
        if (E() && u && u.indexOf(E()) === 0) {
          var L = lire();
          if (opt && String(opt.method).toUpperCase() === 'POST' && typeof opt.body === 'string') {
            var b = JSON.parse(opt.body);
            if (!b.action) {
              if (L.c) b.code = L.c;
              if (L.e) b.etu = L.e;
              if (L.p) b.promo = L.p;
              b.titre = b.titre || C().etiquette || C().titre || document.title;
              b.ecole = b.ecole || C().ecole || '';
              b.page = location.origin + location.pathname;
              var o2 = {}; for (var k in opt) o2[k] = opt[k];
              o2.body = JSON.stringify(b); opt = o2;
            }
          } else if (/[?&]seances=1/.test(u) && !/[?&]app=/.test(u)) {
            url = u + '&app=' + encodeURIComponent(C().app_id || '') + (L.p ? '&p=' + encodeURIComponent(L.p) : '');
          }
        }
      } catch (e) { /* en cas de doute, l'envoi part tel quel */ }
      // Version 3.3 : quand l'Atelier répond « occupé » (toute la classe envoie en même temps), on réessaie tout seul, 4 fois au plus.
      var envoi = E() && typeof url === 'string' && url.indexOf(E()) === 0 && opt && String(opt.method).toUpperCase() === 'POST';
      if (envoi && TEST) { try { return Promise.resolve(new Response(JSON.stringify({ ok: false, test: true, err: 'mode test : rien n’est enregistré' }), { headers: { 'Content-Type': 'application/json' } })); } catch (x) { return Promise.reject(new Error('mode test')); } }
      if (!envoi) return f0.call(window, url, opt);
      var essai = function (n) {
        return f0.call(window, url, opt).then(function (r) {
          return r.clone().json().then(function (j) {
            if (j && j.retry && n < 4) return new Promise(function (ok) { setTimeout(ok, 2000 + Math.random() * 6000); }).then(function () { return essai(n + 1); });
            return r;
          }, function () { return r; });
        });
      };
      return essai(1);
    };
  }

  /* ---------- Présentation ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function nombre(n) { return String(Math.round((+n || 0) * 100) / 100).replace('.', ','); }
  var styleFait = false;
  function style() {
    if (styleFait) return; styleFait = true;
    var st = document.createElement('style');
    st.textContent =
      '#suivi-btns{position:fixed;right:16px;top:12px;z-index:9000;display:flex;gap:8px;align-items:center}' +
      '#suivi-eval{font:600 13px/1.2 Inter,system-ui,sans-serif;background:#fff;color:var(--accent,#1F3D66);border:1px solid var(--accent,#1F3D66);border-radius:20px;padding:8px 14px;box-shadow:0 4px 16px rgba(0,0,0,.12);cursor:pointer}' +
      '.suivi-fen .crit{width:100%;border-collapse:collapse;margin:6px 0 4px;font-size:14px}.suivi-fen .crit td{border-top:1px solid #E3E6EE;padding:6px 4px;vertical-align:top}.suivi-fen .crit td.pt{text-align:right;white-space:nowrap;font-weight:600}.suivi-fen .crit small{display:block;color:#56627A;font-size:12px}' +
      '.suivi-fen h3{margin:16px 0 2px;font-size:16px}' +
      '#suivi-btns.carte{flex-wrap:wrap;justify-content:flex-end;max-width:min(380px,calc(100vw - 32px));padding:10px 12px;border-radius:20px;background:rgba(255,255,255,.88);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.9);box-shadow:0 8px 28px rgba(31,61,102,.2)}' +
      '#suivi-btns.carte button,#suivi-btns.carte a{box-shadow:none}' +
      '#suivi-nom{flex:1 0 100%;font:600 12px/1.2 Inter,system-ui,sans-serif;color:var(--accent,#1F3D66);padding:0 4px 2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '#suivi-cours{font:600 13px/1.2 Inter,system-ui,sans-serif;background:#fff;color:var(--accent,#1F3D66);border:1px solid var(--accent,#1F3D66);border-radius:20px;padding:8px 14px;box-shadow:0 4px 16px rgba(0,0,0,.12);text-decoration:none}' +
      '#suivi-cours i{display:inline-block;width:8px;height:8px;border-radius:50%;background:#A8425A;margin-left:7px;vertical-align:1px}' +
      '#suivi-notes{font:600 13px/1.2 Inter,system-ui,sans-serif;background:var(--accent,#1F3D66);color:#fff;border:1px solid rgba(255,255,255,.5);border-radius:20px;padding:8px 14px;box-shadow:0 4px 16px rgba(0,0,0,.18);cursor:pointer}' +
      '#suivi-notes b{display:inline-block;margin-left:6px;background:#fff;color:var(--accent,#1F3D66);border-radius:10px;padding:1px 7px;font-size:12px}' +
      '#suivi-notes.neuf{background:#A8425A}' +
      '.suivi-voile{position:fixed;inset:0;background:rgba(20,30,50,.55);z-index:9500;display:flex;align-items:flex-start;justify-content:center;padding:40px 16px;overflow:auto}' +
      '.suivi-fen{background:#fff;color:#1B2740;border-radius:14px;max-width:520px;width:100%;padding:24px;font:15px/1.5 Inter,system-ui,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.3)}' +
      '.suivi-fen h2{margin:0 0 8px;font-size:21px}.suivi-fen p{margin:8px 0}.suivi-fen .p{color:#56627A;font-size:13px}' +
      '.suivi-fen label{display:block;font-weight:600;font-size:13px;margin:14px 0 4px}' +
      '.suivi-fen select,.suivi-fen input{font:inherit;width:100%;box-sizing:border-box;padding:9px 10px;border:1px solid #C9CFDC;border-radius:8px;background:#fff;color:#1B2740}' +
      '.suivi-fen .b{font:inherit;font-weight:600;margin:16px 8px 0 0;border:1px solid #1F3D66;background:#1F3D66;color:#fff;border-radius:8px;padding:9px 16px;cursor:pointer}' +
      '.suivi-fen .b.s{background:#fff;color:#1F3D66}.suivi-fen .l{background:none;border:0;padding:0;margin:12px 14px 0 0;font:inherit;font-size:13px;color:#1D6F69;text-decoration:underline;cursor:pointer}' +
      '.suivi-fen .code{font:700 30px/1 ui-monospace,Menlo,monospace;letter-spacing:.18em;background:#F3F3F6;border-radius:10px;padding:14px;text-align:center;margin:12px 0}' +
      '.suivi-fen .m{min-height:1.2em;color:#A8425A;font-size:13px;margin-top:10px}.suivi-fen .n{border-top:1px solid #D8DCE6;padding:12px 0}.suivi-fen .v{font-size:18px;font-weight:700}' +
      '#suivi-info{position:fixed;left:16px;right:16px;bottom:96px;z-index:9000;max-width:380px;background:#fff;color:#1B2740;border:1px solid #D8DCE6;border-radius:12px;padding:12px 14px;font:14px/1.45 Inter,system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.18)}' +
      '#suivi-info p{margin:0 0 8px}#suivi-info button{font:inherit;font-weight:600;border:1px solid #1F3D66;background:#1F3D66;color:#fff;border-radius:8px;padding:6px 14px;cursor:pointer}' +
      '@media (max-width:600px){#suivi-btns{top:auto;right:auto;left:12px;bottom:calc(72px + env(safe-area-inset-bottom,0px));flex-direction:column;align-items:flex-start}#suivi-btns.carte{flex-direction:row;justify-content:flex-start;max-width:calc(100vw - 24px)}#suivi-notes,#suivi-eval{padding:7px 12px}}' +
      // 3.8 : bandeau de l’Atelier du formateur pour les pages à la charte Poppins
      '.suivi-fen.atelier{font-family:Poppins,Inter,system-ui,sans-serif;padding-top:0;overflow:hidden}' +
      '.suivi-fen.atelier>h2:first-child{margin:0 -24px 12px;padding:24px 150px 20px 24px;background:#C9E2F7 url(\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27330%27 height=%27150%27 viewBox=%270 0 330 150%27%3E%3Cpath d=%27M20 150V82a62 62 0 0 1 124 0v68z%27 fill=%27%231F3D66%27/%3E%3Cpath d=%27M228 96l84-6 18 60H222z%27 fill=%27%235BC2B4%27/%3E%3Ccircle cx=%27178%27 cy=%2762%27 r=%2758%27 fill=%27%23fff%27/%3E%3Crect x=%27144%27 y=%2754%27 width=%2768%27 height=%2716%27 rx=%278%27 fill=%27%23A8425A%27/%3E%3C/svg%3E\") no-repeat right 14px bottom/auto 62px;color:#1F3D66;font-weight:600;min-height:40px}' +
      '@media (max-width:420px){.suivi-fen.atelier>h2:first-child{padding-right:24px;background-image:none}}' +
      '#suivi-guide{position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:9001;font:600 13px/1.3 Inter,system-ui,sans-serif;background:#1F3D66;color:#fff;border-radius:20px;padding:7px 8px 7px 14px;box-shadow:0 4px 16px rgba(0,0,0,.2);display:flex;align-items:center;gap:10px;white-space:nowrap;max-width:calc(100vw - 24px)}' +
      '#suivi-guide button{font:inherit;background:#fff;color:#1F3D66;border:0;border-radius:14px;padding:5px 10px;cursor:pointer;white-space:nowrap}' +
      '#suivi-appel{position:fixed;left:50%;top:56px;transform:translateX(-50%);z-index:9001;font:600 14px/1.35 Inter,system-ui,sans-serif;background:#1D6F69;color:#fff;border-radius:14px;padding:10px 10px 10px 16px;box-shadow:0 6px 20px rgba(0,0,0,.22);display:flex;align-items:center;gap:12px;max-width:calc(100vw - 24px)}' +
      '#suivi-appel button{font:inherit;background:#fff;color:#1D6F69;border:0;border-radius:10px;padding:7px 12px;cursor:pointer;white-space:nowrap}' +
      '#suivi-appel.alerte{background:#B45309}#suivi-appel.alerte button{color:#8A3A06}' +
      '.suivi-voile{-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);background:rgba(20,33,59,.5);animation:suivi-fond .35s ease-out}' +
      '.suivi-fen{position:relative;background:rgba(255,255,255,.9);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border-radius:24px;box-shadow:0 8px 32px rgba(31,61,102,.18),inset 0 1px 0 rgba(255,255,255,.95);font-family:Poppins,Inter,system-ui,sans-serif;animation:suivi-entre .45s cubic-bezier(.2,.8,.2,1)}' +
      '.suivi-fen::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;background:linear-gradient(135deg,#fff 0%,rgba(255,255,255,.3) 45%,rgba(255,255,255,0) 80%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude}' +
      '.suivi-fen select,.suivi-fen input{border-radius:12px}' +
      '.suivi-fen a{color:#1D6F69}' +
      '.suivi-fen .b{border-radius:999px;padding:12px 24px;transition:transform .15s ease-out,filter .15s ease-out}' +
      '.suivi-fen .b:active{transform:scale(.96);filter:brightness(.92);transition:none}' +
      '.suivi-fen .b.s{background:#EEEAFB;border-color:#EEEAFB;color:#2E2A6B}' +
      '@keyframes suivi-fond{from{opacity:0}to{opacity:1}}@keyframes suivi-entre{from{opacity:0;transform:translateY(24px) scale(.98)}to{opacity:1;transform:none}}' +
      '@media (prefers-reduced-motion:reduce){.suivi-voile,.suivi-fen{animation:none}.suivi-fen .b{transition:none}}' +
      '@media print{#suivi-nom,#suivi-cours,#suivi-btns,#suivi-notes,.suivi-voile,#suivi-info,#suivi-guide,#suivi-appel,#suivi-test{display:none!important}}';
    document.head.appendChild(st);
  }
  function fenetre(html) {
    style();
    var v = document.querySelector('.suivi-voile');
    if (!v) { v = document.createElement('div'); v.className = 'suivi-voile'; document.body.appendChild(v); }
    var atl = false; try { atl = /Poppins/.test(getComputedStyle(document.documentElement).getPropertyValue('--font')); } catch (e) {}
    v.innerHTML = '<div class="suivi-fen' + (atl ? ' atelier' : '') + '" role="dialog" aria-modal="true">' + html + '</div>';
    return v;
  }
  // Version 3.1 : une seule fenêtre à la fois à l'ouverture de la page.
  // Ordre : « Qui êtes-vous ? », puis « Bon retour » ou « Vous reprenez… » (moteur du cours), puis « Quoi de neuf », puis l'information sur le suivi.
  // Les cartes du moteur restent dans la page, seulement masquées tant qu'une fenêtre passe avant elles : rien n'est perdu.
  function file() {
    if (document.getElementById('suivi-file')) return;
    var st = document.createElement('style'); st.id = 'suivi-file';
    st.textContent = 'body:has(.suivi-voile) #where,body:has(.suivi-voile) #news,body:has(#where) #news{display:none!important}' +
      'body:has(.suivi-voile) #suivi-info,body:has(#where) #suivi-info,body:has(#news) #suivi-info{display:none!important}';
    document.head.appendChild(st);
  }
  function fermer() { var v = document.querySelector('.suivi-voile'); if (v) v.remove(); }
  function msg(t) { var m = document.querySelector('.suivi-fen .m'); if (m) m.textContent = t; }
  var DOMAINES = ['gmail.com', 'outlook.fr', 'outlook.com', 'hotmail.fr', 'hotmail.com', 'live.fr', 'live.com', 'yahoo.fr', 'yahoo.com', 'icloud.com', 'orange.fr', 'free.fr', 'sfr.fr', 'laposte.net', 'wanadoo.fr', 'msn.com', 'gmx.fr', 'proton.me', 'protonmail.com'];
  function distance(a, b) {
    var d = []; for (var i = 0; i <= a.length; i++) { d[i] = [i]; for (var k = 1; k <= b.length; k++) d[i][k] = i ? Math.min(d[i - 1][k] + 1, d[i][k - 1] + 1, d[i - 1][k - 1] + (a[i - 1] === b[k - 1] ? 0 : 1)) : k; }
    return d[a.length][b.length];
  }
  function suggestionEmail(e) {
    var m = /^([^@\s]+)@([^@\s]+)$/.exec(String(e || '').trim().toLowerCase()); if (!m) return '';
    var dom = m[2]; if (DOMAINES.indexOf(dom) >= 0) return '';
    if (dom === 'gmail.fr') return m[1] + '@gmail.com';
    var mieux = '', md = 3;
    for (var i = 0; i < DOMAINES.length; i++) { var k = distance(dom, DOMAINES[i]); if (k < md) { md = k; mieux = DOMAINES[i]; } }
    return mieux ? m[1] + '@' + mieux : '';
  }

  /* ---------- « Qui êtes-vous ? » ---------- */
  var LISTE = null;
  var COMPTE = false; // 4.6.6 : vrai si le cours utilise le compte par adresse e-mail (réponse « liste » de l'Atelier 5.257.0)
  function recue(r) { LISTE = (r && r.ok !== false && r.etudiants) || []; COMPTE = !!(r && r.compte); }
  // 4.6.6 : un seul endroit décide de la fenêtre d'un étudiant sans nom. Cours à compte : renvoi vers « Mon compte » ; autres cours : la liste, comme avant.
  function sansNom() {
    var L = lire(); if (TEST || L.c || L.e) return;
    if (COMPTE) return fenCompte();
    if (LISTE && LISTE.length) accueil();
  }
  function fenCompte() {
    if (AUTO) return; // reconnaissance en cours : aucune fenêtre
    var connu = !!codeCompte(), adr = (/(^|\.)pierrickbriand\.fr$/.test(location.hostname) ? '' : 'https://pierrickbriand.fr') + '/compte';
    var v = fenetre((connu
      ? '<h2>Ce cours n’est pas encore dans votre compte</h2><p class="p">Retournez à «\u00a0Mes cours\u00a0», puis ajoutez ce cours avec le code de classe donné par votre formateur. Votre travail reste enregistré sur cet appareil.</p>'
      : '<h2>Ouvrez votre compte</h2><p class="p">Ce cours s’ouvre depuis «\u00a0Mon compte\u00a0»\u00a0: saisissez votre adresse e-mail, puis le code reçu par e-mail. Votre travail reste enregistré sur cet appareil.</p>') +
      '<button class="b" type="button" data-a="compte">' + (connu ? '← Mes cours' : 'Ouvrir Mon compte') + '</button>' +
      (LISTE && LISTE.length ? '<br><button class="l" type="button" data-a="liste">Mon formateur m’a déjà inscrit\u00a0: choisir mon nom</button>' : ''));
    v.onclick = function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-a');
      if (a === 'compte') location.href = adr;
      if (a === 'liste') accueil();
    };
  }
  function accueil() {
    var nw = document.getElementById('news'); if (nw) nw.remove(); // un nouvel étudiant n'a pas besoin des nouveautés
    var opts = LISTE.map(function (x) { return '<option value="' + esc(x.id) + '">' + esc(x.label) + (x.pris ? ' (déjà choisi)' : '') + '</option>'; }).join('');
    var v = fenetre('<h2>Qui êtes-vous ?</h2><p class="p">Choisissez votre nom une seule fois. Votre enseignant voit votre avancement et vos travaux, gardés dans son Atelier jusqu’à la fin de l’année scolaire.' + lienDonnees() + '</p>' +
      '<label for="s-nom">Votre nom</label><select id="s-nom"><option value="">choisir…</option>' + opts + '</select>' +
      '<label for="s-mail">Votre e-mail (conseillé)</label><input id="s-mail" type="email" autocomplete="email" placeholder="prenom.nom@exemple.fr">' +
      '<p class="p">Il sert uniquement à vous envoyer votre code personnel et vos notes, et à retrouver un code perdu. Sans e-mail, un code perdu ne peut pas être récupéré.</p>' +
      '<button class="b" type="button" data-a="moi">C’est moi</button>' +
      '<br><button class="l" type="button" data-a="code">J’ai déjà un code</button><button class="l" type="button" data-a="absent">Mon nom n’est pas dans la liste</button><div class="m" aria-live="polite"></div>');
    v.onclick = function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-a'); if (!a) return;
      if (a === 'absent') return absent(); // 4.4 : ne contourne plus la fenêtre
      if (a === 'code') return saisirCode('');
      if (a === 'corr') { v.querySelector('#s-mail').value = e.target.getAttribute('data-v'); v._mailVu = ''; return msg('Adresse corrigée. Cliquez sur « C’est moi ».'); }
      var id = v.querySelector('#s-nom').value, mail = v.querySelector('#s-mail').value.trim();
      if (!id) return msg('Choisissez votre nom dans la liste.');
      // Version 3.2 : faute de frappe probable. Un second clic sur « C’est moi » garde l’adresse telle quelle.
      var sg = suggestionEmail(mail);
      if (sg && v._mailVu !== mail) {
        v._mailVu = mail;
        var m = v.querySelector('.m');
        if (m) m.innerHTML = 'Vouliez-vous dire <b>' + esc(sg) + '</b>\u00a0? <button class="l" type="button" data-a="corr" data-v="' + esc(sg) + '">Oui, corriger</button><br>Sinon, cliquez de nouveau sur « C’est moi ».';
        return;
      }
      var x = LISTE.filter(function (y) { return y.id === id; })[0];
      if (x && x.pris) return saisirCode(id);
      e.target.disabled = true; msg('Un instant…');
      poster({ action: 'identifier', app: C().app_id, id: id, email: mail }).then(function (r) {
        e.target.disabled = false;
        if (r && r.ok) return montrerCode(r, !!mail);
        if (r && r.err === 'pris') return saisirCode(id);
        msg(r && r.err === 'e-mail invalide' ? 'Cette adresse e-mail ne semble pas valide.' : 'Impossible pour l’instant. Vérifiez votre connexion et réessayez.');
      }).catch(function () { e.target.disabled = false; msg('Impossible pour l’instant. Vérifiez votre connexion et réessayez.'); });
    };
  }
  // 4.4 : nom absent de la liste. L'étudiant donne son nom, l'enseignant est prévenu ; la fenêtre reviendra à la prochaine ouverture.
  var ABSENT_VU = false;
  function absent() {
    var v = fenetre('<h2>Votre nom n’est pas dans la liste</h2><p class="p">Indiquez votre nom\u00a0: votre enseignant sera prévenu et vous ajoutera. Vous choisirez ensuite votre nom à la prochaine ouverture du cours.</p>' +
      '<label for="s-anom">Nom</label><input id="s-anom" autocomplete="family-name" maxlength="60">' +
      '<label for="s-apre">Prénom</label><input id="s-apre" autocomplete="given-name" maxlength="60">' +
      '<button class="b" type="button" data-a="prevenir">Prévenir mon enseignant</button><button class="b s" type="button" data-a="retour">Retour à la liste</button><div class="m" aria-live="polite"></div>');
    var fin = function (t) {
      var L = lire(); L.absent = Date.now(); ecrire(L); ABSENT_VU = true; publier();
      v.querySelector('.suivi-fen').innerHTML = '<h2>C’est noté</h2><p>' + t + '</p><p class="p">Quand il vous aura ajouté, rechargez cette page et choisissez votre nom. Selon le cours, vous ne pourrez commencer qu’à ce moment-là.</p><button class="b" type="button" data-a="fin">Continuer</button>';
    };
    v.onclick = function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-a'); if (!a) return;
      if (a === 'retour') return accueil();
      if (a === 'fin') return fermer();
      var nom = v.querySelector('#s-anom').value.trim(), pre = v.querySelector('#s-apre').value.trim();
      if (nom.length < 2 || pre.length < 2) return msg('Indiquez votre nom et votre prénom.');
      e.target.disabled = true; msg('Un instant…');
      poster({ action: 'absent', app: C().app_id, nom: nom, prenom: pre }).then(function (r) {
        fin(r && r.ok ? 'Votre enseignant est prévenu.' : 'Le message n’a pas pu partir. Prévenez directement votre enseignant.');
      }).catch(function () { fin('Le message n’a pas pu partir. Prévenez directement votre enseignant.'); });
    };
  }
  function montrerCode(r, avecMail) {
    var L = lire(); L.c = r.code; L.label = r.label; if (r.promo) L.p = r.promo; classeEssai(L, r); L.infoPg = 1; L.infoCp = 1; delete L.absent; ecrire(L);
    var v = fenetre('<h2>Bienvenue, ' + esc(String(r.label).split(' ')[0]) + '</h2><p>Votre code personnel :</p><div class="code">' + esc(r.code) + '</div>' +
      '<p class="p">' + (avecMail ? 'Il vient de vous être envoyé par e-mail. ' : 'Notez-le : il vous sera demandé sur un autre appareil. ') + 'Ce navigateur s’en souviendra. Il protège vos notes : ne le partagez pas.</p>' +
      '<div class="actions" style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="l" type="button" data-a="copier">Copier</button><button class="l" type="button" data-a="telecharger">Télécharger</button></div>' +
      '<div class="m" aria-live="polite"></div>' +
      '<button class="b" type="button">Continuer</button>');
    v.querySelector('.b').onclick = function () { location.reload(); };
    v.onclick = function (e) { // remplace le gestionnaire de la fenêtre « Qui êtes-vous ? » (même élément)
      var a = e.target.getAttribute && e.target.getAttribute('data-a'); if (!a) return;
      if (a === 'copier') return copierCode(r.code, v);
      if (a === 'telecharger') return telechargerCode(r, v);
    };
  }
  // 4.5 : « Copier » et « Télécharger » sur l'écran du code, le jour où il est créé
  function dire(v, t) { var m = v.querySelector('.m'); if (m) m.textContent = t; }
  function copierCode(code, v) {
    var secours = function () {
      var t = document.createElement('textarea'); t.value = code; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select(); var fait = false; try { fait = document.execCommand('copy'); } catch (x) {} t.remove();
      dire(v, fait ? 'Code copié.' : 'Copie impossible : sélectionnez le code et copiez-le.');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(function () { dire(v, 'Code copié.'); }, secours);
    else secours();
  }
  function telechargerCode(r, v) {
    var c = C(), nom = c.etiquette || c.titre || c.app_id || 'ce cours';
    var txt = 'Code personnel pour « ' + nom + ' »\n\n' + r.code + '\n\nGardez-le : il vous permet de reprendre votre travail sur un autre appareil.\n';
    try {
      var u = URL.createObjectURL(new Blob([txt], { type: 'text/plain;charset=utf-8' })), a = document.createElement('a');
      a.href = u; a.download = 'mon-code-' + (c.app_id || 'cours') + '.txt'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
      dire(v, 'Le fichier est téléchargé.');
    } catch (x) { dire(v, 'Téléchargement impossible : notez le code.'); }
  }
  function saisirCode(id) {
    var v = fenetre('<h2>Votre code personnel</h2>' + (id ? '<p class="p">Ce nom a déjà été choisi. Si c’est bien le vôtre, saisissez votre code.</p>' : '<p class="p">Saisissez le code reçu à votre première connexion.</p>') +
      '<label for="s-code">Code</label><input id="s-code" autocomplete="off" maxlength="12" style="text-transform:uppercase;letter-spacing:.15em">' +
      '<button class="b" type="button" data-a="ok">Valider</button><button class="b s" type="button" data-a="retour">Retour</button>' +
      (id ? '<br><button class="l" type="button" data-a="oubli">Code oublié ?</button><br><button class="l" type="button" data-a="signaler">C’est mon nom, mais je ne l’ai jamais choisi</button>' : '') + '<div class="m" aria-live="polite"></div>');
    v.onclick = function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-a'); if (!a) return;
      if (a === 'retour') return accueil();
      // Version 3.5 : quelqu'un a choisi ce nom à la place de l'étudiant ; l'enseignant est prévenu et libérera le nom.
      if (a === 'signaler') {
        msg('Un instant…');
        return poster({ action: 'signaler', app: C().app_id, id: id }).then(function (r) {
          if (r && r.ok && r.libre) msg('Ce nom est de nouveau libre. Cliquez sur « Retour » et choisissez-le.');
          else if (r && r.ok) msg('Votre enseignant est prévenu. Il libérera votre nom\u00a0; vous pourrez alors le choisir de nouveau. En attendant, travaillez normalement\u00a0: rien n’est perdu.');
          else msg('Impossible pour l’instant. Prévenez directement votre enseignant.');
        }).catch(function () { msg('Impossible pour l’instant. Prévenez directement votre enseignant.'); });
      }
      if (a === 'oubli') {
        msg('Un instant…');
        return poster({ action: 'oubli', app: C().app_id, id: id }).then(function (r) {
          if (r && r.ok) msg('Un nouveau code vient d’être envoyé à ' + r.masque + '. Votre ancien code reste valable jusqu’à ce que vous utilisiez le nouveau.');
          else if (r && r.err === 'sans e-mail') msg('Aucun e-mail n’est enregistré pour ce nom. Demandez à votre enseignant de libérer votre nom, puis choisissez-le de nouveau.');
          else if (r && r.err === 'patienter') msg('Un code vient déjà d’être envoyé, ou trop de demandes ont été faites aujourd’hui. Vérifiez vos e-mails, y compris les indésirables, ou réessayez plus tard.');
          else msg('Impossible pour l’instant. Réessayez plus tard.');
        }).catch(function () { msg('Impossible pour l’instant. Vérifiez votre connexion.'); });
      }
      var code = v.querySelector('#s-code').value.trim().toUpperCase();
      if (code.length < 6) return msg('Le code compte au moins six caractères.');
      verifierCode(code, true);
    };
  }
  // 4.5.1 : adresse de la page sans le paramètre c (null si absent)
  function adresseSansC() {
    try { var u = new URL(location.href); if (!u.searchParams.has('c')) return null; u.searchParams.delete('c'); return u.pathname + u.search + u.hash; } catch (e) { return null; }
  }
  function retirerC() {
    var a = adresseSansC(); delete q.c;
    if (a) { try { history.replaceState(history.state, '', a); } catch (e) {} }
  }
  // 4.5.2 : l'Atelier a répondu « lien inconnu » : le nom a été libéré (« Ce n'est pas moi » fait depuis un autre appareil, ou par le formateur) ou le code n'existe plus.
  // L'appareil oublie son identité (jamais le travail du cours, stocké sous d'autres clés), puis propose de choisir à nouveau le nom.
  // Réservé à cette réponse définitive : ni « patienter » (verrou après trop d'essais), ni panne réseau, ni réponse vide ne déconnectent.
  var REFUS = false;
  function identiteRefusee() {
    if (REFUS || TEST) return; REFUS = true;
    var M = lire(); delete M.c; delete M.e; delete M.cNeuf; delete M.label; delete M.classe; delete M.vu; delete M.copieOk; ecrire(M);
    delete q.e; retirerC();
    CP.pret = true; CP.verifiee = true; ATL.ok = true; publier();
    var v = fenetre('<h2>Choisissez de nouveau votre nom</h2><p class="p">Votre nom a été libéré, ou votre code n’est plus reconnu pour ce cours. Votre travail reste enregistré sur cet appareil.</p>' +
      '<button class="b" type="button" data-a="nom">Choisir mon nom</button>');
    v.onclick = function (e) { if (e.target.getAttribute && e.target.getAttribute('data-a') === 'nom') { fermer(); ouvrirQui(); } };
  }
  function verifierCode(code, interactif) {
    return poster({ action: 'code', app: C().app_id, code: code }).then(function (r) {
      if (r && r.ok) { var L = lire(); L.c = code; L.label = r.label; if (r.promo) L.p = r.promo; classeEssai(L, r); delete L.cNeuf; delete L.absent; ecrire(L); var a = adresseSansC(); if (a) location.replace(a); else location.reload(); return; }
      if (!interactif && r) retirerC();
      if (interactif) msg(r && r.err === 'patienter' ? 'Trop d’essais en peu de temps. Réessayez dans une demi-heure.' : 'Ce code n’est pas reconnu pour ce cours.');
    }).catch(function () { if (interactif) msg('Impossible pour l’instant. Vérifiez votre connexion.'); });
  }

  /* ---------- Noms proposés dans les champs du groupe ---------- */
  // 4.7.1 : liste propre au compte d'essai du formateur, reçue à la connexion (champ « classe » de l'action « code »). Un étudiant n'en reçoit jamais.
  function classeEssai(L, r) {
    var k = r && Array.isArray(r.classe) ? r.classe.map(function (x) { return String(x || '').slice(0, 80); }).filter(String).slice(0, 8) : [];
    if (k.length) L.classe = k; else delete L.classe;
  }
  function suggestions() {
    var K = lire().classe, noms = Array.isArray(K) && K.length && (lire().c || lire().e) ? K : (LISTE || []).map(function (x) { return x.label; });
    if (!noms.length || !document.getElementById('bt-m0')) return;
    if (!document.getElementById('suivi-classe')) {
      var dl = document.createElement('datalist'); dl.id = 'suivi-classe';
      dl.innerHTML = noms.map(function (x) { return '<option value="' + esc(x) + '">'; }).join('');
      document.body.appendChild(dl);
    }
    for (var i = 0; i < 8; i++) { var f = document.getElementById('bt-m' + i); if (f) f.setAttribute('list', 'suivi-classe'); }
    var L = lire(), m0 = document.getElementById('bt-m0');
    if (L.label && m0 && !m0.value) m0.value = L.label;
  }

  /* ---------- 4.0 : zone des boutons et « Comment je serai évalué » ---------- */
  function zoneBoutons() {
    style();
    var z = document.getElementById('suivi-btns');
    if (!z) { z = document.createElement('div'); z.id = 'suivi-btns'; document.body.appendChild(z); }
    suivreBarre();
    return z;
  }
  // 4.6.4 : sur téléphone, les boutons se posent juste au-dessus de la barre du bas du cours (classe .nav), à sa hauteur réelle.
  var BARRE_SUIVIE = false;
  function suivreBarre() {
    var z = document.getElementById('suivi-btns'); if (!z) return;
    var mince = false;
    try { mince = window.matchMedia('(max-width:600px)').matches; } catch (e) {}
    if (!mince) { z.style.bottom = ''; }
    else {
      var n = document.querySelector('.nav'), r = null;
      try { if (n && getComputedStyle(n).display !== 'none') r = n.getBoundingClientRect(); } catch (e) {}
      z.style.bottom = (r && r.height > 0 && r.top < window.innerHeight)
        ? Math.ceil(window.innerHeight - r.top + 8) + 'px' // le haut de la barre mesure déjà la zone de sécurité du bas
        : 'calc(16px + env(safe-area-inset-bottom,0px))';
    }
    if (!BARRE_SUIVIE) {
      BARRE_SUIVIE = true;
      window.addEventListener('resize', suivreBarre);
      window.addEventListener('orientationchange', suivreBarre);
      setInterval(suivreBarre, 1000); // la barre apparaît après l'écran de départ et change de hauteur avec son texte
    }
  }
  function dateFr(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || '')); return m ? m[3] + '/' + m[2] + '/' + m[1] : ''; }
  function evaluation(r) {
    var L = (r && r.livrables) || []; if (!L.length || document.getElementById('suivi-eval') || EVAL_LU) return;
    EVAL_LU = true;
    var ouvrir = function () {
      var v = fenetre('<h2>Comment je serai évalué</h2><p class="p">Les travaux notés de ce cours, avec leurs critères et leur barème.</p>' + L.map(function (l) {
        var info = [l.travail === 'groupe' ? 'travail en groupe' : 'travail individuel', l.echeance ? 'à rendre le ' + dateFr(l.echeance) : '', 'noté sur ' + nombre(l.sur)].filter(String).join(' · ');
        return '<h3>' + esc(l.intitule) + '</h3><p class="p" style="margin:0">' + esc(info) + '</p>' +
          (l.criteres.length ? '<table class="crit">' + l.criteres.map(function (c) { return '<tr><td>' + esc(c.critere) + (c.description ? '<small>' + esc(c.description) + '</small>' : '') + '</td><td class="pt">' + nombre(c.max) + ' pt' + (c.max > 1 ? 's' : '') + '</td></tr>'; }).join('') + '</table>' :
            '<p style="margin:6px 0">Évaluation globale, notée sur ' + nombre(l.sur) + '.</p>');
      }).join('') + '<button class="b s" type="button">Fermer</button>');
      v.querySelector('.b').onclick = fermer;
      v.onclick = function (e) { if (e.target === v) fermer(); };
    };
    /* 4.1 : moteur v82 et plus : le bouton « #sfEval » du menu Parcours (caché tant que cette classe n'est pas posée). */
    if (window.KIT_SFEVAL || document.getElementById('sfEval')) {
      style();
      document.documentElement.classList.add('suivi-eval-on');
      document.addEventListener('click', function (e) { var t = e.target && e.target.closest && e.target.closest('#sfEval'); if (t) { e.preventDefault(); ouvrir(); } });
      return;
    }
    var b = document.createElement('button'); b.id = 'suivi-eval'; b.type = 'button'; b.textContent = 'Comment je serai évalué';
    b.onclick = ouvrir;
    var z = zoneBoutons(); z.insertBefore(b, z.firstChild);
  }
  var EVAL_LU = false;

  /* ---------- « Mes notes » ---------- */
  function bouton(r, L) {
    style();
    var app = C().app_id || '';
    var notes = (r.notes || []).filter(function (n) { return !app || n.cours === app; });
    var dernier = notes.map(function (n) { return String(n.date || ''); }).sort().pop() || '';
    var neuf = dernier && dernier > String(L.vu || '');
    if (codeCompte()) { // 4.6.3 : compte par e-mail : les notes se lisent sur « Mon compte » ; ici, seulement un point sur la pastille s'il y a du nouveau
      var pa = document.getElementById('suivi-cours');
      if (pa && neuf) { pa.insertAdjacentHTML('beforeend', '<i title="Nouvelle note"></i>'); pa.title = 'Une nouvelle note est publiée : elle se lit sur Mon compte'; pa.addEventListener('click', function () { var M = lire(); M.vu = dernier; ecrire(M); }); }
      return;
    }
    var b = document.createElement('button');
    b.id = 'suivi-notes'; b.type = 'button'; if (neuf) b.className = 'neuf';
    b.innerHTML = (neuf ? 'Nouvelle note' : 'Mes notes') + (notes.length ? '<b>' + notes.length + '</b>' : '');
    b.title = L.label ? 'Connecté en tant que ' + L.label : '';
    b.onclick = function () {
      var M = lire(); M.vu = dernier; ecrire(M); b.className = ''; b.innerHTML = 'Mes notes' + (notes.length ? '<b>' + notes.length + '</b>' : '');
      var v = fenetre('<h2>' + (r.prenom ? esc(r.prenom) + ', vos notes' : 'Vos notes') + '</h2>' +
        (notes.length ? notes.map(function (n) {
          return '<div class="n"><div>' + esc(n.livrable) + '</div><div class="v">' + nombre(n.note) + ' / ' + nombre(n.sur) + '</div>' +
            (n.detail && n.detail.length ? '<table class="crit">' + n.detail.map(function (d) { return '<tr><td>' + esc(d.critere) + '</td><td class="pt">' + (d.points === null ? '–' : (d.max === null && d.points > 0 ? '+' : '') + nombre(d.points)) + (d.max === null ? '' : ' / ' + nombre(d.max)) + '</td></tr>'; }).join('') + '</table>' : '') +
            (n.commentaire ? '<div style="white-space:pre-wrap;margin-top:4px">' + esc(String(n.commentaire).replace(/^'/, '')) + '</div>' : '') +
            (n.copie && n.code ? '<div style="margin-top:8px"><button class="l" type="button" data-copie="' + esc(n.code) + '">Voir ma copie annotée</button></div>' : '') + '</div>';
        }).join('') : '<p>Aucune note publiée pour l’instant. Elles apparaîtront ici dès que votre enseignant les aura publiées.</p>') +
        '<p class="p">Connecté en tant que ' + esc(String(L.label || r.prenom || '').replace(/\.$/, '')) + '. <button class="l" type="button" data-a="pasmoi">Ce n’est pas moi</button> ·' + lienDonnees() + '</p><div class="m" aria-live="polite"></div><button class="b s" type="button">Fermer</button>');
      v.querySelector('.b').onclick = fermer;
      // 4.7.0 : copie annotée. Le PDF vient de l'Atelier, qui ne le donne qu'à l'étudiant identifié ; il se télécharge (jamais d'onglet à ouvrir).
      Array.prototype.forEach.call(v.querySelectorAll('[data-copie]'), function (bc) {
        bc.onclick = function () {
          var m = v.querySelector('.m'), M2 = lire(), secret = M2.c || M2.e || '';
          var dire2 = function (t) { if (m) m.textContent = t; };
          if (!secret) return dire2('La copie annotée n’est pas disponible pour l’instant.');
          dire2('Ouverture de la copie…');
          lireGet('copie=' + encodeURIComponent(secret) + '&app=' + encodeURIComponent(C().app_id || '') + '&livrable=' + encodeURIComponent(bc.getAttribute('data-copie'))).then(function (rep) {
            if (!rep || !rep.ok || !rep.pdf) throw new Error('indisponible');
            var bin = atob(rep.pdf), oc = new Uint8Array(bin.length);
            for (var i = 0; i < bin.length; i++) oc[i] = bin.charCodeAt(i);
            var url = URL.createObjectURL(new Blob([oc], { type: 'application/pdf' })), a = document.createElement('a');
            a.href = url; a.download = String(rep.nom || 'Copie annotée.pdf').replace(/[\\\/:*?"<>|]/g, '-'); document.body.appendChild(a); a.click(); a.remove();
            setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
            dire2('Copie annotée téléchargée.');
          }).catch(function () { dire2('La copie annotée n’est pas disponible pour l’instant. Réessayez plus tard.'); });
        };
      });
      // Version 3.5 : mauvais nom choisi (ou ordinateur partagé) : le nom est libéré s'il a été choisi depuis peu, sinon l'enseignant est prévenu.
      v.querySelector('[data-a="pasmoi"]').onclick = function () { pasMoi(msg); };
      v.onclick = function (e) { if (e.target === v) fermer(); };
    };
    var z = zoneBoutons(); z.classList.add('carte'); // 4.6.2 : une seule carte, avec le prénom de l'étudiant
    var nom = String(r.prenom || L.label || '').replace(/\.$/, '').trim();
    if (nom && !document.getElementById('suivi-nom')) { var h = document.createElement('div'); h.id = 'suivi-nom'; h.textContent = nom; z.insertBefore(h, z.firstChild); }
    z.appendChild(b);
  }

  // Version 3.5 (fonction commune en 4.4) : mauvais nom choisi, ou ordinateur partagé. Le nom est libéré s'il a été choisi depuis peu, sinon l'enseignant est prévenu.
  function pasMoi(dire) {
    if (TEST) return;
    if (!window.confirm('Vous déconnecter de ce nom\u00a0? Si vous l’avez choisi par erreur ces derniers jours, il sera libéré pour son vrai titulaire.')) return;
    dire = dire || function (t) { var m = fenetre('<h2>Déconnexion</h2><p>' + esc(t) + '</p>'); return m; };
    var code = lire().c;
    var sortir = function (t) { var M3 = lire(); delete M3.c; delete M3.label; delete M3.classe; delete M3.e; delete M3.vu; delete M3.copieOk; ecrire(M3); dire(t); setTimeout(function () { location.reload(); }, 2500); };
    if (!code) return sortir('Vous êtes déconnecté.');
    poster({ action: 'liberer', app: C().app_id, code: code }).then(function (r) {
      sortir(r && r.ok && r.libere ? 'Nom libéré. Choisissez maintenant votre vrai nom.' : r && r.ok ? 'Vous êtes déconnecté. Votre enseignant est prévenu et vérifiera.' : 'Vous êtes déconnecté. Prévenez votre enseignant si vous aviez choisi un mauvais nom.');
    }).catch(function () { sortir('Vous êtes déconnecté. Prévenez votre enseignant si vous aviez choisi un mauvais nom.'); });
  }

  /* ---------- Version 3 : progression ---------- */
  var PG = { dernier: 0, sig: '' };
  function etatPage() {
    var sl = document.querySelectorAll('.slide'); if (!sl.length) return null;
    var i = -1; for (var k = 0; k < sl.length; k++) if (sl[k].classList.contains('on')) { i = k; break; }
    if (i < 0) return null;
    var cnt = (document.getElementById('cnt') || {}).textContent || '';
    var s = (/^[^\d·]+?(\d+)\s*·/.exec(cnt) || [])[1]; // « Séance 2 · … », « Partie 2 · … »
    var sc = [], pcs = document.querySelectorAll('[data-pc]');
    for (k = 0; k < pcs.length; k++) { var n = +pcs[k].getAttribute('data-pc'), v = parseInt(pcs[k].textContent, 10); if (n > 0 && n <= 20 && !isNaN(v)) sc[n - 1] = v; }
    for (k = 0; k < sc.length; k++) if (sc[k] == null) sc[k] = 0;
    var mm = /(\d+)\s*%/.exec((document.getElementById('bProg') || {}).textContent || '');
    return { s: s ? +s : null, i: i + 1, n: sl.length, ti: String(sl[i].getAttribute('data-title') || '').slice(0, 80), sc: sc, m: mm ? +mm[1] : null };
  }
  function signal(fin) {
    try {
      var L = lire(), c = C();
      if (TEST || (!L.c && !L.e) || !E() || !c.app_id || c.dash || c.code_enseignant) return;
      var e = etatPage(); if (!e) return;
      var cache = document.visibilityState === 'hidden', sig = JSON.stringify(e) + cache, now = Date.now();
      if (cache && !fin) { if (!PG.hd) PG.hd = now; if (now - PG.hd > 20 * 60000) return; } else PG.hd = 0; // onglet caché plus de 20 min : silence
      if (fin) { if (!PG.dernier) return; }
      else if (now - PG.dernier < 55000 || (sig === PG.sig && now - PG.dernier < 3 * 60000)) return; // rien de neuf : un signal de présence toutes les 3 min
      var corps = { action: 'trace', app: c.app_id, s: e.s, i: e.i, n: e.n, ti: e.ti, sc: e.sc, m: e.m };
      if (L.c) corps.code = L.c; else corps.etu = L.e;
      if (L.p) corps.promo = L.p;
      if (cache) corps.h = 1;
      if (fin) corps.fin = 1;
      PG.sig = sig; PG.dernier = now;
      var txt = JSON.stringify(corps);
      if (fin && navigator.sendBeacon) { navigator.sendBeacon(E(), new Blob([txt], { type: 'text/plain;charset=utf-8' })); return; }
      f0.call(window, E(), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: txt, keepalive: true }).catch(function () {});
    } catch (x) { /* le suivi ne doit jamais gêner le cours */ }
  }
  function infoProgression() {
    var L = lire(); if (!(L.c || L.e) || L.infoCp || document.getElementById('suivi-info')) return;
    style();
    var d = document.createElement('div'); d.id = 'suivi-info'; d.setAttribute('role', 'status');
    d.innerHTML = '<p>Votre enseignant voit votre avancement dans ce cours\u00a0: la séance, la diapositive où vous êtes et le temps passé.</p><p>Une copie de votre travail (réponses, journal, groupe) est aussi gardée dans l’Atelier de votre enseignant : elle sert à vous le rendre si vous changez d’appareil ou perdez votre travail, pas à vous évaluer.' + lienDonnees() + '</p><button type="button">Compris</button>';
    document.body.appendChild(d);
    d.querySelector('button').onclick = function () { var L2 = lire(); L2.infoPg = 1; L2.infoCp = 1; ecrire(L2); d.remove(); };
  }

  /* ---------- Version 3.6 : guidage par le formateur ---------- */
  // L'Atelier indique la position du formateur (titre de diapositive, onglet). Interrogé toutes les 15 s, toutes les 4 s pendant
  // un guidage. La page suit d'office ; l'étudiant peut décrocher (« Naviguer seul ») ou se raccrocher. Rien de saisi n'est touché.
  var GD = { actif: false, suit: true, verrou: false, invit: false, p: '', fait: '', ecoute: false, barre: null, debut: Date.now() };
  function barreGuide() {
    style();
    if (!GD.actif) { if (GD.barre) { GD.barre.remove(); GD.barre = null; } return; }
    if (!GD.barre) { GD.barre = document.createElement('div'); GD.barre.id = 'suivi-guide'; GD.barre.setAttribute('role', 'status'); document.body.appendChild(GD.barre); }
    if (GD.verrou) { GD.barre.innerHTML = 'Le formateur présente : tout le monde suit son écran'; return; }
    GD.barre.innerHTML = (GD.suit ? 'Le formateur vous guide' : (GD.invit ? 'Le formateur est passé à un autre écran' : 'Guidage en cours')) + ' <button type="button">' + (GD.suit ? 'Naviguer seul' : (GD.invit ? 'Le rejoindre' : 'Suivre le formateur')) + '</button>';
    GD.barre.querySelector('button').onclick = function () { GD.suit = !GD.suit; GD.invit = false; if (GD.suit && GD.p && window.KITDECK && window.KITDECK.aller(GD.p)) GD.fait = GD.p; barreGuide(); };
  }
  // Version 3.7 : appel ouvert par le formateur.
  var AP = { carte: null };
  function carteAppel(a) {
    var L = lire(), cleA = a ? a.jour + '|' + a.demi : '';
    if (!a || (a.promo && L.p && a.promo !== L.p) || L.pres === cleA) { if (AP.carte && !AP.garder) { AP.carte.remove(); AP.carte = null; } return; }
    if (AP.carte) { alerteAppel(a); return; }
    style();
    var d = document.createElement('div'); d.id = 'suivi-appel'; d.setAttribute('role', 'status'); AP.carte = d;
    var msgA = function (t) { d.innerHTML = '<span>' + t + '</span>'; };
    if (!L.c) {
      d.innerHTML = '<span>Appel en cours. Choisissez votre nom pour signaler votre présence.</span> <button type="button">Qui êtes-vous ?</button>';
      d.querySelector('button').onclick = function () { if (LISTE) sansNom(); else lireGet('liste=1&app=' + encodeURIComponent(C().app_id || '')).then(function (r) { recue(r); sansNom(); }); };
    } else {
      d.innerHTML = '<span>Appel en cours</span> <button type="button">Je suis là</button>';
      d.querySelector('button').onclick = function () {
        msgA('Un instant…');
        poster({ action: 'present', app: C().app_id, code: L.c }).then(function (r) {
          if (r && r.ok) {
            var M = lire(); M.pres = cleA; ecrire(M); AP.garder = true;
            var h = r.le ? new Date(r.le) : new Date();
            msgA('Présence enregistrée à ' + h.getHours() + '\u00a0h\u00a0' + ('0' + h.getMinutes()).slice(-2) + '. Merci\u00a0!');
            setTimeout(function () { if (AP.carte === d) { d.remove(); AP.carte = null; AP.garder = false; } }, 5000);
          } else msgA(r && r.err === 'pas d’appel' ? 'L’appel est clos. Signalez-vous à votre formateur.' : 'Impossible pour l’instant. Signalez-vous à votre formateur.');
        }).catch(function () { msgA('Impossible pour l’instant. Signalez-vous à votre formateur.'); });
      };
    }
    document.body.appendChild(d);
    alerteAppel(a);
  }
  // 4.6.5 : deux dernières minutes de l'appel. « reste » (secondes) et « alerte » (seuil) viennent de l'Atelier ; le décompte avance d'une seconde
  // entre deux relectures et se recale à chacune. Il s'arrête dès que l'étudiant se signale ou que le bandeau disparaît.
  function alerteAppel(a) {
    var d = AP.carte;
    if (!d || AP.garder || !a || a.reste == null || !a.alerte || +a.reste > +a.alerte || !d.querySelector('button')) return;
    AP.fin = Date.now() + (+a.reste) * 1000;
    if (AP.tic) return;
    var sp = d.querySelector('span'), suite = sp && /Choisissez/.test(sp.textContent) ? ' Choisissez votre nom.' : ' Signalez votre présence.';
    d.className = 'alerte';
    var maj = function () {
      var c = AP.carte, t = c && c.querySelector('span');
      if (c !== d || AP.garder || !t || !c.querySelector('button')) { clearInterval(AP.tic); AP.tic = null; d.className = ''; return; }
      var r = Math.max(0, Math.round((AP.fin - Date.now()) / 1000));
      t.textContent = (r > 0 ? 'Attention, l’appel ferme dans ' + (r >= 60 ? Math.floor(r / 60) + '\u00a0min\u00a0' + ('0' + (r % 60)).slice(-2) : r + '\u00a0s') + '.' : 'L’appel ferme.') + suite;
    };
    AP.tic = setInterval(maj, 1000); maj();
  }
  function suivreGuide() {
    var app = C().app_id;
    var encore = function () { if (Date.now() - GD.debut < 6 * 3600000) setTimeout(suivreGuide, GD.verrou ? 2500 : (GD.actif ? 4000 : 15000)); };
    if (document.visibilityState === 'hidden') return encore();
    var K = window.KITDECK;
    if (K && !GD.ecoute) { GD.ecoute = true; K.ecouter(function (e) {
      if (e.auto || !GD.actif) return;
      if (GD.verrou) { if (GD.p) setTimeout(function () { K.aller(GD.p); }, 0); return; } // « Tous ensemble » : retour immédiat sur l'écran du formateur
      if (GD.suit) { GD.suit = false; GD.invit = false; barreGuide(); }
    }); }
    lireGet('pilote=' + encodeURIComponent(app)).then(function (r) {
      var p = r && r.ok ? String(r.p || '') : '';
      if (p && !GD.actif) { GD.actif = true; GD.suit = true; }
      if (!p && GD.actif) { GD.actif = false; GD.p = ''; GD.fait = ''; GD.verrou = false; GD.invit = false; }
      var v = !!(p && r && r.v);
      if (v && !GD.verrou) { GD.suit = true; GD.invit = false; GD.fait = ''; } // le verrou s'impose, même à un étudiant qui naviguait seul
      GD.verrou = v;
      if (p && !GD.suit && GD.p && p !== GD.p) GD.invit = true; // invitation à rejoindre : le formateur a changé d'écran
      // 4.2.1 : on retient la position réellement appliquée (et non la dernière reçue), pour rejoindre un guidage déjà en cours
      if (p && GD.suit && K && (p !== GD.fait || (GD.verrou && K.position && K.position() !== p)) && K.aller(p)) GD.fait = p; // verrouillé : on ramène aussi un étudiant qui a changé d'onglet
      if (p) GD.p = p;
      barreGuide();
      carteAppel(r && r.ok ? r.appel : null);
    }).catch(function () {}).then(encore);
  }

  /* ---------- Version 4.2 : copie de sauvegarde ---------- */
  // Ce qui est copié : les réponses, le journal, le groupe et la position (quatre clés du navigateur propres au cours).
  // Jamais plus d'un envoi toutes les 30 s, seulement si le contenu a changé. La copie n'écrase jamais le travail présent sur l'appareil
  // sans l'accord de l'étudiant ; et tant que la copie de l'Atelier n'a pas été consultée, aucun envoi ne part (un appareil vide ne remplace pas une bonne copie).
  var CP = { dernier: 0, sig: '', pret: false, cours: false, verifiee: false, rev: null, copie: null };
  // 4.5 : numéro de copie (rev) donné par l'Atelier ; gardé dans suivi-lien pour l'ouverture suivante.
  function gardeRev(v) { if (v == null || v === '') return; CP.rev = v; var M = lire(); M.rev = v; ecrire(M); }
  function revCourante() { if (CP.rev != null) return CP.rev; var v = lire().rev; return v == null ? null : v; }
  var CP_CLES = ['-s1-atelier-v1', '-journal-v1', '-groupe-v1', '-s1-pos-v1'];
  function instantane() {
    var pre = C().cle; if (!pre) return null;
    var d = {}, n = 0;
    CP_CLES.forEach(function (k) { try { var v = localStorage.getItem(pre + k); if (v != null && v !== '' && v !== '{}') { d[pre + k] = v; n += v.length; } } catch (e) {} });
    return n ? { d: d, n: n } : null;
  }
  function empreinte(d) { var t = JSON.stringify(d), h = 5381; for (var i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return t.length + ':' + h; }
  function copier(fin) {
    try {
      var L = lire(), c = C();
      if (TEST || !CP.pret || !L.c || !E() || !c.app_id || !c.cle || c.dash || c.code_enseignant) return;
      var sn = instantane(); if (!sn || sn.n > 900000) return;
      var sig = empreinte(sn.d), now = Date.now();
      if (sig === CP.sig) return;
      if (!fin && now - CP.dernier < 30000) return;
      var corps = JSON.stringify({ action: 'copie', app: c.app_id, code: L.c, cle: c.cle, d: sn.d });
      CP.dernier = now;
      f0.call(window, E(), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: corps, keepalive: corps.length < 60000 })
        .then(function (r) { return r.json(); })
        .then(function (r) {
          if (r && r.ok && !r.attente) { CP.sig = sig; CP.ok = Date.now(); ATL.ok = true; var M = lire(); M.copieOk = CP.ok; ecrire(M); gardeRev(r.rev); publier(); } // 4.4 : heure de la dernière copie réussie ; 4.5 : rev
          else if (r && r.retry) CP.dernier = now - 20000;
        })
        .catch(function () { ATL.ok = false; publier(); });
    } catch (x) { /* la copie ne doit jamais gêner le cours */ }
  }
  function quand(iso) {
    var d = new Date(iso); if (isNaN(d)) return '';
    var j = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'][d.getDay()];
    return j + ' ' + d.getDate() + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + ' à ' + d.getHours() + ' h ' + ('0' + d.getMinutes()).slice(-2);
  }
  function proposerReprise(r, local) {
    var v = fenetre('<h2>Retrouver votre travail ?</h2><p>Une copie de votre travail du <b>' + esc(quand(r.date)) + '</b> est conservée dans l’Atelier de votre enseignant.</p>' +
      '<p class="p">' + (local ? 'Sur cet appareil, il y a très peu de travail enregistré. Si vous reprenez la copie, ce qui est enregistré ici sera remplacé.' : 'Cet appareil ne contient encore aucun travail pour ce cours.') + '</p>' +
      '<button class="b" type="button" data-a="oui">Reprendre mon travail</button><button class="b s" type="button" data-a="non">Non, repartir de zéro</button><div class="m" aria-live="polite"></div>');
    v.onclick = function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-a'); if (!a) return;
      if (a === 'non') { var N = lire(); N.copieNon = r.date; ecrire(N); fermer(); CP.pret = true; CP.verifiee = true; publier(); return; }
      try {
        if (local) { var pre = C().cle; CP_CLES.forEach(function (k) { localStorage.removeItem(pre + k); }); }
        for (var k in r.d) if (k.indexOf(C().cle + '-') === 0) localStorage.setItem(k, r.d[k]);
        var O = lire(); O.copieRepris = r.date; ecrire(O);
        CP.sig = empreinte(r.d); location.reload();
      } catch (x) { msg('Impossible de reprendre la copie sur cet appareil. Prévenez votre enseignant.'); }
    };
  }
  // 4.5 : écrit les quatre clés du cours de la copie puis recharge la page, sauf si le moteur sait s'en passer (KIT_REPRISE).
  function reprendre(r, local, sansRecharger) {
    var pre = C().cle;
    if (local) CP_CLES.forEach(function (k) { localStorage.removeItem(pre + k); });
    for (var k in r.d) if (k.indexOf(pre + '-') === 0) localStorage.setItem(k, r.d[k]);
    var O = lire(); O.copieRepris = r.date; ecrire(O);
    CP.sig = empreinte(r.d); CP.pret = true; CP.verifiee = true;
    publier();
    if (!sansRecharger || !window.KIT_REPRISE) location.reload();
  }
  function verifierCopie(L) {
    var c = C();
    if (!L.c || !c.cle || c.dash || c.code_enseignant) { CP.pret = true; CP.verifiee = true; return; }
    poster({ action: 'copie_lire', app: c.app_id, code: L.c, cle: c.cle }).then(function (r) {
      CP.pret = true; ATL.ok = !!(r && (r.ok || r.retry));
      if (r && r.ok) gardeRev(r.rev);
      if (!r || !r.ok || !r.d) { CP.verifiee = true; return publier(); }
      CP.copie = { date: r.date, rev: r.rev == null ? null : r.rev, d: r.d };
      var local = instantane(), srv = 0; for (var k in r.d) srv += String(r.d[k]).length;
      var M = lire();
      if (M.copieNon === r.date || M.copieRepris === r.date) { CP.sig = local ? empreinte(local.d) : ''; CP.verifiee = true; return publier(); }
      if (!local) return reprendre(r, false, true); // 4.5 : appareil vide : rien à écraser, la copie revient sans fenêtre
      if (local.n < 0.25 * srv) { CP.pret = false; CP.verifiee = true; proposerReprise(r, true); } // l'envoi attend la décision de l'étudiant
      else if (empreinte(local.d) === empreinte(r.d)) { CP.sig = empreinte(r.d); var dr = new Date(r.date).getTime(); if (dr && !CP.ok) CP.ok = dr; }
      CP.verifiee = true;
      publier();
    }).catch(function () { CP.pret = true; CP.verifiee = true; ATL.ok = false; publier(); });
  }

  /* ---------- 4.4 : interface pour le moteur du cours ----------
     window.SUIVI.etat() : { version, test, identifie, label, prenom, absent, atelier (true, false ou null si pas encore su),
       copie: { active, derniere (horodatage ms ou null), aJour } }.
     window.SUIVI.ouvrir() rouvre « Qui êtes-vous ? » ; window.SUIVI.pasMoi() déconnecte (« Ce n’est pas moi »).
     L'évènement « suivi:etat » (detail = état) part à chaque changement. */
  var ATL = { ok: null };
  function etat() {
    var L = lire(), c = C(), sn = null; try { sn = instantane(); } catch (e) {}
    var ident = !!(L.c || L.e), lab = String(L.label || '').replace(/\.$/, '');
    return {
      version: '4.5.0', test: TEST, identifie: ident, label: lab, prenom: lab ? lab.split(' ')[0] : '', absent: !ident && !!L.absent, atelier: ATL.ok,
      copie: { active: !!(c.cle && c.app_id && !c.dash && !c.code_enseignant && L.c && !TEST), derniere: CP.ok || L.copieOk || null, aJour: !sn || (!!CP.sig && CP.sig === empreinte(sn.d)), verifiee: !!CP.verifiee, rev: revCourante() }
    };
  }
  function publier() { try { document.dispatchEvent(new CustomEvent('suivi:etat', { detail: etat() })); } catch (e) {} }
  function ouvrirQui() {
    if (TEST) return;
    if (LISTE && (LISTE.length || COMPTE)) return sansNom();
    lireGet('liste=1&app=' + encodeURIComponent(C().app_id || '')).then(function (r) { ATL.ok = !!(r && r.ok); recue(r); publier(); sansNom(); }).catch(function () { ATL.ok = false; publier(); });
  }
  // 4.5 : copie() donne la copie reçue de l'Atelier après identification (date, rev, d = clés du cours), ou null.
  window.SUIVI = { version: '4.5.0', etat: etat, ouvrir: ouvrirQui, pasMoi: function () { pasMoi(null); }, copie: function () { return CP.copie ? { date: CP.copie.date, rev: CP.copie.rev, d: CP.copie.d } : null; } };
  function bandeauTest() {
    if (!TEST || window.KIT_TEMOIN || document.getElementById('suivi-test')) return; // le moteur 104 affiche son propre bandeau
    var d = document.createElement('div'); d.id = 'suivi-test'; d.setAttribute('role', 'status');
    d.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:9600;background:#A8425A;color:#fff;font:600 14px/1.4 Inter,system-ui,sans-serif;text-align:center;padding:8px 12px';
    d.textContent = 'Mode test\u00a0: rien n’est enregistré (valable pour cet onglet seulement)';
    document.body.appendChild(d);
  }

  // 4.6.0 : cours à compte par e-mail. La page « Mon compte » du site (même origine que le cours) garde le code personnel de l'étudiant 30 jours,
  // sous la clé « suivi-compte ». Ici, ce code sert une seule fois par cours et par navigateur ; s'il n'est pas reconnu, la fenêtre habituelle s'ouvre.
  var AUTO = false;
  function codeCompte() {
    try { var o = JSON.parse(localStorage.getItem('suivi-compte') || 'null'); if (o && /^[A-Z0-9]{6,12}$/.test(String(o.c)) && Date.now() - (+o.t || 0) < 30 * 86400000) return String(o.c); } catch (e) {}
    return '';
  }
  // 4.6.6 : « autoEssai » garde l'heure du dernier refus définitif (« code inconnu »). Un nouvel essai part si le compte a été rouvert depuis
  // (cours ajouté sur « Mon compte ») ou après une heure. L'ancienne valeur 1 (4.6.0 à 4.6.5) compte comme périmée : les étudiants bloqués le 25 novembre sont reconnus.
  function compteT() { try { return +(JSON.parse(localStorage.getItem('suivi-compte') || 'null') || {}).t || 0; } catch (e) { return 0; } }
  function autoCompte(L) {
    if (TEST || L.c || L.e || L.cNeuf || !C().app_id) return false;
    var cc = codeCompte(); if (!cc) return false;
    var der = +L.autoEssai || 0;
    if (der > 1 && Date.now() - der < 3600000 && compteT() <= der) return false;
    var n = 0;
    (function essai() {
      poster({ action: 'code', app: C().app_id, code: cc }).then(function (r) {
        if (r && r.ok) { var M = lire(); M.c = cc; M.label = r.label; if (r.promo) M.p = r.promo; classeEssai(M, r); delete M.absent; delete M.autoEssai; ecrire(M); location.reload(); return; }
        if (r && r.err === 'code inconnu') { var M2 = lire(); M2.autoEssai = Date.now(); ecrire(M2); AUTO = false; sansNom(); return; } // refus définitif : ce compte n'est pas dans la liste du cours
        throw 0; // « occupé », « patienter », réponse vide : l'Atelier n'a pas tranché
      }).catch(function () {
        // L'Atelier est occupé ou le réseau a coupé : on réessaie seul, sans fenêtre. Le travail de l'étudiant reste sur l'appareil.
        n++; var L2 = lire(); if (L2.c || L2.e) return;
        if (!COMPTE && LISTE && n >= 3) { AUTO = false; sansNom(); return; } // cours sans compte : la liste, comme avant
        if (n < 20) setTimeout(essai, n < 6 ? 2000 * n : 20000); else AUTO = false;
      });
    })();
    return true;
  }
  // 4.6.1 : lien de retour vers « Mon compte » pour l'étudiant connecté par e-mail (même origine que le cours).
  function lienCompte() {
    if (TEST || !codeCompte() || document.getElementById('suivi-cours')) return;
    var a = document.createElement('a'); a.id = 'suivi-cours'; a.href = '/compte'; a.textContent = '← Mes cours';
    var z = zoneBoutons(); z.insertBefore(a, z.firstChild); // 4.6.3 : pastille seule, sans carte
  }
  function demarrer() {
    file();
    if (TEST) { setTimeout(bandeauTest, 300); publier(); if (E() && C().app_id && !C().dash && !C().code_enseignant) setTimeout(suivreGuide, 3000); return; } // 4.4 : le formateur voit la page, sans identité ni envoi
    if (!E() || typeof f0 !== 'function') return;
    setInterval(function () { signal(false); }, 15000);
    if (C().app_id && !C().dash && !C().code_enseignant) setTimeout(suivreGuide, 3000);
    setTimeout(function () { signal(false); }, 5000);
    window.addEventListener('pagehide', function () { signal(true); copier(true); });
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') copier(true); });
    setInterval(function () { copier(false); }, 10000);
    lienCompte();
    var L = lire();
    AUTO = autoCompte(L);
    verifierCopie(L);
    if ((L.c || L.e) && !L.infoCp) setTimeout(infoProgression, 2500);
    if (L.cNeuf && L.cNeuf !== L.c) { verifierCode(L.cNeuf, false); } else if (L.cNeuf) { retirerC(); }
    var secret = L.c || L.e;
    if (secret) {
      lireGet('retour=' + encodeURIComponent(secret) + '&app=' + encodeURIComponent(C().app_id || '')).then(function (r) { if (r && r.ok === false && r.err === 'lien inconnu') return identiteRefusee(); ATL.ok = !!(r && (r.ok || r.retry)); publier(); if (r && r.ok) bouton(r, L); }).catch(function () { ATL.ok = false; publier(); });
    }
    if (C().app_id) lireGet('grilles=1&app=' + encodeURIComponent(C().app_id)).then(function (r) { if (r && r.ok) evaluation(r); }).catch(function () {}); // 4.0
    publier();
    var besoinListe = !secret || document.getElementById('bt-m0');
    if (!besoinListe) return;
    lireGet('liste=1&app=' + encodeURIComponent(C().app_id || '')).then(function (r) {
      ATL.ok = !!(r && r.ok); recue(r);
      suggestions(); setTimeout(suggestions, 1500);
      publier();
      if (!secret && !ABSENT_VU && !AUTO) sansNom(); // 4.6.6 : cours à compte, renvoi vers « Mon compte » au lieu de la liste ; 4.6 : pas pendant la reconnaissance par le compte ; 4.4 : la fenêtre revient à chaque ouverture tant qu'aucun nom n'est choisi
    }).catch(function () { ATL.ok = false; publier(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer); else demarrer();
})();
