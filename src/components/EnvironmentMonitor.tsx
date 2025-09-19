import React from 'react';
import { Wind, Thermometer, Gauge, Zap } from 'lucide-react';
import { EnvironmentData } from '../types';

interface EnvironmentMonitorProps {
  data: EnvironmentData;
}

const EnvironmentMonitor: React.FC<EnvironmentMonitorProps> = ({ data }) => {
  const environmentMetrics = [
    {
      icon: Wind,
      label: 'Cabin Pressure',
      value: data.pressure,
      unit: 'kPa',
      min: 101.3,
      max: 101.3,
      status: data.pressure >= 100 ? 'normal' : 'critical'
    },
    {
      icon: Thermometer,
      label: 'Temperature',
      value: data.temperature,
      unit: '°C',
      min: 18,
      max: 24,
      status: data.temperature >= 18 && data.temperature <= 24 ? 'normal' : 'warning'
    },
    {
      icon: Wind,
      label: 'Oxygen Level',
      value: data.oxygenLevel,
      unit: '%',
      min: 19.5,
      max: 23,
      status: data.oxygenLevel >= 19.5 ? 'normal' : 'critical'
    },
    {
      icon: Zap,
      label: 'CO₂ Level',
      value: data.co2Level,
      unit: 'ppm',
      min: 0,
      max: 1000,
      status: data.co2Level <= 1000 ? 'normal' : 'warning'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'text-green-400 bg-green-500/10';
      case 'warning': return 'text-yellow-400 bg-yellow-500/10';
      case 'critical': return 'text-red-400 bg-red-500/10';
      default: return 'text-slate-400 bg-slate-500/10';
    }
  };

  const getProgressColor = (status: string) => {
    switch (status) {
      case 'normal': return 'bg-green-400';
      case 'warning': return 'bg-yellow-400';
      case 'critical': return 'bg-red-400';
      default: return 'bg-slate-400';
    }
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-blue-400">Environment Monitor</h3>
        <div className="flex items-center space-x-2">
          <Gauge className="w-5 h-5 text-teal-400" />
          <span className="text-sm text-teal-400">Spacecraft Conditions</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {environmentMetrics.map((metric, index) => (
          <div key={index} className="bg-slate-700/30 rounded-lg p-4 border border-slate-600/30">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <metric.icon className="w-5 h-5 text-teal-400" />
                <span className="text-sm text-slate-300">{metric.label}</span>
              </div>
              <div className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(metric.status)}`}>
                {metric.status.toUpperCase()}
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-white">{typeof metric.value === 'number'
    ? metric.value.toFixed(2)        // ✅ show two decimal places
    : metric.value}</span>
                <span className="text-sm text-slate-400">{metric.unit}</span>
              </div>
              
              <div className="w-full bg-slate-600 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(metric.status)}`}
                  style={{ 
                    width: `${Math.min(
                      ((metric.value - (metric.min || 0)) / ((metric.max || 100) - (metric.min || 0))) * 100, 
                      100
                    )}%` 
                  }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
          <p className="text-green-400 text-sm">✓ Life Support Systems Optimal</p>
        </div>
        <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
          <p className="text-blue-400 text-sm">🛰 Environmental Controls Active</p>
        </div>
      </div>
    </div>
  );
};

export default EnvironmentMonitor;