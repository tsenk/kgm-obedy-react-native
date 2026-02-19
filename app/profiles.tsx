import React from 'react';
import { StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View } from '@/components/Themed';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function ProfilesScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable 
          onPress={() => router.back()} 
          hitSlop={20} 
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}
        >
          <FontAwesome name="chevron-left" size={18} color="#2563eb" />
          <Text style={styles.backText}>Zpět</Text>
        </Pressable>
        <Text style={styles.title}>Správa profilů</Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.info}>Tady můžete spravovat své profily.</Text>
        {/* Tady bude tvůj seznam profilů */}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 16, 
    borderBottomWidth: 1, 
    borderBottomColor: '#eee' 
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', marginRight: 20 },
  backText: { color: '#2563eb', fontSize: 16, marginLeft: 8 },
  title: { fontSize: 18, fontWeight: 'bold' },
  content: { padding: 20, backgroundColor: 'transparent' },
  info: { color: '#666' }
});