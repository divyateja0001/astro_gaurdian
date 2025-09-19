import React from 'react';
import { AlertTriangle, Flame, Wind, Zap, Shield, Gauge } from 'lucide-react';
import { VitalsData, EnvironmentData } from '../types';

interface EmergencyDetectionProps {
  vitals: VitalsData;
  environmentData: EnvironmentData;
}

const EmergencyDetection: React.FC<EmergencyDetectionProps> = ({ vitals, environmentData }) => {
  const emergencyChecks = [
    {
      id: 'oxygen',
      icon: Wind,
      title: 'Oxygen System',
      status: environmentData.oxygenLevel < 19.5 ? 'critical' : 'normal',
      value: `${environmentData.oxygenLevel}%`,
      threshold: '< 19.5%',
      message: environmentData.oxygenLevel < 19.5 ? 'OXYGEN DEPLETION DETECTED' : 'Oxygen levels normal'
    },
    {
      id: 'pressure',
      icon: Gauge,
      title: 'Cabin Pressure',
      status: environmentData.pressure < 100 ? 'critical' : 'normal',
      value: `${environmentData.pressure} kPa`,
      threshold: '< 100 kPa',
      message: environmentData.pressure < 100 ? 'PRESSURE LOSS DETECTED' : 'Pressure stable'
    },
    {
      id: 'fire',
      icon: Flame,
      title: 'Fire Detection',
      status: environmentData.temperature > 35 ? 'critical' : 'normal',
      value: `${environmentData.temperature}°C`,
      threshold: '> 35°C',
      message: environmentData.temperature > 35 ? 'FIRE HAZARD DETECTED' : 'No fire detected'
    },
    {
      id: 'power',
      icon: Zap,
      title: 'Power Systems',
      status: Math.random() > 0.9 ? 'critical' : 'normal',
      value: '100%',
      threshold: '< 50%',
      message: 'Power systems nominal'
    }
  ];

  const criticalAlerts = emergencyChecks.filter(check => check.status === 'critical');

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-red-500/20">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-red-400">Emergency Detection</h3>
        <div className="flex items-center space-x-2">
          <Shield className="w-5 h-5 text-red-400" />
          <span className="text-sm text-red-400">Auto-Monitoring Active</span>
        </div>
      </div>

      {criticalAlerts.length > 0 && (
        <div className="mb-6 p-4 bg-red-500/20 border-2 border-red-500 rounded-lg">
          <div className="flex items-center space-x-3 mb-2">
            <AlertTriangle className="w-6 h-6 text-red-400 animate-pulse" />
            <h4 className="text-lg font-bold text-red-400">CRITICAL ALERTS</h4>
          </div>
          {criticalAlerts.map(alert => (
            <div key={alert.id} className="text-red-200 font-medium">
              ⚠ {alert.message}
            </div>
          ))}
        </div>
      )}

      <div className="space-y-4">
        {emergencyChecks.map((check, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg border-2 transition-all duration-200 ${
              check.status === 'critical'
                ? 'bg-red-500/10 border-red-500 animate-pulse'
                : 'bg-slate-700/30 border-slate-600/30'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <check.icon 
                  className={`w-6 h-6 ${
                    check.status === 'critical' ? 'text-red-400' : 'text-green-400'
                  }`} 
                />
                <div>
                  <h4 className="font-semibold text-white">{check.title}</h4>
                  <p className={`text-sm ${
                    check.status === 'critical' ? 'text-red-300' : 'text-slate-400'
                  }`}>
                    {check.message}
                  </p>
                </div>
              </div>
              
              <div className="text-right">
                <div className={`text-xl font-bold ${
                  check.status === 'critical' ? 'text-red-400' : 'text-green-400'
                }`}>
                  {check.value}
                </div>
                <div className="text-xs text-slate-400">
                  Alert: {check.threshold}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-slate-700/50 rounded-lg">
        <div className="text-center">
          <p className="text-slate-300 text-sm mb-2">Emergency Detection Status</p>
          <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full ${
            criticalAlerts.length > 0 
              ? 'bg-red-500/20 text-red-400' 
              : 'bg-green-500/20 text-green-400'
          }`}>
            <div className={`w-2 h-2 rounded-full ${
              criticalAlerts.length > 0 ? 'bg-red-400 animate-pulse' : 'bg-green-400'
            }`}></div>
            <span className="font-medium">
              {criticalAlerts.length > 0 
                ? `${criticalAlerts.length} CRITICAL ALERT${criticalAlerts.length > 1 ? 'S' : ''}` 
                : 'ALL SYSTEMS NOMINAL'
              }
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyDetection;