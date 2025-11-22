import React, { useState } from 'react';
import { Task, Priority, Category, Subtask } from '../types';
import { TrashIcon, ChevronDownIcon, ChevronUpIcon, CheckCircleIcon } from './Icons';

interface TaskCardProps {
  task: Task;
  onUpdate: (task: Task) => void;
  onDelete: (id: string) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onUpdate, onDelete }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const priorityColor = {
    [Priority.HIGH]: 'border-l-rose-500',
    [Priority.MEDIUM]: 'border-l-amber-500',
    [Priority.LOW]: 'border-l-emerald-500',
  };

  const badgeColor = {
    [Priority.HIGH]: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    [Priority.MEDIUM]: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    [Priority.LOW]: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  };

  const categoryColor = {
    [Category.MATH]: 'bg-blue-500/10 text-blue-300',
    [Category.SCIENCE]: 'bg-teal-500/10 text-teal-300',
    [Category.HISTORY]: 'bg-orange-500/10 text-orange-300',
    [Category.LANGUAGE]: 'bg-pink-500/10 text-pink-300',
    [Category.ART]: 'bg-purple-500/10 text-purple-300',
    [Category.OTHER]: 'bg-slate-500/10 text-slate-300',
  };

  const isOverdue = !task.completed && new Date(task.dueDate) < new Date(new Date().setHours(0,0,0,0));

  const toggleComplete = () => {
    onUpdate({ ...task, completed: !task.completed });
  };

  const toggleHelpNeeded = (e: React.MouseEvent) => {
    e.stopPropagation();
    onUpdate({ ...task, helpNeeded: !task.helpNeeded });
  };

  const toggleSubtask = (subtaskId: string) => {
    const updatedSubtasks = task.subtasks.map(st => 
      st.id === subtaskId ? { ...st, completed: !st.completed } : st
    );
    onUpdate({ ...task, subtasks: updatedSubtasks });
  };

  return (
    <div 
      className={`bg-slate-800/60 backdrop-blur border transition-all duration-300 ${task.completed ? 'border-emerald-500/30 opacity-75 scale-[0.99]' : 'border-slate-700 hover:border-indigo-500/50 hover:shadow-md'} rounded-xl mb-3`}
    >
      <div className={`p-4 flex items-center gap-4 border-l-4 ${priorityColor[task.priority]} rounded-l-xl`}>
        
        {/* Checkbox Area */}
        <button
          onClick={toggleComplete}
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
            task.completed 
            ? 'bg-emerald-500 border-emerald-500 text-white scale-110' 
            : 'border-slate-500 hover:border-indigo-400'
          }`}
        >
          {task.completed && <CheckCircleIcon className="w-4 h-4 animate-ping-once" checked={true} />}
        </button>

        {/* Main Content */}
        <div className="flex-1 min-w-0 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
          <div className="flex items-center gap-2 mb-1">
            <h3 className={`text-base font-medium truncate transition-all ${task.completed ? 'line-through text-slate-500' : 'text-slate-100'}`}>
              {task.title}
            </h3>
            {isOverdue && (
              <span className="text-[10px] font-bold bg-red-900/60 text-red-200 px-1.5 py-0.5 rounded">OVERDUE</span>
            )}
            {task.helpNeeded && (
               <span className="text-[10px] font-bold bg-amber-900/60 text-amber-200 px-1.5 py-0.5 rounded ml-auto md:ml-0">ASK TEACHER</span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2 md:gap-3 text-xs text-slate-400">
            <span className={`px-2 py-0.5 rounded border ${badgeColor[task.priority]}`}>
              {task.priority}
            </span>
            <span className={`px-2 py-0.5 rounded ${categoryColor[task.category]}`}>
              {task.category}
            </span>
            <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
             {task.location && (
                <span className="flex items-center gap-1 text-indigo-300/80 max-w-[150px] truncate">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    {task.location}
                </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
            <button
                onClick={toggleHelpNeeded}
                title="Mark to ask teacher"
                className={`p-2 rounded-lg transition-colors hidden md:block ${task.helpNeeded ? 'text-amber-400 bg-amber-900/20' : 'text-slate-500 hover:text-amber-300 hover:bg-slate-700/50'}`}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
            </button>
          <button 
            onClick={() => onDelete(task.id)}
            className="p-2 text-slate-500 hover:text-rose-400 hover:bg-slate-700/50 rounded-lg transition-colors"
          >
            <TrashIcon className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 text-slate-500 hover:text-indigo-400 hover:bg-slate-700/50 rounded-lg transition-colors"
          >
            {isExpanded ? <ChevronUpIcon className="w-4 h-4" /> : <ChevronDownIcon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="px-4 pb-4 pt-0 pl-14 border-t border-slate-700/50 mt-2 animate-fadeIn">
            {task.location && (
                <div className="text-xs text-indigo-300 mb-2 flex items-center gap-2 mt-3">
                    <span className="font-semibold uppercase text-slate-500">Where to find:</span>
                    <span className="bg-indigo-500/10 px-2 py-1 rounded">{task.location}</span>
                </div>
            )}
            
            {task.description && (
                <p className="text-sm text-slate-300 py-2">{task.description}</p>
            )}
            
            {task.notes && (
                <div className="bg-slate-900/50 p-3 rounded-lg text-xs text-slate-400 mb-3 italic border border-slate-800">
                    Note: {task.notes}
                </div>
            )}

            {task.subtasks.length > 0 && (
                <div className="mt-2">
                    <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Checklist</h4>
                    <div className="space-y-1">
                        {task.subtasks.map(st => (
                            <div key={st.id} className="flex items-center gap-2 group">
                                <button 
                                    onClick={() => toggleSubtask(st.id)}
                                    className={`w-4 h-4 border rounded flex items-center justify-center transition-colors ${st.completed ? 'bg-indigo-500 border-indigo-500 text-white' : 'border-slate-600 hover:border-indigo-400'}`}
                                >
                                     {st.completed && <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>}
                                </button>
                                <span className={`text-sm transition-all ${st.completed ? 'text-slate-600 line-through' : 'text-slate-300'}`}>{st.text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
             <div className="mt-4 md:hidden">
                 <button
                    onClick={toggleHelpNeeded}
                    className={`w-full py-2 rounded-lg text-sm border flex items-center justify-center gap-2 ${task.helpNeeded ? 'border-amber-500/50 bg-amber-900/20 text-amber-200' : 'border-slate-700 bg-slate-800 text-slate-400'}`}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
                    {task.helpNeeded ? 'Teacher Help Requested' : 'Mark to Ask Teacher'}
                </button>
             </div>
        </div>
      )}
    </div>
  );
};

export default TaskCard;