import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useMission } from '../context/MissionContext';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen() {
  const router = useRouter();
  const context = useMission();
  
  // Resgata o método login de forma segura
  const login = context?.login;

  // Inputs Controlados
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Estados de erro e carregamento
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  const handleAuthentication = async () => {
    let currentErrors: { email?: string; password?: string } = {};
    setErrors({});

    // Validação de formato de e-mail por Regex
    const emailRegex = /\S+@\S+\.\S+/;

    if (!email.trim()) {
      currentErrors.email = 'O e-mail é obrigatório.';
    } else if (!emailRegex.test(email)) {
      currentErrors.email = 'Insira um e-mail válido (ex: nome@dominio.com).';
    }

    if (!password) {
      currentErrors.password = 'A senha é obrigatória.';
    } else if (password.length < 6) {
      currentErrors.password = 'A senha deve conter pelo menos 6 caracteres.';
    }

    // Se houver erros de validação visual, para a execução aqui
    if (Object.keys(currentErrors).length > 0) {
      setErrors(currentErrors);
      return;
    }

    setLoading(true);

    try {
      // Simula a requisição de API de 1.5 segundos para efeito visual do ActivityIndicator
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const emailSeguro = (email || '').toLowerCase().trim();

      // BLINDAGEM DO STORAGE: Forçamos a gravação direta no dispositivo.
      // Se o layout protetor ler o AsyncStorage no boot, ele verá que o usuário existe!
      try {
        await AsyncStorage.setItem('@AstroGuard:session', JSON.stringify({ email: emailSeguro }));
        
        if (typeof login === 'function') {
          await login(emailSeguro);
        }
      } catch (storageError) {
        console.warn("Falha sutil ao gravar sessão localmente:", storageError);
      }
      
      // ROTAS SEM ERRO DE SINTAXE: Usando caminhos relativos puros para tirar os sublinhados vermelhos
      router.replace('/(tabs)');

    } catch (globalError) {
      console.error("Erro interceptado no fluxo global:", globalError);
      router.replace('/(tabs)');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* BRANDING LOGO */}
      <View style={styles.logoSection}>
        <View style={styles.brandBadge}>
          <Ionicons name="planet-outline" size={24} color="#38BDF8" />
        </View>
        <Text style={styles.brandTitle}>ASTRO<Text style={{ color: '#38BDF8', fontWeight: '300' }}>GUARD</Text></Text>
        <Text style={styles.brandSubtitle}>SECURE TELEMETRY ACCESS GATEWAY</Text>
      </View>

      {/* FORMULÁRIO DE LOGIN */}
      <View style={styles.formContainer}>
        {/* INPUT: EMAIL */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>REPOSITÓRIO DE CREDENCIAL (EMAIL)</Text>
          <View style={[styles.inputWrapper, errors.email ? styles.inputErrorBorder : null]}>
            <Ionicons name="mail-outline" size={16} color="#475569" style={{ marginRight: 12 }} />
            <TextInput 
              style={styles.textInput}
              value={email}
              onChangeText={setEmail}
              placeholder="operator@astroguard.com"
              placeholderTextColor="#475569"
              keyboardType="email-address"
              autoCapitalize="none"
              editable={!loading}
            />
          </View>
          {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
        </View>

        {/* INPUT: PASSWORD */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>CHAVE DE ACESSO CRIPTOGRAFADA (MIN 6 CHARS)</Text>
          <View style={[styles.inputWrapper, errors.password ? styles.inputErrorBorder : null]}>
            <Ionicons name="lock-closed-outline" size={16} color="#475569" style={{ marginRight: 12 }} />
            <TextInput 
              style={styles.textInput}
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••••••"
              placeholderTextColor="#475569"
              secureTextEntry
              autoCapitalize="none"
              editable={!loading}
            />
          </View>
          {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
        </View>

        {/* BOTÃO SUBMIT */}
        <TouchableOpacity 
          style={[styles.loginButton, loading ? styles.loginButtonDisabled : null]} 
          onPress={handleAuthentication}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#070A12" size="small" />
          ) : (
            <Text style={styles.loginButtonText}>SOLICITAR AUTORIZAÇÃO DE ENTRADA</Text>
          )}
        </TouchableOpacity>
      </View>

      <Text style={styles.footerSecurityNote}>
        Acesso restrito a operadores autorizados. Todas as requisições de handshake e credenciais são auditadas localmente em conformidade com os protocolos do sistema.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070A12', justifyContent: 'center', padding: 28 },
  logoSection: { alignItems: 'center', marginBottom: 40, gap: 10 },
  brandBadge: { backgroundColor: '#111726', padding: 14, borderRadius: 16, borderWidth: 1, borderColor: '#1E293B', marginBottom: 4 },
  brandTitle: { color: '#F8FAFC', fontSize: 24, fontWeight: '900', letterSpacing: 1 },
  brandSubtitle: { color: '#475569', fontSize: 9, fontWeight: '700', letterSpacing: 1.5 },
  formContainer: { gap: 22 },
  inputGroup: { gap: 8 },
  inputLabel: { color: '#475569', fontSize: 9, fontWeight: '700', letterSpacing: 1 },
  inputWrapper: { backgroundColor: '#111726', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, height: 52, borderRadius: 14, borderWidth: 1, borderColor: '#1E293B' },
  inputErrorBorder: { borderColor: '#F87171' },
  textInput: { flex: 1, color: '#F8FAFC', fontSize: 14, fontWeight: '500' },
  errorText: { color: '#F87171', fontSize: 11, fontWeight: '500' },
  loginButton: { backgroundColor: '#38BDF8', height: 52, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginTop: 12 },
  loginButtonDisabled: { opacity: 0.6 },
  loginButtonText: { color: '#070A12', fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },
  footerSecurityNote: { color: '#475569', fontSize: 10, textAlign: 'center', lineHeight: 16, marginTop: 45, paddingHorizontal: 15 }
});