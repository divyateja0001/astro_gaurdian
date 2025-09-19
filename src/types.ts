export interface VitalsData {
  heartRate: number;
  bodyTemperature: number;
  oxygenSaturation: number;
  bloodPressure: {
    systolic: number;
    diastolic: number;
  };
  stressLevel: number;
}

export interface EnvironmentData {
  pressure: number;
  temperature: number;
  oxygenLevel: number;
  co2Level: number;
  humidity: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in-progress' | 'completed';
  estimatedTime: string;
  steps?: string[];
}

export interface EmergencyAlert {
  id: string;
  type: 'oxygen-leak' | 'fire' | 'pressure-loss' | 'radiation' | 'power-failure';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  timestamp: Date;
  resolved: boolean;
}