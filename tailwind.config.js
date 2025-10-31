/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#60A5FA',      // Bright blue
        secondary: '#10B981',    // Green for success
        danger: '#EF4444',       // Red for errors
        warning: '#F59E0B',      // Amber for warnings
        
        // Dark mode colors
        dark: {
          50: '#CDD9E5',
          100: '#9DB3C8',
          200: '#768FA0',
          300: '#556B7F',
          400: '#304254',
          500: '#1E293B',        // Main dark background
          600: '#151E2D',        // Darker background
          700: '#0F172A',        // Card background
          800: '#0A0F1D',        // Hover state  
          900: '#050A14',        // Darkest elements
        },
        // Accent colors
        accent: {
          blue: '#3B82F6',       // Primary accent
          indigo: '#6366F1',     // Secondary accent
          cyan: '#06B6D4',       // Tertiary accent
          purple: '#8B5CF6',     // Alternative accent
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-in-out',
        'spin-slow': 'spin 2s linear infinite',
        'pulse-subtle': 'pulseSubtle 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
      boxShadow: {
        'inner-light': 'inset 0 2px 4px 0 rgba(255, 255, 255, 0.05)',
        'glow': '0 0 15px rgba(96, 165, 250, 0.5)',
      },
    },
  },
  plugins: [],
} 