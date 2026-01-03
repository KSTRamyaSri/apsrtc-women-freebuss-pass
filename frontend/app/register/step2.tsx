//app / register/ step2.tsx



import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal,
  ScrollView,
} from 'react-native';
import { useRegister } from '../../context/RegisterContext';
import { useRouter } from 'expo-router';
import { StepIndicator } from '../../components/StepIndicator';
import { Card } from '../../components/Card';

type PhoneField = 'user' | 'parent';

export default function Step2() {
  const { data, setData } = useRegister();
  const router = useRouter();
  const [otpError, setOtpError] = useState('');


  const steps = [
    'Personal Info',
    'Contact Details',
    'Confirm',
  ];

  const [otpCode, setOtpCode] = useState('');
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [currentPhoneField, setCurrentPhoneField] =
    useState<PhoneField | null>(null);

  const [verified, setVerified] = useState({
    user: false,
    parent: false,
  });

  const canVerify = (field: PhoneField) => {
    if (field === 'user') return !!data.user_phone && !verified.user;
    if (field === 'parent') return !!data.parent_phone && !verified.parent;
    return false;
  };

  const sendOTP = async (field: PhoneField) => {
    const phone =
      field === 'user' ? data.user_phone : data.parent_phone;

    if (!phone) return;

    setCurrentPhoneField(field);

    try {
      const res = await fetch(
        'http://127.0.0.1:8000/api/users/send-otp/',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phone }),
        }
      );

      const json = await res.json();

      if (json.success) {
        setShowOTPModal(true);
      } else {
        Alert.alert('Error', 'Failed to send OTP');
      }
    } catch {
      Alert.alert('Error', 'Network error');
    }
  };

  const verifyOTP = async () => {
    if (!currentPhoneField) return;

    const phone =
      currentPhoneField === 'user'
        ? data.user_phone
        : data.parent_phone;

    try {
      const res = await fetch(
        'http://127.0.0.1:8000/api/users/verify-otp/',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phone, code: otpCode }),
        }
      );

      const json = await res.json();

          if (json.success) {
        setVerified(prev => ({
          ...prev,
          [currentPhoneField]: true,
        }));
        setShowOTPModal(false);
        setOtpCode('');
        setOtpError('');
      } else {
        setOtpError(json.error || 'Invalid OTP. Please try again.');
      }

    } catch {
      Alert.alert('Error', 'Network error');
    }
  };

  const canNext = verified.user && verified.parent;
  const isValidPhone = (phone?: string) =>
  phone && phone.length === 10;


  return (
  <ScrollView contentContainerStyle={styles.page}>
    {/* STEP INDICATOR */}
    <View style={styles.stepWrap}>
      <StepIndicator steps={steps} currentStep={1} />
    </View>

    {/* CARD */}
    <View style={styles.cardWrapper}>
      <View style={styles.cardInner}>
        <Card>
          <Text style={styles.title}>Verify Phone Numbers</Text>
          <Text style={styles.subtitle}>
            Both mobile numbers must be verified
          </Text>

          {/* USER PHONE */}
          <Text style={styles.label}>User Phone Number</Text>
          <TextInput
            style={[
              styles.input,
              data.user_phone &&
                data.user_phone.length < 10 &&
                styles.inputError,
            ]}
            keyboardType="phone-pad"
            placeholder="Enter user phone"
            value={data.user_phone || ''}
            maxLength={10}
            onChangeText={(v) => {
              const digitsOnly = v.replace(/[^0-9]/g, '');
              if (digitsOnly.length <= 10) {
                setData({ ...data, user_phone: digitsOnly });
              }
            }}
          />
          {data.user_phone &&
            data.user_phone.length < 10 && (
              <Text style={styles.errorText}>
                Enter a valid 10-digit phone number
              </Text>
            )}


            <TouchableOpacity
              
              style={[
              styles.btn,
                verified.user
                  ? styles.verifiedBtn
                  : !isValidPhone(data.user_phone) && styles.disabled,
              ]}
              disabled={verified.user || !isValidPhone(data.user_phone)}
              onPress={() => {
                if (!verified.user) sendOTP('user');
              }}
            >
              <Text style={styles.btnText}>
                {verified.user ? 'Verified' : 'Verify'}
              </Text>
            </TouchableOpacity>







          {/* PARENT PHONE */}
          <Text style={styles.label}>Parent Phone Number</Text>
          <TextInput
            style={[
              styles.input,
              data.parent_phone &&
                data.parent_phone.length < 10 &&
                styles.inputError,
            ]}
            keyboardType="phone-pad"
            placeholder="Enter parent phone"
            value={data.parent_phone || ''}
            maxLength={10}
            onChangeText={(v) => {
              const digitsOnly = v.replace(/[^0-9]/g, '');
              if (digitsOnly.length <= 10) {
                setData({ ...data, parent_phone: digitsOnly });
              }
            }}
          />

          {data.parent_phone &&
          data.parent_phone.length < 10 && (
            <Text style={styles.errorText}>
              Enter a valid 10-digit phone number
            </Text>
          )}


          <TouchableOpacity
            style={[
              styles.btn,
              verified.parent
                ? styles.verifiedBtn
                : !canVerify('parent') && styles.disabled,
            ]}
            disabled={verified.parent || !isValidPhone(data.parent_phone)}

            onPress={() => {
              if (!verified.parent) sendOTP('parent');
            }}
          >
            <Text style={styles.btnText}>
              {verified.parent ? 'Verified' : 'Verify'}
            </Text>
          </TouchableOpacity>




          {/* FOOTER */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={[
                styles.nextBtn,
                !canNext && styles.disabled,
              ]}
              disabled={!canNext}
              onPress={() => router.push('./step3')}
            >
              <Text style={styles.nextText}>Next</Text>
            </TouchableOpacity>
          </View>
        </Card>
      </View>
    </View>

    {/* OTP MODAL stays SAME */}
    { /* keep your modal code unchanged */ }
{/* OTP MODAL */}
<Modal
  visible={showOTPModal}
  transparent
  animationType="fade"
  onRequestClose={() => setShowOTPModal(false)}
>
  <View style={styles.modalOverlay}>
    <View style={styles.modalCard}>
      <Text style={styles.modalTitle}>OTP Verification</Text>

      <Text style={styles.modalSub}>
        Enter the 6-digit OTP sent to your mobile
      </Text>

          <TextInput
      style={[
        styles.otpInput,
        otpError && styles.otpErrorInput,
      ]}
      keyboardType="number-pad"
      maxLength={6}
      placeholder="••••••"
      value={otpCode}
      onChangeText={(v) => {
        setOtpCode(v);
        if (otpError) setOtpError('');
      }}
    />
{otpError ? (
  <Text style={styles.otpErrorText}>{otpError}</Text>
) : null}


      <TouchableOpacity
        style={[
          styles.verifyBtn,
          otpCode.length !== 6 && styles.disabled,
        ]}
        disabled={otpCode.length !== 6}
        onPress={verifyOTP}
      >
        <Text style={styles.verifyText}>Verify OTP</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => {
          setShowOTPModal(false);
          setOtpCode('');
        }}
      >
        <Text style={styles.cancelText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>


  </ScrollView>
);

}

/* ================= STYLES ================= */

const styles = StyleSheet.create({

  verifiedBtn: {
  backgroundColor: '#16A34A', // green
},

inputError: {
  borderColor: '#DC2626',
},

errorText: {
  color: '#DC2626',
  fontSize: 12,
  marginTop: 4,
},


  nextBtn: {
    backgroundColor: '#4F46E5',
    paddingVertical: 12,
    paddingHorizontal: 36,
    borderRadius: 999,
  },

  nextText: {
    color: '#FFF',
    fontWeight: '600',
  },


  modalOverlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.45)',
  justifyContent: 'center',
  alignItems: 'center',
  padding: 20,
},

modalCard: {
  width: '100%',
  maxWidth: 380,
  backgroundColor: '#FFFFFF',
  borderRadius: 16,
  padding: 24,
  alignItems: 'center',
  shadowColor: '#000',
  shadowOpacity: 0.2,
  shadowRadius: 10,
  elevation: 10,
},

modalTitle: {
  fontSize: 18,
  fontWeight: '600',
  color: '#111827',
},

modalSub: {
  fontSize: 13,
  color: '#6B7280',
  textAlign: 'center',
  marginTop: 6,
  marginBottom: 18,
},
otpErrorText: {
  color: '#DC2626',
  fontSize: 13,
  marginBottom: 10,
},

otpErrorInput: {
  borderColor: '#DC2626',
},

otpInput: {
  width: '100%',
  borderWidth: 1,
  borderColor: '#D1D5DB',
  borderRadius: 10,
  paddingVertical: 12,
  fontSize: 20,
  letterSpacing: 12,
  textAlign: 'center',
  backgroundColor: '#F9FAFB',
  marginBottom: 20,
},

verifyBtn: {
  width: '100%',
  paddingVertical: 12,
  borderRadius: 10,
  backgroundColor: '#4F46E5',
  marginBottom: 12,
},

verifyText: {
  textAlign: 'center',
  color: '#FFFFFF',
  fontSize: 15,
  fontWeight: '600',
},

cancelText: {
  fontSize: 13,
  color: '#6B7280',
},


  page: {
  flexGrow: 1,
  backgroundColor: '#F9FAFB',
  paddingBottom: 40,
},

stepWrap: {
  marginVertical: 24,
  alignItems: 'center',
},

cardWrapper: {
  alignItems: 'center',
},

cardInner: {
  width: '100%',
  maxWidth: 900, // SAME as Step1
},

footer: {
  marginTop: 28,
  alignItems: 'flex-end',
},


  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: '#F9FAFB',
  },

  title: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    color: '#111827',
  },

  subtitle: {
    fontSize: 13,
    textAlign: 'center',
    color: '#6B7280',
    marginBottom: 20,
  },

  label: {
    fontSize: 13,
    fontWeight: '500',
    color: '#374151',
    marginTop: 12,
    marginBottom: 6,
  },

  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#FFFFFF',
  },
 
  btn: {
    marginTop: 10,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#4F46E5',
  },

  verified: {
    backgroundColor: '#16A34A',
  },

  disabled: {
    backgroundColor: '#D1D5DB',
  },

  btnText: {
    textAlign: 'center',
    color: '#FFFFFF',
    fontWeight: '600',
  },


  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
  },

  modalHeading: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
});