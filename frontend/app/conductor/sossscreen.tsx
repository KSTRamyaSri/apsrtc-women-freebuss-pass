//#app/ conductor/ sossscreen.tsx




import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import * as Location from 'expo-location';

export default function SoSMessage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const emergencyNumbers: Record<string, string> = {
    Fire: '101',
    Police: '100',
    Ambulance: '102',
    Accident: '108',
    BusIssues: '1800-123-456',
  };

  /* MULTI SELECT TOGGLE */
  const toggleSelect = (type: string) => {
    setSent(false);
    setSelected((prev) =>
      prev.includes(type)
        ? prev.filter((t) => t !== type)
        : [...prev, type]
    );
  };

  /* SOS ACTION */
  const handleSOS = async () => {
    if (selected.length === 0) {
      Alert.alert('Select Emergency', 'Please select at least one emergency type');
      return;
    }

    setSending(true);

    /* LOCATION PERMISSION */
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Location permission is required');
      setSending(false);
      return;
    }

    const location = await Location.getCurrentPositionAsync({});
    const { latitude, longitude } = location.coords;

    console.log('\n🚨 ===== SOS ALERT TRIGGERED =====');
    console.log('📍 Location:', latitude, longitude);

    selected.forEach((type) => {
      console.log(
        `📞 Sending SOS to ${type} (${emergencyNumbers[type]})`
      );
    });

    console.log('================================\n');

    setSent(true);
    setSelected([]);
    setSending(false);

    setTimeout(() => setSent(false), 4000);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SOS Emergency</Text>

      <Text style={styles.sub}>
        Select one or more emergency services
      </Text>

      {Object.keys(emergencyNumbers).map((type) => {
        const active = selected.includes(type);

        return (
          <TouchableOpacity
            key={type}
            style={[
              styles.option,
              active && styles.selectedOption,
            ]}
            onPress={() => toggleSelect(type)}
          >
            <Text
              style={[
                styles.optionText,
                active && styles.selectedText,
              ]}
            >
              {type}
            </Text>
          </TouchableOpacity>
        );
      })}

      <TouchableOpacity
        style={[
          styles.sosButton,
          selected.length === 0 && styles.disabledBtn,
        ]}
        onPress={handleSOS}
        disabled={sending || selected.length === 0}
      >
        <Text style={styles.sosButtonText}>
          {sending ? 'SENDING...' : 'SEND SOS'}
        </Text>
      </TouchableOpacity>

      {sent && (
        <Text style={styles.confirmText}>
          🚨 SOS sent successfully with location
        </Text>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FA',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 8,
    color: '#B91C1C',
  },

  sub: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 24,
  },

  option: {
    width: '85%',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    marginBottom: 14,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  selectedOption: {
    backgroundColor: '#FEE2E2',
    borderColor: '#DC2626',
  },

  optionText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#111827',
  },

  selectedText: {
    color: '#991B1B',
  },

  sosButton: {
    marginTop: 28,
    backgroundColor: '#DC2626',
    paddingVertical: 14,
    width: '65%',
    borderRadius: 999,
    alignItems: 'center',
  },

  disabledBtn: {
    backgroundColor: '#FCA5A5',
  },

  sosButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 1,
  },

  confirmText: {
    marginTop: 22,
    fontSize: 15,
    color: '#166534',
    fontWeight: '700',
  },
});