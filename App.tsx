import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TaskManager from './components/TaskManager';
import { Task, ViewState, Priority, Category } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewState>('dashboard');
  
  // Initial Mock Data
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Calculus Problem Set',
      description: 'Complete problems 1-15 in Chapter 4. Focus on derivatives.',
      dueDate: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().split('T')[0],
      priority: Priority.HIGH,
      category: Category.MATH,
      completed: false,
      notes: 'Remember the chain rule!',
      subtasks: [{ id: 's1', text: 'Read Chapter 4 intro', completed: true }, { id: 's2', text: 'Problems 1-10', completed: false }]
    },
    {
      id: '2',
      title: 'History Essay Outline',
      description: 'Draft the outline for the World War II causes essay.',
      dueDate: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString().split('T')[0],
      priority: Priority.MEDIUM,
      category: Category.HISTORY,
      completed: false,
      notes: '',
      subtasks: []
    },
     {
      id: '3',
      title: 'Chemistry Lab Report',
      description: 'Write up the results from the titration experiment.',
      dueDate: new Date().toISOString().split('T')[0], // Today
      priority: Priority.HIGH,
      category: Category.SCIENCE,
      completed: true,
      notes: '',
      subtasks: []
    }
  ]);

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500/30">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      
      <main className="flex-1 relative overflow-hidden">
        {/* Decorative Gradients */}
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 h-full">
          {activeView === 'dashboard' ? (
            <Dashboard tasks={tasks} />
          ) : (
            <TaskManager tasks={tasks} setTasks={setTasks} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;