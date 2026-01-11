
import React, { useState, useEffect } from 'react';
import { AppData, View, Expense, Income, Note, Task, Priority, Category } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ExpenseModule from './components/ExpenseModule';
import IncomeModule from './components/IncomeModule';
import NoteModule from './components/NoteModule';
import TaskModule from './components/TaskModule';
import SmartAssistant from './components/SmartAssistant';
import MobileNav from './components/MobileNav';
import { v4 as uuidv4 } from 'uuid';

const INITIAL_DATA: AppData = {
  expenses: [],
  incomes: [],
  notes: [],
  tasks: []
};

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [data, setData] = useState<AppData>(() => {
    const saved = localStorage.getItem('omnihub_data');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  useEffect(() => {
    localStorage.setItem('omnihub_data', JSON.stringify(data));
  }, [data]);

  const addExpense = (expense: Omit<Expense, 'id'>) => {
    setData(prev => ({
      ...prev,
      expenses: [{ ...expense, id: uuidv4() }, ...prev.expenses]
    }));
  };

  const addIncome = (income: Omit<Income, 'id'>) => {
    setData(prev => ({
      ...prev,
      incomes: [{ ...income, id: uuidv4() }, ...prev.incomes]
    }));
  };

  const addNote = (note: Omit<Note, 'id' | 'updatedAt'>) => {
    setData(prev => ({
      ...prev,
      notes: [{ ...note, id: uuidv4(), updatedAt: new Date().toISOString() }, ...prev.notes]
    }));
  };

  const addTask = (task: Omit<Task, 'id' | 'createdAt' | 'completed'>) => {
    setData(prev => ({
      ...prev,
      tasks: [{ ...task, id: uuidv4(), createdAt: new Date().toISOString(), completed: false }, ...prev.tasks]
    }));
  };

  const toggleTask = (id: string) => {
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    }));
  };

  const deleteItem = (type: Category, id: string) => {
    const keyMap: Record<Category, keyof AppData> = {
      [Category.EXPENSE]: 'expenses',
      [Category.INCOME]: 'incomes',
      [Category.NOTE]: 'notes',
      [Category.TASK]: 'tasks'
    };
    
    setData(prev => ({
      ...prev,
      [keyMap[type]]: (prev[keyMap[type]] as any[]).filter(i => i.id !== id)
    }));
  };

  const handleSmartAction = (processed: { type: Category, data: any }) => {
    const { type, data: entryData } = processed;
    if (type === Category.EXPENSE) {
      addExpense({
        amount: entryData.amount || 0,
        category: entryData.category || 'General',
        description: entryData.description || entryData.title || 'Unlabeled Expense',
        date: new Date().toISOString().split('T')[0]
      });
    } else if (type === Category.INCOME) {
      addIncome({
        amount: entryData.amount || 0,
        category: entryData.category || 'General',
        source: entryData.source || entryData.description || entryData.title || 'Unlabeled Income',
        date: new Date().toISOString().split('T')[0]
      });
    } else if (type === Category.NOTE) {
      addNote({
        title: entryData.title || 'Untitled Note',
        content: entryData.content || entryData.description || '',
        tags: entryData.tags || []
      });
    } else if (type === Category.TASK) {
      addTask({
        title: entryData.title || entryData.description || 'New Task',
        priority: (entryData.priority as Priority) || Priority.MEDIUM,
        dueDate: entryData.dueDate
      });
    }
    // Switch to the relevant view to show the new item
    const viewMap: Record<Category, View> = {
      [Category.EXPENSE]: 'expenses',
      [Category.INCOME]: 'income',
      [Category.NOTE]: 'notes',
      [Category.TASK]: 'tasks'
    };
    setActiveView(viewMap[type]);
  };

  return (
    <div className="flex h-screen overflow-hidden text-slate-900 bg-slate-50">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex">
        <Sidebar activeView={activeView} onViewChange={setActiveView} />
      </div>
      
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-4 md:px-8 shrink-0 z-10 sticky top-0">
          <div className="flex items-center space-x-3">
            <div className="md:hidden w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white">
              <i className="fas fa-cube text-sm"></i>
            </div>
            <h1 className="text-lg md:text-xl font-bold text-slate-900 capitalize">
              {activeView === 'dashboard' ? 'Overview' : activeView}
            </h1>
          </div>
          <div className="flex items-center space-x-2 md:space-x-4">
             <SmartAssistant onAction={handleSmartAction} />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8">
          <div className="max-w-7xl mx-auto">
            {activeView === 'dashboard' && <Dashboard data={data} />}
            {activeView === 'expenses' && (
              <ExpenseModule 
                expenses={data.expenses} 
                onAdd={addExpense} 
                onDelete={(id) => deleteItem(Category.EXPENSE, id)} 
              />
            )}
            {activeView === 'income' && (
              <IncomeModule 
                incomes={data.incomes} 
                onAdd={addIncome} 
                onDelete={(id) => deleteItem(Category.INCOME, id)} 
              />
            )}
            {activeView === 'notes' && (
              <NoteModule 
                notes={data.notes} 
                onAdd={addNote} 
                onDelete={(id) => deleteItem(Category.NOTE, id)} 
              />
            )}
            {activeView === 'tasks' && (
              <TaskModule 
                tasks={data.tasks} 
                onAdd={addTask} 
                onToggle={toggleTask} 
                onDelete={(id) => deleteItem(Category.TASK, id)} 
              />
            )}
          </div>
        </div>

        {/* Mobile Navigation Bar */}
        <MobileNav activeView={activeView} onViewChange={setActiveView} />
      </main>
    </div>
  );
};

export default App;
