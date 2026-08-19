/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#FFF9EE',
          dim: '#DFD9CF',
          bright: '#FFFDF9',
          lowest: '#FFFFFF',
          low: '#F9F3E8',
          container: '#F3EDE2',
          high: '#EDE8DD',
          highest: '#E8E2D7',
          variant: '#E8E2D7',
        },
        'on-surface': {
          DEFAULT: '#1D1C15',
          variant: '#56423C',
        },
        'inverse-surface': '#333029',
        'inverse-on-surface': '#F6F0E5',
        outline: {
          DEFAULT: '#89726B',
          variant: '#DDC0B8',
        },
        primary: {
          DEFAULT: '#9F4122',
          container: '#FF8A65',
          'on-container': '#752305',
          fixed: '#FFDBD0',
          'fixed-dim': '#FFB59E',
        },
        secondary: {
          DEFAULT: '#556500',
          container: '#D6ED7A',
          'on-container': '#5A6C00',
          fixed: '#D6ED7A',
          'fixed-dim': '#BBD062',
        },
        tertiary: {
          DEFAULT: '#326578',
          container: '#80B1C7',
          'on-container': '#074457',
          fixed: '#BBE9FF',
          'fixed-dim': '#9CCEE4',
        },
        semantic: {
          error: '#BA1A1A',
          'error-container': '#FFDAD6',
          'on-error-container': '#93000A',
          warning: '#D97706',
          'warning-container': '#FEF3C7',
          'on-warning-container': '#92400E',
          success: '#2E7D32',
          'success-container': '#DCFCE7',
          'on-success-container': '#14532D',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      borderRadius: {
        xs: '4px',
        sm: '8px',
        DEFAULT: '12px',
        md: '16px',
        lg: '24px',
        xl: '32px',
      },
      boxShadow: {
        'glass-card': '0 10px 30px rgba(159, 65, 34, 0.04)',
        'glow-terracotta': '0 12px 32px rgba(159, 65, 34, 0.12)',
        'glow-teal': '0 12px 32px rgba(50, 101, 120, 0.14)',
        'glow-olive': '0 12px 32px rgba(85, 101, 0, 0.12)',
        'floating-dock': '0 20px 48px rgba(29, 28, 21, 0.08)',
      },
    },
  },
  plugins: [],
};
