# suivi.js 4.7.0 : « Mes notes » propose « Voir ma copie annotée » sous une note qui en a une.
# Lancer depuis la racine du dépôt : python3 -I suivi/tests/suivi_470_test.py  (Playwright installé). L'Atelier est simulé (aucun réseau).
import asyncio, base64, json, os, re
from playwright.async_api import async_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
SUIVI = open(os.path.join(HERE, '..', 'suivi.js'), encoding='utf-8').read()
APP, CLE, ENVOI, BASE = 'demo-2026', 'demo', 'https://envoi.test/exec', 'https://cours.test/index.html'
PAGE = ('<!doctype html><html><head><meta charset="utf-8"><title>Démo</title></head><body>'
        '<script>window.COURS={app_id:"%s",cle:"%s",envoi_url:"%s",etiquette:"Démo cours"};</script>'
        '<script src="https://pierrickbriand.github.io/outils-ia-pedagogie/suivi/suivi.js"></script></body></html>') % (APP, CLE, ENVOI)
PDF = b'%PDF-1.4\n% copie annotee de test\n'
NOTES = [{'cours': APP, 'livrable': 'Dossier CC1', 'note': 14, 'sur': 20, 'date': '2026-12-02T10:00:00', 'code': 'DOSSIER', 'copie': True},
         {'cours': APP, 'livrable': 'Quiz', 'note': 12, 'sur': 20, 'date': '2026-12-01T10:00:00', 'code': 'QUIZ', 'copie': False}]
fails = []
def ok(c, m):
    print(('  ok   ' if c else '  ÉCHEC ') + m)
    if not c: fails.append(m)

async def ouvrir(b, copie_rep, notes=NOTES):
    ctx = await b.new_context(accept_downloads=True)
    await ctx.add_init_script("if(!sessionStorage.getItem('i')){sessionStorage.setItem('i','1');localStorage.clear();localStorage.setItem('suivi-lien-%s',%s);}" % (APP, json.dumps(json.dumps({'c': 'KM4P7XQ2', 'label': 'Léa M.'}))))
    pg = await ctx.new_page(); errs = []; demandes = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    async def reseau(r):
        u = r.request.url
        if u.split('?')[0].split('#')[0] == BASE: return await r.fulfill(status=200, content_type='text/html; charset=utf-8', body=PAGE)
        if 'outils-ia-pedagogie/suivi/suivi.js' in u: return await r.fulfill(status=200, content_type='application/javascript', body=SUIVI)
        if u.startswith(ENVOI):
            if 'copie=' in u and r.request.method == 'GET':
                demandes.append(u); return await r.fulfill(status=200, content_type='application/json', body=json.dumps(copie_rep))
            if 'retour=' in u: return await r.fulfill(status=200, content_type='application/json', body=json.dumps({'ok': True, 'label': 'Léa M.', 'prenom': 'Léa', 'notes': notes}))
            return await r.fulfill(status=200, content_type='application/json', body='{"ok":true}')
        return await r.abort()
    await pg.route(lambda u: True, reseau)
    await pg.goto(BASE); await pg.wait_for_timeout(2500)
    await pg.click('#suivi-notes'); await pg.wait_for_timeout(300)
    return ctx, pg, errs, demandes

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        print('[note avec copie annotée : téléchargement]')
        ctx, pg, errs, dem = await ouvrir(b, {'ok': True, 'nom': 'Copie annotée – DURAND Léa.pdf', 'pdf': base64.b64encode(PDF).decode()})
        ok(await pg.locator('[data-copie]').count() == 1, 'un seul bouton « Voir ma copie annotée » (la note sans copie n’en a pas)')
        txt = await pg.inner_text('.suivi-fen')
        ok(not re.search(r'\bIA\b|intelligence artificielle|automatique', txt, re.I), 'aucune mention d’IA dans la fenêtre')
        async with pg.expect_download() as d: await pg.click('[data-copie="DOSSIER"]')
        dl = await d.value
        ok(dl.suggested_filename == 'Copie annotée – DURAND Léa.pdf', 'nom du fichier : ' + dl.suggested_filename)
        data = open(await dl.path(), 'rb').read()
        ok(data == PDF, 'le PDF reçu est identique à celui de l’Atelier')
        ok(len(dem) == 1 and 'copie=KM4P7XQ2' in dem[0] and 'app=' + APP in dem[0] and 'livrable=DOSSIER' in dem[0], 'demande envoyée au bon format : ' + dem[0].split('?')[1])
        ok('téléchargée' in await pg.inner_text('.suivi-fen'), 'message de confirmation')
        ok(not errs, 'aucune erreur de page : ' + str(errs)); await ctx.close()

        print('[l’Atelier refuse ou ne trouve pas la copie]')
        ctx, pg, errs, dem = await ouvrir(b, {'ok': False, 'err': 'pas de copie'})
        await pg.click('[data-copie="DOSSIER"]'); await pg.wait_for_timeout(600)
        ok('pas disponible' in await pg.inner_text('.suivi-fen'), 'message : la copie n’est pas disponible')
        ok(not errs, 'aucune erreur de page : ' + str(errs)); await ctx.close()

        print('[aucune note avec copie : fenêtre comme avant]')
        ctx, pg, errs, dem = await ouvrir(b, {'ok': False}, notes=[dict(NOTES[1])])
        ok(await pg.locator('[data-copie]').count() == 0, 'pas de bouton'); ok(not errs, 'aucune erreur de page'); await ctx.close()
        await b.close()
    print('\nÉCHECS : %d' % len(fails) if fails else '\nTout est vert.')
    raise SystemExit(1 if fails else 0)
asyncio.run(main())
