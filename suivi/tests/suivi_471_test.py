# suivi.js 4.7.1 : le compte d'essai du formateur reçoit sa propre liste de la classe à la connexion (champ « classe » de l'action « code »).
# Constat du 29 novembre 2026 (Vatel) : absent de la liste publique, il ne pouvait déclarer aucun groupe.
# Lancer depuis la racine du dépôt : python3 -I suivi/tests/suivi_471_test.py  (Playwright installé). L'Atelier est simulé (aucun réseau).
import asyncio, json, os, time
from playwright.async_api import async_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
SUIVI = open(os.path.join(HERE, '..', 'suivi.js'), encoding='utf-8').read()
APP, CLE, ENVOI, BASE = 'demo-2026', 'demo', 'https://envoi.test/exec', 'https://cours.test/index.html'
PAGE = ('<!doctype html><html><head><meta charset="utf-8"><title>Démo</title></head><body>'
        '<script>window.COURS={app_id:"%s",cle:"%s",envoi_url:"%s",etiquette:"Démo cours"};</script>'
        '<script src="https://pierrickbriand.github.io/outils-ia-pedagogie/suivi/suivi.js"></script>'
        '<input id="bt-m0"><input id="bt-m1"></body></html>') % (APP, CLE, ENVOI)
fails = []
def ok(c, m):
    print(('  ok   ' if c else '  ÉCHEC ') + m)
    if not c: fails.append(m)

# reponses : liste des réponses de l'Atelier à l'action « code », dans l'ordre ; la dernière sert pour tous les appels suivants. « reseau » coupe la connexion.
async def ouvrir(b, compte, reponses, cours_compte=True, lien=None, attente=3500, liste=None):
    ctx = await b.new_context()
    init = "if(!sessionStorage.getItem('i')){sessionStorage.setItem('i','1');localStorage.clear();"
    if compte: init += "localStorage.setItem('suivi-compte',%s);" % json.dumps(json.dumps(compte))
    if lien: init += "localStorage.setItem('suivi-lien-%s',%s);" % (APP, json.dumps(json.dumps(lien)))
    await ctx.add_init_script(init + "}")
    pg = await ctx.new_page(); errs = []; codes = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    async def reseau(r):
        u = r.request.url
        if u.split('?')[0].split('#')[0] == BASE: return await r.fulfill(status=200, content_type='text/html; charset=utf-8', body=PAGE)
        if 'outils-ia-pedagogie/suivi/suivi.js' in u: return await r.fulfill(status=200, content_type='application/javascript', body=SUIVI)
        if u.startswith(ENVOI):
            if r.request.method == 'POST':
                d = json.loads(r.request.post_data or '{}'); a = d.get('action')
                if a == 'code':
                    rep = reponses[min(len(codes), len(reponses) - 1)]; codes.append(d.get('code'))
                    if rep == 'reseau': return await r.abort()
                elif a == 'copie_lire': rep = {'ok': False, 'err': 'inconnu'}
                else: rep = {'ok': True}
                return await r.fulfill(status=200, content_type='application/json', body=json.dumps(rep))
            if 'retour=' in u: return await r.fulfill(status=200, content_type='application/json', body=json.dumps({'ok': True, 'label': 'Léa M.'}))
            if 'liste=1' in u:
                rep = {'ok': True, 'etudiants': liste if liste is not None else [{'id': 'a1', 'label': 'Léa M.', 'pris': True}]}
                if cours_compte: rep['compte'] = True
                return await r.fulfill(status=200, content_type='application/json', body=json.dumps(rep))
            return await r.fulfill(status=200, content_type='application/json', body='{"ok":true}')
        return await r.abort()
    await pg.route(lambda u: True, reseau)
    await pg.goto(BASE); await pg.wait_for_timeout(attente)
    return ctx, pg, errs, codes

async def texte(pg): return await pg.evaluate("()=>{var f=document.querySelector('.suivi-fen');return f?f.innerText:''}")
async def lien(pg): return json.loads(await pg.evaluate("(k)=>localStorage.getItem(k)", 'suivi-lien-' + APP) or '{}')
OCCUPE, BON, FAUX = {'ok': False, 'err': 'occupé', 'retry': True}, {'ok': True, 'label': 'Léa M.'}, {'ok': False, 'err': 'code inconnu'}

async def options(pg): return await pg.evaluate("()=>{var d=document.getElementById('suivi-classe');return d?[].map.call(d.options,function(o){return o.value}):null}")
LISTE_PUB = [{'id': 'a1', 'label': 'Léa M.', 'pris': True}, {'id': 'a2', 'label': 'Hugo R.', 'pris': True}]
CLASSE = ['Pierrick B.', 'Essai U.', 'Essai D.']

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); now = int(time.time() * 1000); C = {'c': 'KM4P7XQ2', 't': now}

        print('[compte d’essai : reconnu par le compte, l’Atelier envoie « classe »]')
        ctx, pg, errs, codes = await ouvrir(b, C, [{'ok': True, 'label': 'Pierrick B.', 'classe': CLASSE}], liste=LISTE_PUB, attente=6000); L = await lien(pg)
        ok(L.get('classe') == CLASSE, 'liste du compte d’essai gardée : ' + str(L.get('classe')))
        ok(await options(pg) == CLASSE, 'champs du groupe : son nom et les deux coéquipiers fictifs : ' + str(await options(pg)))
        ok(await pg.evaluate("()=>document.getElementById('bt-m0').value") == 'Pierrick B.', 'membre 1 pré-rempli avec son nom')
        ok(not errs, 'aucune erreur de page : ' + str(errs)); await ctx.close()

        print('[étudiant : pas de « classe », la liste publique comme avant]')
        ctx, pg, errs, codes = await ouvrir(b, C, [{'ok': True, 'label': 'Léa M.'}], liste=LISTE_PUB, attente=6000); L = await lien(pg)
        ok('classe' not in L, 'rien de gardé pour un étudiant')
        ok(await options(pg) == ['Léa M.', 'Hugo R.'], 'liste publique : ' + str(await options(pg)))
        ok(not errs, 'aucune erreur de page : ' + str(errs)); await ctx.close()

        print('[« classe » sans identité (lien effacé à la main) : ignorée]')
        ctx, pg, errs, codes = await ouvrir(b, None, [{'ok': True}], liste=LISTE_PUB, lien={'classe': CLASSE}, attente=3000)
        ok(await options(pg) == ['Léa M.', 'Hugo R.'], 'liste publique : ' + str(await options(pg))); await ctx.close()

        print('[« classe » mal formée : ignorée]')
        ctx, pg, errs, codes = await ouvrir(b, C, [{'ok': True, 'label': 'Pierrick B.', 'classe': 'Essai U.'}], liste=LISTE_PUB, attente=6000); L = await lien(pg)
        ok('classe' not in L and await options(pg) == ['Léa M.', 'Hugo R.'], 'pas de liste propre, liste publique'); await ctx.close()

        await b.close()
    print('\n' + ('TOUT EST BON' if not fails else '%d ÉCHEC(S)' % len(fails)))
    raise SystemExit(1 if fails else 0)

asyncio.run(main())
