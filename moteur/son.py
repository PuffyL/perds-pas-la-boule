"""Bande-son : musique originale + bruitages, tout est synthétisé ici (aucun droit d'auteur).

Dans episode.json :
  "musique": {"graine": 61, "tempo": 120, "tonique": "la", "parties": [{"quand": "debut", "ambiance": "mystere"}, ...]}
  "bruitages": [{"quand": "accroche:61", "son": "choc", "plus": 0.0, "vol": 1.0}, ...]

Repères de temps : "debut", "fin", "ligne", "ligne.fin", "ligne:mot". "plus" décale en secondes.
Ambiances : mystere, groove, silence, suspense, rebours, revelation, fete, fin, nuit (nappe grave et battement de la tour, pour les fins d'épisode),
arene, arene-tension, arene-heros, arene-mystere (la série « Erreur de livraison »).
Liste des bruitages : python moteur/son.py --liste
"""
import json, re, subprocess, sys, unicodedata
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.signal import butter, fftconvolve, sosfilt

SR = 44100
RACINE = Path(__file__).resolve().parent.parent
rng = np.random.default_rng(0)


# ---------- briques ----------
def tps(d): return np.arange(int(d * SR)) / SR
def bruit(d): return rng.uniform(-1, 1, int(d * SR))
def filtre(x, bas=None, haut=None, ordre=2):
    if bas and haut: s = butter(ordre, [bas, haut], "bandpass", fs=SR, output="sos")
    elif bas: s = butter(ordre, bas, "highpass", fs=SR, output="sos")
    else: s = butter(ordre, haut, "lowpass", fs=SR, output="sos")
    return sosfilt(s, x)
def glisse(f0, f1, d, k=1.0):
    t = tps(d); f = f0 * (f1 / f0) ** ((t / d) ** k)
    return np.sin(2 * np.pi * np.cumsum(f) / SR)
def adoucir(x, a=0.004, r=0.02):
    n, m = max(1, int(a * SR)), max(1, int(r * SR)); x = x.copy()
    x[:n] *= np.linspace(0, 1, n)[: len(x[:n])]; x[-m:] *= np.linspace(1, 0, m)[-len(x[-m:]):]
    return x
def norme(x, v=1.0): return x / (np.abs(x).max() + 1e-9) * v
def superpose(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[: len(x)] += x
    return y
def apres(d, x): return np.concatenate([np.zeros(int(d * SR)), x])


# ---------- instruments ----------
def marimba(f, d=0.5):
    t = tps(d)
    return adoucir(np.sin(2*np.pi*f*t)*np.exp(-t*7) + .32*np.sin(2*np.pi*3.93*f*t)*np.exp(-t*16) + .1*np.sin(2*np.pi*9.5*f*t)*np.exp(-t*34) + .05*bruit(d)*np.exp(-t*240), .001)
def kalimba(f, d=0.7):
    t = tps(d)
    return adoucir(np.sin(2*np.pi*f*t)*np.exp(-t*5) + .28*np.sin(2*np.pi*2.01*f*t)*np.exp(-t*9) + .16*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*26) + .06*filtre(bruit(d), 2500)*np.exp(-t*160), .001)
def boite(f, d=0.9):
    t = tps(d)
    return adoucir(np.sin(2*np.pi*2*f*t + 1.6*np.sin(2*np.pi*7*f*t)*np.exp(-t*18))*np.exp(-t*4.5), .001)
def pizz(f, d=0.45):
    n = int(SR / f); b = rng.uniform(-1, 1, n); b = np.convolve(b, np.ones(4)/4, "same"); y = np.zeros(int(d*SR))
    for i in range(0, len(y), n):
        y[i:i+n] = b[: len(y[i:i+n])]; b = .5*(b + np.roll(b, 1))*.993
    return adoucir(y*np.exp(-tps(d)*3.2), .001, .05)
def clarinette(f, d=0.35):
    t = tps(d); v = 1 + .006*np.sin(2*np.pi*5.2*t)
    x = sum(np.sin(2*np.pi*f*k*t*v)/k**1.35 for k in (1, 3, 5, 7))
    return adoucir(x, .02, .07)
def basse(f, d=0.42):
    t = tps(d); x = np.sin(2*np.pi*f*t) + .45*np.sin(4*np.pi*f*t)*np.exp(-t*6) + .2*np.sin(6*np.pi*f*t)*np.exp(-t*12)
    return adoucir(np.tanh(1.3*x)*np.exp(-t*3.6), .004, .05)
def nappe(fs, d):
    t = tps(d); x = np.zeros(len(t))
    for f in fs:
        for k in (.996, 1.004): x += 2*np.abs(2*((t*f*k) % 1) - 1) - 1
    return adoucir(filtre(x, haut=1300), min(.35, d/3), min(.35, d/3)) / len(fs)
def cuivre(fs, d=.55):
    t = tps(d); x = np.zeros(len(t))
    for f in fs: x += sum(np.sin(2*np.pi*f*k*t)*np.minimum(1, t*(26/k))/k for k in range(1, 9))
    return adoucir(x*np.exp(-t*3.4), .008, .08) / len(fs)
def grave(f, d=.5):  # basse longue et saturée
    t = tps(d); x = np.sin(2*np.pi*np.cumsum(f*(1 + 1.2*np.exp(-t*38)))/SR); return adoucir(np.tanh(2.1*x)*np.exp(-t*2.4), .003, .06)
def corde(f, d, coupe=1200):  # synthé bref et mat
    t = tps(d); x = 2*((t*f) % 1) - 1 + .6*(2*((t*f*1.007) % 1) - 1); return adoucir(filtre(x, haut=float(np.clip(coupe, 250, 9000)))*np.exp(-t*11), .003, .02)
def pied(): return adoucir(glisse(135, 46, .2, .45)*np.exp(-tps(.2)*13) + .25*filtre(bruit(.2), haut=900)*np.exp(-tps(.2)*90), .001)
def doigts():
    t = tps(.16); return adoucir(filtre(bruit(.16), 1500, 4200)*(np.exp(-t*60) + .5*np.exp(-np.maximum(0, t-.012)*70)*(t > .012)), .0005)
def clap():
    x = np.zeros(int(.2*SR))
    for k, r in enumerate((0, .011, .023)):
        y = filtre(bruit(.2-r), 900, 3200)*np.exp(-tps(.2-r)*(90 if k < 2 else 24)); x[int(r*SR):int(r*SR)+len(y)] += y[: len(x)-int(r*SR)]
    return x
def charley(d=.05): return filtre(bruit(d), 7000)*np.exp(-tps(d)*90)
def maracas(): t = tps(.07); return filtre(bruit(.07), 4500, 11000)*np.sin(np.pi*np.minimum(1, t/.07))**2


# ---------- bruitages ----------
def b_pop(h=1.0): return adoucir(glisse(360*h, 980*h, .075, .6)*np.exp(-tps(.075)*18), .001)
def b_plop(h=1.0): return adoucir(superpose(glisse(900*h, 210*h, .12, .5)*np.exp(-tps(.12)*14), .3*bruit(.02)), .001)
def b_woosh(d=.42): t = tps(d); x = bruit(d); return adoucir((filtre(x, 300, 1600)*(1-t/d) + filtre(x, 900, 5200)*(t/d))*np.sin(np.pi*(t/d)**.8)**2, .01, .05)
def b_tic(): return adoucir(filtre(bruit(.03), 2200, 7000)*np.exp(-tps(.03)*190) + .5*np.sin(2*np.pi*2300*tps(.03))*np.exp(-tps(.03)*200), .0004)
def b_tac(): return adoucir(filtre(bruit(.04), 900, 3000)*np.exp(-tps(.04)*150) + .6*np.sin(2*np.pi*1150*tps(.04))*np.exp(-tps(.04)*150), .0004)
def b_poum(h=1.0): t = tps(.24); return adoucir(glisse(190*h, 62*h, .24, .4)*np.exp(-t*12) + .22*filtre(bruit(.24), 500, 2600)*np.exp(-t*70), .001)
def b_boing(d=.5): t = tps(d); f = 190 + 150*np.sin(2*np.pi*11*t)*np.exp(-t*7) + 90*np.exp(-t*9); return adoucir(np.tanh(1.6*np.sin(2*np.pi*np.cumsum(f)/SR))*np.exp(-t*7), .002)
def b_chute(d=.42): return adoucir(glisse(1750, 420, d, .9)*(.4+.6*tps(d)/d), .02, .02)
def b_monte(d=.3): return adoucir(glisse(320, 1250, d, 1.2)*np.sin(np.pi*tps(d)/d), .01, .02)
def b_choc(): t = tps(.5); return norme(superpose(1.1*glisse(230, 44, .5, .35)*np.exp(-t*9), .55*filtre(bruit(.5), 200, 3200)*np.exp(-t*34), .22*np.sin(2*np.pi*1318*t)*np.exp(-t*9), .16*np.sin(2*np.pi*1976*t)*np.exp(-t*12)))
def b_gros_choc(): t = tps(1.1); return norme(superpose(1.3*glisse(180, 32, 1.1, .3)*np.exp(-t*4.5), .6*filtre(bruit(1.1), 120, 2400)*np.exp(-t*13), .35*filtre(bruit(1.1), 5000)*np.exp(-t*5)))
def b_ding(h=1.0): t = tps(.8); f = 1046.5*h; return adoucir(sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*r) for k, a, r in ((1, 1, 6), (2.0, .4, 9), (3.01, .2, 14))), .001)
def b_juste(): return superpose(b_ding(.75), apres(.09, b_ding(1.0)))
def b_bip(h=1.0): t = tps(.07); return adoucir(np.sign(np.sin(2*np.pi*1960*h*t))*.5, .002, .006)
def b_alarme(): return np.concatenate([np.concatenate([b_bip(1.12), np.zeros(int(.045*SR))]) for _ in range(4)])
def b_siffle():
    x = []
    for f, d in ((1174, .16), (1318, .12), (1174, .12), (988, .3)):
        t = tps(d); x.append(adoucir(np.sin(2*np.pi*f*t + 5*np.sin(2*np.pi*6*t)*.18) + .04*filtre(bruit(d), 2500, 6000), .02, .03))
    return np.concatenate(x)
def b_trompette():
    d = .62; t = tps(d); f = 415*(1 + .05*np.minimum(1, t/.08))*(1 + .012*np.sin(2*np.pi*31*t))
    return adoucir(filtre(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.6 + .4*np.sin(2*np.pi*np.cumsum(f*2)/SR), 250, 3400)*(.75+.25*np.sin(2*np.pi*31*t)), .02, .06)
def b_confettis(): t = tps(.55); return superpose(norme(filtre(bruit(.55), 700, 5200)*np.exp(-t*20)), .5*glisse(300, 90, .12, .5)*np.exp(-tps(.12)*18), .16*filtre(bruit(.55), 5200)*np.exp(-t*5)*(rng.uniform(0, 1, len(t)) > .9))
def b_feu():
    t = tps(1.1); c = np.zeros(len(t))
    for _ in range(46):
        i = int(rng.uniform(.12, .95)*SR); y = filtre(bruit(.012), 2500)*np.exp(-tps(.012)*300)*rng.uniform(.2, .7); c[i:i+len(y)] += y[: len(c)-i]
    return superpose(1.0*glisse(120, 40, .5, .4)*np.exp(-tps(.5)*9), .5*filtre(bruit(1.1), 150, 1500)*np.exp(-t*11), .6*c*np.exp(-t*1.6))
def b_scratch():
    d = .34; t = tps(d); f = 500 + 2400*np.abs(np.sin(2*np.pi*4.4*t))**1.5; b = bruit(d); b = b*np.sin(2*np.pi*np.cumsum(f)/SR)
    return adoucir(filtre(b, 500, 6500)*(.4+.6*np.abs(np.sin(2*np.pi*4.4*t))), .003, .03)
def b_grillons():
    d = .8; t = tps(d); return adoucir(np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*27*t) > 0)*((t % .4) < .2), .01, .02)
def b_tampon(): t = tps(.32); return norme(superpose(glisse(150, 50, .32, .3)*np.exp(-t*14), .7*filtre(bruit(.32), 300, 2600)*np.exp(-t*52)))
def b_rate():
    x = []
    for f, d in ((311, .19), (294, .19), (277, .19), (262, .62)):
        t = tps(d); g = f*(1 - (.05*(t/d)**2 if d > .3 else 0)); w = .5 + .5*np.sin(2*np.pi*(5.5 if d > .3 else 2.6)*t - 1.2)
        s = sum(np.sin(2*np.pi*np.cumsum(g*k)/SR)/k*np.exp(-((k*f-(500+900*w))/900)**2) for k in range(1, 12)); x.append(adoucir(s, .015, .03))
    return norme(np.concatenate(x))
def b_cliquetis():
    y = np.zeros(int(.7*SR))
    for _ in range(26):
        i = int(rng.beta(2, 3)*.62*SR); c = np.sin(2*np.pi*rng.uniform(2200, 5200)*tps(.03))*np.exp(-tps(.03)*160)*rng.uniform(.2, .8); y[i:i+len(c)] += c
    return y
def b_couine(): t = tps(.24); return adoucir(np.tanh(3*np.sin(2*np.pi*np.cumsum(620 + 260*np.sin(2*np.pi*6*t))/SR))*(.6+.4*np.sin(2*np.pi*70*t)), .02, .05)
def b_ronfle(): d = 1.0; t = tps(d); return adoucir(filtre(bruit(d), 90, 700)*(.35+.65*np.abs(np.sin(2*np.pi*14*t)))*np.sin(np.pi*t/d)**1.5, .05, .1)
def b_reveil():
    return norme(superpose(cuivre([261.6, 329.6, 392, 523.3], .9), .55*filtre(bruit(1.4), 4500)*np.exp(-tps(1.4)*3.2), .8*glisse(140, 44, .4, .4)*np.exp(-tps(.4)*9)))
def b_foule():
    d = 1.7; t = tps(d); y = np.zeros(len(t))
    for _ in range(22):
        f = rng.uniform(210, 520); v = f*(1 + .09*np.sin(2*np.pi*rng.uniform(1.5, 4)*t + rng.uniform(0, 6))); s = np.sign(np.sin(2*np.pi*np.cumsum(v)/SR))
        y += filtre(s, 500, 1500)*np.minimum(1, np.maximum(0, t - rng.uniform(0, .25))*7)
    return norme(adoucir((y + 5*filtre(bruit(d), 600, 3600))*np.exp(-t*1.2), .05, .4))
def b_clavier(): return superpose(b_tac(), apres(.05, .5*b_tic()))
def b_roule(d=.5): t = tps(d); return adoucir(filtre(bruit(d), 80, 520)*(.5+.5*np.abs(np.sin(2*np.pi*13*t*(1-t/d/3)))), .05, .05)
def b_compteur(d=1.5, n=46):
    y = np.zeros(int(d*SR)+3000)
    for i in range(n):
        k = int(d*SR*i/n); c = b_tic()*(.35+.65*i/n); y[k:k+len(c)] += c
    return y
def b_montee(d=1.6): t = tps(d); return adoucir(filtre(bruit(d), 700, 7000)*(t/d)**2.6 + .25*glisse(200, 900, d, 1.6)*(t/d)**2, .02, .01)

# ----- la série « La seconde de trop »
def b_cloche(h=1.0):  # la Grande Horloge qui sonne
    d = 3.4; t = tps(d); f = 146.8 * h
    x = sum(a * np.sin(2*np.pi*f*k*t + i) * np.exp(-t*r) for i, (k, a, r) in enumerate(((.5, .55, .9), (1, 1, 1.3), (1.19, .5, 1.7), (1.5, .35, 2.2), (2.0, .6, 2.4), (2.52, .3, 3.4), (3.01, .22, 4.6), (4.2, .16, 7))))
    return adoucir(x + .35*filtre(bruit(d), 700, 3800)*np.exp(-t*60), .001, .3)
def b_tictour(): t = tps(.22); return adoucir(filtre(bruit(.22), 500, 2600)*np.exp(-t*85) + .9*np.sin(2*np.pi*620*t)*np.exp(-t*48) + .8*glisse(210, 120, .22, .5)*np.exp(-t*26), .0005)
def b_goutte(h=1.0): t = tps(.16); return adoucir(glisse(520*h, 1500*h, .16, 1.8)*np.exp(-t*22), .002)
def b_eclat(d=1.5, n=22):  # la lumière qui revient sur l'eau
    y = np.zeros(int((d + .9)*SR)); g = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24]
    for i in range(n):
        k = int(d*SR*(i/n)**.85); f = 880*2**(g[(i*3) % len(g)]/12)*(1 if i % 2 else 2); c = np.sin(2*np.pi*f*tps(.8))*np.exp(-tps(.8)*6.5)*(.35+.65*i/n); y[k:k+len(c)] += c[: len(y)-k]
    return superpose(norme(y), .22*filtre(bruit(d), 5200)*np.sin(np.pi*tps(d)/d)**2)
def b_tole():  # un pare-chocs dans un lampadaire
    d = .9; t = tps(d); m = sum(np.sin(2*np.pi*f*t + f)*np.exp(-t*r) for f, r in ((311, 9), (487, 11), (733, 13), (1190, 17), (1874, 22), (2650, 30)))
    return norme(superpose(1.2*glisse(170, 48, .4, .35)*np.exp(-tps(.4)*10), .8*filtre(bruit(d), 300, 3400)*np.exp(-t*26), .3*m, .3*apres(.09, filtre(bruit(.4), 3800)*np.exp(-tps(.4)*13)*(rng.uniform(0, 1, int(.4*SR)) > .8))))
def b_avale(d=.5): t = tps(d); return adoucir(glisse(1300, 130, d, .8)*(.3+.7*t/d) + .7*filtre(bruit(d), 500, 5000)*(t/d)**2.2, .02, .012)
def b_pluie(d=4.0): t = tps(d); n = np.minimum(1, np.minimum(t/.5, (d-t)/.5)); return (filtre(bruit(d), 900, 7000)*.7 + filtre(bruit(d), 4000)*(rng.uniform(0, 1, len(t)) > .992)*5)*np.clip(n, 0, 1)
def b_vent(d=3.0): t = tps(d); return adoucir(filtre(bruit(d), 160, 620)*(.55+.45*np.sin(2*np.pi*.42*t+1))*np.sin(np.pi*t/d), .2, .4)
def b_coeur(): return superpose(glisse(78, 42, .2, .5)*np.exp(-tps(.2)*13), apres(.2, .75*glisse(70, 38, .24, .5)*np.exp(-tps(.24)*12)))
def b_frisson(d=1.6): t = tps(d); return adoucir(sum(np.sin(2*np.pi*f*t*(1+.004*np.sin(2*np.pi*5.5*t+i))) for i, f in enumerate((466, 494, 698, 740)))*np.minimum(1, t/.5)*np.exp(-np.maximum(0, t-.7)*2.2), .05, .3)

# ----- la série « Erreur de livraison »
def b_boom(d=1.5): t = tps(d); return norme(superpose(1.4*glisse(118, 31, d, .28)*np.exp(-t*3.2), .5*filtre(bruit(d), 60, 900)*np.exp(-t*16), .25*filtre(bruit(d), 2500)*np.exp(-t*30)))
def b_braam(d=1.9, h=1.0):  # le grand cuivre grave des bandes-annonces
    t = tps(d); x = np.zeros(len(t))
    for f in (41.2, 41.5, 61.7, 82.4, 82.9, 123.5): x += 2*((t*f*h) % 1) - 1
    e = np.minimum(1, t/.03)*np.exp(-t*1.7); a, b = filtre(x, haut=420), filtre(x, haut=1700)
    return norme(adoucir(np.tanh(.7*(a + b*np.exp(-t*3.5)))*e, .004, .3))
def b_trappe():  # deux battants de métal qui claquent, puis le vide
    t = tps(.7); m = sum(np.sin(2*np.pi*f*t + f)*np.exp(-t*r) for f, r in ((143, 13), (226, 16), (391, 19), (612, 24), (987, 30), (1490, 38)))
    c = superpose(1.2*glisse(190, 52, .3, .35)*np.exp(-tps(.3)*13), .9*filtre(bruit(.3), 400, 4200)*np.exp(-tps(.3)*46), .32*m)
    return norme(superpose(c, apres(.07, .8*c), .3*apres(.1, filtre(bruit(.55), 180, 1300)*np.sin(np.pi*tps(.55)/.55))))
def b_buzz(d=.5): t = tps(d); x = sum(np.sign(np.sin(2*np.pi*f*t)) for f in (98, 104, 147)); return norme(adoucir(filtre(x, 90, 2400), .004, .05))
def b_fouet(): d = .2; t = tps(d); x = bruit(d); return adoucir((filtre(x, 500, 2200)*(1-t/d) + filtre(x, 2200, 9000)*(t/d))*np.exp(-((t-.11)/.045)**2), .004, .02)
def b_lame():  # la roulette qui sort
    d = 1.1; t = tps(d); return norme(superpose(sum(np.sin(2*np.pi*f*t + f)*np.exp(-t*r) for f, r in ((3120, 5), (4380, 6), (5710, 7), (7440, 9), (9020, 11)))*np.minimum(1, t/.012), 1.6*filtre(bruit(.16), 3800)*(tps(.16)/.16)**2))
def b_tranche():  # la roulette dans la croûte
    d = .34; t = tps(d); g = (rng.uniform(0, 1, len(t)) > .985)*rng.uniform(.3, 1, len(t)); return norme(superpose(filtre(bruit(d), 700, 5200)*np.sin(np.pi*t/d)*.6, filtre(np.convolve(g, np.exp(-np.arange(90)/16), "same"), 900)*2.2, apres(.29, .9*glisse(260, 90, .1, .5)*np.exp(-tps(.1)*26))))
def b_empile(h=1.0): t = tps(.16); return adoucir(glisse(170*h, 78*h, .16, .5)*np.exp(-t*19) + .5*filtre(bruit(.16), 250, 1500)*np.exp(-t*55), .001)
def b_lampe(h=1.0): t = tps(.22); return adoucir(.7*np.sign(np.sin(2*np.pi*660*h*t))*np.exp(-t*16) + .6*filtre(bruit(.22), 1800)*np.exp(-t*90), .001)
def b_alerte(d=.9): t = tps(d); return norme(adoucir(filtre(np.sign(np.sin(2*np.pi*np.cumsum(np.where((t*4.4).astype(int) % 2 == 0, 620, 470))/SR)), 250, 2600), .01, .08))
def b_cri(d=1.15):  # quelqu'un qui tombe très loin
    t = tps(d); f = 640*np.exp(-t*1.05)*(1 + .035*np.sin(2*np.pi*7*t)); s = 2*((np.cumsum(f)/SR) % 1) - 1
    x = 1.0*filtre(s, 640, 1050) + .7*filtre(s, 1150, 1650) + .3*filtre(s, 2500, 3300); return norme(adoucir(x*np.exp(-t*1.9), .02, .25))
def b_laser(d=.55): t = tps(d); f = 1500*np.exp(-t*3.2)*(1 + .12*np.sin(2*np.pi*46*t)) + 240; return norme(adoucir(np.tanh(1.8*np.sin(2*np.pi*np.cumsum(f)/SR))*(.7+.3*np.sin(2*np.pi*92*t)), .003, .06))
def b_souffle(d=.7): t = tps(d); return adoucir(filtre(bruit(d), 300, 2400)*np.sin(np.pi*t/d)**2, .05, .1)

def b_verre(h=1.0, d=.9): t = tps(d); return adoucir(sum(a*np.sin(2*np.pi*f*h*t)*np.exp(-t*k) for f, a, k in ((1980, 1, 7), (3170, .6, 10), (5210, .42, 15), (7640, .25, 24))) + .5*filtre(bruit(d), 3500)*np.exp(-t*160), .0008, .05)
def b_verse(d=1.0):
    """Un liquide qu'on verse : un filet d'eau et des bulles qui montent dans le verre."""
    t = tps(d); x = .34*filtre(bruit(d), 900, 5200)*(.75 + .25*np.sin(2*np.pi*13*t + 2*np.sin(2*np.pi*3.1*t)))
    for i in range(int(d*30)):
        a = rng.uniform(0, max(.01, d - .09)); f = (330 + 620*a/d)*rng.uniform(.82, 1.25); b = glisse(f, f*1.7, .07, 1.4)*np.exp(-tps(.07)*30)*rng.uniform(.4, 1); i0 = int(a*SR); x[i0:i0+len(b)] += b[: len(x[i0:i0+len(b)])]
    return adoucir(x, .06, .14)
SONS = {k[2:]: v for k, v in globals().items() if k.startswith("b_")}
NIVEAU = {"pop": .34, "plop": .5, "woosh": .3, "tic": .32, "tac": .34, "poum": .62, "boing": .42, "chute": .2, "monte": .2, "choc": .8, "gros_choc": .95, "ding": .3, "juste": .32, "bip": .22, "alarme": .26, "siffle": .2, "trompette": .36, "confettis": .5, "feu": .52, "scratch": .5, "grillons": .1, "tampon": .8, "rate": .42, "cliquetis": .22, "couine": .16, "ronfle": .36, "reveil": .66, "foule": .4, "clavier": .4, "roule": .42, "compteur": .3, "montee": .26,
          "cloche": .62, "tictour": .5, "goutte": .26, "eclat": .4, "tole": .72, "avale": .4, "pluie": .1, "vent": .3, "coeur": .7, "frisson": .26,
          "boom": .9, "braam": .62, "trappe": .8, "buzz": .34, "fouet": .5, "lame": .3, "tranche": .55, "empile": .6, "lampe": .22, "alerte": .24, "cri": .34, "souffle": .3, "laser": .3, "verre": .3, "verse": .5}


# ---------- musique ----------
NOTES = {"do": 0, "re": 2, "mi": 4, "fa": 5, "sol": 7, "la": 9, "si": 11, "sib": 10, "mib": 3, "fa#": 6, "do#": 1, "lab": 8}
GRILLES = [[(0, "m"), (0, "m"), (8, "M"), (7, "7")], [(0, "m"), (5, "m"), (0, "m"), (7, "7")], [(0, "m"), (10, "M"), (8, "M"), (7, "7")], [(0, "m"), (3, "M"), (8, "M"), (7, "7")]]
CLAIRES = [[(3, "M"), (10, "M"), (0, "m"), (8, "M")], [(3, "M"), (8, "M"), (3, "M"), (10, "M")], [(8, "M"), (10, "M"), (3, "M"), (0, "m")]]
ACC = {"m": [0, 3, 7], "M": [0, 4, 7], "7": [0, 4, 7, 10]}
RYTHMES = [[1, 0, 1, 1, 0, 1, 0, 1], [1, 0, 0, 1, 0, 1, 1, 0], [1, 1, 0, 1, 0, 0, 1, 0], [0, 1, 1, 0, 1, 0, 1, 1]]
LEADS = {"marimba": marimba, "kalimba": kalimba, "pizz": pizz, "clarinette": clarinette, "boite": boite}
hz = lambda m: 440 * 2 ** ((m - 69) / 12)


class Morceau:
    def __init__(self, conf, duree):
        g = conf.get("graine", 1); self.r = np.random.default_rng(g)
        self.bpm = conf.get("tempo", 116); self.t0 = NOTES[conf.get("tonique", "la")] + 57
        if self.t0 > 66: self.t0 -= 12
        self.grille, self.claire = GRILLES[g % len(GRILLES)], CLAIRES[g % len(CLAIRES)]
        self.lead = LEADS[conf.get("instrument", list(LEADS)[g % 3])]; self.rythme = RYTHMES[(g // 3) % len(RYTHMES)]
        self.motif = [int(x) for x in self.r.integers(0, 5, 8)]
        self.G = np.zeros(int((duree + 3) * SR)); self.D = np.zeros_like(self.G)

    def pose(self, t, x, v, pan=0.0):
        i = int(t * SR)
        if i < 0 or i >= len(self.G): return
        n = min(len(x), len(self.G) - i); a = (pan + 1) * np.pi / 4
        self.G[i:i+n] += x[:n] * v * np.cos(a) * 1.3; self.D[i:i+n] += x[:n] * v * np.sin(a) * 1.3

    def arene(self, amb, a, b):
        """La pulsation de l'arène : arene (rythme lourd), arene-tension (le cœur et l'horloge), arene-heros (tout monte), arene-mystere (presque rien)."""
        dbl = 60 / self.bpm / 4; n = int(np.ceil((b - a) / dbl)); t0 = self.t0 - 12; T = {"arene": 0, "arene-tension": 1, "arene-heros": 2, "arene-mystere": 3}[amb]
        grille = [0, 0, -4, -2] if T != 2 else [0, 3, -4, -2]; arp = [0, 7, 12, 7, 3, 7, 12, 15, 0, 7, 12, 14, 3, 12, 10, 7]
        for i in range(n):
            t = a + i * dbl
            if t > b - .03: break
            p, mes = i % 16, (i // 16) % 4; r = t0 + grille[mes]; av = i / max(1, n)
            if T in (0, 2):
                if p in ((0, 6, 10) if T == 0 else (0, 4, 8, 12)): self.pose(t, pied(), .74); self.pose(t, grave(hz(r - 12 if r - 12 >= 28 else r), .5 if p == 0 else .3), .62)
                if p == 8 or (T == 2 and p == 8): self.pose(t, clap(), .5, .1); self.pose(t, filtre(bruit(.16), 900, 7000)*np.exp(-tps(.16)*26), .3, -.1)
                if p % 2 == 0: self.pose(t, charley(.05), .13 if p % 4 else .09, .35)
                if mes == 3 and p >= 12: self.pose(t + dbl / 2, charley(.04), .1, .45)
                self.pose(t, corde(hz(r + 12 + arp[p]), dbl * 1.6, 900 + 1500 * (T == 2) + 500 * np.sin(i * .19)), .13 if T == 0 else .17, .5 * (-1) ** p)
                if T == 2 and p in (0, 6, 12): self.pose(t, cuivre([hz(r + 12), hz(r + 15), hz(r + 19)], .4), .34)
            if T == 1:
                if p in (0, 3): self.pose(t, glisse(74, 40, .2, .5) * np.exp(-tps(.2) * 13), .8 if p == 0 else .55)
                if p % 4 == 0: self.pose(t, b_tic() if p % 8 == 0 else b_tac(), .34, .3 * (-1) ** (p // 4))
                self.pose(t, corde(hz(t0 + 12 + [0, 1, 0, 3][p % 4]), dbl * 1.4, 500 + 1500 * av), .1, .4 * (-1) ** p)
            if T == 3 and p % 8 == 0: self.pose(t, boite(hz(t0 + 24 + [0, 3, 7, 8, 7, 3, 2, 0][(i // 8) % 8]), 1.5), .17, .35 * (-1) ** (i // 8))
            if p == 0 and b - t > .3:
                d = min(16 * dbl, b - t); self.pose(t, nappe([hz(r), hz(r + 7), hz(r + 12), hz(r + 15)] if T != 3 else [hz(t0 - 12), hz(t0 - 5), hz(t0 + 3)], d), .16 if T != 3 else .22)

    def partie(self, amb, a, b):
        if amb == "silence": return
        if amb.startswith("arene"): return self.arene(amb, a, b)
        noire = 60 / self.bpm; croche = noire / 2; swing = croche * .12
        clair = amb in ("revelation", "fete", "fin"); grille = self.claire if clair else self.grille
        n = int(np.ceil((b - a) / croche))
        if amb == "nuit":
            for k in range(int(np.ceil(b - a))):
                self.pose(a + k, b_tictour(), .34 if k % 2 == 0 else .24, -.25 if k % 2 else .25)
                if k % 4 == 0: self.pose(a + k, basse(hz(self.t0 - 24), 1.2), .4)
                if k % 2 == 1: self.pose(a + k + .5, boite(hz(self.t0 + 12 + [0, 3, 7, 8][(k // 2) % 4]), 1.4), .16, .3)
            if b - a > .3: self.pose(a, nappe([hz(self.t0 - 12), hz(self.t0 - 5), hz(self.t0 + 3)], b - a), .2)
            return
        if amb == "rebours":
            k = 0
            while a + k * .5 < b - .02:
                t = a + k * .5; fort = k % 2 == 0
                self.pose(t, b_tic() if fort else b_tac(), .42 if fort else .3, -.3 if fort else .3)
                if fort: self.pose(t, basse(hz(self.t0 - 24), .5), .5); self.pose(t + .16, basse(hz(self.t0 - 24), .3), .32)
                if k % 4 == 2: self.pose(t + .25, pizz(hz(self.t0 + 12 + (6 if k % 8 == 6 else 3))), .22, .4)
                k += 1
            self.pose(a, nappe([hz(self.t0 - 12), hz(self.t0 - 9), hz(self.t0 - 6)], b - a), .17)
            return
        for i in range(n):
            t = a + i * croche + (swing if i % 2 else 0)
            if t > b - .03: break
            mes = (i // 8) % 4; deg, typ = grille[mes]; acc = [self.t0 + deg + x for x in ACC[typ]]; p = i % 8
            fin_mes = i // 8 == (n - 1) // 8 and p >= 4
            # basse
            if amb in ("mystere", "groove", "revelation", "fete") and p in ((0, 4) if amb != "fete" else (0, 3, 4, 6)):
                m = acc[0] - 24 if p in (0, 3) else acc[2] - 24
                while m < 33: m += 12
                self.pose(t, basse(hz(m)), .5)
            if amb == "suspense" and p in (0, 1, 4, 5): self.pose(t, basse(hz(self.t0 - 24), .24), .34)
            # rythme
            if amb in ("groove", "revelation", "fete"):
                if p in (0, 4) or (amb == "fete" and p in (2, 6)): self.pose(t, pied(), .5 if amb != "fete" else .56)
                self.pose(t, maracas(), .17 if p % 2 else .1, .35)
            if amb in ("mystere", "groove") and p in (2, 6): self.pose(t, doigts(), .5, -.25)
            if amb in ("revelation", "fete") and p in (2, 6): self.pose(t, clap(), .42, .15)
            if amb == "suspense" and p % 2 == 0: self.pose(t, b_tic(), .14, .3 if p % 4 else -.3)
            # mélodie
            dens = {"mystere": .62, "groove": 1, "suspense": .3, "revelation": 1, "fete": 1, "fin": 1}[amb]
            if self.rythme[p] and (dens == 1 or self.r.random() < dens) and not (amb == "mystere" and fin_mes):
                note = acc[self.motif[p] % len(acc)] + 12 * (1 + (self.motif[p] >= 3))
                if typ == "m" and p == 7: note -= 1
                self.pose(t, self.lead(hz(note)), .3 if amb != "fete" else .34, .22 * (-1) ** p)
            if amb == "fete" and p in (0, 3, 6): self.pose(t, boite(hz(acc[(p // 3) % len(acc)] + 12)), .1, -.4)
        if amb in ("revelation", "fete"):
            m = 0
            while a + m * 8 * croche < b:
                deg, typ = grille[m % 4]; d = min(8 * croche, b - a - m * 8 * croche)
                if d > .2: self.pose(a + m * 8 * croche, nappe([hz(self.t0 + deg + x) for x in ACC[typ]], d), .1)
                m += 1


def reverb(x, d=.55, v=.16):
    t = tps(d); ir = filtre(np.random.default_rng(5).normal(size=len(t)), 300, 6000) * np.exp(-t * 9); ir /= np.sqrt((ir ** 2).sum())
    return x + v * fftconvolve(x, ir)[: len(x)]


nu = lambda t: "".join(c for c in unicodedata.normalize("NFD", t.lower()) if c.isalnum())


def instant(T, quand):
    if quand == "debut": return 0.0
    if quand == "fin": return T["duree"]
    if ":" in quand:
        l, m = quand.split(":"); m, _, k = m.partition("#")
        vus = [x["d"] for x in T["mots"] if x["l"] == l and nu(m) in nu(x["txt"])]
        if len(vus) >= int(k or 1): return vus[int(k or 1) - 1]
        raise SystemExit(f"Repère introuvable : {quand}")
    if quand.endswith(".fin"): return T["lignes"][quand[:-4]]["f"]
    return T["lignes"][quand]["d"]


def eclaircir(voix, d):
    """La voix passe devant : on retire le grave et le « nasal », on relève les consonnes, on égalise le volume. Aucune saturation."""
    a, b = d / "voix-a.wav", d / "voix-b.wav"; sf.write(a, voix, SR)
    f = "highpass=f=90,equalizer=f=260:t=q:w=1:g=-2.5,equalizer=f=3000:t=q:w=1.1:g=3.5,equalizer=f=7500:t=q:w=1.2:g=2.5,acompressor=threshold=-22dB:ratio=3.2:attack=4:release=90:makeup=2.2,alimiter=limit=0.93:level=false"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", a, "-af", f, "-ar", str(SR), "-ac", "1", b], check=True)
    y, _ = sf.read(b); a.unlink(); b.unlink(); y = np.pad(y, (0, max(0, len(voix) - len(y))))[: len(voix)]
    return y / (np.abs(y).max() + 1e-9) * .95


def main(dossier):
    ep = json.loads((Path(dossier) / "episode.json").read_text("utf-8")); d = RACINE / "public" / "episodes" / ep["id"]
    T = json.loads((d / "timing.json").read_text("utf-8")); duree = T["duree"]; N = int(duree * SR)
    voix, sr = sf.read(d / "voix.wav"); assert sr == SR
    voix = np.pad(voix, (0, max(0, N - len(voix))))[:N]
    voix = eclaircir(voix, d)
    # musique
    conf = ep.get("musique", {}); M = Morceau(conf, duree)
    parties = [(instant(T, p["quand"]) + p.get("plus", 0), p["ambiance"]) for p in conf.get("parties", [{"quand": "debut", "ambiance": "groove"}])]
    parties.sort(); arrets = []
    for i, (a, amb) in enumerate(parties):
        b = parties[i + 1][0] if i + 1 < len(parties) else duree - .15
        arret = i + 1 < len(parties) and parties[i + 1][1] == "silence"
        M.partie(amb, max(0, a), b + (.6 if arret else 0))
        if arret: arrets.append(b)
    G, D = M.G[:N], M.D[:N]
    for a in arrets:  # le disque ralentit puis s'arrête
        i, n = int(a * SR), int(.42 * SR); v = np.linspace(1, 0, n) ** .8; pos = i + np.cumsum(v)
        for X in (G, D):
            src = X.copy(); X[i:i+n] = np.interp(pos, np.arange(len(src)), src) * np.linspace(1, .5, n); X[i+n:i+n+int(.8*SR)] *= 0
            suite = [p for p, _ in parties if p > a + .3]; j = int((suite[0] if suite else duree) * SR); X[i+n:j] *= 0
    G, D = reverb(G), reverb(D)
    # la musique s'efface sous la voix
    e = np.sqrt(np.convolve(voix ** 2, np.ones(2205) / 2205, "same")); parle = np.convolve((e > .02).astype(float), np.ones(int(.22*SR)) / int(.22*SR), "same")
    creux = 1 - .70 * np.clip(parle * 1.5, 0, 1); vm = conf.get("volume", 1.0) * .78
    G, D = G * creux * vm, D * creux * vm
    # bruitages
    BG, BD = np.zeros(N + SR * 3), np.zeros(N + SR * 3)
    for k, b in enumerate(ep.get("bruitages", [])):
        t = instant(T, b["quand"]) + b.get("plus", 0); args = b.get("reglage", {})
        for rep in range(b.get("fois", 1)):
            x = norme(SONS[b["son"]](**{**args, **({"h": args.get("h", 1) * (1 + b.get("monte", 0) * rep)} if b.get("monte") else {})})) * NIVEAU[b["son"]] * b.get("vol", 1.0)
            i = int(max(0, t + rep * b.get("ecart", .5)) * SR); a = (b.get("pan", 0) + 1) * np.pi / 4
            if i >= N: continue
            BG[i:i+len(x)] += x * np.cos(a) * 1.3; BD[i:i+len(x)] += x * np.sin(a) * 1.3
    if "--pistes" in sys.argv:
        r = lambda x, m: 20 * np.log10(np.sqrt((x[m] ** 2).mean()) + 1e-9); m = parle > .5
        print(f"Sous la voix : voix {r(voix*.92, m):.1f} dB, musique {r(G, m):.1f} dB, bruitages {r(BG[:N]*.8, m):.1f} dB | sans voix : musique {r(G, ~m):.1f} dB, bruitages {r(BG[:N]*.8, ~m):.1f} dB")
    BG, BD = reverb(BG, v=.09)[:N], reverb(BD, v=.09)[:N]; sous = 1 - .25 * np.clip(parle, 0, 1)
    mix = np.stack([voix * .92 + G + BG * sous * .8, voix * .92 + D + BD * sous * .8], 1)
    mix = np.tanh(mix * 1.05) / np.tanh(1.05); mix[-int(.12*SR):] *= np.linspace(1, 0, int(.12*SR))[:, None]
    mix[:int(.02*SR)] *= np.linspace(0, 1, int(.02*SR))[:, None]  # un son qui part à plein volume fait déborder la première tranche de l'encodeur AAC (+1,7 dB)
    brut = d / "mix-brut.wav"; sf.write(brut, mix * .8, SR)
    mes = subprocess.run(["ffmpeg", "-hide_banner", "-i", brut, "-af", "loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    j = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", mes).group(0))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", brut, "-af", f"loudnorm=I=-14:TP=-1.5:LRA=9:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true", "-ar", str(SR), d / "mix.wav"], check=True)
    brut.unlink(); print(f"Bande-son : {duree:.1f} s, {len(ep.get('bruitages', []))} bruitages, niveau mesuré {j['input_i']} LUFS, ramené à -14")


if __name__ == "__main__":
    if sys.argv[1] == "--liste": print("Bruitages :", ", ".join(sorted(SONS))); print("Instruments :", ", ".join(LEADS)); print("Toniques :", ", ".join(NOTES))
    else: main(sys.argv[1])
