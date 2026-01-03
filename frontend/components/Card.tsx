//components/ Card.tsx

import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

interface CardProps {
  children: ReactNode;
  style?: ViewStyle; // ✅ allow external styles
}

export const Card = ({ children, style }: CardProps) => {
  return <View style={[styles.card, style]}>{children}</View>;
};

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 16,
//     padding: 20,
//     shadowColor: '#0F172A',
//     shadowOpacity: 0.15,
//     shadowRadius: 20,
//     shadowOffset: { width: 0, height: 10 },
//     elevation: 8,
//   },
// });

const styles = StyleSheet.create({
  card: {
    width: '100%',        // 👈 FULL WIDTH
    maxWidth: 520,        // 👈 THIS IS THE KEY LINE
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    alignSelf: 'center',  // 👈 centers the card
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
});