// color.ts - Simple color scheme for the dashboard

export const colors = {
    // Primary colors
    primary: {
        50: '#f0f9ff',
        100: '#e0f2fe',
        500: '#0ea5e9',  // Sky blue - main brand color
        600: '#0284c7',
        700: '#0369a1',
    },

    // Neutral colors
    neutral: {
        50: '#fafafa',
        100: '#f4f4f5',
        200: '#e4e4e7',
        300: '#d4d4d8',
        400: '#a1a1aa',
        500: '#71717a',
        600: '#52525b',
        700: '#3f3f46',
        800: '#27272a',
        900: '#18181b',
    },
      border: {
    light: '#E5E7EB',
    medium: '#D1D5DB',
  },

    // Status colors
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
    main: '#F8F9FA',

    // Background colors
    background: {
        light: '#ffffff',
        dark: '#0f0f0f',
        card: '#ffffff',
    },

    // Text colors
    text: {
        primary: '#18181b',
        secondary: '#52525b',
        muted: '#a1a1aa',
        inverted: '#ffffff',
    }
};

export type ColorScheme = typeof colors;