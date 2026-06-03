import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useMission } from '../../context/MissionContext';

export default function DashboardScreen() {
  const context = useMission();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>ASTROGUARD // CORE DASHBOARD</Text>
      <Text style={styles.subtext}>...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070A12', justifyContent: 'center', alignItems: 'center' },
  text: { color: '#34D399', fontSize: 14, fontWeight: '900', letterSpacing: 1 },
  subtext: { color: '#475569', fontSize: 11, marginTop: 8 }
});