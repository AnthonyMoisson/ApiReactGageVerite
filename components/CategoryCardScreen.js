/**
 * CategoryCardScreen.js - Écran avec division diagonale et nouvelle disposition
 */
import React, { useRef, useState } from 'react';
import { View, StyleSheet, Text, Animated, Dimensions, TouchableOpacity } from 'react-native';
import Card from './Card';
import Button from './Button';
import { categories } from '../data/cards';
import { createFlipAnimations, flipCard } from '../utils/animations';
import { getRandomCard } from '../utils/cards';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function CategoryCardScreen({
  category,
  onReset,
  onBackToCategory,
}) {
  const categoryInfo = categories[category];
  
  const [veriteCard, setVeriteCard] = useState(null);
  const veriteFlipAnimation = useRef(new Animated.Value(0)).current;
  const [isFlippingVerite, setIsFlippingVerite] = useState(false);
  const { frontAnimatedStyle: veriteFrontStyle, backAnimatedStyle: veriteBackStyle } = 
    createFlipAnimations(veriteFlipAnimation);
  
  const [gageCard, setGageCard] = useState(null);
  const gageFlipAnimation = useRef(new Animated.Value(0)).current;
  const [isFlippingGage, setIsFlippingGage] = useState(false);
  const { frontAnimatedStyle: gageFrontStyle, backAnimatedStyle: gageBackStyle } = 
    createFlipAnimations(gageFlipAnimation);

  const handleFlipVerite = async () => {
    console.log('handleFlipVerite appelé');
    if (isFlippingVerite) return;
    setIsFlippingVerite(true);
    // Réinitialiser la carte gage si elle existe
    if (gageCard) {
      setGageCard(null);
      gageFlipAnimation.setValue(0);
    }
    await flipCard(veriteFlipAnimation, () => {
      const randomCard = getRandomCard('verite', category);
      console.log('Carte vérité tirée:', randomCard);
      setVeriteCard(randomCard);
      setIsFlippingVerite(false);
    });
  };

  const handleFlipGage = async () => {
    console.log('handleFlipGage appelé');
    if (isFlippingGage) return;
    setIsFlippingGage(true);
    // Réinitialiser la carte vérité si elle existe
    if (veriteCard) {
      setVeriteCard(null);
      veriteFlipAnimation.setValue(0);
    }
    await flipCard(gageFlipAnimation, () => {
      const randomCard = getRandomCard('gage', category);
      console.log('Carte gage tirée:', randomCard);
      setGageCard(randomCard);
      setIsFlippingGage(false);
    });
  };

  return (
    <View style={styles.container}>
      {/* Header avec badge */}
      <View style={styles.header}>
        <View style={[styles.categoryBadge, { borderColor: categoryInfo.color }]}>
          <View style={[styles.badgeDot, { backgroundColor: categoryInfo.color }]} />
          <Text style={styles.categoryBadgeText}>
            {categoryInfo.emoji} {categoryInfo.name}
          </Text>
        </View>
      </View>

      {/* Zone principale avec division diagonale */}
      <View style={styles.mainArea}>
        {/* Fond diagonal - Bleu en haut gauche pour Vérité */}
        <View style={styles.veriteBg} />
        {/* Fond diagonal - Rouge en bas droite pour Gage */}
        <View style={styles.gageBg} />
        
        {/* Zone Vérité - Haut gauche (Bleu) */}
        <TouchableOpacity 
          style={styles.veriteSection}
          onPress={handleFlipVerite}
          activeOpacity={0.85}
          disabled={isFlippingVerite}
        >
          {!veriteCard && (
            <Text style={styles.veriteText} numberOfLines={1}>VÉRITÉ</Text>
          )}
          {veriteCard && (
            <View style={styles.veriteCardWrapper}>
              <Card
                type="verite"
                category={category}
                cardText={veriteCard}
                frontAnimatedStyle={veriteFrontStyle}
                backAnimatedStyle={veriteBackStyle}
              />
            </View>
          )}
        </TouchableOpacity>

        {/* Zone Gage - Bas droite (Rouge) */}
        <TouchableOpacity 
          style={styles.gageSection}
          onPress={handleFlipGage}
          activeOpacity={0.85}
          disabled={isFlippingGage}
        >
          {!gageCard && (
            <Text style={styles.gageText} numberOfLines={1}>GAGE</Text>
          )}
          {gageCard && (
            <View style={styles.gageCardWrapper}>
              <Card
                type="gage"
                category={category}
                cardText={gageCard}
                frontAnimatedStyle={gageFrontStyle}
                backAnimatedStyle={gageBackStyle}
              />
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Navigation en bas */}
      <View style={styles.navBar}>
        <TouchableOpacity 
          style={styles.navButton}
          onPress={onBackToCategory}
          activeOpacity={0.7}
        >
          <Text style={styles.navButtonText}>← Catégorie</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navButton}
          onPress={onReset}
          activeOpacity={0.7}
        >
          <Text style={styles.navButtonText}>🏠 Accueil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  header: {
    paddingTop: 10,
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    zIndex: 10,
    backgroundColor: 'transparent',
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1.5,
    backgroundColor: 'rgba(30, 41, 59, 0.95)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  badgeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 10,
  },
  categoryBadgeText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F1F5F9',
    letterSpacing: 0.4,
  },
  mainArea: {
    flex: 1,
    width: '100%',
    height: SCREEN_HEIGHT * 0.7,
    position: 'relative',
    overflow: 'hidden',
  },
  veriteBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: SCREEN_WIDTH * 2,
    height: SCREEN_HEIGHT * 2,
    backgroundColor: '#3B82F6', // Bleu pour Vérité
    transform: [
      { rotate: '-45deg' },
      { translateX: -SCREEN_WIDTH * 0.5 },
      { translateY: -SCREEN_HEIGHT * 0.3 },
    ],
    zIndex: 0,
  },
  gageBg: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: SCREEN_WIDTH * 2,
    height: SCREEN_HEIGHT * 2,
    backgroundColor: '#EF4444', // Rouge pour Gage
    transform: [
      { rotate: '-45deg' },
      { translateX: SCREEN_WIDTH * 0.5 },
      { translateY: SCREEN_HEIGHT * 0.3 },
    ],
    zIndex: 0,
  },
  veriteSection: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: SCREEN_WIDTH * 0.65,
    height: SCREEN_HEIGHT * 0.5,
    zIndex: 3,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    paddingTop: 50,
    paddingLeft: 40,
  },
  veriteText: {
    fontSize: 50,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 3,
    transform: [{ rotate: '-18deg' }],
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 5,
    maxWidth: SCREEN_WIDTH * 0.5,
  },
  veriteCardWrapper: {
    width: 280,
    height: 280,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gageSection: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: SCREEN_WIDTH * 0.65,
    height: SCREEN_HEIGHT * 0.5,
    zIndex: 3,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    paddingBottom: 50,
    paddingRight: 40,
  },
  gageText: {
    fontSize: 56,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 4,
    transform: [{ rotate: '-18deg' }],
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 5,
  },
  gageCardWrapper: {
    width: 280,
    height: 280,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navBar: {
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: 20,
    paddingVertical: 16,
    justifyContent: 'space-between',
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  navButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#2D3142',
    borderWidth: 1,
    borderColor: '#3D4154',
    alignItems: 'center',
    marginHorizontal: 6,
  },
  navButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#E5E7EB',
  },
});
