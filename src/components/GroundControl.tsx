import React, { useState, useEffect } from 'react';
import { Radio, Send, Satellite, Signal } from 'lucide-react';

const GroundControl: React.FC = () => {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Ground Control', message: 'Astro Guardian emergency protocol activated. Please respond with status.', time: '12:34:15', type: 'received' },
    { id: 2, sender: 'Astronaut', message: 'Emergency mode active. All systems being monitored.', time: '12:34:45', type: 'sent' }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [signalStrength, setSignalStrength] = useState(85);

  useEffect(() => {
    const interval = setInterval(() => {
      setSignalStrength(prev => 75 + Math.random() * 20);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const newMsg = {
        id: messages.length + 1,
        sender: 'Astronaut',
        message: newMessage.trim(),
        time: new Date().toLocaleTimeString(),
        type: 'sent' as const
      };
      setMessages([...messages, newMsg]);
      setNewMessage('');

      // Simulate Ground Control response
      setTimeout(() => {
        const response = {
          id: messages.length + 2,
          sender: 'Ground Control',
          message: 'Message received. Continuing to monitor your status. Stay safe.',
          time: new Date().toLocaleTimeString(),
          type: 'received' as const
        };
        setMessages(prev => [...prev, response]);
      }, 2000);
    }
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-red-500/20">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-red-400">Ground Control</h3>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Signal className="w-4 h-4 text-green-400" />
            <span className="text-sm text-green-400">{Math.round(signalStrength)}%</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm text-green-400">Connected</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-slate-700/30 rounded-lg p-4 h-64 overflow-y-auto">
          <div className="space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.type === 'sent' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.type === 'sent'
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-600 text-slate-100'
                  }`}
                >
                  <div className="text-sm font-medium mb-1">{msg.sender}</div>
                  <div className="text-sm">{msg.message}</div>
                  <div className="text-xs opacity-75 mt-1">{msg.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex space-x-3">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type emergency message..."
            className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={handleSendMessage}
            className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition-all duration-200"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <button className="bg-red-500/20 border border-red-500/40 text-red-400 py-2 px-3 rounded text-sm font-medium hover:bg-red-500/30 transition-all duration-200">
            Send SOS
          </button>
          <button className="bg-orange-500/20 border border-orange-500/40 text-orange-400 py-2 px-3 rounded text-sm font-medium hover:bg-orange-500/30 transition-all duration-200">
            Medical Alert
          </button>
          <button className="bg-blue-500/20 border border-blue-500/40 text-blue-400 py-2 px-3 rounded text-sm font-medium hover:bg-blue-500/30 transition-all duration-200">
            Status Update
          </button>
        </div>
      </div>

      <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
        <div className="flex items-center space-x-2">
          <Satellite className="w-4 h-4 text-green-400" />
          <span className="text-green-400 text-sm">
            Ground Control is actively monitoring your status
          </span>
        </div>
      </div>
    </div>
  );
};

export default GroundControl;