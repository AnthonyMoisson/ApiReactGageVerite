/**
 * SelectionScreen.js - Écran de sélection du type de carte
 * 
 * Premier écran affiché à l'utilisateur.
 * Permet de choisir entre "GAGE" et "VÉRITÉ".
 * 
 * Props :
 * - onSelectType : fonction appelée quand l'utilisateur choisit un type
 *   Cette fonction est définie dans App.js et met à jour l'état global
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from './Button';

export default function SelectionScreen({ onSelectType }) {
  return (
    <View style={styles.container}>
      {/* Titre principal avec emoji */}
      <Text style={styles.title}>🎲 Gage ou Vérité</Text>
      
      {/* Sous-titre explicatif plus engageant */}
      <Text style={styles.subtitle}>
        Choisissez votre type de carte{'\n'}
        <Text style={styles.subtitleHint}>et découvrez votre défi !</Text>
      </Text>
      
      {/* Bouton pour choisir GAGE avec icône */}
      <Button
        title="🔥 GAGE"
        variant="gage"
        onPress={() => onSelectType('gage')}
      />

      {/* Bouton pour choisir VÉRITÉ avec icône */}
      <Button
        title="💎 VÉRITÉ"
        variant="verite"
        onPress={() => onSelectType('verite')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
  },
  title: {
    fontSize: 48,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 12,
    letterSpacing: 1,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 50,
    fontWeight: '400',
    textAlign: 'center',
    lineHeight: 26,
  },
  subtitleHint: {
    fontSize: 16,
    color: '#999',
    fontStyle: 'italic',
  },
});
