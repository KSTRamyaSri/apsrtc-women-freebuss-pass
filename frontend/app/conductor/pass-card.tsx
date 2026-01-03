//#app/ conductor/ pass-card.tsx

import { View, Text, Image } from 'react-native';
import { styles } from './styles';

export default function PassCard({ user }: { user: any }) {
  return (
    <View style={styles.passCard}>
      <View style={styles.passHeader}>
        <Text style={styles.passHeaderTitle}>APSRTC</Text>
        <Text style={styles.passHeaderSub}>Women Free Bus Pass</Text>
        <Text style={styles.passId}>Pass ID: {user.user_id}</Text>
      </View>

      <View style={styles.passBody}>
        <Image
          source={{ uri: user.photo || 'https://i.pravatar.cc/300' }}
          style={styles.passPhoto}
        />

        <View>
          <Text style={styles.passName}>{user.full_name}</Text>
          <Text style={styles.passText}>📞 {user.user_phone}</Text>
          <Text style={styles.passText}>📍 {user.address}</Text>
        </View>
      </View>
    </View>
  );
}