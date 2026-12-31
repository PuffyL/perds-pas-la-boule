# Les autres chaînes

Le moteur sert plusieurs chaînes. « Perds pas la boule » reste à la racine (`episodes/`, `voix/`, `moteur/roles.json`) et ne dépend d'aucune autre. Chacune des quatre autres a son dossier :

| Chaîne | Dossier | Préfixe des épisodes |
|---|---|---|
| Le quiz du sport français | `chaines/carton-quiz/` | `cq-` |
| Le Sixième Détail | `chaines/sixieme-detail/` | `sd-` |
| Rien à voler | `chaines/rien-a-voler/` | `rv-` |
| La Dernière Cape | `chaines/derniere-cape/` | `dc-` |

**Le préfixe décide de tout** : `cq-h1e01-numero-quatorze` prend les voix, les personnages et les réglages de `carton-quiz`. Rien ne passe d'une chaîne à l'autre, sauf ce qu'exporte `src/commun.ts` (caméra, sous-titres, effets, et le squelette des personnages dans `src/pantin/`). Ne jamais modifier `src/arene`, `src/kit` ou `src/pantin` pour les besoins d'un seul épisode.

```
chaines/<nom>/
  chaine.json     titre, préfixe, durée permise, vidéos gardées en ligne, un rôle par personnage (description de sa voix, débit)
  kit/index.tsx   les personnages, les décors, les écrans, les couleurs des sous-titres (ROLES)
  voix/           la voix fixe de chaque personnage, dessinée une seule fois
  episodes/<id>/  episode.json et scene.tsx, comme sur la première chaîne
```

## Fabriquer un épisode

Les commandes sont celles de `CLAUDE.md`, avec le chemin de la chaîne :

```bash
.venv/bin/python moteur/voix.py chaines/<nom>/episodes/<id>
.venv/bin/python moteur/son.py chaines/<nom>/episodes/<id>
node moteur/rendu.mjs images <id> 0,1.2,2.5,...
node moteur/fabriquer.mjs <id> --sans-voix
```

- Point de départ : `episodes/<préfixe>-essai/` montre chaque personnage et chaque décor de la chaîne. Copier ses plans, puis changer les textes et la mise en scène. Il porte `"essai": true` et ne se publie jamais.
- Chaque ligne de `episode.json` nomme son personnage dans `qui`. Un nom absent de `chaine.json` arrête tout, au lieu de prendre une autre voix.
- Pour passer la minute, compter environ 180 mots de dialogue : 150 mots n'ont donné que 54,8 s sur le pilote du quiz.
- `--brouillon` (sur `voix.py` et `fabriquer.mjs`) remplace les voix par des voix provisoires, pour caler les images. Le contrôle refuse alors la vidéo.
- Un plan neuf s'écrit avec `Plan2`, calé sur `d("ligne")`, `f("ligne")` et `mot("ligne", "mot")`. Si une idée revient dans trois épisodes, la ranger dans le kit : c'est ce qui rend l'épisode suivant plus court à écrire.

## Ajouter un personnage

1. Son dessin dans le kit : `perso({ peau, habit, tenue, cheveux, ... })`, et sa couleur dans `ROLES`.
2. Son rôle dans `chaine.json` : `description` (qui parle, sans jamais citer une personne réelle), `modele` (une phrase d'une dizaine de secondes, dans son caractère), `sid` (la voix provisoire) et `debit`.
   Le ton de `modele` décide de la hauteur de la voix : une phrase criée donne une voix aiguë. L'écrire calme.
3. Sa voix : `.venv/bin/python moteur/dessiner.py <nom> <rôle>`. Trois essais, le plus compréhensible, à la bonne hauteur, est gardé dans `voix/`. Une voix existante n'est jamais refaite : elle est fixe.

**Un personnage secret** n'entre dans le dépôt, qui est public, que le jour où son épisode est fabriqué. Pareil pour les bibles, les réponses et les fins : jamais ici, même en commentaire.

## Héberger

`bash moteur/heberger.sh <id>` garde les 14 dernières vidéos de « Perds pas la boule » et les 2 dernières (`garde`) de chaque autre chaîne. GitHub Pages s'arrête à 1 Go pour tout le site : au-delà de 950 Mo, l'envoi d'une autre chaîne est refusé. Deux chaînes peuvent envoyer en même temps. Le repère à vérifier est `derniere-<préfixe>.txt` (`derniere.txt` pour la première chaîne).

## Réseau

Les modèles de voix viennent de Hugging Face : l'environnement doit autoriser `huggingface.co` et `us.aws.cdn.hf.co`. Compter environ 9 Go à télécharger quand la machine est neuve, moitié moins si aucune voix n'est à dessiner.
