# Le tableau de bord

Page privée, identifiant donné dans la consigne de la tâche planifiée. Sa base se lit et s'écrit avec `db_get`, `db_list`, `db_query`, `db_write` (toujours donner `ifVersion` sur un document qui existe).

| Document | Contenu |
|---|---|
| `reglages/etat` | `enMarche` (bool), `reponses` (`brouillon`, `non`), `comptes` {instagram, tiktok} |
| `reglages/prompt` | `texte` : le prompt maître, modifiable par l'humain. Il fait foi. |
| `reglages/bible` | `texte` : les règles du monde de la série, ses personnages, ses secrets et sa fin. **Ne sort jamais du tableau de bord.** |
| `saison/<id>` | un épisode : `n`, `acte`, `titre`, `date`, `heure`, `statut` (`a-venir`, `pret`, `en-ligne`, `archive`), `reste` (candidats restants à la fin), `accroche`, `question`, `genies`, `reponse`, `norbert`, `histoire`, `fin`, `image` (le détail caché), `dialogues` [{id, qui, dit}] (un premier jet), `verifier` (ce qu'il faut recontrôler avant d'écrire), `note` (un mot de l'humain : il passe avant tout). **Privé lui aussi : il contient les réponses.** |
| `videos/<id>` | `titre`, `date` (AAAA-MM-JJ), `heure` (HH:MM), `statut` (`prete`, `bloquee`, `publiee`, `echec`), `prevus` [réseaux], `accroche`, `legende`, `motsDiese` [], `script` [{t, plan, voix, ecran}], `sources` [{titre, url}], `duree`, `asset`, `affiche` (identifiants renvoyés par `upload_asset`), `urlPublique`, `urlCouverture`, `genre`, `reseaux` {instagram: {statut, lien, quand, vues, partages, jaime, commentaires, regardee}, …} |
| `idees/<nom>` | `titre`, `accroche`, `fait` (la réponse), `rang` (le plus petit passe en premier), `genre` (`inedite` ou `classique`), `question` (six mots au plus), `date` facultative, `statut` (`reserve`, `ecartee`, `faite`), `origine` (`claude` ou `leo` pour une idée ajoutée à la main) |
| `tendances/<date>` | `date`, `source`, `sujets` [{terme, verdict (`go` ou `non`), pourquoi}] |
| `commentaires/<réseau>-<id>` | `reseau`, `video`, `auteur`, `texte`, `quand`, `reponse`, `lien`, `statut` (`a-traiter`, `traite`), `raison` |
| `journal/<date et heure>` | `quand` (ISO), `texte` |

Garder les 60 derniers `journal`, 30 derniers `tendances` et supprimer les `commentaires` `traite` de plus de 60 jours.
