import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View } from '@/components/Themed';
import { useProfiles } from '@/context/ProfileContext';

export default function ProfilesScreen() {
  const router = useRouter();
  const { profiles, activeProfile, setActiveProfile, addProfile } = useProfiles();
  const [newName, setNewName] = useState('');

  const handleAdd = () => {
    const trimmed = newName.trim();
    if (trimmed) {
      addProfile(trimmed);
      setNewName('');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          hitSlop={20}
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}
        >
          <FontAwesome name="chevron-left" size={18} color="#fff" />
        </Pressable>
        <Text style={styles.headerTitle}>Správa profilů</Text>
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {profiles.map(profile => {
            const isActive = profile.id === activeProfile.id;
            return (
              <Pressable
                key={profile.id}
                style={({ pressed }) => [styles.profileCard, isActive && styles.profileCardActive, pressed && { opacity: 0.7 }]}
                onPress={() => setActiveProfile(profile)}
              >
                <View style={[styles.avatar, isActive && styles.avatarActive]}>
                  <Text style={[styles.avatarText, isActive && styles.avatarTextActive]}>
                    {profile.name[0].toUpperCase()}
                  </Text>
                </View>
                <Text style={[styles.profileName, isActive && styles.profileNameActive]}>
                  {profile.name}
                </Text>
                {isActive && <FontAwesome name="check" size={16} color="#2563eb" />}
              </Pressable>
            );
          })}

          <View style={styles.addSection}>
            <Text style={styles.addLabel}>Nový profil</Text>
            <TextInput
              style={styles.input}
              placeholder="Jméno profilu"
              placeholderTextColor="#9ca3af"
              value={newName}
              onChangeText={setNewName}
              onSubmitEditing={handleAdd}
              returnKeyType="done"
            />
            <Pressable
              style={({ pressed }) => [
                styles.addButton,
                !newName.trim() && styles.addButtonDisabled,
                pressed && { opacity: 0.7 },
              ]}
              onPress={handleAdd}
              disabled={!newName.trim()}
            >
              <Text style={styles.addButtonText}>Přidat profil</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  header: {
    backgroundColor: '#2563eb',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center' },
  headerTitle: { color: '#fff', fontSize: 16, fontWeight: '600' },
  content: { padding: 16 },
  profileCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  profileCardActive: { borderColor: '#2563eb', backgroundColor: '#eff6ff' },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarActive: { backgroundColor: '#dbeafe' },
  avatarText: { fontSize: 15, fontWeight: '700', color: '#374151' },
  avatarTextActive: { color: '#2563eb' },
  profileName: { flex: 1, fontSize: 16, fontWeight: '500', color: '#111827' },
  profileNameActive: { color: '#2563eb', fontWeight: '600' },
  addSection: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    gap: 10,
  },
  addLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6b7280',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#111827',
  },
  addButton: {
    backgroundColor: '#2563eb',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  addButtonDisabled: { backgroundColor: '#93c5fd' },
  addButtonText: { color: '#fff', fontSize: 15, fontWeight: '600' },
});
