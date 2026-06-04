import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { useMission } from '../../context/MissionContext';
import { Ionicons } from '@expo/vector-icons';

export default function AlertsScreen() {
  const context = useMission();
  const activeAlerts = context?.activeAlerts || [];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* HEADER DA TELA */}
      <View style={styles.header}>
        <Text style={styles.headerSubtitle}>MONITORAMENTO DE ANOMALIAS</Text>
        <Text style={styles.headerTitle}>LOG DE ALERTAS</Text>
      </View>

      {/* STATUS DO ENVELOPE DE SEGURANÇA */}
      <View style={[styles.statusCard, activeAlerts.length > 0 ? styles.statusCardCritical : styles.statusCardNominal]}>
        <Ionicons 
          name={activeAlerts.length > 0 ? "warning" : "shield-half-outline"} 
          size={24} 
          color={activeAlerts.length > 0 ? "#F87171" : "#34D399"} 
        />
        <View style={{ flex: 1 }}>
          <Text style={[styles.statusLabel, { color: activeAlerts.length > 0 ? "#F87171" : "#34D399" }]}>
            {activeAlerts.length > 0 ? "INTEGRIDADE COMPROMETIDA" : "STATUS DO SISTEMA: NOMINAL"}
          </Text>
          <Text style={styles.statusDescription}>
            {activeAlerts.length > 0 
<<<<<<< HEAD
              ? `${activeAlerts.length} variação(ões) detectada(s) nos sensores.` 
=======
              ? ${activeAlerts.length} variação(ões) detectada(s) nos sensores. 
>>>>>>> ed288024644e827e899d492a39c4225fc47bdd99
              : "Nenhuma ameaça térmica ou de barramento de energia ativa."}
          </Text>
        </View>
      </View>

      {/* SEÇÃO PRINCIPAL DE EVENTOS */}
      <Text style={styles.sectionTitle}>FILA DE EVENTOS EM TEMPO REAL</Text>

      {activeAlerts.length > 0 ? (
        <View style={styles.alertList}>
          {activeAlerts.map((alert, index) => (
            <View key={index} style={styles.alertItem}>
              <View style={styles.alertBadge}>
                <Text style={styles.alertBadgeText}>CRIT</Text>
              </View>
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={styles.alertText}>{alert}</Text>
                <Text style={styles.alertTime}>SISTEMA ATIVO [UTC-3]</Text>
              </View>
              <Ionicons name="warning" size={16} color="#F87171" />
            </View>
          ))}
        </View>
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="cube-outline" size={40} color="#1E293B" style={{ marginBottom: 12 }} />
          <Text style={styles.emptyTitle}>NENHUM ALERTA DISPARADO</Text>
          <Text style={styles.emptyText}>Aguardando transmissões da telemetria orbital...</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070A12' },
  contentContainer: { padding: 24, paddingTop: 60, paddingBottom: 40 },
  header: { marginBottom: 28 },
  headerSubtitle: { color: '#475569', fontSize: 10, fontWeight: '700', letterSpacing: 1.5 },
  headerTitle: { color: '#F8FAFC', fontSize: 24, fontWeight: '900', letterSpacing: 0.5, marginTop: 2 },
  statusCard: { flexDirection: 'row', alignItems: 'center', padding: 18, borderRadius: 16, borderWidth: 1, gap: 16, marginBottom: 32 },
  statusCardNominal: { backgroundColor: 'rgba(52, 211, 153, 0.04)', borderColor: 'rgba(52, 211, 153, 0.15)' },
  statusCardCritical: { backgroundColor: 'rgba(248, 113, 113, 0.05)', borderColor: 'rgba(248, 113, 113, 0.2)' },
  statusLabel: { fontSize: 11, fontWeight: '900', letterSpacing: 1, marginBottom: 2 },
  statusDescription: { color: '#94A3B8', fontSize: 12, lineHeight: 18 },
  sectionTitle: { color: '#475569', fontSize: 10, fontWeight: '700', letterSpacing: 1, marginBottom: 16 },
  alertList: { gap: 12 },
  alertItem: { backgroundColor: '#111726', borderWidth: 1, borderColor: '#1E293B', padding: 16, borderRadius: 14, flexDirection: 'row', alignItems: 'center', gap: 14 },
  alertBadge: { backgroundColor: 'rgba(248, 113, 113, 0.15)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, borderWidth: 1, borderColor: 'rgba(248, 113, 113, 0.3)' },
  alertBadgeText: { color: '#F87171', fontSize: 8, fontWeight: '900', letterSpacing: 0.5 },
  alertText: { color: '#F8FAFC', fontSize: 13, fontWeight: '600' },
  alertTime: { color: '#475569', fontSize: 9, fontWeight: '700' },
  emptyContainer: { backgroundColor: '#0B0F19', borderStyle: 'dashed', borderWidth: 1, borderColor: '#1E293B', borderRadius: 16, paddingVertical: 40, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { color: '#475569', fontSize: 11, fontWeight: '800', letterSpacing: 1, marginBottom: 4 },
  emptyText: { color: '#334155', fontSize: 12, textAlign: 'center' }
});