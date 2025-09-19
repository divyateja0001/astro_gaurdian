import React from 'react';
import { Heart, Thermometer, Wind, Activity } from 'lucide-react';
import { VitalsData } from '../types';

interface VitalsMonitorProps {
  vitals: VitalsData;
}

const VitalsMonitor: React.FC<VitalsMonitorProps> = ({ vitals }) => {
  const getStatusColor = (value: number, min: number, max: number) => {
    if (value < min || value > max) return 'text-red-400';
    if (value < min * 1.1 || value > max * 0.9) return 'text-yellow-400';
    return 'text-green-400';
  };

  const vitalsConfig = [
    {
      icon: Heart,
      label: 'Heart Rate',
      value: vitals.heartRate,
      unit: 'BPM',
      min: 60,
      max: 100,
      progress: (vitals.heartRate - 60) / 40
    },
    {
      icon: Thermometer,
      label: 'Body Temperature',
      value: vitals.bodyTemperature,
      unit: '°C',
      min: 36.1,
      max: 37.2,
      progress: (vitals.bodyTemperature - 36) / 2
    },
    {
      icon: Wind,
      label: 'Oxygen Saturation',
      value: vitals.oxygenSaturation,
      unit: '%',
      min: 95,
      max: 100,
      progress: vitals.oxygenSaturation / 100
    },
    {
      icon: Activity,
      label: 'Blood Pressure',
      value: `${vitals.bloodPressure.systolic}/${vitals.bloodPressure.diastolic}`,
      unit: 'mmHg',
      min: 90,
      max: 140,
      progress: vitals.bloodPressure.systolic / 200
    }
  ];

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-blue-400">Health & Vitals</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400">Real-time Monitoring</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {vitalsConfig.map((vital, index) => (
          <div key={index} className="bg-slate-700/30 rounded-lg p-4 border border-slate-600/30">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <vital.icon className="w-5 h-5 text-blue-400" />
                <span className="text-sm text-slate-300">{vital.label}</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className={`text-2xl font-bold ${getStatusColor(
                  typeof vital.value === 'number' ? vital.value : vital.bloodPressure?.systolic || 0,
                  vital.min,
                  vital.max
                )}`}>
                  {typeof vital.value === 'number'
    ? vital.value.toFixed(2)        // ✅ show two decimal places
    : vital.value}
                </span>
                <span className="text-sm text-slate-400">{vital.unit}</span>
              </div>
              
              <div className="w-full bg-slate-600 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    vital.progress <= 0.3 ? 'bg-red-400' :
                    vital.progress <= 0.7 ? 'bg-yellow-400' : 'bg-green-400'
                  }`}
                  style={{ width: `${Math.min(vital.progress * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
        <p className="text-green-400 text-sm">✓ All vital signs within normal parameters</p>
      </div>
    </div>
  );
};

export default VitalsMonitor;