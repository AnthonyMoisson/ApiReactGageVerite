/**
 * CategorySelector.js - Sélecteur de catégorie avec design moderne
 */
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { getCategories } from '../data/cards';
import { triggerSelectionHaptic } from '../utils/animations';

export default function CategorySelector({ onSelectCategory }) {
  const categories = getCategories();

  return (
    <View style={styles.container}>
      <View style={styles.centeredContent}>
        <View style={styles.header}>
          <Text style={styles.title}>🎲 Gage ou Vérité</Text>
          <Text style={styles.subtitle}>Choisissez votre catégorie</Text>
        </View>
        
        <View style={styles.categoriesContainer}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryCard,
                { 
                  borderColor: category.color,
                  backgroundColor: `${category.color}15`,
                },
              ]}
              onPress={() => {
                triggerSelectionHaptic();
                onSelectCategory(category.id);
              }}
              activeOpacity={0.8}
            >
              <View style={styles.cardContent}>
                <View style={[styles.emojiContainer, { backgroundColor: category.color }]}>
                  <Text style={styles.categoryEmoji}>{category.emoji}</Text>
                </View>
                <View style={styles.textContainer}>
                  <Text style={styles.categoryName}>
                    {category.name}
                  </Text>
                  <Text style={styles.categoryDescription}>
                    {category.description}
                  </Text>
                </View>
                <View style={[styles.arrowContainer, { backgroundColor: category.color }]}>
                  <Text style={styles.arrow}>→</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  centeredContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 42,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 12,
    textAlign: 'center',
    letterSpacing: 1,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#94A3B8',
    fontWeight: '400',
    textAlign: 'center',
  },
  categoriesContainer: {
    width: '100%',
    maxWidth: 500,
  },
  categoryCard: {
    width: '100%',
    backgroundColor: '#1E293B',
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 2,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    width: '100%',
  },
  emojiContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryEmoji: {
    fontSize: 32,
  },
  textContainer: {
    flex: 1,
  },
  categoryName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 6,
    letterSpacing: 0.2,
  },
  categoryDescription: {
    fontSize: 13,
    color: '#94A3B8',
    fontWeight: '400',
    lineHeight: 18,
  },
  arrowContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  arrow: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
