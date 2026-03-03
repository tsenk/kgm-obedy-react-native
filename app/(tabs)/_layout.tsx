import React from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#007AFF', headerShown: false }}>
      <Tabs.Screen
        name="menu"
        options={{
          title: 'Obědy',
          headerShown: false,
          tabBarIcon: ({ color }) => <FontAwesome name="cutlery" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="dochazka"
        options={{
          title: 'Docházka',
          headerShown: false,
          tabBarIcon: ({ color }) => <FontAwesome name="calendar-check-o" size={28} color={color} />,
        }}
      />
    </Tabs>
  );
}