import React, { useState, useEffect } from 'react';
import { Shield, AlertTriangle, Heart, Thermometer, Wind, Activity, CheckCircle, Clock, Radio, Zap } from 'lucide-react';
import NormalMode from './components/NormalMode';
import EmergencyMode from './components/EmergencyMode';
import Header from './components/Header';
import { useAstronautData } from './hooks/useAstronautData';
import { EmergencyProvider } from './context/EmergencyContext';

function App() {
  const [currentMode, setCurrentMode] = useState<'normal' | 'emergency'>('normal');
  const { vitals, environmentData, tasks } = useAstronautData();

  return (
    <EmergencyProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGRlZnM+CjxwYXR0ZXJuIGlkPSJncmlkIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPgo8cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDU5LCAxMzAsIDI0NiwgMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPgo8L3BhdHRlcm4+CjwvZGVmcz4KPHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIgLz4KPHN2Zz4=')] opacity-30"></div>
        
        <div className="relative z-10">
          <Header currentMode={currentMode} onModeChange={setCurrentMode} />
          
          <main className="container mx-auto px-4 py-6">
            {currentMode === 'normal' ? (
              <NormalMode vitals={vitals} environmentData={environmentData} tasks={tasks} />
            ) : (
              <EmergencyMode vitals={vitals} environmentData={environmentData} />
            )}
          </main>
        </div>
      </div>
    </EmergencyProvider>
  );
}

export default App;