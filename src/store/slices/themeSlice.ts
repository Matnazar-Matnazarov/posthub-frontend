import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type Theme = 'light' | 'dark' | 'system';
export type Language = 'uz' | 'en' | 'ru';

interface ThemeState {
  theme: Theme;
  language: Language;
}

const getInitialTheme = (): Theme => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('theme') as Theme;
    if (stored) return stored;
  }
  return 'dark';
};

const getInitialLanguage = (): Language => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('language') as Language;
    if (stored) return stored;
  }
  return 'uz';
};

const initialState: ThemeState = {
  theme: getInitialTheme(),
  language: getInitialLanguage(),
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<Theme>) => {
      state.theme = action.payload;
      if (typeof window !== 'undefined') {
        localStorage.setItem('theme', action.payload);
        
        const root = document.documentElement;
        root.classList.remove('light', 'dark');
        
        if (action.payload === 'system') {
          const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
          root.classList.add(systemTheme);
        } else {
          root.classList.add(action.payload);
        }
      }
    },
    setLanguage: (state, action: PayloadAction<Language>) => {
      state.language = action.payload;
      if (typeof window !== 'undefined') {
        localStorage.setItem('language', action.payload);
        // Update i18n language
        import('@/lib/i18n').then((i18n) => {
          i18n.default.changeLanguage(action.payload);
        });
      }
    },
  },
});

export const { setTheme, setLanguage } = themeSlice.actions;
export default themeSlice.reducer;

