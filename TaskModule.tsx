
import React, { useState } from 'react';
import { Task, Priority } from '../types';

interface TaskModuleProps {
  tasks: Task[];
  onAdd: (task: Omit<Task, 'id' | 'createdAt' | 'completed'>) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TaskModule: React.FC<TaskModuleProps> = ({ tasks, onAdd, onToggle, onDelete }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    priority: Priority.MEDIUM,
    dueDate: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      title: formData.title,
      priority: formData.priority,
      dueDate: formData.dueDate || undefined
    });
    setFormData({ title: '', priority: Priority.MEDIUM, dueDate: '' });
    setIsAdding(false);
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.completed === b.completed) {
      const priorityOrder = { [Priority.HIGH]: 0, [Priority.MEDIUM]: 1, [Priority.LOW]: 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    return a.completed ? 1 : -1;
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Task Management</h2>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 px-6 rounded-lg shadow-lg shadow-emerald-200 transition-all flex items-center"
        >
          <i className={`fas ${isAdding ? 'fa-times' : 'fa-plus'} mr-2`}></i>
          {isAdding ? 'Cancel' : 'Add Task'}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm space-y-4 animate-in slide-in-from-top-4 duration-300">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Task Description</label>
            <input
              required
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              placeholder="What needs to be done?"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Priority</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value as Priority })}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              >
                <option value={Priority.LOW}>Low</option>
                <option value={Priority.MEDIUM}>Medium</option>
                <option value={Priority.HIGH}>High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Due Date (Optional)</label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              />
            </div>
          </div>
          <button type="submit" className="w-full bg-slate-900 text-white font-bold py-3 rounded-lg hover:bg-slate-800 transition-colors">
            Create Task
          </button>
        </form>
      )}

      <div className="space-y-3">
        {sortedTasks.map(task => (
          <div 
            key={task.id} 
            className={`bg-white p-4 rounded-xl border flex items-center group transition-all duration-200 ${
              task.completed ? 'border-slate-100 bg-slate-50/50' : 'border-slate-200 shadow-sm hover:border-emerald-200'
            }`}
          >
            <button 
              onClick={() => onToggle(task.id)}
              className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-all ${
                task.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 hover:border-emerald-500'
              }`}
            >
              {task.completed && <i className="fas fa-check text-xs"></i>}
            </button>
            
            <div className="flex-1">
              <h4 className={`font-medium transition-all ${task.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                {task.title}
              </h4>
              <div className="flex items-center mt-1 space-x-3 text-[10px] uppercase font-bold tracking-wider">
                <span className={`${
                  task.priority === Priority.HIGH ? 'text-rose-500' :
                  task.priority === Priority.MEDIUM ? 'text-amber-500' : 'text-slate-400'
                }`}>
                  {task.priority} Priority
                </span>
                {task.dueDate && (
                  <span className="text-slate-400">
                    <i className="far fa-calendar-alt mr-1"></i>
                    Due: {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                )}
              </div>
            </div>

            <button 
              onClick={() => onDelete(task.id)}
              className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-rose-500 transition-all p-2"
            >
              <i className="fas fa-trash"></i>
            </button>
          </div>
        ))}
        {tasks.length === 0 && !isAdding && (
          <div className="py-20 text-center text-slate-400 bg-white rounded-2xl border border-dashed border-slate-300">
            <i className="fas fa-clipboard-list text-5xl mb-4 opacity-10"></i>
            <p className="italic">Nothing on your list! Enjoy your free time.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskModule;
