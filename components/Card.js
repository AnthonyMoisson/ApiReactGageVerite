/**
 * Card.js - Carte moderne avec design épuré
 */
import React from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';

export default function Card({ 
  type,
  category,
  cardText,
  frontAnimatedStyle,
  backAnimatedStyle,
}) {
  const isGage = type === 'gage';
  const accentColor = isGage ? '#EF4444' : '#3B82F6';
  const icon = isGage ? '🔥' : '💎';

  if (!cardText) {
    return (
      <Animated.View style={[styles.card, styles.cardFront, frontAnimatedStyle]}>
        <View style={styles.cardContent}>
          <View style={[styles.iconContainer, { backgroundColor: `${accentColor}20` }]}>
            <Text style={styles.cardIcon}>{icon}</Text>
          </View>
          <Text style={[styles.cardType, { color: accentColor }]}>
            {isGage ? 'GAGE' : 'VÉRITÉ'}
          </Text>
          <Text style={styles.cardInstruction}>
            👆 Appuyez pour tirer une carte
          </Text>
        </View>
      </Animated.View>
    );
  }

  return (
    <>
      <Animated.View
        style={[
          styles.card,
          styles.cardFront,
          frontAnimatedStyle,
          { position: 'absolute' },
        ]}
      >
        <View style={styles.cardContent}>
          <View style={[styles.iconContainer, { backgroundColor: `${accentColor}20` }]}>
            <Text style={styles.cardIcon}>{icon}</Text>
          </View>
          <Text style={[styles.cardType, { color: accentColor }]}>
            {isGage ? 'GAGE' : 'VÉRITÉ'}
          </Text>
          <Text style={styles.cardInstruction}>
            👆 Appuyez pour tirer une carte
          </Text>
        </View>
      </Animated.View>
      
      <Animated.View
        style={[
          styles.card,
          styles.cardBack,
          { borderColor: accentColor },
          backAnimatedStyle,
        ]}
      >
        <View style={styles.cardContent}>
          <View style={[styles.badge, { backgroundColor: accentColor }]}>
            <Text style={styles.cardTypeLabel}>
              {icon} {isGage ? 'GAGE' : 'VÉRITÉ'}
            </Text>
          </View>
          <Text style={styles.cardText}>{cardText}</Text>
        </View>
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    height: '100%',
    borderRadius: 28,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
    backfaceVisibility: 'hidden',
    borderWidth: 2,
  },
  cardFront: {
    borderColor: '#334155',
  },
  cardBack: {
    position: 'absolute',
    top: 0,
  },
  cardContent: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  cardIcon: {
    fontSize: 56,
  },
  cardType: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 24,
    letterSpacing: 3,
  },
  badge: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
    marginBottom: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTypeLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 1.5,
  },
  cardInstruction: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    fontWeight: '400',
    lineHeight: 24,
    marginTop: 12,
  },
  cardText: {
    fontSize: 24,
    color: '#F1F5F9',
    textAlign: 'center',
    lineHeight: 36,
    fontWeight: '500',
  },
});
