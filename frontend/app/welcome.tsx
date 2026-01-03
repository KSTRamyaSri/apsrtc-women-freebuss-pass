//app / welcome.tsx

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function Welcome() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      {/* HERO */}
      <LinearGradient
        colors={['#0B2E6F', '#0E3A8A']}
        style={styles.hero}
      >
        <View style={styles.iconCircle}>
          <Ionicons name="bus-outline" size={36} color="#fff" />
        </View>

        <Text style={styles.heroTitle}>
          APSRTC Women's Safe Travel{'\n'}Pass
        </Text>

        <Text style={styles.heroSubtitle}>
          Empowering women with free travel across Andhra Pradesh
        </Text>

        <View style={styles.heroButtons}>
          <Pressable
            style={[styles.button, styles.orange]}
            onPress={() => router.push('/register/step1')}
          >
            <Ionicons name="person-outline" size={16} color="#fff" />
            <Text style={styles.buttonText}> Register for Pass</Text>
          </Pressable>

          <Pressable
            style={[styles.button, styles.orangeLight]}
            onPress={() => router.push('./conductor/generate-journey') }
          >
            <Ionicons name="ticket-outline" size={16} color="#fff" />
            <Text style={styles.buttonText}> Conductor Portal</Text>
          </Pressable>

          <Pressable
            style={[styles.button, styles.red]}
            onPress={() => router.push('/complaint')}
          >
            <Ionicons name="alert-circle-outline" size={16} color="#fff" />
            <Text style={styles.buttonText}> Report Complaint</Text>
          </Pressable>

          <Pressable
            style={[styles.button, styles.green]}
            onPress={() => router.push('/download-pass')}
          >
            <Ionicons name="download-outline" size={16} color="#fff" />
            <Text style={styles.buttonText}> Download Pass</Text>
          </Pressable>


        </View>
      </LinearGradient>

      {/* HOW IT WORKS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>How It Works</Text>

        <View style={styles.stepsRow}>
          {['Register & Verify', 'Get Digital Pass', 'Travel Free'].map(
            (text, index) => (
              <View key={index} style={styles.step}>
                <View style={styles.stepCircle}>
                  <Text style={styles.stepNumber}>{index + 1}</Text>
                </View>
                <Text style={styles.stepText}>{text}</Text>
              </View>
            )
          )}
        </View>
      </View>

      {/* BENEFITS */}
      <View style={styles.sectionGray}>
        <Text style={styles.sectionTitle}>Benefits of the Scheme</Text>


<View style={styles.benefitsGrid}>
  {[
          'Unlimited free travel on all APSRTC buses',
          'Valid for one year from registration',
          'Digital QR-enabled pass – no paper card needed',
          'Instant verification by conductors',
        ].map((item, index) => (
    <View key={index} style={styles.benefitCard}>
      <Ionicons
        name="checkmark-circle"
        size={22}
        color="#22C55E"
      />
      <Text style={styles.benefitText}>{item}</Text>
    </View>
  ))}
</View>

    
      </View>

      {/* CTA */}
      <View style={styles.cta}>
        <Text style={styles.ctaTitle}>Ready to Register?</Text>
        <Text style={styles.ctaSubtitle}>
          Join thousands of women who are already enjoying free bus
          travel across Andhra Pradesh.
        </Text>

        <Pressable
          style={[styles.button, styles.orange]}
          onPress={() => router.push('/register/step1')}
        >
          <Text style={styles.buttonText}>Start Registration</Text>
        </Pressable>
      </View>

      {/* FOOTER */}
<View style={styles.footer}>
  <View style={styles.footerLeft}>
    <View style={styles.footerIcon}>
      <Ionicons name="bus-outline" size={20} color="#fff" />
    </View>
    <View>
      <Text style={styles.footerTitle}>APSRTC</Text>
      <Text style={styles.footerSubtitle}>
        Women's Safe Travel Pass
      </Text>
    </View>
  </View>

  <Text style={styles.footerRight}>
    © 2024 Andhra Pradesh Road Transport Corporation{'\n'}
    Government of Andhra Pradesh Initiative
  </Text>
</View>

    </ScrollView>
  );
}
const styles = StyleSheet.create({


    footer: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: 20,
  borderTopWidth: 1,
  borderTopColor: '#E5E7EB',
  backgroundColor: '#7e97afff',
  flexWrap: 'wrap', // mobile safety
},

footerLeft: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 10,
  marginBottom: 8,
},

footerIcon: {
  width: 36,
  height: 36,
  borderRadius: 18,
  backgroundColor: '#0B2E6F',
  alignItems: 'center',
  justifyContent: 'center',
},

footerTitle: {
  fontWeight: '700',
  fontSize: 14,
},

footerSubtitle: {
  fontSize: 12,
  color: '#f8fafcff',
},

footerRight: {
  fontSize: 12,
  color: '#e7ebf1ff',
  textAlign: 'right',
  maxWidth: 260,
},

green: {
  backgroundColor: '#16A34A',
},


    benefitsGrid: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
},

benefitCard: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 10,
  backgroundColor: '#fff',
  padding: 16,
  borderRadius: 12,
  marginBottom: 16,
  width: '48%', // 👈 TWO COLUMNS
},


    heroButtons: {
  flexDirection: 'row',
  justifyContent: 'center',
  gap: 16,
  flexWrap: 'wrap', // mobile safety
},

button: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  paddingVertical: 14,
  paddingHorizontal: 18,
  borderRadius: 10,
  minWidth: 180,   // 👈 THIS forces side-by-side on web
},

  container: { flex: 1, backgroundColor: '#F8FAFC' },

  hero: {
    padding: 28,
    alignItems: 'center',
  },

  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },

  heroTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: '#fff',
    textAlign: 'center',
  },

  heroSubtitle: {
    color: '#E5E7EB',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 24,
  },

//   heroButtons: {
//     width: '100%',
//     gap: 12,
//   },

  section: {
    padding: 24,
    backgroundColor: '#fff',
  },

  sectionGray: {
    padding: 24,
    backgroundColor: '#F1F5F9',
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
  },

  stepsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  step: { alignItems: 'center', width: '30%' },

  stepCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#0B2E6F',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },

  stepNumber: { color: '#fff', fontWeight: '700' },

  stepText: { fontSize: 12, textAlign: 'center' },



  benefitText: { flex: 1, fontSize: 14 },

  cta: {
    padding: 32,
    alignItems: 'center',
    backgroundColor: '#fff',
  },

  ctaTitle: { fontSize: 22, fontWeight: '700', marginBottom: 6 },

  ctaSubtitle: {
    textAlign: 'center',
    color: '#64748B',
    marginBottom: 20,
  },

//   button: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingVertical: 14,
//     borderRadius: 10,
//   },

  orange: { backgroundColor: '#F59E0B' },
  orangeLight: { backgroundColor: '#FB923C' },
  red: { backgroundColor: '#EF4444' },

  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});