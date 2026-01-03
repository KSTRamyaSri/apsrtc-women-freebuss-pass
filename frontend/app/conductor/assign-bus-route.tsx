//#app/ conductor/ assign-bus-route.tsx


import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useState } from 'react';
import { assignBusRoute } from '../../services/transport';

export default function AssignBusRoute() {
  const [startPoint, setStartPoint] = useState('');
  const [endPoint, setEndPoint] = useState('');
  const [busCount, setBusCount] = useState('');
  const [loading, setLoading] = useState(false);

  // 🔢 Generate APSRTC-style bus numbers
  const generateBusNumbers = (count: number) => {
    const buses: string[] = [];
    const baseNumber = Math.floor(1000 + Math.random() * 8000);

    for (let i = 0; i < count; i++) {
      buses.push(`AP-05-Z-${baseNumber + i}`);
    }

    return buses;
  };

  const handleAssign = async () => {
    if (!startPoint || !endPoint || !busCount) {
      Alert.alert('Error', 'All fields are required');
      return;
    }

    const count = Number(busCount);
    if (isNaN(count) || count <= 0) {
      Alert.alert('Error', 'Enter a valid number of buses');
      return;
    }

    const payload = {
      start_point: startPoint.trim(),
      end_point: endPoint.trim(),
      bus_numbers: generateBusNumbers(count),
    };

    try {
      setLoading(true); // 🔄 START LOADER

      await assignBusRoute(payload);

      Alert.alert(
        'Success',
        `Assigned ${count} buses successfully`
      );

      // reset form on success
      setStartPoint('');
      setEndPoint('');
      setBusCount('');
    } catch (error: any) {
      console.log('❌ Error:', error.response?.data || error.message);
      Alert.alert(
        'Failed',
        error.response?.data?.message || 'Failed to assign buses'
      );
    } finally {
      setLoading(false); // 🛑 STOP LOADER
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Assign Bus Route</Text>

      <TextInput
        placeholder="Start Point (e.g. Kakinada)"
        style={styles.input}
        value={startPoint}
        onChangeText={setStartPoint}
        editable={!loading}
      />

      <TextInput
        placeholder="End Point (e.g. Samarlakota)"
        style={styles.input}
        value={endPoint}
        onChangeText={setEndPoint}
        editable={!loading}
      />

      <TextInput
        placeholder="Number of buses (e.g. 5)"
        style={styles.input}
        value={busCount}
        onChangeText={setBusCount}
        keyboardType="numeric"
        editable={!loading}
      />

      <TouchableOpacity
        style={[styles.button, loading && styles.disabledButton]}
        onPress={handleAssign}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Assign Buses</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F4F6FA',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#3F51B5',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  disabledButton: {
    backgroundColor: '#9FA8DA',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});