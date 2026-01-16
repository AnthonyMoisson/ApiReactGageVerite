/**
 * animations.js - Fonctions utilitaires pour les animations
 * 
 * Ce fichier contient toute la logique d'animation pour le retournement de carte.
 * Les animations utilisent l'API Animated de React Native pour des performances optimales.
 */

import { Animated } from 'react-native';
import * as Haptics from 'expo-haptics';

/**
 * Crée les styles d'animation pour le retournement de carte
 * 
 * interpolate : transforme une valeur (0 à 1) en une autre valeur
 * Exemple : quand flipAnimation = 0.5, frontOpacity = 0 (invisible)
 * 
 * @param {Animated.Value} flipAnimation - Valeur animée de 0 à 1
 * @returns {Object} Styles d'animation pour la face avant et arrière
 */
export function createFlipAnimations(flipAnimation) {
  // Opacité de la face avant : 1 (visible) → 0 (invisible) → 0
  // À 0.5 (milieu), la face avant disparaît complètement
  const frontOpacity = flipAnimation.interpolate({
    inputRange: [0, 0.5, 1],    // Valeurs d'entrée de flipAnimation
    outputRange: [1, 0, 0],      // Valeurs de sortie pour l'opacité
  });

  // Opacité de la face arrière : 0 (invisible) → 0 → 1 (visible)
  // À partir de 0.5, la face arrière commence à apparaître
  const backOpacity = flipAnimation.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0, 1],
  });

  // Échelle (taille) : 1 (normal) → 0.8 (rétrécit) → 1 (normal)
  // Effet de "zoom" pendant le retournement
  const scale = flipAnimation.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 0.8, 1],
  });

  // Retourne les styles à appliquer aux composants
  return {
    frontAnimatedStyle: {
      opacity: frontOpacity,        // Opacité qui change
      transform: [{ scale }],       // Taille qui change
    },
    backAnimatedStyle: {
      opacity: backOpacity,
      transform: [{ scale }],
    },
  };
}

/**
 * Anime le retournement d'une carte
 * 
 * Cette fonction crée une séquence d'animations :
 * 1. Animation de 0 à 0.5 (la carte se retourne à moitié)
 * 2. Animation de 0.5 à 1 (la carte finit de se retourner)
 * 
 * @param {Animated.Value} flipAnimation - Valeur animée à modifier
 * @param {Function} callback - Fonction appelée quand l'animation se termine
 * @returns {Promise} Promesse qui se résout quand l'animation est terminée
 */
export async function flipCard(flipAnimation, callback) {
  // Vibration légère au début du retournement (feedback tactile)
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  
  // Retourne une Promesse (pour pouvoir utiliser await dans App.js)
  return new Promise((resolve) => {
    // Animated.sequence : exécute les animations une après l'autre
    Animated.sequence([
      // Première étape : animation jusqu'à 0.5 (milieu)
      Animated.timing(flipAnimation, {
        toValue: 0.5,              // Valeur cible
        duration: 150,             // Durée en millisecondes
        useNativeDriver: true,     // Utilise le thread natif pour de meilleures performances
      }),
      // Deuxième étape : animation jusqu'à 1 (fin)
      Animated.timing(flipAnimation, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(async () => {
      // Cette fonction est appelée quand toutes les animations sont terminées
      
      // Vibration de succès quand la carte est révélée
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      // Appelle le callback (qui tire une nouvelle carte dans App.js)
      if (callback) callback();
      
      // Résout la promesse pour indiquer que tout est terminé
      resolve();
    });
  });
}

/**
 * Déclenche une vibration lors de la sélection du type (Gage/Vérité)
 * 
 * Fonction simple pour donner un feedback tactile quand l'utilisateur
 * choisit entre Gage et Vérité.
 */
export function triggerSelectionHaptic() {
  // Vibration moyenne pour indiquer une sélection
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
}
