/**
 * CategorySelector.js - Sélecteur avec nouvelle disposition
 */
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { categories } from '../data/cards';
import { triggerSelectionHaptic } from '../utils/animations';

export default function CategorySelector({ onSelectCategory }) {
  const categoryKeys = Object.keys(categories);

  return (
    <ScrollView 
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Gage ou Vérité</Text>
          <Text style={styles.subtitle}>Choisissez votre catégorie</Text>
        </View>
        
        <View style={styles.categoriesContainer}>
          {categoryKeys.map((key) => {
            const category = categories[key];
            
            return (
              <TouchableOpacity
                key={key}
                style={[
                  styles.categoryCard,
                  { borderColor: category.color },
                ]}
                onPress={() => {
                  triggerSelectionHaptic();
                  onSelectCategory(key);
                }}
                activeOpacity={0.8}
              >
                <View style={styles.cardContent}>
                  <View style={styles.emojiContainer}>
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
                  <View style={styles.arrowContainer}>
                    <Text style={styles.arrow}>→</Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    width: '100%',
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: 60,
    paddingBottom: 50,
  },
  container: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
    letterSpacing: 0,
  },
  subtitle: {
    fontSize: 15,
    color: '#94A3B8',
    fontWeight: '400',
    textAlign: 'center',
  },
  categoriesContainer: {
    flex: 1,
    width: '100%',
  },
  categoryCard: {
    width: '100%',
    backgroundColor: '#1E293B',
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 2.5,
    overflow: 'hidden',
    flexShrink: 0,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    width: '100%',
  },
  emojiContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  categoryEmoji: {
    fontSize: 28,
  },
  textContainer: {
    flex: 1,
  },
  categoryName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 5,
    letterSpacing: 0.1,
  },
  categoryDescription: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '400',
    lineHeight: 16,
  },
  arrowContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  arrow: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
