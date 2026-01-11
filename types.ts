
export enum Priority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export enum Category {
  EXPENSE = 'expense',
  NOTE = 'note',
  TASK = 'task',
  INCOME = 'income'
}

export interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
}

export interface Income {
  id: string;
  amount: number;
  source: string;
  category: string;
  date: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  updatedAt: string;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  dueDate?: string;
  createdAt: string;
}

export interface AppData {
  expenses: Expense[];
  incomes: Income[];
  notes: Note[];
  tasks: Task[];
}

export type View = 'dashboard' | 'expenses' | 'income' | 'notes' | 'tasks';
