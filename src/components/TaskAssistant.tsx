import React, { useState } from 'react';
import { CheckCircle, Clock, AlertCircle, Play } from 'lucide-react';
import { Task } from '../types';

interface TaskAssistantProps {
  tasks: Task[];
}

const TaskAssistant: React.FC<TaskAssistantProps> = ({ tasks }) => {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-400 bg-red-500/10';
      case 'medium': return 'text-yellow-400 bg-yellow-500/10';
      case 'low': return 'text-green-400 bg-green-500/10';
      default: return 'text-blue-400 bg-blue-500/10';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'in-progress': return <Play className="w-5 h-5 text-blue-400" />;
      default: return <Clock className="w-5 h-5 text-slate-400" />;
    }
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-blue-400">Mission Tasks</h3>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-slate-300">
            {tasks.filter(t => t.status === 'completed').length}/{tasks.length} Complete
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {tasks.map((task, index) => (
          <div
            key={index}
            className="bg-slate-700/30 rounded-lg p-4 border border-slate-600/30 hover:border-blue-500/30 transition-all duration-200 cursor-pointer"
            onClick={() => setSelectedTask(selectedTask?.id === task.id ? null : task)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {getStatusIcon(task.status)}
                <div>
                  <h4 className="font-medium text-white">{task.title}</h4>
                  <p className="text-sm text-slate-400">{task.description}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(task.priority)}`}>
                  {task.priority.toUpperCase()}
                </span>
                <span className="text-xs text-slate-400">{task.estimatedTime}</span>
              </div>
            </div>

            {selectedTask?.id === task.id && (
              <div className="mt-4 pt-4 border-t border-slate-600/30">
                <div className="space-y-3">
                  <h5 className="font-medium text-blue-400">Procedure Steps:</h5>
                  <div className="space-y-2">
                    {task.steps?.map((step, stepIndex) => (
                      <div key={stepIndex} className="flex items-start space-x-2">
                        <div className="w-6 h-6 bg-blue-500/20 rounded-full flex items-center justify-center text-xs font-medium text-blue-400 mt-0.5">
                          {stepIndex + 1}
                        </div>
                        <span className="text-sm text-slate-300">{step}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex space-x-3 pt-3">
                    <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200">
                      Start Task
                    </button>
                    <button className="px-4 py-2 text-blue-400 hover:text-blue-300 transition-colors duration-200">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
        <div className="flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 text-blue-400" />
          <span className="text-blue-400 text-sm">Next priority task: Daily Systems Check</span>
        </div>
      </div>
    </div>
  );
};

export default TaskAssistant;