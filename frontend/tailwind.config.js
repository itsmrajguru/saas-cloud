/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#f07d07',
          light: '#ff9b28',
          dark: '#c45e02',
        },
        accent: {
          DEFAULT: '#b38c0e',
          light: '#e9cc37',
        },
        surface: {
          DEFAULT: '#ffffff',
          warm: '#fffaf4',
        },
        bg: {
          DEFAULT: '#fffaf4',
          subtle: '#fff8ed',
          muted: '#f9ede0',
        }
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        'sm': '8px',
        'md': '12px',
        'lg': '18px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 32px rgba(180,100,10,0.07), 0 1px 4px rgba(180,100,10,0.04)',
        'card-hover': '0 12px 48px rgba(180,100,10,0.12), 0 4px 12px rgba(180,100,10,0.06)',
        'glow-sm': '0 0 16px rgba(240,125,7,0.18)',
        'glow-md': '0 0 32px rgba(240,125,7,0.28)',
        'btn': '0 4px 18px rgba(240,125,7,0.35)',
      }
    },
  },
  plugins: [],
}
