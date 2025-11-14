import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'dasbor') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'transaksi') {
            iconName = focused ? 'list' : 'list-outline';
          } else if (route.name === 'anggaran') {
            iconName = focused ? 'pie-chart' : 'pie-chart-outline';
          } else if (route.name === 'laporan') {
            iconName = focused ? 'analytics' : 'analytics-outline';
          } else if (route.name === 'pengaturan') {
            iconName = focused ? 'settings' : 'settings-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: 'blue',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tabs.Screen name="dasbor" options={{ title: 'Dasbor' }} />
      <Tabs.Screen name="transaksi" options={{ title: 'Transaksi' }} />
      <Tabs.Screen name="anggaran" options={{ title: 'Anggaran' }} />
      <Tabs.Screen name="laporan" options={{ title: 'Laporan' }} />
      <Tabs.Screen name="pengaturan" options={{ title: 'Pengaturan' }} />
    </Tabs>
  );
}
