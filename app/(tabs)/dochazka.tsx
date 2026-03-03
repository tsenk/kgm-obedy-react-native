import React, { useState } from 'react';
import { StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View } from '@/components/Themed';
import { ProfileSwitcher } from '@/components/ProfileSwitcher';
import { format, startOfWeek, addDays } from 'date-fns';
import { cs } from 'date-fns/locale';

export default function TabDochazkaScreen() {
  const [weekOffset, setWeekOffset] = useState(0);

  const weekStart = addDays(startOfWeek(new Date(), { weekStartsOn: 1 }), weekOffset * 7);
  const weekDays = Array.from({ length: 5 }, (_, i) => addDays(weekStart, i));

  const getWeekLabel = () => {
    switch (weekOffset) {
      case 0: return "Tento týden";
      case 1: return "Příští týden";
      case -1: return "Minulý týden";
      default:
        const start = format(weekStart, 'd. M.');
        const end = format(addDays(weekStart, 4), 'd. M. yyyy');
        return `${start} — ${end}`;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.subHeader}>
        <ProfileSwitcher />
        <View style={styles.navRow}>
          <Pressable 
            hitSlop={20}
            onPress={() => setWeekOffset(prev => prev - 1)}
            style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
          >
            <Text style={styles.navArrow}>◀</Text>
          </Pressable>
          
          <Text style={styles.navTitle}>{getWeekLabel()}</Text>
          
          <Pressable 
            hitSlop={20}
            onPress={() => setWeekOffset(prev => prev + 1)}
            style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
          >
            <Text style={styles.navArrow}>▶</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {weekDays.map(day => {
          const isToday = format(day, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
          const arrival = isToday ? "07:45" : null; 
          const departure = isToday ? "15:30" : null;
          const isAbsent = !arrival && !isToday;

          return (
            <View 
              key={day.toISOString()} 
              style={[
                styles.recordCard, 
                isToday && styles.todayCard,
                isAbsent && styles.absentCard
              ]}
            >
              <View style={styles.cardHeader}>
                <View style={{backgroundColor: 'transparent'}}>
                   <Text style={styles.dayName}>{format(day, 'EEEE', { locale: cs })}</Text>
                   <Text style={styles.fullDate}>{format(day, 'd. MMMM yyyy', { locale: cs })}</Text>
                </View>
                {isToday && <View style={styles.todayBadge}><Text style={styles.todayBadgeText}>DNES</Text></View>}
                {isAbsent && <View style={styles.absentBadge}><Text style={styles.absentBadgeText}>CHYBÍ</Text></View>}
              </View>
              
              <View style={styles.timeRow}>
                <View style={styles.timeBox}>
                  <Text style={styles.timeLabel}>PŘÍCHOD</Text>
                  <Text style={[styles.timeValue, isAbsent && styles.dimText]}>{arrival || "--:--"}</Text>
                </View>
                <View style={styles.timeBox}>
                  <Text style={styles.timeLabel}>ODCHOD</Text>
                  <Text style={[styles.timeValue, isAbsent && styles.dimText]}>{departure || "--:--"}</Text>
                </View>
                <View style={styles.timeBox}>
                  <Text style={styles.timeLabel}>CELKEM</Text>
                  <Text style={[styles.timeValue, isAbsent && styles.dimText]}>{arrival ? "7h 45m" : "0h"}</Text>
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  subHeader: { backgroundColor: '#2563eb', padding: 16 },
  navRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'transparent' },
  navTitle: { color: '#fff', fontWeight: '600', fontSize: 14 },
  navArrow: { color: '#fff', fontSize: 18, padding: 5 },
  content: { padding: 16 },
  recordCard: { 
    backgroundColor: '#fff', 
    padding: 16, 
    borderRadius: 12, 
    marginBottom: 12, 
    borderLeftWidth: 4, 
    borderLeftColor: '#2563eb',
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2,
  },
  todayCard: { borderLeftColor: '#10b981', backgroundColor: '#f0fdf4' },
  absentCard: { borderLeftColor: '#ef4444', opacity: 0.8 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15, backgroundColor: 'transparent' },
  dayName: { fontWeight: 'bold', fontSize: 16, textTransform: 'capitalize' },
  fullDate: { fontSize: 12, color: '#6b7280' },
  todayBadge: { backgroundColor: '#10b981', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  todayBadgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  absentBadge: { backgroundColor: '#fee2e2', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  absentBadgeText: { color: '#ef4444', fontSize: 10, fontWeight: 'bold' },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: 'transparent' },
  timeBox: { backgroundColor: 'transparent' },
  timeLabel: { fontSize: 10, color: '#9ca3af', fontWeight: 'bold', marginBottom: 4 },
  timeValue: { fontSize: 15, fontWeight: '600' },
  dimText: { color: '#d1d5db' }
});