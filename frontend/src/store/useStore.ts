import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface DashboardState {
  dataset: any | null;
  schema: any | null;
  history: any[];
  vault: any[];
  theme: 'light' | 'dark';
  recommendedQuestions: string[];
  currentQuery: string | null;
  currentDashboard: any | null;
  isLoading: boolean;
  error: string | null;
  
  setDataset: (dataset: any, schema: any) => void;
  setRecommendedQuestions: (questions: string[]) => void;
  addToHistory: (entry: any) => void;
  addToVault: (entry: any) => void;
  toggleTheme: () => void;
  setCurrentDashboard: (dashboard: any) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearDataset: () => void;
}

export const useStore = create<DashboardState>()(
  persist(
    (set) => ({
      dataset: null,
      schema: null,
      history: [],
      vault: [],
      theme: 'dark',
      recommendedQuestions: [],
      currentQuery: null,
      currentDashboard: null,
      isLoading: false,
      error: null,

      setDataset: (dataset, schema) => set({ dataset, schema, currentDashboard: null, error: null }),
      setRecommendedQuestions: (questions) => set({ recommendedQuestions: questions }),
      addToHistory: (entry) => set((state) => ({ history: [entry, ...state.history] })),
      addToVault: (entry) => set((state) => ({ vault: [entry, ...state.vault] })),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setCurrentDashboard: (dashboard) => set({ currentDashboard: dashboard, error: null }),
      setLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error, isLoading: false, currentDashboard: null }),
      clearDataset: () => set({ dataset: null, schema: null, recommendedQuestions: [], currentDashboard: null, error: null }),
    }),
    {
      name: 'bi-dashboard-storage',
      partialize: (state) => ({ 
        history: state.history, 
        vault: state.vault, 
        theme: state.theme 
      }),
    }
  )
);
