import React, { useState, useEffect } from 'react';
import { Task } from '../types';
import ChatInterface from './ChatInterface';

interface DashboardProps {
  tasks: Task[];
}

const Dashboard: React.FC<DashboardProps> = ({ tasks }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const pendingTasks = tasks.filter((t) => !t.completed).length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const highPriorityCount = tasks.filter((t) => !t.completed && t.priority === 'High').length;

  return (
    <div className="h-full flex flex-col gap-6 p-6 md:p-8 overflow-hidden">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
            Dashboard
          </h1>
          <p className="text-slate-400 mt-1">Welcome back, Student.</p>
        </div>
        <div className="text-right hidden md:block">
            <div className="text-3xl font-light text-slate-200">
                {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
            <div className="text-sm text-indigo-400 font-medium uppercase tracking-wider">
                {currentTime.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
            </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
        
        {/* Left Column: Stats & Quick Info */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-slate-800/50 backdrop-blur border border-slate-700 p-5 rounded-2xl shadow-lg hover:border-slate-600 transition-colors">
              <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wide">Pending Tasks</h3>
              <div className="mt-2 flex items-end justify-between">
                <span className="text-4xl font-bold text-white">{pendingTasks}</span>
                <span className="text-xs text-slate-500 mb-1">Items left</span>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur border border-slate-700 p-5 rounded-2xl shadow-lg hover:border-slate-600 transition-colors">
              <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wide">Completed</h3>
              <div className="mt-2 flex items-end justify-between">
                <span className="text-4xl font-bold text-emerald-400">{completedTasks}</span>
                <span className="text-xs text-slate-500 mb-1">Good job!</span>
              </div>
            </div>

             <div className="bg-slate-800/50 backdrop-blur border border-slate-700 p-5 rounded-2xl shadow-lg hover:border-slate-600 transition-colors">
              <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wide">High Priority</h3>
              <div className="mt-2 flex items-end justify-between">
                <span className="text-4xl font-bold text-rose-400">{highPriorityCount}</span>
                <span className="text-xs text-slate-500 mb-1">Focus here</span>
              </div>
            </div>
          </div>

            {/* Today's Quote or Tip */}
            <div className="flex-1 bg-gradient-to-br from-indigo-900/40 to-slate-900/40 border border-indigo-500/20 p-6 rounded-2xl flex items-center justify-center text-center">
                <div>
                    <p className="text-indigo-300 italic font-light text-lg">"The secret of getting ahead is getting started."</p>
                    <p className="text-indigo-500/60 text-xs mt-2">— Mark Twain</p>
                </div>
            </div>
        </div>

        {/* Right Column: AI Chat */}
        <div className="lg:col-span-2 min-h-[500px] lg:min-h-0">
          <ChatInterface tasks={tasks} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;