/**
 * App.js - Composant principal avec nouvelle architecture
 */
import React, { useState } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';

import CategorySelector from './components/CategorySelector';
import CategoryCardScreen from './components/CategoryCardScreen';
import Footer from './components/Footer';
import Background from './components/Background';
import { triggerSelectionHaptic } from './utils/animations';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleSelectCategory = (category) => {
    triggerSelectionHaptic();
    setSelectedCategory(category);
  };

  const handleReset = () => {
    setSelectedCategory(null);
  };

  const handleBackToCategory = () => {
    setSelectedCategory(null);
  };

  return (
    <Background>
      <View style={styles.container}>
        <ExpoStatusBar style="light" />
        <StatusBar barStyle="light-content" />

        <View style={styles.content}>
          {!selectedCategory ? (
            <CategorySelector 
              onSelectCategory={handleSelectCategory}
            />
          ) : (
            <CategoryCardScreen
              category={selectedCategory}
              onReset={handleReset}
              onBackToCategory={handleBackToCategory}
            />
          )}
        </View>

        <Footer />
      </View>
    </Background>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});
