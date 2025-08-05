import React, { createContext, useContext, useState, useEffect } from 'react';
import { Theme } from '../types/dashboard';

const themes: Record<string, Theme> = {
  light: {
    name: 'Default Light',
    colors: {
      primary: '#3B82F6',
      secondary: '#14B8A6',
      accent: '#F97316',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      neutral: {
        50: '#F9FAFB',
        100: '#F3F4F6',
        200: '#E5E7EB',
        300: '#D1D5DB',
        400: '#9CA3AF',
        500: '#6B7280',
        600: '#4B5563',
        700: '#374151',
        800: '#1F2937',
        900: '#111827',
      },
    },
  },
  dark: {
    name: 'Deep Space Dark',
    colors: {
      primary: '#60A5FA',
      secondary: '#34D399',
      accent: '#FB923C',
      success: '#34D399',
      warning: '#FBBF24',
      error: '#F87171',
      neutral: {
        50: '#1F2937',
        100: '#374151',
        200: '#4B5563',
        300: '#6B7280',
        400: '#9CA3AF',
        500: '#D1D5DB',
        600: '#E5E7EB',
        700: '#F3F4F6',
        800: '#F9FAFB',
        900: '#FFFFFF',
      },
    },
  },
  contrast: {
    name: 'High Contrast',
    colors: {
      primary: '#0000FF',
      secondary: '#008000',
      accent: '#FF8000',
      success: '#008000',
      warning: '#FFD700',
      error: '#FF0000',
      neutral: {
        50: '#FFFFFF',
        100: '#F0F0F0',
        200: '#E0E0E0',
        300: '#C0C0C0',
        400: '#808080',
        500: '#606060',
        600: '#404040',
        700: '#202020',
        800: '#101010',
        900: '#000000',
      },
    },
  },
};

interface ThemeContextType {
  currentTheme: string;
  theme: Theme;
  setTheme: (themeName: string) => void;
  availableThemes: string[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('dashboard-theme');
    if (savedTheme && themes[savedTheme]) {
      setCurrentTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    const theme = themes[currentTheme];
    const root = document.documentElement;
    
    // Apply CSS custom properties
    Object.entries(theme.colors.neutral).forEach(([key, value]) => {
      root.style.setProperty(`--color-neutral-${key}`, value);
    });
    
    root.style.setProperty('--color-primary', theme.colors.primary);
    root.style.setProperty('--color-secondary', theme.colors.secondary);
    root.style.setProperty('--color-accent', theme.colors.accent);
    root.style.setProperty('--color-success', theme.colors.success);
    root.style.setProperty('--color-warning', theme.colors.warning);
    root.style.setProperty('--color-error', theme.colors.error);
    
    // Apply theme class to body
    document.body.className = `theme-${currentTheme}`;
    
    // Save to localStorage
    localStorage.setItem('dashboard-theme', currentTheme);
  }, [currentTheme]);

  const setTheme = (themeName: string) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        currentTheme,
        theme: themes[currentTheme],
        setTheme,
        availableThemes: Object.keys(themes),
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};