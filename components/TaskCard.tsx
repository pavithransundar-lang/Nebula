import React, { useState } from 'react';
import { Task, Priority, Category, Subtask } from '../types';
import { TrashIcon, ChevronDownIcon, ChevronUpIcon, CheckCircleIcon } from './Icons';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateSubtask: (taskId: string, subtaskId: string) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onToggleComplete, onDelete, onUpdateSubtask }) => {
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

  return (
    <div 
      className={`bg-slate-800/60 backdrop-blur border border-slate-700 rounded-xl mb-3 transition-all duration-200 hover:bg-slate-800 hover:shadow-md ${
        task.completed ? 'opacity-60' : ''
      }`}
    >
      <div className={`p-4 flex items-center gap-4 border-l-4 ${priorityColor[task.priority]} rounded-l-xl`}>
        
        {/* Checkbox Area */}
        <button
          onClick={() => onToggleComplete(task.id)}
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
            task.completed 
            ? 'bg-emerald-500 border-emerald-500 text-white' 
            : 'border-slate-500 hover:border-indigo-400'
          }`}
        >
          {task.completed && <CheckCircleIcon className="w-4 h-4" checked={true} />}
        </button>

        {/* Main Content */}
        <div className="flex-1 min-w-0 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
          <div className="flex items-center gap-2 mb-1">
            <h3 className={`text-base font-medium truncate ${task.completed ? 'line-through text-slate-500' : 'text-slate-100'}`}>
              {task.title}
            </h3>
            {isOverdue && (
              <span className="text-[10px] font-bold bg-red-900/60 text-red-200 px-1.5 py-0.5 rounded">OVERDUE</span>
            )}
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className={`px-2 py-0.5 rounded border ${badgeColor[task.priority]}`}>
              {task.priority}
            </span>
            <span className={`px-2 py-0.5 rounded ${categoryColor[task.category]}`}>
              {task.category}
            </span>
            <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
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
        <div className="px-4 pb-4 pt-0 pl-14 border-t border-slate-700/50 mt-2">
            {task.description && (
                <p className="text-sm text-slate-300 py-3">{task.description}</p>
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
                                    onClick={() => onUpdateSubtask(task.id, st.id)}
                                    className={`w-4 h-4 border rounded flex items-center justify-center ${st.completed ? 'bg-indigo-500 border-indigo-500 text-white' : 'border-slate-600'}`}
                                >
                                     {st.completed && <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>}
                                </button>
                                <span className={`text-sm ${st.completed ? 'text-slate-600 line-through' : 'text-slate-300'}`}>{st.text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
      )}
    </div>
  );
};

export default TaskCard;