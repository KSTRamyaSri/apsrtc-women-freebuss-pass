//#app/ conductor/ generate-journey.tsx


import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  StyleSheet,
  ActivityIndicator
} from 'react-native';
import { useEffect, useState } from 'react';
import { Picker } from '@react-native-picker/picker';

import {
  getConductorBuses,
  getBusRouteStops,
  generateTicket,
} from '../../services/transport';

import PassCard from './pass-card';
import TempRegisterForm from './temp-registerform';
import { api } from '@/services/api';

export default function ConductorTicket() {
  /* BUS + ROUTE */
  const [buses, setBuses] = useState<any[]>([]);
  const [selectedBus, setSelectedBus] = useState<number | null>(null);
  const [selectedBusId, setSelectedBusId] = useState<number | null>(null);

  const [stops, setStops] = useState<string[]>([]);
  const [boarding, setBoarding] = useState('');
  const [destination, setDestination] = useState('');

  /* PASS */
  const [passId, setPassId] = useState('APSRTC-');
  const [user, setUser] = useState<any>(null);
  const [passNotFound, setPassNotFound] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
const [errorMessage, setErrorMessage] = useState('');



  /* LOAD BUSES */
  useEffect(() => {
    loadBuses();
  }, []);

  const loadBuses = async () => {
    const res = await getConductorBuses();
    setBuses(res.data);
  };

  /* BUS SELECT */
 const handleBusSelect = async (busId: any) => {
  if (!busId) return;

  const numericBusId = Number(busId); // 🔥 IMPORTANT
  setSelectedBusId(numericBusId);

  setBoarding('');
  setDestination('');
  setStops([]);

  try {
    const res = await getBusRouteStops(numericBusId); // ✅ ID
    setStops(res.data.waypoints);
  } catch {
    setErrorMessage('Failed to load route');
  }
};


  

  const destinationOptions = () => {
    if (!boarding) return [];
    return stops.slice(stops.indexOf(boarding) + 1);
  };

  /* PASS CHECK */
  const checkPass = async () => {
    setLoading(true);  
    setSuccessMessage('');
setErrorMessage('');
        
    try {
      const res = await api.get(`/users/pass/${passId}/`);
      setUser(res.data);
      setPassNotFound(false);
    } catch {
      setUser(null);
      setPassNotFound(true);
    } finally {
      setLoading(false);       // 👈 STOP LOADER
    }
  };


  /* GENERATE TICKET (FIXED PAYLOAD) */
//   const confirmGenerateTicket = async () => {
//     if (!selectedBus || !boarding || !destination || !user) {
//       Alert.alert('Error', 'Incomplete journey data');
//       return;
//     }

//     try {
//       setLoading(true);   // 👈 START LOADER
//       setSuccessMessage('');
// setErrorMessage('');


//       await generateTicket({
//         bus: selectedBus,
//         boarding_point: boarding,
//         destination_point: destination,
//         pass_id: user.user_id || user.temp_user_id,

//       });

//       setSuccessMessage('Ticket generated successfully');

//       setTimeout(() => {
//         setSuccessMessage('');
//       }, 3000);

//       setErrorMessage('');


//       setUser(null);
//       setPassId('APSRTC-');
//       // setBoarding('');
//       // setDestination('');
//     } catch (e: any) {
//       setErrorMessage('Ticket generation failed');
//       setSuccessMessage('');

//     } finally {
//       setLoading(false);  // 👈 STOP LOADER
//     }

//   };


const confirmGenerateTicket = async () => {

  if (!selectedBusId || !boarding || !destination || !user) {
    Alert.alert('Error', 'Incomplete journey data');
    return;
  }

  try {
    setLoading(true);
    setSuccessMessage('');
    setErrorMessage('');

    // ✅ REGISTERED USER FLOW
    if (user.user_id?.startsWith('APSRTC-')) {
      await generateTicket({
  bus: selectedBusId,          // ✅ ID
  boarding_point: boarding,
  destination_point: destination,
  pass_id: user.user_id,
});

    }

    // ✅ TEMP USER FLOW (IMPORTANT)
    if (user.temp_user_id?.startsWith('TEMP-')) {

      const selectedBusObj = buses.find(b => b.id === selectedBusId);

      if (!selectedBusObj) {
        setErrorMessage('Invalid bus selection');
        return;
      }

      if (!boarding || !destination) {
        setErrorMessage('Boarding and destination required');
        return;
      }

      await api.post('/journeys/temp-generate/', {
  temp_user_id: user.temp_user_id,
  start_point: boarding,
  end_point: destination,
  bus_number: selectedBusObj.bus_number,  // ✅ derived
  via: stops.join(', '),
});

    }


    setSuccessMessage('Ticket generated successfully 🎟️');

    setTimeout(() => setSuccessMessage(''), 3000);

    // reset ONLY user & pass
    setUser(null);
    setPassId('APSRTC-');

  } catch (e) {
    setErrorMessage('Ticket generation failed');
  } finally {
    setLoading(false);
  }
};



  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.page}>
      <Text style={styles.title}>Conductor Portal</Text>
      
        


      <View style={styles.card}>
      {/* BUS SELECT */}
      <Text style={styles.label}>Select Bus</Text>
      <View style={styles.selectBox}>
  <Picker
    selectedValue={selectedBus}
    onValueChange={handleBusSelect}
    mode="dropdown"
    style={{ height: 47, borderWidth: 0 }}
  >


        <Picker.Item label="-- Select Bus --" value={null} />
        {buses.map((b) => (
          <Picker.Item
            key={b.id}
            label={`${b.bus_number} (${b.route_name})`}
            value={b.id}
          />
        ))}
      </Picker>
  

      </View>
      <View style={styles.routeBox}>
        <Text style={styles.routeTitle}>Route Stops:</Text>
        <View style={styles.chips}>
          {stops.map((stop, i) => (
            <View key={i} style={styles.chip}>
              <Text style={styles.chipText}>{stop}</Text>
            </View>
          ))}
        </View>
      </View>


      
      {/* BOARDING & DESTINATION */}
{stops.length > 0 && (
  <View style={styles.row}>

    {/* BOARDING */}
    <View style={styles.col}>
      <Text style={styles.label}>Boarding</Text>
      <View style={styles.selectBox}>
        <Picker
          selectedValue={boarding}
          onValueChange={setBoarding}
          mode="dropdown"
    style={{ height: 47, borderWidth: 0 }}
        >
          <Picker.Item label="Select Boarding" value="" />
          {stops.map((s) => (
            <Picker.Item key={s} label={s} value={s} />
          ))}
        </Picker>
      </View>
    </View>

    {/* DESTINATION */}
    <View style={styles.col}>
      <Text style={styles.label}>Destination</Text>
      <View style={styles.selectBox}>
        <Picker
          selectedValue={destination}
          onValueChange={setDestination}
          mode="dropdown"
    style={{ height: 47, borderWidth: 0 }}
        >
          <Picker.Item label="Select Destination" value="" />
          {destinationOptions().map((s) => (
            <Picker.Item key={s} label={s} value={s} />
          ))}
        </Picker>
      </View>
    </View>

  </View>
)}


      {/* PASS ID */}
      <TextInput
        value={passId}
        onChangeText={(v) => setPassId(v.toUpperCase())}
        style={styles.input}
      />

      <TouchableOpacity style={styles.button} onPress={checkPass}>
        <Text style={styles.buttonText}>Check Pass</Text>
      </TouchableOpacity>

      {/* PASS PREVIEW */}
      {/* REGISTERED USER → PASS */}
{user && user.user_id?.startsWith('APSRTC-') && (
  <>
    <PassCard user={user} />
    <TouchableOpacity
      style={styles.confirmBtn}
      onPress={confirmGenerateTicket}
    >
      <Text style={styles.confirmText}>
        Confirm & Generate Ticket
      </Text>
    </TouchableOpacity>
  </>
)}

{/* TEMP USER → SIMPLE DETAILS */}
{user && user.temp_user_id && (
  <View style={styles.tempBox}>
    <Text style={styles.tempTitle}>Temporary Passenger</Text>

    <Text style={styles.tempText}>
      Name: {user.full_name}
    </Text>

    <Text style={styles.tempText}>
      Temp ID: {user.temp_user_id}
    </Text>

    <Text style={styles.tempText}>
      Phone: {user.phone_number}
    </Text>

    <TouchableOpacity
      style={styles.confirmBtn}
      onPress={confirmGenerateTicket}
    >
      <Text style={styles.confirmText}>
        Generate Ticket
      </Text>
    </TouchableOpacity>
  </View>
)}



      {/* TEMP REGISTER */}
      {passNotFound && (
        <TempRegisterForm
          onSuccess={(tempUser: any) => {
            setUser(tempUser);
            setPassNotFound(false);
          }}
        />
      )}
      {loading && (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color="#2563EB" />
            <Text style={{ marginTop: 10 }}>Processing...</Text>
          </View>
        )}

        {successMessage !== '' && (
          <View style={styles.successBox}>
            <Text style={styles.successText}>✅ {successMessage}</Text>
          </View>
        )}

        {errorMessage !== '' && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>❌ {errorMessage}</Text>
          </View>
        )}
      </View>
      </View>
    </ScrollView>
  );
}


/* BASIC STYLES (we’ll beautify next) */
const styles = StyleSheet.create({
tempBox: {
  backgroundColor: '#FFF7ED',
  borderColor: '#FDBA74',
  borderWidth: 1,
  borderRadius: 14,
  padding: 16,
  marginTop: 16,
},

tempTitle: {
  fontWeight: '700',
  marginBottom: 8,
  color: '#9A3412',
},
tempText: {
  fontSize: 14,
  marginBottom: 4,
},

  successBox: {
  backgroundColor: '#ECFDF5',
  borderColor: '#86EFAC',
  borderWidth: 1,
  padding: 14,
  borderRadius: 12,
  marginTop: 16,
},
selectBox: {
  backgroundColor: '#F9FAFB',
  borderRadius: 12,
  borderWidth: 1,
  borderColor: '#D1D5DB',
  paddingHorizontal: 8,
  paddingVertical: 2,
  height: 52,
  justifyContent: 'center',
  marginTop: 6,
},


row: {
  flexDirection: 'row',
  gap: 16,
},

col: {
  flex: 1,
},


successText: {
  color: '#166534',
  fontWeight: '600',
},

errorBox: {
  backgroundColor: '#FEF2F2',
  borderColor: '#FCA5A5',
  borderWidth: 1,
  padding: 14,
  borderRadius: 12,
  marginTop: 16,
},

errorText: {
  color: '#991B1B',
  fontWeight: '600',
},

  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
  label: { marginTop: 12, fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 10,
    marginTop: 12,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '600' },
  confirmBtn: {
    backgroundColor: '#16A34A',
    padding: 14,
    borderRadius: 10,
    marginTop: 14,
    alignItems: 'center',
  },
  confirmText: { color: '#fff', fontWeight: '700' },
  page: {
  flex: 1,
  backgroundColor: '#F4F6FA',
  alignItems: 'center',
  paddingVertical: 30,
},

card: {
  width: '100%',
  maxWidth: 1100,   // 🔥 THIS IS THE MAGIC
  backgroundColor: '#FFFFFF',
  borderRadius: 18,
  padding: 24,
  shadowColor: '#000',
  shadowOpacity: 0.08,
  shadowRadius: 20,
  elevation: 4,
},
routeBox: {
  backgroundColor: '#F1F5F9',
  padding: 14,
  borderRadius: 12,
  marginTop: 14,
},

routeTitle: {
  fontWeight: '600',
  marginBottom: 8,
  color: '#1E293B',
},

chips: {
  flexDirection: 'row',
  flexWrap: 'wrap',
},

chip: {
  backgroundColor: '#E0E7FF',
  paddingHorizontal: 10,
  paddingVertical: 6,
  borderRadius: 20,
  marginRight: 6,
  marginBottom: 6,
},

chipText: {
  fontSize: 12,
  color: '#1E3A8A',
},

loader: {
  marginVertical: 20,
  alignItems: 'center',
},

});