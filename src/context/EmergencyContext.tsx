import React, { createContext, useContext, useState, useEffect } from 'react';

interface EmergencyContextType {
  emergencyActive: boolean;
  emergencyType: string | null;
  activateEmergency: (type: string) => void;
  deactivateEmergency: () => void;
}

const EmergencyContext = createContext<EmergencyContextType | undefined>(undefined);

export const EmergencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [emergencyActive, setEmergencyActive] = useState(false);
  const [emergencyType, setEmergencyType] = useState<string | null>(null);

  const activateEmergency = (type: string) => {
    setEmergencyActive(true);
    setEmergencyType(type);
  };

  const deactivateEmergency = () => {
    setEmergencyActive(false);
    setEmergencyType(null);
  };

  useEffect(() => {
    // Simulate emergency detection
    const checkEmergencies = () => {
      const emergencyChance = Math.random();
      if (emergencyChance < 0.01) { // 1% chance per check
        const emergencyTypes = ['oxygen-leak', 'pressure-loss', 'fire', 'power-failure'];
        const randomType = emergencyTypes[Math.floor(Math.random() * emergencyTypes.length)];
        activateEmergency(randomType);
      }
    };

    const interval = setInterval(checkEmergencies, 10000); // Check every 10 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <EmergencyContext.Provider value={{
      emergencyActive,
      emergencyType,
      activateEmergency,
      deactivateEmergency
    }}>
      {children}
    </EmergencyContext.Provider>
  );
};

export const useEmergency = () => {
  const context = useContext(EmergencyContext);
  if (context === undefined) {
    throw new Error('useEmergency must be used within an EmergencyProvider');
  }
  return context;
};