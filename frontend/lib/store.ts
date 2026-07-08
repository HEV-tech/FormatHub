import { create } from 'zustand';

interface Task {
  id: string;
  filename: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  error?: string;
}

interface AppStore {
  // Theme & Locale
  isDarkMode: boolean;
  locale: string;
  setDarkMode: (dark: boolean) => void;
  setLocale: (locale: string) => void;

  // Performance
  lowPerformance: boolean;
  setLowPerformance: (low: boolean) => void;

  // Tasks
  tasks: Task[];
  addTask: (task: Task) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  removeTask: (id: string) => void;
  clearTasks: () => void;

  // History
  history: any[];
  addToHistory: (item: any) => void;
  clearHistory: () => void;
}

export const useStore = create<AppStore>((set) => ({
  isDarkMode: false,
  locale: 'en',
  setDarkMode: (dark) => set({ isDarkMode: dark }),
  setLocale: (locale) => set({ locale }),

  lowPerformance: false,
  setLowPerformance: (low) => set({ lowPerformance: low }),

  tasks: [],
  addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
  updateTask: (id, updates) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    })),
  removeTask: (id) =>
    set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) })),
  clearTasks: () => set({ tasks: [] }),

  history: [],
  addToHistory: (item) =>
    set((state) => ({ history: [item, ...state.history].slice(0, 100) })),
  clearHistory: () => set({ history: [] }),
}));
