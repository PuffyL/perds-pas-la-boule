# Le tableau de bord

Page privée, identifiant donné dans la consigne de la tâche planifiée. Sa base se lit et s'écrit avec `db_get`, `db_list`, `db_query`, `db_write` (toujours donner `ifVersion` sur un document qui existe).

| Document | Contenu |
|---|---|
| `reglages/etat` | `enMarche` (bool), `reponses` (`auto`, `brouillon`, `non`), `comptes` {instagram, tiktok, youtube} |
| `reglages/prompt` | `texte` : le prompt maître, modifiable par l'humain. Il fait foi. |
| `videos/<id>` | `titre`, `date` (AAAA-MM-JJ), `statut` (`prete`, `bloquee`, `publiee`, `echec`), `prevus` [réseaux], `accroche`, `legende`, `motsDiese` [], `script` [{t, plan, voix, ecran}], `sources` [{titre, url}], `duree`, `asset`, `affiche` (identifiants renvoyés par `upload_asset`), `urlPublique`, `urlCouverture`, `reseaux` {instagram: {statut, lien, quand, vues, jaime, commentaires}, …} |
| `idees/<nom>` | `titre`, `accroche`, `fait` (la réponse), `rang` (le plus petit passe en premier), `date` facultative, `statut` (`reserve`, `ecartee`, `faite`), `origine` (`claude` ou `leo` pour une idée ajoutée à la main) |
| `tendances/<date>` | `date`, `source`, `sujets` [{terme, verdict (`go` ou `non`), pourquoi}] |
| `commentaires/<réseau>-<id>` | `reseau`, `video`, `auteur`, `texte`, `quand`, `reponse`, `lien`, `statut` (`repondu`, `a-traiter`, `traite`), `raison` |
| `journal/<date et heure>` | `quand` (ISO), `texte` |

Garder les 60 derniers `journal`, 30 derniers `tendances` et supprimer les `commentaires` `repondu` de plus de 60 jours.
