/**
 * CategoryCardScreen.js 
 */
import React, { useRef, useState } from 'react';
import { View, StyleSheet, Text, Animated, ScrollView, TouchableOpacity } from 'react-native';
import Card from './Card';
import Button from './Button';
import { getCategoryById } from '../data/cards';
import { createFlipAnimations, flipCard } from '../utils/animations';
import { getRandomCard } from '../utils/cards';
import { triggerSelectionHaptic } from '../utils/animations';

export default function CategoryCardScreen({
  category,
  onReset,
  onBackToCategory,
}) {
  const categoryInfo = getCategoryById(category);
  
  const [selectedType, setSelectedType] = useState(null); // 'gage' ou 'verite'
  const [currentCard, setCurrentCard] = useState(null);
  const flipAnimation = useRef(new Animated.Value(0)).current;
  const [isFlipping, setIsFlipping] = useState(false);
  const { frontAnimatedStyle, backAnimatedStyle } = createFlipAnimations(flipAnimation);

  const handleSelectType = (type) => {
    triggerSelectionHaptic();
    setSelectedType(type);
    // Réinitialiser la carte si on change de type
    if (currentCard) {
      setCurrentCard(null);
      flipAnimation.setValue(0);
    }
  };

  const handleFlipCard = async () => {
    if (isFlipping || !selectedType) return;
    
    setIsFlipping(true);
    await flipCard(flipAnimation, () => {
      const randomCard = getRandomCard(selectedType, category);
      setCurrentCard(randomCard);
      setIsFlipping(false);
    });
  };

  const handleNewCard = () => {
    setCurrentCard(null);
    flipAnimation.setValue(0);
  };

  return (
    <View style={styles.container}>
      {/* Header avec badge de catégorie - Positionné en haut */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={onBackToCategory}
          activeOpacity={0.7}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        
        <View style={[styles.categoryBadge, { borderColor: categoryInfo.color }]}>
          <View style={[styles.badgeDot, { backgroundColor: categoryInfo.color }]} />
          <Text style={styles.categoryBadgeText}>
            {categoryInfo.emoji} {categoryInfo.name}
          </Text>
        </View>
      </View>

      {/* Contenu centré au milieu de l'écran */}
      <View style={styles.centeredContent}>
        {/* Instructions */}
        {!selectedType && (
          <View style={styles.instructionsContainer}>
            <Text style={styles.instructionsTitle}>Choisissez votre type de carte</Text>
            <Text style={styles.instructionsSubtitle}>
              Sélectionnez "Gage" ou "Vérité" pour commencer
            </Text>
          </View>
        )}

        {/* Boutons de sélection Gage/Vérité */}
        {!selectedType && (
          <View style={styles.typeSelectorContainer}>
            <TouchableOpacity
              style={[styles.typeButton, styles.gageButton]}
              onPress={() => handleSelectType('gage')}
              activeOpacity={0.8}
            >
              <Text style={styles.typeButtonEmoji}>🔥</Text>
              <Text style={styles.typeButtonTitle}>GAGE</Text>
              <Text style={styles.typeButtonSubtitle}>Défis et actions</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.typeButton, styles.veriteButton]}
              onPress={() => handleSelectType('verite')}
              activeOpacity={0.8}
            >
              <Text style={styles.typeButtonEmoji}>💎</Text>
              <Text style={styles.typeButtonTitle}>VÉRITÉ</Text>
              <Text style={styles.typeButtonSubtitle}>Questions sincères</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Zone de carte */}
        {selectedType && (
          <View style={styles.cardSection}>
            {/* Badge du type sélectionné */}
            <View style={styles.selectedTypeBadge}>
              <Text style={styles.selectedTypeText}>
                {selectedType === 'gage' ? '🔥 GAGE' : '💎 VÉRITÉ'}
              </Text>
              <TouchableOpacity
                style={styles.changeTypeButton}
                onPress={() => {
                  handleSelectType(null);
                  setCurrentCard(null);
                  flipAnimation.setValue(0);
                }}
                activeOpacity={0.7}
              >
                <Text style={styles.changeTypeText}>Changer</Text>
              </TouchableOpacity>
            </View>

            {/* Conteneur de la carte */}
            <View style={styles.cardWrapper}>
              <Card
                type={selectedType}
                category={category}
                cardText={currentCard}
                frontAnimatedStyle={frontAnimatedStyle}
                backAnimatedStyle={backAnimatedStyle}
              />
            </View>

            {/* Boutons d'action */}
            <View style={styles.actionsContainer}>
              {!currentCard ? (
                <Button
                  title="✨ Tirer une carte"
                  variant={selectedType === 'gage' ? 'gage' : 'verite'}
                  onPress={handleFlipCard}
                  disabled={isFlipping}
                  style={styles.actionButton}
                />
              ) : (
                <>
                  <Button
                    title="🔄 Nouvelle carte"
                    variant={selectedType === 'gage' ? 'gage' : 'verite'}
                    onPress={handleNewCard}
                    disabled={isFlipping}
                    style={styles.actionButton}
                  />
                  <Button
                    title="✨ Tirer à nouveau"
                    variant="primary"
                    onPress={handleFlipCard}
                    disabled={isFlipping}
                    style={[styles.actionButton, styles.secondaryActionButton]}
                  />
                </>
              )}
            </View>
          </View>
        )}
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 70,
    paddingBottom: 12,
    paddingHorizontal: 20,
    justifyContent: 'center',
    position: 'relative',
  },
  centeredContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 20,
  },
  // Fleche retour en haut a gauche
  backButton: {
    flexDirection: 'row',
    position: 'absolute',
    left: 20,
    marginTop: 60,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  backButtonText: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 2,
    backgroundColor: 'rgba(30, 41, 59, 0.9)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  badgeDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 12,
  },
  categoryBadgeText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F1F5F9',
    letterSpacing: 0.5,
  },
  instructionsContainer: {
    alignItems: 'center',
    marginBottom: 40,
    width: '100%',
  },
  instructionsTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  instructionsSubtitle: {
    fontSize: 15,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 22,
  },
  typeSelectorContainer: {
    width: '100%',
    maxWidth: 400,
    gap: 20,
  },
  typeButton: {
    width: '100%',
    paddingVertical: 32,
    paddingHorizontal: 24,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 2,
  },
  gageButton: {
    backgroundColor: '#EF4444',
    borderColor: '#DC2626',
  },
  veriteButton: {
    backgroundColor: '#3B82F6',
    borderColor: '#2563EB',
  },
  typeButtonEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  typeButtonTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 2,
    marginBottom: 8,
  },
  typeButtonSubtitle: {
    fontSize: 15,
    color: '#FFFFFF',
    opacity: 0.9,
    fontWeight: '500',
  },
  cardSection: {
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  selectedTypeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  selectedTypeText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  changeTypeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  changeTypeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  cardWrapper: {
    width: '100%',
    maxWidth: 380,
    height: 480,
    marginBottom: 30,
  },
  actionsContainer: {
    width: '100%',
    maxWidth: 380,
    gap: 12,
  },
  actionButton: {
    width: '100%',
  },
  secondaryActionButton: {
    marginTop: 8,
  },
});
