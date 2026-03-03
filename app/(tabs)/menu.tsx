import { Text, View } from "@/components/Themed";
import { ProfileSwitcher } from "@/components/ProfileSwitcher";
import { addDays, format, startOfWeek, subDays } from "date-fns";
import { cs } from "date-fns/locale";
import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const MENU_OPTIONS = [
  {
    id: 1,
    name: "Menu 1 - Kuřecí řízek",
    description: "Kuřecí řízek s bramborovou kaší",
  },
  {
    id: 2,
    name: "Menu 2 - Špagety",
    description: "Špagety s boloňskou omáčkou",
  },
  {
    id: 3,
    name: "Menu 3 - Rybí filé",
    description: "Rybí filé s rýží a zeleninou",
  },
  {
    id: 4,
    name: "Menu 4 - Vegetariánské",
    description: "Zeleninové kari s rýží",
  },
  {
    id: 5,
    name: "Menu 5 - Polévka a salát",
    description: "Gulášová polévka a caesar salát",
  },
];

export default function TabMenuScreen() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [orders, setOrders] = useState<Record<string, number>>({});

  const dateKey = format(currentDate, "yyyy-MM-dd");
  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 5 }, (_, i) => addDays(weekStart, i));

  const currentWeekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
  const weekOffset = Math.round(
    (weekStart.getTime() - currentWeekStart.getTime()) / (7 * 24 * 60 * 60 * 1000)
  );

  const getWeekLabel = () => {
    switch (weekOffset) {
      case 0: return "Tento týden";
      case 1: return "Příští týden";
      case -1: return "Minulý týden";
      default:
        const start = format(weekStart, "d. M.");
        const end = format(addDays(weekStart, 4), "d. M. yyyy");
        return `${start} — ${end}`;
    }
  };

  const handleOrder = (id: number) => {
    // TODO: Tady napojíš API core logic
    setOrders((prev) => ({ ...prev, [dateKey]: id }));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <ProfileSwitcher />
        <View style={styles.weekNav}>
          <Pressable
            hitSlop={20}
            onPress={() => setCurrentDate(subDays(currentDate, 7))}
            style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
          >
            <Text style={styles.navArrow}>◀</Text>
          </Pressable>
          <Text style={styles.weekText}>{getWeekLabel()}</Text>
          <Pressable
            hitSlop={20}
            onPress={() => setCurrentDate(addDays(currentDate, 7))}
            style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
          >
            <Text style={styles.navArrow}>▶</Text>
          </Pressable>
        </View>
        <View style={styles.daysRow}>
          {weekDays.map((day) => {
            const isSelected = format(day, "yyyy-MM-dd") === dateKey;
            const hasOrder = !!orders[format(day, "yyyy-MM-dd")];
            return (
              <Pressable
                key={day.toISOString()}
                style={({ pressed }) => [
                  styles.dayBtn,
                  isSelected && styles.dayBtnActive,
                  pressed && { opacity: 0.7 },
                ]}
                onPress={() => setCurrentDate(day)}
              >
                <Text style={[styles.dayName, isSelected && styles.blueText]}>
                  {format(day, "EEE", { locale: cs })}
                </Text>
                <Text style={[styles.dayDate, isSelected && styles.blueText]}>
                  {format(day, "d")}
                </Text>
                <View
                  style={[
                    styles.dot,
                    isSelected && { backgroundColor: "#2563eb" },
                    !hasOrder && { opacity: 0 },
                  ]}
                />
              </Pressable>
            );
          })}
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>
          Menu na {format(currentDate, "EEEE d. MMMM", { locale: cs })}
        </Text>
        {MENU_OPTIONS.map((menu) => {
          const isOrdered = orders[dateKey] === menu.id;
          return (
            <Pressable
              key={menu.id}
              // delayPressIn zabrání náhodným klikům při scrollu
              unstable_pressDelay={70}
              onPress={() => handleOrder(menu.id)}
              style={({ pressed }) => [
                styles.card,
                isOrdered && styles.cardActive,
                pressed && { backgroundColor: "#f3f4f6" },
              ]}
            >
              <View style={styles.radioRow}>
                <View style={[styles.radio, isOrdered && styles.radioActive]} />
                <View style={{ flex: 1, backgroundColor: "transparent" }}>
                  <Text style={styles.foodName}>{menu.name}</Text>
                  <Text style={styles.foodDesc}>{menu.description}</Text>
                </View>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f4f6" },
  header: { backgroundColor: "#2563eb", padding: 16 },
  weekNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
    backgroundColor: "transparent",
  },
  weekText: { color: "#fff", fontSize: 14, fontWeight: "600" },
  navArrow: { color: "#fff", fontSize: 18, padding: 5 },
  daysRow: { flexDirection: "row", gap: 8, backgroundColor: "transparent" },
  dayBtn: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#3b82f6",
  },
  dayBtnActive: { backgroundColor: "#fff" },
  dayName: { color: "#fff", fontSize: 12 },
  dayDate: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  blueText: { color: "#2563eb" },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#fff",
    marginTop: 4,
  },
  scrollContent: { padding: 16 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 15,
    textTransform: "capitalize",
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  cardActive: { borderColor: "#2563eb", backgroundColor: "#eff6ff" },
  radioRow: {
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start",
    backgroundColor: "transparent",
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#d1d5db",
    marginTop: 2,
  },
  radioActive: { borderColor: "#2563eb", borderWidth: 6 },
  foodName: { fontWeight: "700", fontSize: 15, marginBottom: 4 },
  foodDesc: { fontSize: 13, color: "#6b7280" },
});
