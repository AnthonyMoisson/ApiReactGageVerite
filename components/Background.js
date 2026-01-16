/**
 * Background.js - Fond moderne
 */
import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function Background({ children }) {
  return (
    <View style={styles.container}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#171A2E',
  },
});
