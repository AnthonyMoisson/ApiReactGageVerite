/**
 * Card.js - Cartes modernes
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
  const backgroundColor = isGage ? '#1F1F23' : '#1A1F2E';
  const accentColor = isGage ? '#EF4444' : '#3B82F6';

  if (!cardText) {
    return (
      <Animated.View style={[styles.card, styles.cardFront, frontAnimatedStyle]}>
        <View style={styles.cardContent}>
          <Text style={styles.cardIcon}>
            {isGage ? '🔥' : '💎'}
          </Text>
          <Text style={styles.cardType}>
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
          <Text style={styles.cardIcon}>
            {isGage ? '🔥' : '💎'}
          </Text>
          <Text style={styles.cardType}>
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
          { backgroundColor, borderColor: accentColor },
          backAnimatedStyle,
        ]}
      >
        <View style={styles.cardContent}>
          <View style={[styles.badge, { backgroundColor: accentColor }]}>
            <Text style={styles.cardTypeLabel}>
              {isGage ? '🔥 GAGE' : '💎 VÉRITÉ'}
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
    borderRadius: 24,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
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
  cardIcon: {
    fontSize: 72,
    marginBottom: 16,
  },
  cardType: {
    fontSize: 26,
    fontWeight: '800',
    color: '#94A3B8',
    marginBottom: 20,
    letterSpacing: 2,
  },
  badge: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    marginBottom: 24,
  },
  cardTypeLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  cardInstruction: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    fontWeight: '400',
    lineHeight: 22,
    marginTop: 8,
  },
  cardText: {
    fontSize: 22,
    color: '#F1F5F9',
    textAlign: 'center',
    lineHeight: 32,
    fontWeight: '500',
  },
});
