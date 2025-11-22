export enum Priority {
  HIGH = 'High',
  MEDIUM = 'Medium',
  LOW = 'Low',
}

export enum Category {
  MATH = 'Math',
  SCIENCE = 'Science',
  HISTORY = 'History',
  LANGUAGE = 'Language',
  ART = 'Art',
  OTHER = 'Other',
}

export interface Subtask {
  id: string;
  text: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string; // ISO string YYYY-MM-DD
  priority: Priority;
  category: Category;
  completed: boolean;
  notes: string;
  subtasks: Subtask[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}

export type ViewState = 'dashboard' | 'tasks';