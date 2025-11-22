import React, { useState } from 'react';
import { Task, Priority, Category, Subtask } from '../types';
import TaskCard from './TaskCard';
import { PlusIcon } from './Icons';

interface TaskManagerProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

const TaskManager: React.FC<TaskManagerProps> = ({ tasks, setTasks }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [sortBy, setSortBy] = useState<'date' | 'priority' | 'category'>('date');
  
  // Form State
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);
  const [priority, setPriority] = useState<Priority>(Priority.MEDIUM);
  const [category, setCategory] = useState<Category>(Category.OTHER);
  const [notes, setNotes] = useState('');
  const [newSubtask, setNewSubtask] = useState('');
  const [subtasks, setTempSubtasks] = useState<Subtask[]>([]);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title,
      description: desc,
      dueDate,
      priority,
      category,
      notes,
      completed: false,
      subtasks,
    };

    setTasks(prev => [...prev, newTask]);
    resetForm();
  };

  const resetForm = () => {
    setTitle('');
    setDesc('');
    setDueDate(new Date().toISOString().split('T')[0]);
    setPriority(Priority.MEDIUM);
    setCategory(Category.OTHER);
    setNotes('');
    setTempSubtasks([]);
    setShowAddForm(false);
  };

  const addTempSubtask = () => {
    if (!newSubtask.trim()) return;
    setTempSubtasks([...subtasks, { id: Date.now().toString(), text: newSubtask, completed: false }]);
    setNewSubtask('');
  };

  const toggleTaskComplete = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const toggleSubtask = (taskId: string, subtaskId: string) => {
    setTasks(tasks.map(t => {
        if (t.id !== taskId) return t;
        return {
            ...t,
            subtasks: t.subtasks.map(st => st.id === subtaskId ? {...st, completed: !st.completed} : st)
        };
    }));
  };

  // Sorting Logic
  const sortedTasks = [...tasks].sort((a, b) => {
    if (sortBy === 'date') {
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    } else if (sortBy === 'priority') {
      const pOrder = { [Priority.HIGH]: 0, [Priority.MEDIUM]: 1, [Priority.LOW]: 2 };
      return pOrder[a.priority] - pOrder[b.priority];
    } else {
      return a.category.localeCompare(b.category);
    }
  });

  return (
    <div className="h-full flex flex-col p-6 md:p-8 overflow-hidden">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">My Tasks</h1>
        <button 
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl transition-colors shadow-lg shadow-indigo-500/20"
        >
          <PlusIcon className="w-5 h-5" />
          <span className="hidden sm:inline">New Task</span>
        </button>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4 mb-6 overflow-x-auto pb-2">
        <span className="text-slate-400 text-sm whitespace-nowrap">Sort by:</span>
        {['Date', 'Priority', 'Category'].map((opt) => (
          <button
            key={opt}
            onClick={() => setSortBy(opt.toLowerCase() as any)}
            className={`px-3 py-1 rounded-lg text-sm border transition-colors whitespace-nowrap ${
              sortBy === opt.toLowerCase() 
              ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-300' 
              : 'bg-transparent border-slate-700 text-slate-400 hover:border-slate-500'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 pb-20">
        {sortedTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-slate-500">
            <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4">
                <PlusIcon className="w-8 h-8 opacity-50" />
            </div>
            <p>No tasks found. Add one to get started!</p>
          </div>
        ) : (
          sortedTasks.map(task => (
            <TaskCard 
              key={task.id} 
              task={task} 
              onToggleComplete={toggleTaskComplete}
              onDelete={deleteTask}
              onUpdateSubtask={toggleSubtask}
            />
          ))
        )}
      </div>

      {/* Add Task Modal Overlay */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-800/50">
              <h2 className="text-lg font-bold text-white">Add New Assignment</h2>
              <button onClick={resetForm} className="text-slate-400 hover:text-white">✕</button>
            </div>
            
            <div className="p-6 overflow-y-auto custom-scrollbar">
              <form onSubmit={handleAddTask} className="space-y-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1 uppercase font-semibold">Title</label>
                  <input required type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="e.g. Algebra Worksheet" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1 uppercase font-semibold">Due Date</label>
                    <input required type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1 uppercase font-semibold">Category</label>
                    <select value={category} onChange={e => setCategory(e.target.value as Category)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none">
                      {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                   <label className="block text-xs text-slate-400 mb-1 uppercase font-semibold">Priority</label>
                   <div className="flex gap-2">
                     {Object.values(Priority).map(p => (
                       <button 
                        key={p}
                        type="button"
                        onClick={() => setPriority(p)}
                        className={`flex-1 py-2 rounded-lg text-sm border transition-all ${
                          priority === p 
                          ? p === Priority.HIGH ? 'bg-rose-500/20 border-rose-500 text-rose-400' : p === Priority.MEDIUM ? 'bg-amber-500/20 border-amber-500 text-amber-400' : 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                          : 'bg-slate-800 border-slate-700 text-slate-400'
                        }`}
                       >
                         {p}
                       </button>
                     ))}
                   </div>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1 uppercase font-semibold">Description</label>
                  <textarea value={desc} onChange={e => setDesc(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none h-20 resize-none" placeholder="Details about the task..." />
                </div>
                
                 <div>
                  <label className="block text-xs text-slate-400 mb-1 uppercase font-semibold">Notes for AI Context</label>
                  <textarea value={notes} onChange={e => setNotes(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none h-16 resize-none" placeholder="Any specific instructions?" />
                </div>

                <div>
                    <label className="block text-xs text-slate-400 mb-1 uppercase font-semibold">Subtasks</label>
                    <div className="flex gap-2 mb-2">
                        <input 
                            type="text" 
                            value={newSubtask} 
                            onChange={e => setNewSubtask(e.target.value)} 
                            className="flex-1 bg-slate-800 border border-slate-700 rounded-lg p-2 text-sm text-white focus:ring-2 focus:ring-indigo-500 outline-none" 
                            placeholder="Add item..." 
                            onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTempSubtask())}
                        />
                        <button type="button" onClick={addTempSubtask} className="bg-slate-700 hover:bg-slate-600 text-white px-3 rounded-lg">+</button>
                    </div>
                    <ul className="space-y-1">
                        {subtasks.map((st, idx) => (
                            <li key={idx} className="text-sm text-slate-300 bg-slate-800/50 px-2 py-1 rounded flex justify-between">
                                {st.text}
                                <button type="button" onClick={() => setTempSubtasks(subtasks.filter((_, i) => i !== idx))} className="text-slate-500 hover:text-rose-400">×</button>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="pt-4">
                    <button type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3 rounded-xl shadow-lg transform transition hover:scale-[1.02]">
                        Create Task
                    </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskManager;