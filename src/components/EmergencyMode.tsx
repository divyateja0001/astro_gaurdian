import React from 'react';
import EmergencyDetection from './EmergencyDetection';
import EmergencyGuidance from './EmergencyGuidance';
import GroundControl from './GroundControl';
import { VitalsData, EnvironmentData } from '../types';

interface EmergencyModeProps {
  vitals: VitalsData;
  environmentData: EnvironmentData;
}

const EmergencyMode: React.FC<EmergencyModeProps> = ({ vitals, environmentData }) => {
  return (
    <div className="space-y-6">
      <div className="bg-red-500/10 border-2 border-red-500 rounded-lg p-4">
        <div className="flex items-center space-x-3">
          <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
          <h2 className="text-xl font-bold text-red-400">EMERGENCY PROTOCOL ACTIVE</h2>
        </div>
        <p className="text-red-200 mt-2">All safety systems are monitoring for critical anomalies</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EmergencyDetection vitals={vitals} environmentData={environmentData} />
        <GroundControl />
      </div>
      
      <EmergencyGuidance />
    </div>
  );
};

export default EmergencyMode;