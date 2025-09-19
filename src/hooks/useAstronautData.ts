import { useState, useEffect } from 'react';
import { VitalsData, EnvironmentData, Task } from '../types';

export const useAstronautData = () => {
  const [vitals, setVitals] = useState<VitalsData>({
    heartRate: 72,
    bodyTemperature: 36.8,
    oxygenSaturation: 98,
    bloodPressure: { systolic: 120, diastolic: 80 },
    stressLevel: 25
  });

  const [environmentData, setEnvironmentData] = useState<EnvironmentData>({
    pressure: 101.3,
    temperature: 22,
    oxygenLevel: 21.0,
    co2Level: 800,
    humidity: 45
  });

  const [tasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Daily Systems Check',
      description: 'Verify all spacecraft systems are operational',
      priority: 'high',
      status: 'in-progress',
      estimatedTime: '45 min',
      steps: [
        'Check life support systems',
        'Verify communication equipment',
        'Test emergency protocols',
        'Update mission log'
      ]
    },
    {
      id: '2',
      title: 'Experiment Data Collection',
      description: 'Collect samples for biological experiment',
      priority: 'medium',
      status: 'pending',
      estimatedTime: '30 min',
      steps: [
        'Prepare sample containers',
        'Collect biological samples',
        'Label and store samples',
        'Record observations'
      ]
    },
    {
      id: '3',
      title: 'EVA Preparation',
      description: 'Prepare for upcoming spacewalk',
      priority: 'high',
      status: 'pending',
      estimatedTime: '2 hours',
      steps: [
        'Inspect spacesuit systems',
        'Check EVA tools and equipment',
        'Review spacewalk procedures',
        'Coordinate with Ground Control'
      ]
    },
    {
      id: '4',
      title: 'Exercise Session',
      description: 'Mandatory daily exercise routine',
      priority: 'low',
      status: 'completed',
      estimatedTime: '90 min',
      steps: [
        'Cardiovascular exercise',
        'Resistance training',
        'Flexibility routine',
        'Record fitness metrics'
      ]
    }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time data updates
      setVitals(prev => ({
        ...prev,
        heartRate: 68 + Math.random() * 8,
        bodyTemperature: 36.6 + Math.random() * 0.4,
        oxygenSaturation: 97 + Math.random() * 2,
        stressLevel: Math.max(0, Math.min(100, prev.stressLevel + (Math.random() - 0.5) * 5))
      }));

      setEnvironmentData(prev => ({
        ...prev,
        temperature: 20 + Math.random() * 4,
        oxygenLevel: 20.8 + Math.random() * 0.4,
        co2Level: 700 + Math.random() * 200
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return { vitals, environmentData, tasks };
};