import React, { useState } from 'react';
import { Task, Priority, Category, Subtask } from '../types';
import TaskCard from './TaskCard';
import { PlusIcon, ListIcon } from './Icons';

interface TaskManagerProps {
  tasks: Task[];
  onAddTask: (task: Omit<Task, 'id'>) => void;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
}

const TaskManager: React.FC<TaskManagerProps> = ({ tasks, onAddTask, onUpdateTask, onDeleteTask }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [viewMode, setViewMode] = useState<'card' | 'sheet'>('card');
  const [sortBy, setSortBy] = useState<'date' | 'priority' | 'category' | 'status'>('date');
  
  // Form State
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [location, setLocation] = useState('');
  const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);
  const [priority, setPriority] = useState<Priority>(Priority.MEDIUM);
  const [category, setCategory] = useState<Category>(Category.OTHER);
  const [notes, setNotes] = useState('');
  const [helpNeeded, setHelpNeeded] = useState(false);
  const [newSubtask, setNewSubtask] = useState('');
  const [subtasks, setTempSubtasks] = useState<Subtask[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask: Omit<Task, 'id'> = {
      title,
      description: desc,
      location,
      dueDate,
      priority,
      category,
      notes,
      helpNeeded,
      completed: false,
      subtasks,
    };

    onAddTask(newTask);
    resetForm();
  };

  const resetForm = () => {
    setTitle('');
    setDesc('');
    setLocation('');
    setDueDate(new Date().toISOString().split('T')[0]);
    setPriority(Priority.MEDIUM);
    setCategory(Category.OTHER);
    setNotes('');
    setHelpNeeded(false);
    setTempSubtasks([]);
    setShowAddForm(false);
  };

  const addTempSubtask = () => {
    if (!newSubtask.trim()) return;
    setTempSubtasks([...subtasks, { id: Date.now().toString(), text: newSubtask, completed: false }]);
    setNewSubtask('');
  };

  // Sorting Logic
  const sortedTasks = [...tasks].sort((a, b) => {
    if (sortBy === 'date') {
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    } else if (sortBy === 'priority') {
      const pOrder = { [Priority.HIGH]: 0, [Priority.MEDIUM]: 1, [Priority.LOW]: 2 };
      return pOrder[a.priority] - pOrder[b.priority];
    } else if (sortBy === 'category') {
      return a.category.localeCompare(b.category);
    } else { // status
       // Incomplete first (false < true)
       return (a.completed === b.completed) ? 0 : a.completed ? 1 : -1;
    }
  });

  const SheetIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="15" y2="15"/><line x1="9" x2="9" y1="3" y2="21"/><line x1="15" x2="15" y1="3" y2="21"/></svg>
  );

  return (
    <div className="h-full flex flex-col p-6 md:p-8 overflow-hidden">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-white">Homework Book</h1>
            <div className="bg-slate-800 rounded-lg p-1 flex border border-slate-700">
                <button 
                    onClick={() => setViewMode('card')} 
                    className={`p-1.5 rounded ${viewMode === 'card' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                    title="Card View"
                >
                    <ListIcon className="w-4 h-4" />
                </button>
                <button 
                    onClick={() => setViewMode('sheet')} 
                    className={`p-1.5 rounded ${viewMode === 'sheet' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                    title="Sheet View"
                >
                    <SheetIcon className="w-4 h-4" />
                </button>
            </div>
        </div>
        
        <button 
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl transition-colors shadow-lg shadow-indigo-500/20"
        >
          <PlusIcon className="w-5 h-5" />
          <span className="hidden sm:inline">New Homework</span>
        </button>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4 mb-6 overflow-x-auto pb-2">
        <span className="text-slate-400 text-sm whitespace-nowrap">Sort by:</span>
        {['Date', 'Priority', 'Category', 'Status'].map((opt) => (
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
            <p>No homework found. Add one to get started!</p>
          </div>
        ) : (
          viewMode === 'card' ? (
            // CARD VIEW
            sortedTasks.map(task => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onUpdate={onUpdateTask}
                onDelete={onDeleteTask}
              />
            ))
          ) : (
            // SHEET VIEW (Table)
            <div className="min-w-full inline-block align-middle">
                <div className="border border-slate-700 rounded-xl overflow-hidden">
                    <table className="min-w-full divide-y divide-slate-700 bg-slate-900/50 backdrop-blur">
                        <thead className="bg-slate-800">
                            <tr>
                                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider w-12">No.</th>
                                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider w-32">Subject</th>
                                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Homework & Location</th>
                                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider w-32">Due Date</th>
                                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider w-48">Comments / Status</th>
                                <th scope="col" className="px-4 py-3 relative"><span className="sr-only">Actions</span></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700">
                            {sortedTasks.map((task, index) => (
                                <tr key={task.id} className={`group hover:bg-slate-800/50 transition-all duration-200 ${task.completed ? 'opacity-50 bg-slate-900' : ''}`}>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-slate-500">{index + 1}</td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-indigo-300">{task.category}</td>
                                    <td className="px-4 py-4 text-sm text-slate-300">
                                        <div className="font-medium text-slate-200">{task.title}</div>
                                        {task.description && <div className="text-slate-500 truncate max-w-xs">{task.description}</div>}
                                        {task.location && (
                                            <div className="text-xs text-indigo-400 mt-1 flex items-center gap-1">
                                                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                                {task.location}
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-slate-400">
                                        {new Date(task.dueDate).toLocaleDateString()}
                                        {new Date(task.dueDate) < new Date() && !task.completed && (
                                            <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-900/50 text-red-200">
                                                Overdue
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm">
                                        <div className="flex flex-col gap-2">
                                            <label className="flex items-center gap-2 cursor-pointer">
                                                <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${task.completed ? 'bg-emerald-500 border-emerald-500' : 'border-slate-600'}`}>
                                                    <input type="checkbox" checked={task.completed} onChange={() => onUpdateTask({...task, completed: !task.completed})} className="hidden" />
                                                    {task.completed && <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>}
                                                </div>
                                                <span className={task.completed ? "text-emerald-400" : "text-slate-400"}>{task.completed ? "Completed" : "Complete"}</span>
                                            </label>
                                            <label className="flex items-center gap-2 cursor-pointer">
                                                 <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${task.helpNeeded ? 'bg-amber-500 border-amber-500' : 'border-slate-600'}`}>
                                                    <input type="checkbox" checked={task.helpNeeded || false} onChange={() => onUpdateTask({...task, helpNeeded: !task.helpNeeded})} className="hidden" />
                                                    {task.helpNeeded && <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>}
                                                </div>
                                                <span className={task.helpNeeded ? "text-amber-400" : "text-slate-400"}>Ask Teacher</span>
                                            </label>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button onClick={() => onDeleteTask(task.id)} className="text-slate-600 hover:text-rose-400 transition-colors">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
          )
        )}
      </div>

      {/* Add Task Modal Overlay */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-800/50">
              <h2 className="text-lg font-bold text-white">Add New Homework</h2>
              <button onClick={resetForm} className="text-slate-400 hover:text-white">✕</button>
            </div>
            
            <div className="p-6 overflow-y-auto custom-scrollbar">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1 uppercase font-semibold">Title</label>
                  <input required type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="e.g. Algebra Worksheet" />
                </div>

                <div>
                    <label className="block text-xs text-slate-400 mb-1 uppercase font-semibold text-indigo-300">Where to find / Location</label>
                    <div className="relative">
                        <span className="absolute left-3 top-2.5 text-slate-500">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        </span>
                        <input type="text" value={location} onChange={e => setLocation(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 pl-9 text-white focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="e.g. Google Classroom, Textbook pg 45" />
                    </div>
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
                
                <div className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                        <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${helpNeeded ? 'bg-amber-500 border-amber-500' : 'border-slate-600 bg-slate-800'}`}>
                            <input type="checkbox" checked={helpNeeded} onChange={e => setHelpNeeded(e.target.checked)} className="hidden" />
                            {helpNeeded && <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>}
                        </div>
                        <span className={helpNeeded ? "text-amber-300 font-medium" : "text-slate-400"}>I need to ask the teacher about this</span>
                    </label>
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
                    <label className="block text-xs text-slate-400 mb-1 uppercase font-semibold">Checklist</label>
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
                        Save Homework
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