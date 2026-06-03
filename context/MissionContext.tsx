import React, { createContext, useContext, useState } from 'react';

const MissionContext = createContext<any>(null);

export function MissionProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<null | any>(null);
  const [thresholds, setThresholds] = useState({ maxTemp: 80, minEnergy: 20 });
  const [activeAlerts, setActiveAlerts] = useState<any[]>([]);

  const updateThresholds = async (newThresholds: { maxTemp: number; minEnergy: number }) => {
    setThresholds(newThresholds);
  };

  const logout = async () => {
    setUser(null);
  };

  return (
    <MissionContext.Provider value={{ 
      user, 
      setUser, 
      thresholds, 
      updateThresholds, 
      activeAlerts, 
      setActiveAlerts,
      logout,
      isLoadingSession: false 
    }}>
      {children}
    </MissionContext.Provider>
  );
}

export function useMission() {
  return useContext(MissionContext);
}