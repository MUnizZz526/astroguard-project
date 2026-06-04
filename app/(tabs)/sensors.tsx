import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, Alert, Dimensions } from 'react-native';
import { useMission } from '../../context/MissionContext';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function SensorsScreen() {
  const context = useMission();
  const thresholds = context?.thresholds;
  const updateThresholds = context?.updateThresholds;

  // Inputs controlados
  const [maxTemp, setMaxTemp] = useState(thresholds?.maxTemp?.toString() || '80');
  const [minEnergy, setMinEnergy] = useState(thresholds?.minEnergy?.toString() || '20');
  const [saving, setSaving] = useState(false);

  const handleSaveThresholds = async () => {
    const tempNum = parseFloat(maxTemp);
    const energyNum = parseFloat(minEnergy);

    // 1. Validação de Tipo (Garante que são números reais)
    if (isNaN(tempNum) || isNaN(energyNum)) {
      Alert.alert("Erro de Sintaxe", "Os parâmetros inseridos na console devem ser numéricos.");
      return;
    }

    // 2. Validação de Limites Térmicos (Evita valores exorbitantes)
    if (tempNum < -50 || tempNum > 150) {
      Alert.alert(
        "Parâmetro Exorbitante", 
        "A variação térmica do sistema deve ser configurada entre -50°C e 150°C por segurança."
      );
      return;
    }

    // 3. Validação de Limites de Energia (Estritamente porcentagem)
    if (energyNum < 0 || energyNum > 100) {
      Alert.alert(
        "Parâmetro Exorbitante", 
        "A reserva de célula de energia deve ser uma porcentagem válida entre 0% e 100%."
      );
      return;
    }

    try {
      setSaving(true);
      // Simula transmissão de dados via rádio satelital para a animação
      await new Promise(resolve => setTimeout(resolve, 1200));

      if (typeof updateThresholds === 'function') {
        await updateThresholds({ maxTemp: tempNum, minEnergy: energyNum });
        Alert.alert("Handshake Concluído", "Novos limiares injetados no núcleo do AstroGuard.");
      }
    } catch (error) {
      Alert.alert("Falha de Link", "Não foi possível sincronizar os dados com o hardware.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* HEADER INDUSTRIAL */}
      <View style={styles.header}>
        <Text style={styles.headerSubtitle}>DIAGNOSTICS & HARDWARE TUNING</Text>
        <Text style={styles.headerTitle}>SENSORES E CÉLULAS</Text>
      </View>

      {/* PAINEL DE MONITORAMENTO EM TEMPO REAL */}
      <View style={styles.monitorBox}>
        <View style={styles.monitorHeader}>
          <Ionicons name="pulse" size={14} color="#34D399" />
          <Text style={styles.monitorTitle}>STATUS DA PONTE DE DADOS</Text>
          <Text style={styles.monitorStatusText}>CONECTADO</Text>
        </View>
        
        <View style={styles.gaugeContainer}>
          <View style={styles.gaugeItem}>
            <Text style={styles.gaugeLabel}>TETO TÉRMICO</Text>
            <Text style={styles.gaugeValue}>{maxTemp}°C</Text>
            <View style={styles.miniBarBg}>
<<<<<<< HEAD
              <View style={[styles.miniBarFill, { width: `${Math.min(Math.max(parseFloat(maxTemp) || 0, 0), 100)}%`, backgroundColor: '#38BDF8' }]} />
=======
              <View style={[styles.miniBarFill, { width: ${Math.min(Math.max(parseFloat(maxTemp) || 0, 0), 100)}%, backgroundColor: '#38BDF8' }]} />
>>>>>>> ed288024644e827e899d492a39c4225fc47bdd99
            </View>
          </View>

          <View style={styles.verticalDivider} />

          <View style={styles.gaugeItem}>
            <Text style={styles.gaugeLabel}>CORTE CRÍTICO</Text>
            <Text style={styles.gaugeValue}>{minEnergy}%</Text>
            <View style={styles.miniBarBg}>
<<<<<<< HEAD
              <View style={[styles.miniBarFill, { width: `${Math.min(Math.max(parseFloat(minEnergy) || 0, 0), 100)}%`, backgroundColor: '#F59E0B' }]} />
=======
              <View style={[styles.miniBarFill, { width: ${Math.min(Math.max(parseFloat(minEnergy) || 0, 0), 100)}%, backgroundColor: '#F59E0B' }]} />
>>>>>>> ed288024644e827e899d492a39c4225fc47bdd99
            </View>
          </View>
        </View>
      </View>

      {/* FORMULÁRIO OPERACIONAL */}
      <Text style={styles.sectionTitle}>MODIFICAÇÃO DE DIRETRIZES VITAIS</Text>

      <View style={styles.form}>
        {/* ENTRADA 1: TEMPERATURA */}
        <View style={styles.inputGroup}>
          <View style={styles.labelRow}>
            <Text style={styles.inputLabel}>THRESHOLD: CALOR MÁXIMO DO MATRIZ</Text>
            <Text style={styles.unitBadge}>CELSIUS</Text>
          </View>
          <View style={styles.inputWrapper}>
            <View style={styles.iconContainer}>
              <Ionicons name="thermometer" size={16} color="#38BDF8" />
            </View>
            <TextInput 
              style={styles.textInput}
              value={maxTemp}
              onChangeText={setMaxTemp}
              keyboardType="numeric"
              placeholder="80"
              placeholderTextColor="#334155"
              editable={!saving}
            />
          </View>
        </View>

        {/* ENTRADA 2: ENERGIA */}
        <View style={styles.inputGroup}>
          <View style={styles.labelRow}>
            <Text style={styles.inputLabel}>THRESHOLD: LIMITE MÍNIMO DE BATERIA</Text>
            <Text style={styles.unitBadge}>PERCENT</Text>
          </View>
          <View style={styles.inputWrapper}>
            <View style={styles.iconContainer}>
              <Ionicons name="battery-dead" size={16} color="#F59E0B" />
            </View>
            <TextInput 
              style={styles.textInput}
              value={minEnergy}
              onChangeText={setMinEnergy}
              keyboardType="numeric"
              placeholder="20"
              placeholderTextColor="#334155"
              editable={!saving}
            />
          </View>
        </View>

        {/* BOTÃO TÁTICO DE DISPARO */}
        <TouchableOpacity 
          style={[styles.saveButton, saving ? styles.saveButtonDisabled : null]}
          onPress={handleSaveThresholds}
          disabled={saving}
        >
          {saving ? (
            <ActivityIndicator color="#070A12" size="small" />
          ) : (
            <>
              <Ionicons name="git-commit-outline" size={16} color="#070A12" style={{ marginRight: 8 }} />
              <Text style={styles.saveButtonText}>RECOMPILAR CONFIGURAÇÕES DE ENTRADA</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      {/* DETALHES DE HARDWARE ESTILIZADOS */}
      <View style={styles.hardwareSpecs}>
        <View style={styles.specBox}>
          <Text style={styles.specMeta}>FREQUÊNCIA</Text>
          <Text style={styles.specMain}>0.25 Hz</Text>
        </View>
        <View style={styles.specBox}>
          <Text style={styles.specMeta}>CRIPTOGRAFIA</Text>
          <Text style={styles.specMain}>AES-256</Text>
        </View>
        <View style={styles.specBox}>
          <Text style={styles.specMeta}>STORAGE</Text>
          <Text style={styles.specMain}>LOCAL</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070A12' },
  contentContainer: { padding: 24, paddingTop: 60, paddingBottom: 40 },
  header: { marginBottom: 28 },
  headerSubtitle: { color: '#475569', fontSize: 10, fontWeight: '700', letterSpacing: 1.5 },
  headerTitle: { color: '#F8FAFC', fontSize: 24, fontWeight: '900', letterSpacing: 0.5, marginTop: 2 },
  
  monitorBox: { backgroundColor: '#0B0F19', borderWidth: 1, borderColor: '#1E293B', borderRadius: 16, padding: 16, marginBottom: 32 },
  monitorHeader: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#1E293B', paddingBottom: 12, marginBottom: 16 },
  monitorTitle: { color: '#475569', fontSize: 9, fontWeight: '800', letterSpacing: 1, marginLeft: 8 },
  monitorStatusText: { color: '#34D399', fontSize: 9, fontWeight: '900', marginLeft: 'auto', fontFamily: 'monospace' },
  gaugeContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  gaugeItem: { flex: 1, alignItems: 'center' },
  verticalDivider: { width: 1, height: 40, backgroundColor: '#1E293B', marginHorizontal: 12 },
  gaugeLabel: { color: '#475569', fontSize: 8, fontWeight: '700', letterSpacing: 0.5, marginBottom: 4 },
  gaugeValue: { color: '#F8FAFC', fontSize: 22, fontWeight: '800', fontFamily: 'monospace' },
  miniBarBg: { width: '70%', height: 3, backgroundColor: '#1E293B', borderRadius: 1.5, marginTop: 8, overflow: 'hidden' },
  miniBarFill: { height: '100%', borderRadius: 1.5 },

  sectionTitle: { color: '#475569', fontSize: 10, fontWeight: '700', letterSpacing: 1, marginBottom: 16 },
  form: { gap: 24 },
  inputGroup: { gap: 8 },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  inputLabel: { color: '#475569', fontSize: 9, fontWeight: '700', letterSpacing: 0.5 },
  unitBadge: { color: '#38BDF8', fontSize: 8, fontWeight: '800', backgroundColor: 'rgba(56, 189, 248, 0.08)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, borderWidth: 0.5, borderColor: 'rgba(56, 189, 248, 0.2)' },
  
  inputWrapper: { backgroundColor: '#111726', flexDirection: 'row', alignItems: 'center', height: 54, borderRadius: 14, borderWidth: 1, borderColor: '#1E293B', overflow: 'hidden' },
  iconContainer: { height: '100%', width: 50, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0B0F19', borderRightWidth: 1, borderRightColor: '#1E293B' },
  textInput: { flex: 1, color: '#F8FAFC', fontSize: 15, fontWeight: '700', paddingHorizontal: 16, fontFamily: 'monospace' },
  
  saveButton: { backgroundColor: '#38BDF8', height: 52, borderRadius: 14, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 12 },
  saveButtonDisabled: { opacity: 0.6 },
  saveButtonText: { color: '#070A12', fontSize: 11, fontWeight: '800', letterSpacing: 0.5 },

  hardwareSpecs: { flexDirection: 'row', gap: 12, marginTop: 36, borderTopWidth: 1, borderTopColor: '#1E293B', paddingTop: 24 },
  specBox: { flex: 1, backgroundColor: '#111726', borderWidth: 1, borderColor: '#1E293B', borderRadius: 10, padding: 12, alignItems: 'center' },
  specMeta: { color: '#475569', fontSize: 8, fontWeight: '700', marginBottom: 4 },
  specMain: { color: '#94A3B8', fontSize: 12, fontWeight: '700', fontFamily: 'monospace' }
});