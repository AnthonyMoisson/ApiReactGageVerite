# Gage ou Vérité

> ⚠️ **Work in Progress** - Ce projet est en cours de développement

Une application React Native Expo élégante pour jouer à Gage ou Vérité.

## Installation

```bash
npm install
```

## Démarrage

```bash
npm start
```

Ensuite, appuyez sur `i` pour iOS ou `a` pour Android, ou scannez le QR code avec l'application Expo Go.

## Fonctionnalités

- Interface élégante et minimaliste
- Sélection entre Gage et Vérité
- Tirage aléatoire de cartes
- Animation de retournement de carte
- Design pur et moderne

## 📱 Publication sur les Stores

### App Store iOS

Consultez le **[Guide complet App Store](./GUIDE_APP_STORE.md)** pour les instructions détaillées.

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

Pour Android, le processus est similaire :
1. Créer un compte Google Play Developer (25$ unique)
2. `eas build --platform android`
3. `eas submit --platform android`
