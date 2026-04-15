# ◆ Éclat Royal — Maison de Joaillerie
### Projet Portfolio Multi-Pages — Site Web Complet

---

## ⚠️ PROJET PORTFOLIO

> Ce site est un **projet de démonstration** réalisé à des fins de portfolio.
> Les images, prix, noms et informations utilisés sont **fictifs**.
> La simulation KKiaPay ne débite **aucun montant réel**.

---

## 📁 Structure du projet

```
eclat-royal/
├── index_bijoux.html      ← Page d'accueil
├── catalogue_bijoux.html  ← Catalogue avec filtres par catégorie
├── detail_bijoux.html     ← Page détail produit + paiement KKiaPay
├── css_bijoux.css         ← Styles complets (toutes les pages)
├── script_bijoux.js       ← JavaScript complet (toutes les pages)
└── README_bijoux.md       ← Ce fichier
```

---

## 🎨 Identité Visuelle

| Élément | Choix |
|---|---|
| **Couleurs** | Violet #7D4FFE · Lavande #C49FFF · Rose #FFD0E6 · Rose vif #FF9CB6 · Corail #F08488 |
| **Typographie** | DM Serif Display (titres) + DM Sans (corps) + Great Vibes (accent) |
| **Loader** | Gemme CSS 3D animée en rotation |
| **Particules** | Étincelles violettes flottantes dans le hero |
| **Orbes** | Bulles colorées animées en arrière-plan |
| **Gradient** | Violet → Fuchsia sur tous les éléments clés |

---

## 🗂️ Pages & Fonctionnalités

### Page 1 — Accueil (`index_bijoux.html`)
- Hero avec stats comptées animées, particules, badges flottants
- **6 catégories** avec images et compteurs de pièces
- **4 pièces vedettes** avec badges Nouveau/Bestseller/-15%
- Section À Propos avec grille photos et citation
- Section Savoir-Faire (4 étapes) sur fond sombre
- Carousel Témoignages (responsive, swipe tactile)
- Bannière promo avec code
- Formulaire de contact
- Section Portfolio Développeur personnalisable
- Footer complet

### Page 2 — Catalogue (`catalogue_bijoux.html`)
- Filtre par **6 catégories** : Fiançailles, Mariage, Chaînes, Bracelets, Boucles, Homme
- Tri par prix (↑↓) et nom A–Z
- **12 produits** en base de données JavaScript
- Animation staggered à l'affichage des cartes
- Favoris (cœur toggle)
- Lien URL conserve le filtre actif (`?cat=fiancailles`)
- Badge Nouveau / Bestseller / Promo sur les cartes

### Page 3 — Détail Produit (`detail_bijoux.html`)
- Galerie photos avec miniatures cliquables
- Caractéristiques : matière, pierre, poids, garantie
- Note 5 étoiles
- Bouton **Acheter maintenant** → ouvre le modal de paiement
- Breadcrumb navigation

### Paiement KKiaPay (simulation)
- **Étape 1** : Choix — Retrait en boutique OU Livraison à domicile
- **Étape 2** : Formulaire adresse (si livraison)
- **Étape 3** : Interface KKiaPay — Mobile Money (MTN/MOOV/CELTIIS) ou Carte bancaire
- **Étape 4** : Spinner de traitement (5 secondes)
- **Étape 5** : Message de succès avec référence de commande
- ⚠️ **Aucun numéro réel requis** — n'importe quel numéro déclenche la confirmation

---

## 🌍 6 Langues

| 🇫🇷 Français | 🇬🇧 English | 🇳🇬 Yorùbá | 🇧🇯 Goun | 🇪🇸 Español | 🇩🇪 Deutsch |

Commutateur dans le header desktop ET dans le drawer mobile.
Langue mémorisée en `localStorage` (clé `j-lang`).

---

## 📱 Header Mobile — Bulletproof

Architecture entièrement refaite :
- **≥ 960px** : Navigation horizontale + contrôles à droite du logo — jamais de débordement
- **< 960px** : Seul le logo + burger sont visibles — zéro élément caché derrière l'écran
- **Drawer coulissant** depuis la droite avec overlay foncé
- Navigation + Langue + Thème dans le drawer sur mobile

---

## 🛍️ Base de Données Produits

12 produits définis dans `script_bijoux.js` → tableau `PRODUCTS` :

```javascript
{ id:1, cat:'fiancailles', nameKey:'p1.n', price:350000, oldPrice:null,
  badge:'new', img:'...', imgs:[...], matiere:'Or blanc 18k',
  pierre:'Diamant 0.5ct', poids:'3.2g', garantie:'Garantie à vie', desc:'descP1' }
```

**Pour ajouter un produit :**
1. Ajoutez un objet dans le tableau `PRODUCTS`
2. Ajoutez les clés `pX.n` (nom) et `descPX` (description) dans chaque langue dans l'objet `T`

---

## 👤 Personnaliser la section Portfolio

Dans `index_bijoux.html`, section `#portfolio` :

```html
<!-- Photo : remplacer le bloc .dev-ph-placeholder par : -->
<img src="votre-photo.jpg" alt="Votre Nom"
     style="width:100%;height:100%;object-fit:cover;border-radius:50%"/>

<!-- Informations -->
<h3 class="dev-name" id="devName">Votre Nom Complet</h3>
<p class="dev-role" id="devRole">Votre Titre</p>

<!-- Liens -->
<a href="https://github.com/votre-user" id="devGithub">GitHub</a>
<a href="https://linkedin.com/in/..." id="devLinkedin">LinkedIn</a>
<a href="https://votre-portfolio.com" id="devPortfolio">Portfolio</a>
<a href="mailto:vous@email.com" id="devEmail">Email</a>
```

---

## 🖼️ Remplacer les images

| Section | Quoi | Format |
|---|---|---|
| Hero | `.hv-img` | Portrait 600×700px |
| Catégories ×6 | `.cat-img img` | Paysage 500×320px |
| Pièces vedettes ×4 | `.fc-img img` | Carré 500×500px |
| Produits catalogue ×12 | `img` dans `PRODUCTS[].img` | Carré 500×500px |
| Détail | `imgs:[]` dans `PRODUCTS[]` | 600×600px |
| À Propos ×3 | `.am1`, `.am2`, `.am3` | Variés 400px |
| Témoignages ×5 | `.tc-auth img` | Carré 80×80px |

Pour les produits, modifiez les champs `img` et `imgs` dans le tableau `PRODUCTS` de `script_bijoux.js`.

---

## 💰 Personnaliser les prix et la monnaie

Dans `script_bijoux.js`, modifiez le tableau `PRODUCTS` :
```javascript
{ id:1, price:350000, oldPrice:null, ... }
```

Pour changer la devise, modifiez la fonction `fmt()` et les affichages `FCFA` dans le script.

---

## 🌙 Mode Clair / Sombre

Toggle dans le header (desktop) et dans le drawer (mobile).
Mémorisé en `localStorage` (clé `j-theme`).

Modifier les couleurs dans `css_bijoux.css` → `:root` et `[data-theme="dark"]` :
```css
:root {
  --violet:    #7D4FFE;
  --violet-lt: #C49FFF;
  --rose-md:   #FF9CB6;
  --fuchsia:   #E040A0;
  /* ... */
}
```

---

## 🚀 Mise en Ligne

### Netlify (drag & drop, gratuit)
Glissez le dossier sur [netlify.com/drop](https://app.netlify.com/drop) → en ligne en 30 secondes.

### GitHub Pages (gratuit)
```bash
git init && git add .
git commit -m "Éclat Royal — Portfolio"
git remote add origin https://github.com/votre-user/eclat-royal.git
git push -u origin main
# Settings > Pages > Deploy from main branch
```

### Hébergement classique (FTP)
Uploadez les 5 fichiers dans le même dossier via CPanel, Hostinger, OVH...

---

## ✅ Checklist avant mise en ligne

- [ ] Remplacer toutes les images par de vrais bijoux
- [ ] Mettre à jour votre photo et infos dans la section Portfolio
- [ ] Adapter l'adresse, téléphone et email dans `index_bijoux.html`
- [ ] Modifier les prix dans `PRODUCTS` (`script_bijoux.js`)
- [ ] Mettre à jour les traductions des noms/descriptions produits dans `T` (toutes les langues)
- [ ] Connecter le formulaire à un service email (Formspree, EmailJS, Web3Forms...)
- [ ] Tester sur iOS + Android
- [ ] Vérifier les 6 langues
- [ ] Tester mode clair et mode sombre
- [ ] Tester le parcours de paiement complet (pickup + delivery)

---

## 📋 Technologies utilisées

| Technologie | Usage |
|---|---|
| **HTML5 sémantique** | Structure des 3 pages |
| **CSS3** | Variables, Grid, Flexbox, animations |
| **JavaScript Vanilla** | i18n, carousel, filtres, paiement |
| **Google Fonts** | DM Serif Display + DM Sans + Great Vibes |
| **KKiaPay** | Simulation de paiement Mobile Money / Carte |
| **Unsplash** | Images temporaires (à remplacer) |

> **Aucune dépendance externe** — 0 framework, 0 librairie npm.

---

*◆ Éclat Royal — Projet Portfolio 2025*
*3 pages HTML · 1 CSS · 1 JS · 6 langues · KKiaPay simulation*
*Développé avec 💜 comme projet de démonstration*
