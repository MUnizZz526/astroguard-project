import React from 'react';
import { StyleSheet, Text, View, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import { useMission } from '../../context/MissionContext';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function DashboardScreen() {
  const context = useMission();
  
  // Resgata com segurança os dados e as funções do seu Contexto real
  const data = context?.data;
  const activeAlerts = context?.activeAlerts || [];
  const logout = context?.logout; // <-- Resgata a função de logout tático

  // Fallback caso os dados do sensor ainda estejam carregando no primeiro frame
  const telemetry = data || {
    temperature: 45,
    energyLevel: 85,
    signalQuality: 92,
    orbitalStability: 98
  };

  // Função interna para disparar a limpeza da sessão
  const handleLogout = async () => {
    if (logout) {
      await logout();
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* HEADER TÁTICO */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerSubtitle}>SISTEMA DE TELEMETRIA ATIVO</Text>
          <Text style={styles.headerTitle}>PAINEL DE CONTROLE</Text>
        </View>
        <View style={styles.statusBadge}>
          <View style={styles.pulseDot} />
          <Text style={styles.statusText}>ONLINE</Text>
        </View>
      </View>

      {/* BANNER DE ALERTAS DO SISTEMA */}
      {activeAlerts.length > 0 ? (
        <View style={styles.alertBanner}>
          <Ionicons name="warning-outline" size={20} color="#F87171" />
          <View style={{ flex: 1 }}>
            <Text style={styles.alertBannerTitle}>ANOMALIA DETECTADA ({activeAlerts.length})</Text>
            {activeAlerts.map((alert, index) => (
              <Text key={index} style={styles.alertBannerText}>• {alert}</Text>
            ))}
          </View>
        </View>
      ) : (
        <View style={styles.stableBanner}>
          <Ionicons name="checkmark-circle-outline" size={20} color="#34D399" />
          <Text style={styles.stableBannerText}>TODOS OS SUBSISTEMAS OPERANDO DENTRO DA NORMALIDADE</Text>
        </View>
      )}

      {/* GRID DE MÉTRICAS PREMIUM */}
      <Text style={styles.sectionTitle}>MÉTRICAS VITAIS DA MISSÃO</Text>
      
      <View style={styles.grid}>
        {/* CARD 1: TEMPERATURA */}
        <View style={[styles.card, telemetry.temperature > 80 ? styles.cardAlertBorder : null]}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardLabel}>VARIAÇÃO TÉRMICA</Text>
            <Ionicons name="thermometer-outline" size={16} color="#38BDF8" />
          </View>
          <Text style={styles.cardValue}>{telemetry.temperature}°C</Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${Math.min(telemetry.temperature, 100)}%`, backgroundColor: telemetry.temperature > 80 ? '#F87171' : '#38BDF8' }]} />
          </View>
        </View>

        {/* CARD 2: BATERIA/ENERGIA */}
        <View style={[styles.card, telemetry.energyLevel < 20 ? styles.cardAlertBorder : null]}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardLabel}>CÉLULA DE ENERGIA</Text>
            <Ionicons name="battery-dead-outline" size={16} color="#34D399" />
          </View>
          <Text style={styles.cardValue}>{telemetry.energyLevel}%</Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${Math.min(telemetry.energyLevel, 100)}%`, backgroundColor: telemetry.energyLevel < 20 ? '#F87171' : '#34D399' }]} />
          </View>
        </View>

        {/* CARD 3: SINAL */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardLabel}>INTEGRIDADE DE SINAL</Text>
            <Ionicons name="radio-outline" size={16} color="#A855F7" />
          </View>
          <Text style={styles.cardValue}>{telemetry.signalQuality}%</Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${Math.min(telemetry.signalQuality, 100)}%`, backgroundColor: '#A855F7' }]} />
          </View>
        </View>

        {/* CARD 4: ESTABILIDADE ORBITAL */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardLabel}>ESTABILIDADE ORBITAL</Text>
            <Ionicons name="git-network-outline" size={16} color="#F59E0B" />
          </View>
          <Text style={styles.cardValue}>{telemetry.orbitalStability}%</Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${Math.min(telemetry.orbitalStability, 100)}%`, backgroundColor: '#F59E0B' }]} />
          </View>
        </View>
      </View>

      {/* FOOTER TERMINAL */}
      <View style={styles.terminalBox}>
        <View style={styles.terminalHeader}>
          <Text style={styles.terminalHeaderText}>CONSOLE DO OPERADOR</Text>
        </View>
        <Text style={styles.terminalLine}>&gt; Diagnóstico de hardware concluído...</Text>
        <Text style={styles.terminalLine}>&gt; Link de dados criptografado via TLS 1.3.</Text>
        <Text style={styles.terminalLineColor}>&gt; Pronto para recepção de comandos do AstroGuard.</Text>
      </View>

      {/* BOTÃO TÁTICO DE LOGOUT */}
      <TouchableOpacity 
        style={styles.logoutButton} 
        onPress={handleLogout}
        activeOpacity={0.8}
      >
        <Ionicons name="log-out-outline" size={18} color="#F87171" />
        <Text style={styles.logoutButtonText}>ENCERRAR SESSÃO</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070A12' },
  contentContainer: { padding: 24, paddingTop: 60, paddingBottom: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 },
  headerSubtitle: { color: '#475569', fontSize: 10, fontWeight: '700', letterSpacing: 1.5 },
  headerTitle: { color: '#F8FAFC', fontSize: 24, fontWeight: '900', letterSpacing: 0.5, marginTop: 2 },
  statusBadge: { backgroundColor: '#111726', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#1E293B', marginLeft: 'auto' },
  pulseDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#34D399', marginRight: 8 },
  statusText: { color: '#34D399', fontSize: 10, fontWeight: '800', letterSpacing: 0.5 },
  stableBanner: { backgroundColor: 'rgba(52, 211, 153, 0.06)', borderWidth: 1, borderColor: 'rgba(52, 211, 153, 0.2)', borderRadius: 14, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 28 },
  stableBannerText: { color: '#34D399', fontSize: 11, fontWeight: '600', flex: 1, lineHeight: 16 },
  alertBanner: { backgroundColor: 'rgba(248, 113, 113, 0.08)', borderWidth: 1, borderColor: 'rgba(248, 113, 113, 0.2)', borderRadius: 14, padding: 16, flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 28 },
  alertBannerTitle: { color: '#F87171', fontSize: 11, fontWeight: '800', letterSpacing: 0.5, marginBottom: 4 },
  alertBannerText: { color: '#FCA5A5', fontSize: 12, fontWeight: '500', lineHeight: 16 },
  sectionTitle: { color: '#475569', fontSize: 10, fontWeight: '700', letterSpacing: 1, marginBottom: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
  card: { backgroundColor: '#111726', width: (width - 62) / 2, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#1E293B', gap: 12 },
  cardAlertBorder: { borderColor: '#F87171' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardLabel: { color: '#475569', fontSize: 9, fontWeight: '700', letterSpacing: 0.5 },
  cardValue: { color: '#F8FAFC', fontSize: 26, fontWeight: '800' },
  progressBarBg: { height: 4, backgroundColor: '#1E293B', borderRadius: 2, overflow: 'hidden' },
  progressBarFill: { height: '100%', borderRadius: 2 },
  terminalBox: { backgroundColor: '#0B0F19', borderWidth: 1, borderColor: '#1E293B', borderRadius: 14, padding: 16, marginTop: 28, gap: 6 },
  terminalHeader: { borderBottomWidth: 1, borderBottomColor: '#1E293B', paddingBottom: 8, marginBottom: 4 },
  terminalHeaderText: { color: '#475569', fontSize: 8, fontWeight: '700', letterSpacing: 1 },
  terminalLine: { color: '#94A3B8', fontSize: 11, fontFamily: 'monospace' },
  terminalLineColor: { color: '#38BDF8', fontSize: 11, fontFamily: 'monospace', fontWeight: '600' },
  
  // NOVOS ESTILOS DO BOTÃO DE LOGOUT
  logoutButton: { 
    backgroundColor: '#111726', 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14, 
    borderRadius: 14, 
    borderWidth: 1, 
    borderColor: 'rgba(248, 113, 113, 0.2)', 
    marginTop: 20 
  },
  logoutButtonText: { 
    color: '#F87171', 
    fontSize: 11, 
    fontWeight: '800', 
    letterSpacing: 1 
  }
});