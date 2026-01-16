# 🚀 Guide pour publier sur GitHub

## 📋 Étapes pour mettre le projet sur GitHub

### 1. Configurer Git (si pas déjà fait)

```bash
git config --global user.email "votre-email@exemple.com"
git config --global user.name "Votre Nom"
```

### 2. Vérifier l'état actuel

```bash
git status
```

### 3. Ajouter tous les fichiers

```bash
git add -A
```

### 4. Créer le commit pour la version 2.0

```bash
git commit -m "🎉 Version 2.0.0 - Refonte complète

✨ Nouveautés:
- Design moderne et intuitif avec centrage vertical
- API restructurée avec fonctions utilitaires
- 4 catégories (Famille, Amis, Extrême, Couple)
- Interface en deux étapes (catégorie → type → carte)
- Questions améliorées (20+ par catégorie)
- Feedback haptique et animations fluides

🔄 Modifications:
- Refonte complète de CategoryCardScreen
- CategorySelector centré verticalement
- Nouvelle structure de données
- Design amélioré de tous les composants

🗑️ Supprimé:
- CardScreen.js (remplacé)
- SelectionScreen.js (intégré)

📝 Documentation:
- README mis à jour avec explication v2
- CHANGELOG.md créé"
```

### 5. Vérifier le remote GitHub

```bash
git remote -v
```

Si vous n'avez pas encore de remote, créez un nouveau dépôt sur GitHub puis :

```bash
git remote add origin https://github.com/VOTRE-USERNAME/gage-ou-verite.git
```

### 6. Pousser sur GitHub

```bash
# Pour la première fois
git push -u origin main

# Ou si vous avez déjà un remote configuré
git push origin main
```

### 7. Créer un tag pour la version 2.0

```bash
git tag -a v2.0.0 -m "Version 2.0.0 - Refonte complète"
git push origin v2.0.0
```

## 📝 Résumé des changements de la v2

### ✨ Principales améliorations

1. **Design moderne** : Interface entièrement repensée
2. **API propre** : Structure de données optimisée
3. **Centrage vertical** : Tous les composants centrés
4. **Navigation intuitive** : Interface en deux étapes
5. **Questions améliorées** : Plus nombreuses et mieux écrites

### 📁 Fichiers modifiés

- `App.js` - Architecture simplifiée
- `components/CategoryCardScreen.js` - Refonte complète
- `components/CategorySelector.js` - Centré verticalement
- `components/Card.js` - Design amélioré
- `data/cards.js` - Nouvelle API
- `utils/cards.js` - Fonctions utilitaires
- `README.md` - Documentation v2
- `CHANGELOG.md` - Historique des versions
- `package.json` - Version 2.0.0

### 🗑️ Fichiers supprimés

- `components/CardScreen.js`
- `components/SelectionScreen.js`

## 🎯 Prochaines étapes

Après avoir poussé sur GitHub :

1. ✅ Créer une release sur GitHub avec le tag v2.0.0
2. ✅ Ajouter des screenshots de l'application
3. ✅ Mettre à jour la description du dépôt
4. ✅ Ajouter des tags GitHub (react-native, expo, mobile-app, etc.)
