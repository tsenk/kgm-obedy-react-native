import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useProfiles } from '@/context/ProfileContext';

export function ProfileSwitcher() {
  const [open, setOpen] = useState(false);
  const { profiles, activeProfile, setActiveProfile } = useProfiles();
  const router = useRouter();

  return (
    <>
      <Pressable
        style={({ pressed }) => [styles.trigger, pressed && { opacity: 0.7 }]}
        onPress={() => setOpen(true)}
      >
        <View style={styles.triggerAvatar}>
          <Text style={styles.triggerAvatarText}>{activeProfile.name[0].toUpperCase()}</Text>
        </View>
        <Text style={styles.triggerName}>{activeProfile.name}</Text>
        <FontAwesome name="chevron-down" size={11} color="rgba(255,255,255,0.75)" />
      </Pressable>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <View style={styles.overlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setOpen(false)} />
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Vybrat profil</Text>
            {profiles.map(profile => {
              const isActive = profile.id === activeProfile.id;
              return (
                <Pressable
                  key={profile.id}
                  style={({ pressed }) => [
                    styles.row,
                    isActive && styles.rowActive,
                    pressed && { opacity: 0.6 },
                  ]}
                  onPress={() => { setActiveProfile(profile); setOpen(false); }}
                >
                  <View style={[styles.avatar, isActive && styles.avatarActive]}>
                    <Text style={[styles.avatarText, isActive && styles.avatarTextActive]}>
                      {profile.name[0].toUpperCase()}
                    </Text>
                  </View>
                  <Text style={[styles.rowName, isActive && styles.rowNameActive]}>
                    {profile.name}
                  </Text>
                  {isActive && <FontAwesome name="check" size={14} color="#2563eb" />}
                </Pressable>
              );
            })}
            <Pressable
              style={({ pressed }) => [styles.addBtn, pressed && { opacity: 0.7 }]}
              onPress={() => { setOpen(false); router.push('/profiles'); }}
            >
              <FontAwesome name="plus" size={13} color="#2563eb" />
              <Text style={styles.addBtnText}>Přidat profil</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    marginBottom: 14,
  },
  triggerAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  triggerAvatarText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  triggerName: { color: '#fff', fontSize: 14, fontWeight: '600' },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    padding: 20,
    paddingBottom: 36,
    gap: 4,
  },
  sheetTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6b7280',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  rowActive: { backgroundColor: '#eff6ff' },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarActive: { backgroundColor: '#dbeafe' },
  avatarText: { fontSize: 14, fontWeight: '700', color: '#374151' },
  avatarTextActive: { color: '#2563eb' },
  rowName: { flex: 1, fontSize: 16, fontWeight: '500', color: '#111827' },
  rowNameActive: { fontWeight: '600', color: '#2563eb' },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginTop: 6,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
  addBtnText: { fontSize: 15, fontWeight: '600', color: '#2563eb' },
});
