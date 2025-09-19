import React from 'react';
import { Brain, Zap, Smile } from 'lucide-react';

interface StressMonitorProps {
  stressLevel: number;
}

const StressMonitor: React.FC<StressMonitorProps> = ({ stressLevel }) => {
  const getStressLevel = () => {
    if (stressLevel <= 30) return { level: 'Low', color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' };
    if (stressLevel <= 60) return { level: 'Moderate', color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20' };
    return { level: 'High', color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' };
  };

  const stress = getStressLevel();

  const recommendations = [
    '🧘 Take 5 minutes for deep breathing exercises',
    '🎵 Listen to calming space ambient sounds',
    '👀 Practice the 20-20-20 rule for eye rest',
    '💭 Review mission success milestones',
    '🌌 Take a moment to appreciate Earth view'
  ];

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-blue-400">Stress & Mental Health</h3>
        <Brain className="w-6 h-6 text-purple-400" />
      </div>

      <div className="space-y-6">
        <div className="text-center">
          <div className="relative w-32 h-32 mx-auto">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
              <path
                d="m18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"
                fill="none"
                stroke="rgb(51 65 85)"
                strokeWidth="2"
              />
              <path
                d="m18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"
                fill="none"
                stroke={stress.level === 'Low' ? 'rgb(34 197 94)' : stress.level === 'Moderate' ? 'rgb(234 179 8)' : 'rgb(239 68 68)'}
                strokeWidth="2"
                strokeDasharray={`${stressLevel}, 100`}
                className="transition-all duration-1000 ease-in-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-2xl font-bold ${stress.color}`}>{stressLevel.toFixed(2)}%</span>
              <span className={`text-sm ${stress.color}`}>{stress.level}</span>
            </div>
          </div>
        </div>

        <div className={`p-4 rounded-lg border ${stress.bg}`}>
          <div className="flex items-center space-x-2 mb-2">
            <Smile className="w-5 h-5 text-blue-400" />
            <span className="font-medium text-blue-400">Wellness Recommendations</span>
          </div>
          <div className="space-y-2">
            {recommendations.slice(0, 3).map((recommendation, index) => (
              <div key={index} className="flex items-center space-x-2 text-sm">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                <span className="text-slate-300">{recommendation}</span>
              </div>
            ))}
          </div>
        </div>

        <button className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105">
          <div className="flex items-center justify-center space-x-2">
            <Zap className="w-4 h-4" />
            <span>Start Guided Relaxation</span>
          </div>
        </button>
      </div>
    </div>
  );
};

export default StressMonitor;