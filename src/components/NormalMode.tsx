import React from 'react';
import VitalsMonitor from './VitalsMonitor';
import StressMonitor from './StressMonitor';
import TaskAssistant from './TaskAssistant';
import EnvironmentMonitor from './EnvironmentMonitor';
import { VitalsData, EnvironmentData, Task } from '../types';

interface NormalModeProps {
  vitals: VitalsData;
  environmentData: EnvironmentData;
  tasks: Task[];
}

const NormalMode: React.FC<NormalModeProps> = ({ vitals, environmentData, tasks }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <VitalsMonitor vitals={vitals} />
        <EnvironmentMonitor data={environmentData} />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StressMonitor stressLevel={vitals.stressLevel} />
        <TaskAssistant tasks={tasks} />
      </div>
    </div>
  );
};

export default NormalMode;