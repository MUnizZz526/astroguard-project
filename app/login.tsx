import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function LoginScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>MÓDULO DE AUTENTICAÇÃO ASTROGUARD</Text>
      <Text style={styles.subtext}>...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070A12', justifyContent: 'center', alignItems: 'center', padding: 24 },
  text: { color: '#38BDF8', fontSize: 14, fontWeight: '900', letterSpacing: 1 },
  subtext: { color: '#475569', fontSize: 11, marginTop: 8 }
});