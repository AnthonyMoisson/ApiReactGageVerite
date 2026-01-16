/**
 * Background.js - Fond moderne avec dégradé simulé
 */
import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function Background({ children }) {
  return (
    <View style={styles.container}>
      <View style={styles.gradientOverlay} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E27',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(48, 43, 99, 0.3)',
  },
});
