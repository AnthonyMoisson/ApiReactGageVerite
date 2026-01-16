/**
 * Footer.js - Footer moderne
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>
        Made By DigitalSphere Services{' '}
        <Text style={styles.heart}>💙</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(30, 41, 59, 0.3)',
  },
  footerText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '400',
    letterSpacing: 0.3,
  },
  heart: {
    fontSize: 13,
  },
});
