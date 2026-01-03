//app/ register/step4.tsx


import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { useRegister } from '../../context/RegisterContext';
import { useRouter } from 'expo-router';
import { captureRef } from 'react-native-view-shot';
import * as FileSystem from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';
import { Platform } from 'react-native';
import { useRef } from 'react';
import * as Print from 'expo-print';
// import { shareAsync } from 'expo-sharing';



interface UserDetails {
  user_id: string;
  full_name: string;
  gender: string;
  state: string;
  address: string;
  user_phone: string;
  parent_phone: string;
  photo: string | null;
}

export default function Step4() {
  const { data } = useRegister();
  const router = useRouter();
  const passRef = useRef<View>(null);
 
const downloadPassRef = useRef<View>(null);



  const [userDetails, setUserDetails] = useState<UserDetails | null>(null);
  const [loading, setLoading] = useState(true);

  /* 🔹 TEMP MOCK (REMOVE WHEN BACKEND READY) */
  const MOCK_USER: UserDetails = {
    user_id: 'APRTC25SH9NHS',
    full_name: data.full_name || 'User Name',
    gender: data.gender || 'Female',
    state: data.state || 'Andhra Pradesh',
    address: data.address || 'East Godavari',
    user_phone: data.user_phone || '9014676666',
    parent_phone: data.parent_phone || '9876543210',
    photo: data.photo || 'https://i.pravatar.cc/300',
  };

 useEffect(() => {
  if (!data.user_id) return;

  const fetchPass = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        `http://127.0.0.1:8000/api/users/pass/${data.user_id}/`
      );

      if (!res.ok) {
        Alert.alert('Error', 'Invalid Pass ID');
        setUserDetails(null);
        return;
      }

      const json = await res.json();

      // ❌ DO NOT touch photo URL here
      // Backend already sends full URL
      setUserDetails(json);
    } catch (err) {
      Alert.alert('Error', 'Failed to fetch pass');
    } finally {
      setLoading(false);
    }
  };

  fetchPass();
}, [data.user_id]);


  // useEffect(() => {
  //   setTimeout(() => {
  //     setUserDetails(MOCK_USER);
  //     setLoading(false);
  //   }, 500);
  // }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

const downloadPass = async () => {
  if (!userDetails) return;

  // 🌐 WEB → PRINT / SAVE AS PDF
  if (Platform.OS === 'web') {
    const html = `
<html>
<head>
  <style>
    @page {
      size: auto;
      margin: 0;
    }
* {
  -webkit-print-color-adjust: exact !important;
  print-color-adjust: exact !important;
}

    body {
      margin: 0;
      padding: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      font-family: Arial, sans-serif;
      background: #f3f4f6;
    }

    .card {
      width: 360px;
      height: 220px;
      border-radius: 14px;
      overflow: hidden;
      border: 1px solid #CBD5E1;
      background: #fff;
    }

    .header {
  background: #1E3A8A !important;
  color: white !important;
  padding: 10px 14px;
  font-size: 13px;
}


    .body {
      display: flex;
      gap: 10px;
      padding: 12px;
      height: calc(220px - 54px);
      box-sizing: border-box;
    }

    .photo {
      width: 70px;
      height: 90px;
      border-radius: 8px;
      object-fit: cover;
      border: 1px solid #CBD5E1;
    }

    .info {
      font-size: 12px;
      line-height: 1.3;
      flex: 1;
    }

    .name {
      font-weight: bold;
      margin-bottom: 4px;
    }

    .address {
      max-height: 38px;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  </style>
</head>

<body>
  <div class="card">
    <div class="header">
      <div><b>APSRTC</b> — Women Free Bus Pass</div>
      <div>Pass ID: ${userDetails.user_id}</div>
    </div>

    <div class="body">
      <img class="photo" src="${userDetails.photo}" />
      <div class="info">
        <div class="name">${userDetails.full_name}</div>
        <div>📞 ${userDetails.user_phone}</div>
        <div class="address">📍 ${userDetails.address}</div>
      </div>
    </div>
  </div>

  <script>
    window.onload = () => {
      window.print();
    };
  </script>
</body>
</html>
`;

    const win = window.open('', '_blank');
    win?.document.write(html);
    win?.document.close();
    return;
  }

  // 📱 MOBILE → IMAGE DOWNLOAD
  try {
    if (!downloadPassRef.current) {
      Alert.alert('Error', 'Pass not ready');
      return;
    }

    const uri = await captureRef(downloadPassRef, {
      format: 'png',
      quality: 1,
    });

    const permission = await MediaLibrary.requestPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission required');
      return;
    }

    const asset = await MediaLibrary.createAssetAsync(uri);
    await MediaLibrary.createAlbumAsync('APSRTC Passes', asset, false);

    Alert.alert('Success', 'Pass downloaded successfully');
  } catch (err) {
    console.log(err);
    Alert.alert('Error', 'Download failed');
  }
};







  if (!userDetails) return null;

  return (
    <ScrollView contentContainerStyle={styles.container}>

      {/* ================= FULL DETAILS CARD ================= */}
      <View style={styles.fullCardWrapper}>
        <View style={styles.fullCard}>

          <Text style={styles.fullTitle}>Registration Complete!</Text>
          <Text style={styles.fullSub}>
            Your APSRTC Women’s Free Bus Pass
          </Text>

          <View style={styles.fullRow}>
            <View style={styles.fullPhotoBox}>
              <Image
               source={{ uri: userDetails.photo || 'https://i.pravatar.cc/300' }}
  style={styles.passPhoto}
  resizeMode="cover"
/>

            </View>

            <View style={styles.fullDetails}>
              <Detail label="Full Name" value={userDetails.full_name} />
              <Detail label="Gender" value={userDetails.gender} />
              <Detail label="Phone" value={userDetails.user_phone} />
              <Detail label="Address" value={userDetails.address} />
              <Detail label="State" value={userDetails.state} />
              <Detail label="Parent Phone" value={userDetails.parent_phone} />
            </View>
          </View>
        </View>
      </View>

      {/* ================= PASS CARD ================= */}
      <Text style={styles.passTitle}>Your Bus Pass Card</Text>

      <View style={styles.passCardWrapper}>

        <View ref={passRef} style={styles.passCard}>


          {/* PASS HEADER */}
          <View style={styles.passHeader}>
            <Text style={styles.passHeaderTitle}>APRTC</Text>
            <Text style={styles.passHeaderSub}>Women Free Bus Pass</Text>
            <Text style={styles.passId}>Pass ID: {userDetails.user_id}</Text>
          </View>

          {/* PASS BODY */}
          <View style={styles.passBody}>
            <View style={styles.passPhotoBox}>
                    <Image
                           source={{ uri: userDetails.photo || 'https://i.pravatar.cc/300' }}

              style={styles.passPhoto}
              resizeMode="cover"
            />


            </View>

            <View>
              <Text style={styles.passName}>{userDetails.full_name}</Text>
              <Text style={styles.passText}>📞 {userDetails.user_phone}</Text>
              
              <View style={styles.addressRow}>
                <Text style={styles.passText}>📍</Text>
                <Text style={styles.addressText}>{userDetails.address}</Text>
              </View>

            </View>
          </View>
        </View>
      </View>

      {/* ================= BUTTONS ================= */}
      <TouchableOpacity style={styles.downloadBtn} onPress={downloadPass}>
  <Text style={styles.downloadText}>⬇ Download Pass</Text>
</TouchableOpacity>


      <TouchableOpacity
        style={styles.homeBtn}
        onPress={() => router.replace('/')}
      >
        <Text style={styles.homeText}>🏠 Go to Home</Text>
      </TouchableOpacity>
<View style={styles.hidden}>
  <View ref={passRef} style={styles.downloadPassCard}>
    <View style={styles.passHeader}>
      <Text style={styles.passHeaderTitle}>APSRTC</Text>
      <Text style={styles.passHeaderSub}>Women Free Bus Pass</Text>
      <Text style={styles.passId}>Pass ID: {userDetails.user_id}</Text>
    </View>

    <View style={styles.passBody}>
      <Image
        source={{ uri: userDetails.photo ?? 'https://i.pravatar.cc/300' }}
        style={styles.downloadPhoto}
      />

      <View>
        <Text style={styles.passName}>{userDetails.full_name}</Text>
        <Text style={styles.passText}>📞 {userDetails.user_phone}</Text>
        <Text style={styles.passText}>📍 {userDetails.address}</Text>
      </View>
    </View>
  </View>
</View>

    </ScrollView>
  );
}

/* 🔹 SMALL DETAIL ROW */
function Detail({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailColon}>:</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}


/* ================= STYLES ================= */

const styles = StyleSheet.create({
  hidden: {
  position: 'absolute',
  left: -1000, // offscreen
},

passPhoto: {
  width: 70,
  height: 90,
  borderRadius: 8,
},

downloadPhoto: {
  width: 70,
  height: 90,
  borderRadius: 8,
},


downloadPassCard: {
  width: 360,
  height: 220,
  backgroundColor: '#7c7a7aff',
  borderRadius: 14,
  overflow: 'hidden',
  borderWidth: 1,
  borderColor: '#CBD5E1',
},

  container: {
    padding: 24,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
  },
passText: {
  fontSize: 13,
  color: '#374151',
  marginBottom: 2,
  maxWidth: 220,
  lineHeight: 18,
},

addressRow: {
  flexDirection: 'row',
  alignItems: 'flex-start',
  maxWidth: 220,
},

addressText: {
  fontSize: 13,
  color: '#374151',
  lineHeight: 18,
  flexShrink: 1,
},

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  /* FULL DETAILS */
  fullCardWrapper: {
    width: '100%',
    maxWidth: 1100,
    marginBottom: 40,
  },

  fullCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },

  fullTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E3A8A',
  },

  fullSub: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 20,
  },

  fullRow: {
    flexDirection: 'row',
    gap: 24,
  },

  fullPhotoBox: {
    width: 140,
    height: 180,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    justifyContent: 'center',
    alignItems: 'center',
  },

  fullPhoto: {
    width: 120,
    height: 160,
    borderRadius: 12,
  },

  fullDetails: {
    flex: 1,
  },

  detailRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },

  detailLabel: {
    width: 120,
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },

  detailColon: {
    marginHorizontal: 4,
    fontWeight: '600',
  },

  detailValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },

  /* PASS CARD */
  passTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },

  passCardWrapper: {
    alignItems: 'center',
    marginBottom: 24,
  },

  passCard: {
    width: 380,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 6,
  },

  passHeader: {
    backgroundColor: '#1E3A8A',
    padding: 16,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },

  passHeaderTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },

  passHeaderSub: {
    color: '#E5E7EB',
    fontSize: 12,
  },

  passId: {
    color: '#FFF',
    fontSize: 13,
    marginTop: 6,
  },

  passBody: {
    flexDirection: 'row',
    padding: 16,
    gap: 14,
  },

  passPhotoBox: {
    width: 80,
    height: 100,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    justifyContent: 'center',
    alignItems: 'center',
  },





  passName: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },

  

  /* BUTTONS */
  downloadBtn: {
    backgroundColor: '#F97316',
    paddingVertical: 12,
    paddingHorizontal: 34,
    borderRadius: 999,
    marginBottom: 14,
  },

  downloadText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 14,
  },

  homeBtn: {
    backgroundColor: '#1D4ED8',
    paddingVertical: 12,
    paddingHorizontal: 36,
    borderRadius: 999,
  },

  homeText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 14,
  },
});