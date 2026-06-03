import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useMission } from '../../context/MissionContext';

export default function AlertsScreen() {
  const context = useMission(); // Mantém o vínculo com o contexto operativo

  return (
    <View style={styles.container}>
      <Text style={styles.text}>SISTEMA DE ALERTAS E ANOMALIAS</Text>
      <Text style={styles.subtext}>Aguardando injeção de código do Integrante 3...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070A12', justifyContent: 'center', alignItems: 'center' },
  text: { color: '#F59E0B', fontSize: 14, fontWeight: '900', letterSpacing: 1 },
  subtext: { color: '#475569', fontSize: 11, marginTop: 8 }
});