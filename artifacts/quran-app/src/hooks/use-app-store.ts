import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  recitation: string;
  setRecitation: (id: string) => void;
  fontSize: number; // in rem
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      recitation: 'hafs',
      setRecitation: (id) => set({ recitation: id }),
      fontSize: 2.5,
      increaseFontSize: () => set((state) => ({ fontSize: Math.min(state.fontSize + 0.25, 4) })),
      decreaseFontSize: () => set((state) => ({ fontSize: Math.max(state.fontSize - 0.25, 1.5) })),
      theme: 'light',
      toggleTheme: () => set((state) => {
        const newTheme = state.theme === 'light' ? 'dark' : 'light';
        if (newTheme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        return { theme: newTheme };
      }),
    }),
    {
      name: 'quran-app-settings',
      onRehydrateStorage: () => (state) => {
        // Apply theme on load
        if (state?.theme === 'dark') {
          document.documentElement.classList.add('dark');
        }
      },
    }
  )
);
