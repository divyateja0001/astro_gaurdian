import React from 'react';
import { Shield, AlertTriangle, Satellite } from 'lucide-react';

interface HeaderProps {
  currentMode: 'normal' | 'emergency';
  onModeChange: (mode: 'normal' | 'emergency') => void;
}

const Header: React.FC<HeaderProps> = ({ currentMode, onModeChange }) => {
  return (
    <header className="bg-slate-900/50 backdrop-blur-sm border-b border-blue-500/20 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg">
              <Satellite className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
                Astro Guardian
              </h1>
              <p className="text-sm text-slate-400">AI Astronaut Safety Assistant</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex bg-slate-800 rounded-lg p-1">
              <button
                onClick={() => onModeChange('normal')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  currentMode === 'normal'
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Shield className="w-4 h-4" />
                <span>Normal Mode</span>
              </button>
              <button
                onClick={() => onModeChange('emergency')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  currentMode === 'emergency'
                    ? 'bg-red-500 text-white shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <AlertTriangle className="w-4 h-4" />
                <span>Emergency Mode</span>
              </button>
            </div>

            <div className="flex items-center space-x-2 text-green-400">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm">System Online</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;