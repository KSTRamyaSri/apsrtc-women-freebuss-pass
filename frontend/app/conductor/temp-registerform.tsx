//app/ conductor/ temp-registerform.tsx


import { View, TextInput, TouchableOpacity, Text, Alert } from 'react-native';
import { useState } from 'react';
import { api } from '@/services/api';
import { styles } from './styles';

export default function TempRegisterForm({ onSuccess }: any) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');

  const register = async () => {
    if (!fullName || !phone) {
      Alert.alert('Error', 'All fields required');
      return;
    }

    try {
      const res = await api.post('/journeys/temp-register/', {
        full_name: fullName,
        phone_number: phone,
      });

      onSuccess({
  temp_user_id: res.data.temp_user_id,
  full_name: fullName,
  phone_number: phone,
});
 // return temp user
    } catch {
      Alert.alert('Error', 'Temporary registration failed');
    }
  };

  return (
    <View style={styles.card}>
      <TextInput placeholder="Full Name" style={styles.input} onChangeText={setFullName} />
      <TextInput placeholder="Phone Number" style={styles.input} onChangeText={setPhone} />
      <TouchableOpacity style={styles.button} onPress={register}>
        <Text style={styles.buttonText}>Register Temporary User</Text>
      </TouchableOpacity>
    </View>
  );
}