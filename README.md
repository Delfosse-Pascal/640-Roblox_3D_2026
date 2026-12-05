# Atelier Pascal — Galerie Roblox 3D 2026

<!-- bloc-github:debut -->
> 📦 **Dépôt GitHub de la collection « 640-Roblox_3D_2026 »** — fichiers texte uniquement ; les médias restent sur le site.

- 🌐 **Site en ligne** : <https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/640-Roblox_3D_2026/index.html>
- 💾 **En local** : copiez le dossier complet (avec les médias) et double-cliquez sur `index.html`.

## 📁 Contenu du dossier

| Dossier | Contenu (premier niveau) |
|---|---|
| racine | HTML : 3 · sous-dossiers (non versionnés) : 3 |
| `assets/` | code : 2 |
| `image/` | HTML : 1 · sous-dossiers (non versionnés) : 8 |
| `musique/` | HTML : 2 · audio : 7 |

## 🚫 Ce que ce dépôt GitHub contient (et ne contient pas)

- Seuls les **fichiers texte** (HTML, CSS, JS, JSON, Markdown, TXT, scripts) de la racine et des sous-dossiers directs sont versionnés, 10 Mo maximum par fichier.
- **Ne sont pas versionnés** : images, audio, vidéos, polices, curseurs, PDF et ebooks, archives, exécutables, ainsi que tous les sous-dossiers de 2e niveau et plus.
- Un clone du dépôt ne contient donc pas les médias : la consultation complète se fait en ligne ou avec une copie locale du dossier.
<!-- bloc-github:fin -->


Site web statique, **hors-ligne first**, généré à partir de l'arborescence du dossier `640-Roblox_3D_2026`. Aucune dépendance Node, aucun framework : HTML + CSS + JavaScript natifs.

---

## 1. Comment ouvrir le site

### Option A — Double-clic (le plus simple)
Ouvrir [`index.html`](index.html) directement dans Chrome, Firefox ou Edge récent. Tout fonctionne en `file://` à l'exception (parfois) de certaines API qui demandent un serveur — voir Option B en cas de bug.

### Option B — Petit serveur local (recommandé pour tester pleinement)
Depuis le dossier racine :

```powershell
python -m http.server 8080
```

Puis ouvrir <http://localhost:8080/>.

---

## 2. Structure produite

```
640-Roblox_3D_2026/
├── index.html                 ← entrée principale (tuiles + bouton musique)
├── README.md                  ← ce fichier
├── assets/
│   ├── styles.css             ← CSS local (charte bois/brun/crème/graphite + lightbox + thème)
│   ├── app.js                 ← JS local (toolbar délégation, lightbox, popup musique, thème, police)
│   └── _gen.ps1               ← script générateur (régénère les pages tiroirs)
├── image/
│   ├── index.html             ← index intermédiaire (8 tuiles)
│   └── tiroir01..tiroir08/
│       ├── *.webp             ← images sources
│       ├── index.html         ← page 1 (50 max)
│       └── page-2.html        ← page 2 si > 50 (tiroirs 01-06)
└── musique/
    ├── Musique (1..7).mp3     ← pistes audio sources
    ├── index.html             ← listing avec lecteurs HTML5 inline
    └── player.html            ← popup persistant (fenêtre bb_music_player)
```

**560 images** réparties dans 8 tiroirs (6 × 100 + 2 × 40) et **7 pistes** audio.

---

## 3. Fonctionnalités

| Fonction | Détail |
|---|---|
| **Barre d'outils** | 4 boutons centrés sur une ligne : Musique, Police, Accueil, Mode |
| **Thème clair/sombre** | Persistance `localStorage` clé `bb_theme`. Restauré avant rendu (pas de flash). |
| **Cycle 5 polices** | Calligraphique (défaut) → Georgia → Courier → Trebuchet → Comic. Clé `bb_font`. |
| **Lecteur musical popup** | `window.open` avec nom `bb_music_player` → persiste entre les navigations, refocus si déjà ouvert. |
| **Lightbox** | Clic image → plein écran. Échap ferme. Flèches ◀ ▶ naviguent. Clic hors image ferme. |
| **Pagination** | Tiroirs > 50 images scindés en pages reliées (Précédent / Suivant + numéros). |
| **Hors-ligne** | CSS/JS locaux dans `assets/`, ressources CDN externes injectées mais leur échec ne casse rien. |
| **URL encoding** | Tous noms de fichiers à espaces ou parenthèses (ex : `Musique (1).mp3`) sont encodés via `encodeURI`/`%20`. |

---

## 4. Ressources externes (CDN `filedn.eu`)

Chaque page injecte les ressources de l'écosystème Pascal (style.css, script.js, menu.js, basedusite.css, favicon). Ces ressources sont **optionnelles** : si Internet est coupé, leur échec est silencieux et le site reste pleinement navigable grâce au CSS/JS locaux qui sont chargés **après** (pour pouvoir écraser le CDN).

### ⚠️ Solutions techniques appliquées (§5bis du cahier des charges)

**A. `menu.js` réécrit `header.innerHTML`** → détruit les listeners directs. **Solution :** délégation sur `document` dans `app.js`. Les 4 boutons survivent à la réécriture.

**B. `basedusite.css` impose `float`/`display:inline`** → on bat la spécificité avec `body > header.bb-header …` + `!important` partout dans `assets/styles.css`.

**C. Empilement social-menu / nav.menu / toolbar sur 3 lignes distinctes** → `flex-direction: column` sur le `<header class="bb-header">`.

**D. Restauration thème avant rendu** → script synchrone `<script>` minimal en tête de `<head>` qui lit `localStorage.bb_theme` et applique l'attribut `data-theme` sur `<html>` avant le premier paint.

---

## 5. Régénération des pages

Si tu ajoutes/supprimes des images dans un tiroir, relance le générateur depuis PowerShell :

```powershell
& "F:\Public_Folder\640-Roblox_3D_2026\assets\_gen.ps1"
```

Cela régénère tous les `image/tiroirNN/index.html`, `page-2.html` et `image/index.html`. Le `index.html` racine et les pages musique sont fixes (à éditer manuellement si nouvelles pistes).

---

## 6. Curseurs

Aucun fichier `.cur` / `.ani` détecté dans cette arborescence. Si tu en ajoutes plus tard dans un dossier `curseur/` ou similaire, le bloc à reproduire est :

> **Installation Windows :** *Paramètres → Périphériques → Souris → Options souris supplémentaires → onglet Pointeurs → Parcourir*. Pour télécharger : clic droit → *Enregistrer la cible sous*.

---

## 7. Compatibilité

Testé pour Chrome, Firefox, Edge récents (2024+). Anciens IE non supportés.

---

## 8. Crédits & licences

Contenu (images Roblox 3D 2026 + musique) © Pascal Delfosse. Code du site libre de réutilisation pour usage personnel.
