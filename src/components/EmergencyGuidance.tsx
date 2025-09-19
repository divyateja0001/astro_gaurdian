import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, ArrowRight, Clock } from 'lucide-react';

const EmergencyGuidance: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const emergencyProcedures = [
    {
      title: 'Assess Immediate Threats',
      duration: '30 seconds',
      steps: [
        'Check personal safety and immediate environment',
        'Identify the nature of the emergency',
        'Ensure communication systems are functional',
        'Alert crew members if present'
      ]
    },
    {
      title: 'Secure Life Support',
      duration: '2 minutes',
      steps: [
        'Verify oxygen supply and breathing apparatus',
        'Check cabin pressure and seal any breaches',
        'Activate emergency oxygen if needed',
        'Monitor vital signs continuously'
      ]
    },
    {
      title: 'Emergency Communication',
      duration: '1 minute',
      steps: [
        'Establish contact with Mission Control',
        'Report emergency status and location',
        'Request immediate assistance',
        'Maintain regular status updates'
      ]
    },
    {
      title: 'Implement Countermeasures',
      duration: '5 minutes',
      steps: [
        'Follow specific emergency protocols',
        'Use emergency equipment as needed',
        'Execute evacuation procedures if required',
        'Document all actions taken'
      ]
    }
  ];

  const handleStepComplete = (stepIndex: number) => {
    if (!completedSteps.includes(stepIndex)) {
      setCompletedSteps([...completedSteps, stepIndex]);
      if (stepIndex === currentStep && currentStep < emergencyProcedures.length - 1) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-red-500/20">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-red-400">Emergency Response Guidance</h3>
        <div className="flex items-center space-x-2">
          <Clock className="w-5 h-5 text-orange-400" />
          <span className="text-sm text-orange-400">Step-by-Step Protocol</span>
        </div>
      </div>

      <div className="space-y-4">
        {emergencyProcedures.map((procedure, index) => {
          const isActive = index === currentStep;
          const isCompleted = completedSteps.includes(index);
          const isUpcoming = index > currentStep;

          return (
            <div
              key={index}
              className={`rounded-lg border-2 transition-all duration-300 ${
                isActive ? 'bg-red-500/10 border-red-500' :
                isCompleted ? 'bg-green-500/10 border-green-500' :
                'bg-slate-700/30 border-slate-600/30'
              }`}
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    {isCompleted ? (
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    ) : isActive ? (
                      <AlertTriangle className="w-6 h-6 text-red-400 animate-pulse" />
                    ) : (
                      <div className="w-6 h-6 rounded-full border-2 border-slate-400 flex items-center justify-center">
                        <span className="text-slate-400 text-sm font-bold">{index + 1}</span>
                      </div>
                    )}
                    <div>
                      <h4 className={`font-semibold ${
                        isCompleted ? 'text-green-400' :
                        isActive ? 'text-red-400' : 'text-slate-300'
                      }`}>
                        {procedure.title}
                      </h4>
                      <p className="text-sm text-slate-400">
                        Estimated time: {procedure.duration}
                      </p>
                    </div>
                  </div>

                  {isActive && !isCompleted && (
                    <button
                      onClick={() => handleStepComplete(index)}
                      className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 flex items-center space-x-2"
                    >
                      <span>Complete Step</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {(isActive || isCompleted) && (
                  <div className="space-y-2">
                    {procedure.steps.map((step, stepIndex) => (
                      <div key={stepIndex} className="flex items-start space-x-3">
                        <div className={`w-4 h-4 rounded-full mt-1 flex-shrink-0 ${
                          isCompleted ? 'bg-green-400' : 'bg-red-400/50 border border-red-400'
                        }`}></div>
                        <span className={`text-sm ${
                          isCompleted ? 'text-green-200' : 'text-red-200'
                        }`}>
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-orange-500/10 border border-orange-500/20 rounded-lg">
        <div className="flex items-center space-x-2">
          <AlertTriangle className="w-4 h-4 text-orange-400" />
          <span className="text-orange-400 text-sm font-medium">
            Progress: {completedSteps.length}/{emergencyProcedures.length} procedures completed
          </span>
        </div>
      </div>
    </div>
  );
};

export default EmergencyGuidance;