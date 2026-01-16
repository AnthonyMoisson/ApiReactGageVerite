# Changelog

Tous les changements notables de ce projet seront documentés dans ce fichier.

## [2.0.0] - 2024

### 🎉 Refonte complète - Version 2.0

#### ✨ Ajouté
- **Nouveau design moderne** : Interface entièrement repensée avec un design épuré et moderne
- **API restructurée** : Nouvelle structure de données avec fonctions utilitaires (`getCategories()`, `getRandomCard()`, etc.)
- **4 catégories** : Famille, Entre Amis, Extrême, Couple avec métadonnées complètes
- **Centrage vertical** : Tous les composants sont maintenant centrés au milieu de l'écran
- **Navigation améliorée** : Interface en deux étapes (catégorie → type → carte)
- **Instructions claires** : Messages d'aide pour guider l'utilisateur
- **Boutons d'action** : Boutons clairs pour toutes les actions
- **Feedback haptique** : Vibrations tactiles pour une meilleure expérience

#### 🔄 Modifié
- **CategoryCardScreen** : Refonte complète pour une interface plus intuitive
- **CategorySelector** : Centré verticalement au milieu de l'écran
- **Card** : Design amélioré avec de meilleures animations
- **Background** : Fond moderne avec overlay
- **Button** : Styles améliorés avec ombres et effets
- **Structure de données** : Réorganisation complète des cartes et catégories

#### 🗑️ Supprimé
- `CardScreen.js` : Remplacé par `CategoryCardScreen.js`
- `SelectionScreen.js` : Fonctionnalité intégrée dans `CategoryCardScreen.js`
- Ancienne structure de données : Remplacée par la nouvelle API

#### 📝 Questions améliorées
- Plus de 20 questions par catégorie (au lieu de 10-15)
- Questions mieux écrites et plus variées
- Questions adaptées à chaque catégorie d'âge

#### 🎨 Design
- Palette de couleurs moderne
- Typographie améliorée
- Espacements optimisés
- Animations fluides
- Interface responsive

## [1.0.0] - Version initiale

### Fonctionnalités initiales
- Sélection entre Gage et Vérité
- Tirage aléatoire de cartes
- Animation de retournement de carte
- Design basique
