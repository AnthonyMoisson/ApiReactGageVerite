/**
 * cards.js - Fonctions utilitaires pour gérer les cartes
 * 
 * API moderne et propre pour la gestion des cartes
 */

import { getRandomCard as getRandomCardFromData, getCardsByTypeAndCategory } from '../data/cards';

/**
 * Tire une carte aléatoire selon le type et la catégorie
 * 
 * @param {string} type - 'gage' ou 'verite'
 * @param {string} categoryId - ID de la catégorie
 * @returns {string|null} Le texte d'une carte aléatoire ou null si aucune carte disponible
 */
export function getRandomCard(type, categoryId) {
  return getRandomCardFromData(type, categoryId);
}

/**
 * Obtient le nombre total de cartes pour un type et une catégorie
 * 
 * @param {string} type - 'gage' ou 'verite'
 * @param {string} categoryId - ID de la catégorie
 * @returns {number} Nombre de cartes disponibles
 */
export function getCardCount(type, categoryId) {
  const cards = getCardsByTypeAndCategory(type, categoryId);
  return cards.length;
}
