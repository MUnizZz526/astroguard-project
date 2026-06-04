import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface MissionData {
  temperature: number;
  energyLevel: number;
  signalQuality: number;
  orbitalStability: number;
}

interface Thresholds {
  maxTemp: number;
  minEnergy: number;
}

interface UserSession {
  email: string;
}

interface MissionContextType {
  data: MissionData;
  thresholds: Thresholds;
  activeAlerts: string[];
  user: UserSession | null;
  isLoadingSession: boolean;
  updateThresholds: (newThresholds: Thresholds) => Promise<void>;
  login: (email: string) => Promise<void>;
  logout: () => Promise<void>;
}

const MissionContext = createContext<MissionContextType | undefined>(undefined);

const THRESHOLDS_KEY = '@AstroGuard:thresholds';
const SESSION_KEY = '@AstroGuard:session';

export function MissionProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<MissionData>({
    temperature: 45,
    energyLevel: 85,
    signalQuality: 92,
    orbitalStability: 98,
  });

  const [thresholds, setThresholds] = useState<Thresholds>({ maxTemp: 80, minEnergy: 20 });
  const [activeAlerts, setActiveAlerts] = useState<string[]>([]);
  const [user, setUser] = useState<UserSession | null>(null);
  const [isLoadingSession, setIsLoadingSession] = useState(true);

  // Carrega os dados salvos no AsyncStorage ao iniciar o app
  useEffect(() => {
    async function bootstrapAsyncData() {
      try {
        const storedThresholds = await AsyncStorage.getItem(THRESHOLDS_KEY);
        if (storedThresholds) setThresholds(JSON.parse(storedThresholds));

        const storedSession = await AsyncStorage.getItem(SESSION_KEY);
        if (storedSession) setUser(JSON.parse(storedSession));
      } catch (error) {
        console.error("Erro ao carregar AsyncStorage:", error);
      } finally {
        setIsLoadingSession(false);
      }
    }
    bootstrapAsyncData();
  }, []);

  // Simulação de Telemetria
  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => ({
        temperature: Math.floor(Math.random() * (95 - 35 + 1)) + 35,
        energyLevel: Math.max(10, Math.min(100, prev.energyLevel + (Math.random() > 0.6 ? 2 : -2))),
        signalQuality: Math.floor(Math.random() * (100 - 85 + 1)) + 85,
        orbitalStability: Math.floor(Math.random() * (100 - 90 + 1)) + 90,
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const alerts: string[] = [];
<<<<<<< HEAD
    if (data.temperature > thresholds.maxTemp) alerts.push(`Variação térmica excedeu ${thresholds.maxTemp}°C.`);
    if (data.energyLevel < thresholds.minEnergy) alerts.push(`Bateria abaixo de ${thresholds.minEnergy}%.`);
=======
    if (data.temperature > thresholds.maxTemp) alerts.push(Variação térmica excedeu ${thresholds.maxTemp}°C.);
    if (data.energyLevel < thresholds.minEnergy) alerts.push(Bateria abaixo de ${thresholds.minEnergy}%.);
>>>>>>> ed288024644e827e899d492a39c4225fc47bdd99
    setActiveAlerts(alerts);
  }, [data, thresholds]);

  const updateThresholds = async (newThresholds: Thresholds) => {
    setThresholds(newThresholds);
    await AsyncStorage.setItem(THRESHOLDS_KEY, JSON.stringify(newThresholds));
  };

  // Login Real: Salva a sessão no AsyncStorage
  const login = async (email: string) => {
    const sessionData = { email };
    setUser(sessionData);
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
  };

  // Logout Real: Remove a sessão do AsyncStorage
  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem(SESSION_KEY);
  };

  return (
    <MissionContext.Provider value={{ data, thresholds, activeAlerts, user, isLoadingSession, updateThresholds, login, logout }}>
      {children}
    </MissionContext.Provider>
  );
}

export function useMission() {
  return useContext(MissionContext);
}