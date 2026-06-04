import React, { useEffect, useState } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { MissionProvider, useMission } from '../context/MissionContext';
import { View, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

function RootLayoutProtected() {
  const context = useMission();
  const user = context?.user;
  const isLoadingSession = context?.isLoadingSession;
  
  const segments = useSegments();
  const router = useRouter();

  const [isLogged, setIsLogged] = useState(false);
  const [checking, setChecking] = useState(true);

  // Monitora a sessão local (AsyncStorage) e o estado global (Contexto)
  useEffect(() => {
    async function checkSession() {
      try {
        const storedSession = await AsyncStorage.getItem('@AstroGuard:session');
        
        if (storedSession || user) {
          setIsLogged(true);
        } else {
          setIsLogged(false); 
        }
      } catch (e) {
        setIsLogged(false);
      } finally {
        setChecking(false);
      }
    }
    checkSession();
  }, [user, segments]);

  // Sistema tático de redirecionamento de rotas
  useEffect(() => {
    if (checking || isLoadingSession) return;

    const currentSegment = segments?.[0];
    const inTabsGroup = currentSegment === '(tabs)';
    
    // Converte para string comum para evitar que o TypeScript reclame de rotas inválidas
    const isProtectedArea = inTabsGroup || !currentSegment || String(currentSegment).trim() === '';

    // 1. Se não estiver logado e tentar acessar a área protegida, barra e joga pro login
    if (!isLogged && isProtectedArea) {
      router.replace('/login');
    } 
    // 2. Se já estiver logado e tentar voltar para a tela de login, joga para dentro do app
    else if (isLogged && currentSegment === 'login') {
      router.replace('/(tabs)');
    }
  }, [isLogged, checking, isLoadingSession, segments]);

  // Tela de carregamento estilizada do AstroGuard
  if (isLoadingSession || checking) {
    return (
      <View style={{ flex: 1, backgroundColor: '#070A12', justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#38BDF8" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen 
        name="login" 
        options={{ animation: 'fade' }} 
      />
      <Stack.Screen 
        name="(tabs)" 
        options={{ 
          headerShown: false,
          animation: 'fade' 
        }} 
      />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <MissionProvider>
      <RootLayoutProtected />
    </MissionProvider>
  );
}