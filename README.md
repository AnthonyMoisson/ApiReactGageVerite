# 🎲 Gage ou Vérité - Version 2.0

> Application React Native Expo moderne et intuitive pour jouer à Gage ou Vérité avec vos amis, votre famille ou votre partenaire.

![Version](https://img.shields.io/badge/version-2.0.0-blue)
![React Native](https://img.shields.io/badge/React%20Native-0.81.5-61DAFB)
![Expo](https://img.shields.io/badge/Expo-54.0-000020)

## 🚀 Version 2.0 - Refonte complète

### ✨ Nouveautés principales

#### 🎨 Design moderne et intuitif
- **Interface entièrement repensée** : Design épuré avec des couleurs modernes et des animations fluides
- **Centrage vertical** : Tous les composants sont parfaitement centrés au milieu de l'écran
- **Navigation simplifiée** : Interface intuitive avec des boutons clairs et des instructions explicites
- **Feedback haptique** : Vibrations tactiles pour une meilleure expérience utilisateur

#### 📊 API restructurée
- **Structure de données optimisée** : Organisation claire et extensible des cartes
- **Fonctions utilitaires** : API propre avec des fonctions réutilisables (`getCategories()`, `getRandomCard()`, etc.)
- **Catégories améliorées** : 4 catégories bien définies avec métadonnées complètes

#### 🎯 Expérience utilisateur améliorée
- **Sélection en deux étapes** : D'abord choisir la catégorie, puis le type (Gage/Vérité)
- **Affichage unique** : Une seule carte affichée à la fois pour une meilleure lisibilité
- **Boutons d'action clairs** : Actions évidentes avec des boutons bien visibles
- **Animations fluides** : Retournement de carte avec animations et effets visuels

### 📋 Catégories disponibles

1. **👨‍👩‍👧‍👦 Famille** - Pour jouer en famille (tous âges)
2. **🎉 Entre Amis** - Parfait pour une soirée entre amis (12+)
3. **🔥 Extrême** - Défis audacieux pour les plus courageux (16+)
4. **💕 Couple** - Pour pimenter votre relation (18+)

### 🎴 Types de cartes

- **🔥 GAGE** : Défis et actions à réaliser
- **💎 VÉRITÉ** : Questions sincères à répondre

## 📦 Installation

```bash
# Installer les dépendances
npm install
```

## 🏃 Démarrage

```bash
# Démarrer l'application
npm start
```

Ensuite, appuyez sur :
- `i` pour iOS
- `a` pour Android
- Ou scannez le QR code avec l'application **Expo Go**

## 🛠️ Technologies utilisées

- **React Native** 0.81.5
- **Expo** 54.0
- **React** 19.1.0
- **Expo Haptics** - Pour les vibrations tactiles

## 📁 Structure du projet

```
TestApiReact/
├── components/          # Composants React
│   ├── Background.js   # Fond avec dégradé
│   ├── Button.js       # Boutons modernes
│   ├── Card.js         # Carte avec animation
│   ├── CategoryCardScreen.js  # Écran de jeu
│   ├── CategorySelector.js    # Sélecteur de catégorie
│   └── Footer.js       # Footer
├── data/
│   └── cards.js        # Base de données des cartes (API)
├── utils/
│   ├── animations.js   # Fonctions d'animation
│   └── cards.js        # Utilitaires pour les cartes
├── App.js              # Composant principal
└── package.json        # Dépendances
```

## 🎯 Fonctionnalités

### Interface utilisateur
- ✅ Sélection de catégorie intuitive
- ✅ Choix entre Gage et Vérité
- ✅ Tirage aléatoire de cartes
- ✅ Animation de retournement de carte
- ✅ Design centré et moderne
- ✅ Navigation fluide

### Expérience
- ✅ Feedback haptique (vibrations)
- ✅ Animations fluides
- ✅ Interface responsive
- ✅ Instructions claires

## 📱 Publication sur les Stores

### App Store iOS

**Résumé rapide** :
1. Installer EAS CLI : `npm install -g eas-cli`
2. Se connecter : `eas login`
3. Configurer : `eas build:configure`
4. Créer le build : `eas build --platform ios`
5. Soumettre : `eas submit --platform ios`

**Coûts** :
- Apple Developer Program : 99$ USD / an (obligatoire)
- EAS Build : Gratuit (30 builds/mois) ou payant à partir de 29$/mois

### Google Play Store

Pour Android :
1. Créer un compte Google Play Developer (25$ unique)
2. `eas build --platform android`
3. `eas submit --platform android`

## 🔄 Changelog

### Version 2.0.0 (Actuelle)
- ✨ Refonte complète du design
- ✨ Nouvelle API de données
- ✨ Interface centrée et intuitive
- ✨ Amélioration de l'expérience utilisateur
- ✨ Questions améliorées et plus nombreuses
- ✨ Navigation simplifiée

### Version 1.0.0
- 🎉 Version initiale

## 👨‍💻 Développement

### Ajouter de nouvelles cartes

Éditez le fichier `data/cards.js` :

```javascript
export const cards = {
  gages: {
    famille: [
      "Votre nouvelle carte ici",
      // ...
    ],
  },
  verites: {
    famille: [
      "Votre nouvelle question ici",
      // ...
    ],
  },
};
```

### Ajouter une nouvelle catégorie

Dans `data/cards.js` :

```javascript
export const categories = {
  nouvelleCategorie: {
    id: 'nouvelleCategorie',
    name: 'Nouvelle Catégorie',
    emoji: '🎯',
    description: 'Description de la catégorie',
    color: '#FF5733',
    ageMin: 12,
  },
};
```

## 📄 Licence

Ce projet est privé.

## 👥 Crédits

Développé par **DigitalSphere Services** 💙

---

**Made with 💙 by DigitalSphere Services**
