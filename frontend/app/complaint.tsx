//app / complaint.tsx



import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import { api } from '../services/api';

export default function ComplaintPage() {
  const router = useRouter();

  const [busNumber, setBusNumber] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [travelTime, setTravelTime] = useState('');
  const [boardingPoint, setBoardingPoint] = useState('');
  const [destinationPoint, setDestinationPoint] = useState('');
  const [complaintAbout, setComplaintAbout] = useState('conductor');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [attachment, setAttachment] = useState<any>(null);
  const [loading, setLoading] = useState(false);
const [errorMsg, setErrorMsg] = useState('');
const [successMsg, setSuccessMsg] = useState('');


  const pickFile = async () => {
    const res = await DocumentPicker.getDocumentAsync({});
    if (!res.canceled) {
      setAttachment(res.assets[0]);
    }
  };

 const submitComplaint = async () => {
  setErrorMsg('');
  setSuccessMsg('');

  if (
    !busNumber ||
    !travelDate ||
    !travelTime ||
    !boardingPoint ||
    !destinationPoint ||
    !subject ||
    description.length < 20
  ) {
    setErrorMsg('Please fill all required fields (minimum 20 characters)');
    return;
  }

  const formData = new FormData();
  formData.append('bus_number', busNumber);
  formData.append('travel_date', travelDate);
  formData.append('travel_time', travelTime);
  formData.append('boarding_point', boardingPoint);
  formData.append('destination_point', destinationPoint);
  formData.append('complaint_about', complaintAbout);
  formData.append('subject', subject);
  formData.append('description', description);

  if (attachment) {
    formData.append('attachment', {
      uri: attachment.uri,
      name: attachment.name,
      type: attachment.mimeType || 'application/octet-stream',
    } as any);
  }

  try {
    setLoading(true);

    await api.post('/safety/complaints/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    setSuccessMsg('Complaint submitted successfully. APSRTC will contact you.');
    
    // optional reset
    setBusNumber('');
    setTravelDate('');
    setTravelTime('');
    setBoardingPoint('');
    setDestinationPoint('');
    setSubject('');
    setDescription('');
    setAttachment(null);
  } catch (err: any) {
    setErrorMsg(
      err?.response?.data?.detail ||
      'Failed to submit complaint. Please try again.'
    );
  } finally {
    setLoading(false);
  }
};


  return (
    <ScrollView style={styles.page}>
      {/* MAIN HEADER */}
      <View style={styles.mainHeader}>
        <View>
          <Text style={styles.mainTitle}>APSRTC Women’s Free Bus Pass</Text>
          <Text style={styles.mainSub}>
            Andhra Pradesh Road Transport Corporation
          </Text>
        </View>

        <TouchableOpacity
          style={styles.homeBtn}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.homeText}>Home</Text>
        </TouchableOpacity>
      </View>

      {/* SECOND HEADER */}
      <View style={styles.alertHeader}>
        <Text style={styles.alertTitle}>Report a Complaint</Text>
        <Text style={styles.alertSub}>
          Your complaint will be sent to APSRTC authorities
        </Text>
      </View>


<View style={styles.formContainer}>
      {/* BUS INFO */}
      <Section title="Bus Information">
        <Input label="Bus Number *" value={busNumber} onChange={setBusNumber} />
      </Section>

      {/* TRAVEL DETAILS */}
      <Section title="Travel Details">
        <Row>
          <Input
            label="Travel Date *"
            placeholder="YYYY-MM-DD"
            value={travelDate}
            onChange={setTravelDate}
          />
          <Input
            label="Travel Time *"
            placeholder="HH:MM"
            value={travelTime}
            onChange={setTravelTime}
          />
        </Row>
      </Section>

      {/* JOURNEY */}
      <Section title="Your Journey">
        <Input
          label="Boarding Point *"
          value={boardingPoint}
          onChange={setBoardingPoint}
        />
        <Input
          label="Destination Point *"
          value={destinationPoint}
          onChange={setDestinationPoint}
        />
      </Section>

      {/* COMPLAINT DETAILS */}
      <Section title="Complaint Details">
        <Label text="Complaint About *" />
        <View style={styles.dropdown}>
          {['conductor', 'driver', 'bus', 'other'].map(item => (
            <TouchableOpacity
              key={item}
              onPress={() => setComplaintAbout(item)}
            >
              <Text
                style={[
                  styles.dropdownItem,
                  complaintAbout === item && styles.selected,
                ]}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Input label="Subject *" value={subject} onChange={setSubject} />

        <Label text="Detailed Description *" />
        <TextInput
          style={[styles.input, styles.textarea]}
          multiline
          value={description}
          onChangeText={setDescription}
          placeholder="Minimum 20 characters"
        />
      </Section>

      {/* ATTACHMENT */}
      <Section title="Attachments (Optional)">
        <TouchableOpacity style={styles.uploadBox} onPress={pickFile}>
          <Text>{attachment ? attachment.name : 'Click to upload file'}</Text>
        </TouchableOpacity>
      </Section>

      {errorMsg ? (
  <View style={styles.errorBox}>
    <Text style={styles.errorText}>{errorMsg}</Text>
  </View>
) : null}

{successMsg ? (
  <View style={styles.successBox}>
    <Text style={styles.successText}>{successMsg}</Text>
  </View>
) : null}


      {/* ACTIONS */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.cancelBtn} onPress={() => router.back()}>
          <Text>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity
  style={[
    styles.submitBtn,
    loading && { opacity: 0.7 },
  ]}
  disabled={loading}
  onPress={submitComplaint}
>
  <Text style={{ color: '#fff', fontWeight: '600' }}>
    {loading ? 'Submitting...' : 'Submit Complaint'}
  </Text>
</TouchableOpacity>
</View>
      </View>
    </ScrollView>
  );
}

/* ---------------- SMALL COMPONENTS ---------------- */

const Section = ({ title, children }: any) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

const Input = ({ label, value, onChange, placeholder }: any) => (
  <>
    <Label text={label} />
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChange}
      placeholder={placeholder}
    />
  </>
);

const Label = ({ text }: { text: string }) => (
  <Text style={styles.label}>{text}</Text>
);

const Row = ({ children }: any) => (
  <View style={{ flexDirection: 'row', gap: 12 }}>{children}</View>
);

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  page: { backgroundColor: '#F8FAFC' },


  errorBox: {
  backgroundColor: '#FEE2E2',
  padding: 12,
  borderRadius: 8,
  marginVertical: 10,
},
errorText: {
  color: '#991B1B',
  fontSize: 13,
},

successBox: {
  backgroundColor: '#DCFCE7',
  padding: 12,
  borderRadius: 8,
  marginVertical: 10,
},
successText: {
  color: '#166534',
  fontSize: 13,
},
formContainer: {
  width: '100%',
  maxWidth: 720,   // 👈 controls web width
  alignSelf: 'center',
},


  mainHeader: {
    backgroundColor: '#0B3C8A',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  mainTitle: { color: '#fff', fontWeight: '700', fontSize: 16 },
  mainSub: { color: '#DCE6F5', fontSize: 12 },

  homeBtn: {
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
  },

  homeText: { color: '#0B3C8A', fontWeight: '600' },

  alertHeader: {
    backgroundColor: '#FEE2E2',
    padding: 16,
    alignItems: 'center',
  },

  alertTitle: { fontSize: 18, fontWeight: '700', color: '#991B1B' },
  alertSub: { fontSize: 13, color: '#7F1D1D', marginTop: 4 },

  section: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 16,
    borderRadius: 12,
  },

  sectionTitle: { fontWeight: '600', marginBottom: 12 },

  label: { fontSize: 13, marginBottom: 6 },

  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#F9FAFB',
    marginBottom: 12,
    flex: 1,
  },

  textarea: { height: 120, textAlignVertical: 'top' },

  dropdown: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  dropdownItem: {
    padding: 8,
    borderWidth: 1,
    borderRadius: 8,
  },
  selected: { backgroundColor: '#DBEAFE', borderColor: '#2563EB' },

  uploadBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    padding: 16,
    alignItems: 'center',
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: 16,
  },

  cancelBtn: {
    backgroundColor: '#E5E7EB',
    padding: 12,
    borderRadius: 10,
  },

  submitBtn: {
    backgroundColor: '#EF4444',
    padding: 12,
    borderRadius: 10,
  },
});