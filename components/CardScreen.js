/**
 * CardScreen.js - Écran d'affichage des cartes
 * 
 * Ce composant affiche :
 * - La carte (avec animation de retournement)
 * - Le bouton pour tirer une carte
 * - Le bouton pour retourner à l'écran de sélection
 * 
 * Props reçues depuis App.js :
 * - type : type de carte sélectionné
 * - currentCard : texte de la carte actuelle (ou null)
 * - frontAnimatedStyle / backAnimatedStyle : styles d'animation
 * - onFlipCard : fonction appelée pour tirer une carte
 * - onReset : fonction appelée pour revenir à l'écran de sélection
 * - isFlipping : indique si une animation est en cours
 */
import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Card from './Card';
import Button from './Button';
import { categories } from '../data/cards';

export default function CardScreen({
  type,
  category,
  currentCard,
  frontAnimatedStyle,
  backAnimatedStyle,
  onFlipCard,
  onReset,
  onBackToCategory,
  isFlipping,
}) {
  const categoryInfo = categories[category];
  
  return (
    <View style={styles.container}>
      {/* Badge de catégorie */}
      <View style={[styles.categoryBadge, { backgroundColor: categoryInfo.color + '20', borderColor: categoryInfo.color }]}>
        <Text style={[styles.categoryBadgeText, { color: categoryInfo.color }]}>
          {categoryInfo.emoji} {categoryInfo.name}
        </Text>
      </View>

      {/* Conteneur pour la carte avec dimensions fixes */}
      <View style={styles.cardWrapper}>
        <Card
          type={type}
          category={category}
          cardText={currentCard}
          frontAnimatedStyle={frontAnimatedStyle}
          backAnimatedStyle={backAnimatedStyle}
        />
      </View>

      {/* Bouton pour tirer une carte */}
      <Button
        title={currentCard ? '🔄 Tirer une autre carte' : '✨ Tirer une carte'}
        variant="primary"
        onPress={onFlipCard}
        disabled={isFlipping}
      />

      {/* Boutons de navigation */}
      <View style={styles.buttonRow}>
        <View style={styles.halfButton}>
          <Button
            title="← Catégorie"
            variant="secondary"
            onPress={onBackToCategory}
          />
        </View>
        <View style={styles.halfButton}>
          <Button
            title="🏠 Accueil"
            variant="secondary"
            onPress={onReset}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
  },
  categoryBadge: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 2,
  },
  categoryBadgeText: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  cardWrapper: {
    width: '100%',
    maxWidth: 350,
    height: 450,
    marginBottom: 30,
  },
  buttonRow: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: 320,
    justifyContent: 'space-between',
  },
  halfButton: {
    flex: 1,
    marginHorizontal: 5,
  },
});
