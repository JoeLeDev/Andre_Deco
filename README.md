# 🌸 Décoration André - Site Web

Site web moderne et élégant pour une entreprise de décoration d'événements, avec un design floral dans les tons bleu et rouge.

## ✨ Fonctionnalités

- **Design Floral Époustouflant** : Interface utilisateur avec thème bleu/rouge et éléments floraux animés
- **Sections Complètes** :
  - 🏠 Page d'accueil avec hero animé
  - 💼 Services (Mariages, Anniversaires, Baby Shower, Événements Corporatifs)
  - 🖼️ Galerie photos avec filtres par catégorie
  - 📞 Formulaire de contact interactif
- **Responsive Design** : Adapté à tous les appareils (mobile, tablette, desktop)
- **Animations Fluides** : Transitions et animations CSS personnalisées
- **Images Réelles** : Intégration d'images de décoration événementielle via Unsplash

## 🚀 Technologies Utilisées

- **Next.js 14** - Framework React avec App Router
- **TypeScript** - Pour un code type-safe
- **Tailwind CSS** - Framework CSS utility-first
- **React Icons** - Bibliothèque d'icônes

## 📦 Installation

1. **Installer les dépendances** :
```bash
npm install
```

2. **Lancer le serveur de développement** :
```bash
npm run dev
```

3. **Ouvrir dans le navigateur** :
Accédez à [http://localhost:3000](http://localhost:3000)

## 🏗️ Structure du Projet

```
decoration-andre/
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Page d'accueil
│   └── globals.css         # Styles globaux
├── components/
│   ├── Navigation.tsx      # Barre de navigation
│   ├── Hero.tsx           # Section hero
│   ├── Services.tsx       # Section services
│   ├── Gallery.tsx        # Galerie photos
│   └── Contact.tsx        # Formulaire contact
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

## 🎨 Personnalisation

### Couleurs
Les couleurs principales peuvent être modifiées dans `app/globals.css` :
```css
:root {
  --rose-red: #DC143C;
  --navy-blue: #1e3a8a;
  --light-blue: #3b82f6;
  --soft-pink: #fce7f3;
  --cream: #fef3c7;
}
```

### Images
Pour remplacer les images, modifiez les URLs dans les composants :
- `components/Services.tsx` - Images des services
- `components/Gallery.tsx` - Images de la galerie

### Informations de Contact
Modifiez les informations dans `components/Contact.tsx` :
- Adresse
- Téléphone
- Email
- Horaires

## 🛠️ Build pour la Production

```bash
npm run build
npm start
```

## 📱 Sections du Site

### 1. Hero Section
- Animation de fleurs flottantes
- Titre avec effets de texte
- Call-to-action vers le formulaire de contact

### 2. Services
- 4 types d'événements principaux
- Cards avec images de fond
- Liste des prestations pour chaque service

### 3. Galerie
- Système de filtres par catégorie
- Images haute qualité
- Effet hover avec informations

### 4. Contact
- Formulaire complet avec validation
- Informations de contact
- Footer avec copyright

## 🌟 Caractéristiques Spéciales

- **Navigation Sticky** : Change d'apparence au scroll
- **Smooth Scroll** : Navigation fluide entre sections
- **Animations CSS** : Fleurs flottantes, vagues, rotations
- **Gradients Personnalisés** : Bleu et rouge harmonisés
- **Effets de Survol** : Sur toutes les cartes et boutons
- **Scrollbar Personnalisée** : Aux couleurs du thème

## 📝 Licence

Ce projet est créé pour Décoration André. Tous droits réservés.

## 🎉 Démarrage Rapide

```bash
# Installation
npm install

# Développement
npm run dev

# Production
npm run build && npm start
```

Votre site sera accessible sur **http://localhost:3000** 🌸

---

**Créé avec ❤️ pour embellir vos moments précieux**

# Andr-D-co
