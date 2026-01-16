/**
 * Button.js - Boutons modernes avec design épuré
 */
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function Button({ 
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  style
}) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        styles[variant],
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
      disabled={disabled}
    >
      <Text style={[styles.buttonText, styles[`${variant}Text`]]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 28,
    minHeight: 54,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  primary: {
    backgroundColor: '#6366F1',
    shadowColor: '#6366F1',
  },
  gage: {
    backgroundColor: '#EF4444',
    shadowColor: '#EF4444',
  },
  verite: {
    backgroundColor: '#3B82F6',
    shadowColor: '#3B82F6',
  },
  secondary: {
    backgroundColor: '#2D3142',
    borderWidth: 1.5,
    borderColor: '#3D4154',
    shadowOpacity: 0.2,
    elevation: 2,
    minHeight: 48,
    paddingVertical: 14,
  },
  disabled: {
    opacity: 0.5,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  primaryText: {
    color: '#FFFFFF',
  },
  gageText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  veriteText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  secondaryText: {
    color: '#E5E7EB',
    fontSize: 15,
    fontWeight: '600',
  },
});
