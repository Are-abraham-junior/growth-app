/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Genesis Design System — Colors
        surface: {
          DEFAULT: '#fcfaf7',   // Page background
          dim: '#F0F0F2',
          bright: '#FFFFFF',
          lowest: '#FFFFFF',    // Cards, panels, modals
          low: '#F5F5F7',
          container: '#FFFFFF', // Card surfaces
          high: '#E8E8EC',
          highest: '#DDDDE1',
          variant: '#F0F0F2',
          'container-highest': '#F0F0F2',
        },
        'on-surface': {
          DEFAULT: '#0A0A0A',   // Text Primary — near-black
          variant: '#6B6B6B',   // Text Secondary
        },
        'inverse-surface': '#0A0A0A',
        'inverse-on-surface': '#fcfaf7',
        outline: {
          DEFAULT: '#E8E8EC',   // Border — subtle and recessive
          variant: '#E8E8EC',
        },
        neutral: '#9C9C9C',     // Muted text, placeholders, disabled
        primary: {
          DEFAULT: '#6366F1',   // Indigo — CTAs, active states, links
          hover: '#4F46E5',     // Darker indigo for hover
          container: '#EEF2FF', // Indigo-50 — active bg
          'on-container': '#3730A3',
          fixed: '#E0E7FF',
          'fixed-dim': '#C7D2FE',
        },
        secondary: {
          DEFAULT: '#20970B',   // Green — brand highlight
          container: '#DCFCE7',
          'on-container': '#14532D',
          fixed: '#BBF7D0',
          'fixed-dim': '#86EFAC',
        },
        tertiary: {
          DEFAULT: '#F59E0B',   // Amber — tokens
          container: '#FEF3C7',
          'on-container': '#78350F',
          fixed: '#FDE68A',
          'fixed-dim': '#FCD34D',
        },
        semantic: {
          error: '#EF4444',
          'error-container': '#FEE2E2',
          'on-error-container': '#7F1D1D',
          warning: '#F59E0B',
          'warning-container': '#FEF3C7',
          'on-warning-container': '#78350F',
          success: '#10B981',
          'success-container': '#D1FAE5',
          'on-success-container': '#064E3B',
        },
      },
      fontFamily: {
        display: ['"General Sans"', '"DM Sans"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      fontSize: {
        'display': ['72px', { lineHeight: '1.05', letterSpacing: '-0.04em', fontWeight: '700' }],
        'headline': ['60px', { lineHeight: '1.1', letterSpacing: '-0.03em', fontWeight: '700' }],
        'section': ['32px', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
        'subhead': ['24px', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        'body': ['15px', { lineHeight: '1.6', fontWeight: '400' }],
        'small': ['13px', { lineHeight: '1.5', fontWeight: '400' }],
        'caption': ['12px', { lineHeight: '1.5', fontWeight: '500' }],
        'overline': ['11px', { lineHeight: '1.4', letterSpacing: '0.08em', fontWeight: '600' }],
      },
      borderRadius: {
        'chip': '4px',     // Tags, chips, badges, inline code
        'btn': '6px',      // Buttons, inputs, selects
        'panel': '8px',    // Metadata cards, dropdowns, panels
        'card': '12px',    // Kit preview cards, search bar, featured sections
        'pill': '9999px',  // Avatars, status dots, pill badges
        // Tailwind defaults kept for backward compat
        xs: '4px',
        sm: '6px',
        DEFAULT: '8px',
        md: '12px',
        lg: '12px',
        xl: '16px',
        '2xl': '20px',
      },
      boxShadow: {
        'none': 'none',
        'card-hover': '0 8px 30px rgba(0, 0, 0, 0.08)',        // Card hover lift
        'btn-glow': '0 4px 12px rgba(99, 102, 241, 0.35)',     // Primary button hover glow
        'focus-ring': '0 0 0 3px rgba(99, 102, 241, 0.12)',    // Focus ring
        'dropdown': '0 10px 40px rgba(0, 0, 0, 0.12)',         // Dropdowns, popovers
        'soft': '0 1px 3px rgba(0, 0, 0, 0.04)',               // Minimal ambient
        // Legacy aliases
        'glass-card': '0 8px 30px rgba(0, 0, 0, 0.08)',
        'glow-primary': '0 4px 12px rgba(99, 102, 241, 0.35)',
        'glow-success': '0 4px 12px rgba(16, 185, 129, 0.25)',
        'glow-tertiary': '0 4px 12px rgba(245, 158, 11, 0.25)',
        'floating-dock': '0 10px 40px rgba(0, 0, 0, 0.12)',
      },
      spacing: {
        '18': '4.5rem',  // 72px
        '22': '5.5rem',  // 88px
      },
      maxWidth: {
        'genesis': '1280px',
      },
      transitionTimingFunction: {
        'genesis': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
