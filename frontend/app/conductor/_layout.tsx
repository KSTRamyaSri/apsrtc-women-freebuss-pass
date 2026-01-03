//#app/ conductor/ _layout.tsx

import { Slot, useRouter } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

export default function ConductorLayout() {
  const router = useRouter();
  const blinkAnim = useRef(new Animated.Value(1)).current;

  // 🔴 BLINKING SOS EFFECT
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(blinkAnim, {
          toValue: 0.2,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(blinkAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>APSRTC Conductor Portal</Text>
          <Text style={styles.subtitle}>
            Andhra Pradesh Road Transport Corporation
          </Text>
        </View>

        {/* RIGHT SIDE ACTIONS */}
        <View style={styles.rightBox}>
          {/* SOS */}
          <Animated.View style={{ opacity: blinkAnim }}>
            <TouchableOpacity
              style={styles.sosBtn}
              onPress={() => {
                router.push('./sossscreen');
              }}
            >
              <Text style={styles.sosText}>🚨 SOS</Text>
            </TouchableOpacity>
          </Animated.View>

          {/* HOME */}
          <TouchableOpacity
            style={styles.homeBtn}
            onPress={() => router.replace('/')}
          >
            <Text style={styles.homeText}>Home</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* SCREEN CONTENT */}
      <Slot />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },

  header: {
    backgroundColor: '#0B3C8A',
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },

  subtitle: {
    color: '#DCE6F5',
    fontSize: 12,
    marginTop: 2,
  },

  rightBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  sosBtn: {
    backgroundColor: '#DC2626',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 999,
  },

  sosText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 1,
  },

  homeBtn: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 999,
  },

  homeText: {
    color: '#0B3C8A',
    fontSize: 13,
    fontWeight: '600',
  },
});