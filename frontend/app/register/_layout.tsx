//app/ register/ _layout.tsx


import { Slot, useRouter } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { RegisterProvider } from '../../context/RegisterContext';

export default function RegisterLayout() {
  const router = useRouter();

  return (
    <RegisterProvider>
      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>
              APSRTC Women’s Free Bus Pass
            </Text>
            <Text style={styles.subtitle}>
              Andhra Pradesh Road Transport Corporation
            </Text>
          </View>

          {/* HOME BUTTON */}
          <TouchableOpacity
            style={styles.homeBtn}
            onPress={() => router.replace('/')}
          >
            <Text style={styles.homeText}>Home</Text>
          </TouchableOpacity>
        </View>

        {/* REGISTER SCREENS */}
        <Slot />
      </View>
    </RegisterProvider>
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