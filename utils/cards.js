/**
 * cards.js - Fonctions utilitaires pour gérer les cartes
 * 
 * Ce fichier contient les fonctions pour manipuler les cartes
 * (tirer une carte aléatoire, etc.)
 */

import { cards } from '../data/cards';

/**
 * Tire une carte aléatoire selon le type et la catégorie
 * 
 * @param {string} type - 'gage' ou 'verite'
 * @param {string} category - 'chill', 'classique', 'extreme', ou 'ose'
 * @returns {string} Le texte d'une carte aléatoire
 * 
 * Exemple :
 * getRandomCard('gage', 'chill') → "Fais un compliment à chaque personne présente"
 * getRandomCard('verite', 'ose') → "Quel est ton plus grand fantasme ?"
 */
export function getRandomCard(type, category = null) {
  // Sélectionne le bon objet selon le type
  const typeCards = type === 'gage' ? cards.gauges : cards.verites;
  
  // Si une catégorie est spécifiée, on prend seulement les cartes de cette catégorie
  // Sinon, on prend toutes les cartes de toutes les catégories
  let availableCards = [];
  
  if (category && typeCards[category]) {
    // Cartes de la catégorie spécifiée
    availableCards = typeCards[category];
  } else {
    // Toutes les cartes de toutes les catégories
    Object.keys(typeCards).forEach((cat) => {
      availableCards = availableCards.concat(typeCards[cat]);
    });
  }
  
  // Si aucune carte n'est disponible, retourne un message par défaut
  if (availableCards.length === 0) {
    return "Aucune carte disponible dans cette catégorie";
  }
  
  // Math.random() génère un nombre entre 0 et 1
  // On le multiplie par la longueur du tableau pour avoir un index valide
  // Math.floor() arrondit à l'entier inférieur
  const randomIndex = Math.floor(Math.random() * availableCards.length);
  
  // Retourne la carte à l'index aléatoire
  return availableCards[randomIndex];
}

/**
 * Obtient le nombre total de cartes pour un type et une catégorie
 * 
 * @param {string} type - 'gage' ou 'verite'
 * @param {string} category - 'chill', 'classique', 'extreme', ou 'ose' (optionnel)
 * @returns {number} Nombre de cartes disponibles
 */
export function getCardCount(type, category = null) {
  const typeCards = type === 'gage' ? cards.gauges : cards.verites;
  
  if (category && typeCards[category]) {
    return typeCards[category].length;
  }
  
  // Compter toutes les cartes de toutes les catégories
  let total = 0;
  Object.keys(typeCards).forEach((cat) => {
    total += typeCards[cat].length;
  });
  
  return total;
}
