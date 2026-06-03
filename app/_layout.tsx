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

  useEffect(() => {
    if (checking || isLoadingSession) return;

    const inTabsGroup = segments[0] === '(tabs)';

    if (!isLogged && inTabsGroup) {
      router.replace('/login');
    } 
  
    else if (isLogged && segments[0] === 'login') {
      router.replace('/(tabs)');
    }
  }, [isLogged, checking, isLoadingSession, segments]);

  if (isLoadingSession || checking) {
    return (
      <View style={{ flex: 1, backgroundColor: '#070A12', justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#38BDF8" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="(tabs)" />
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