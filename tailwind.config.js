/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FAF8F5',
        foreground: '#2D3436',
        card: '#FFFFFF',
        'card-foreground': '#2D3436',
        primary: '#81C784',
        'primary-foreground': '#FFFFFF',
        secondary: '#E8F5E9',
        muted: '#F5F5F5',
        'muted-foreground': '#636E72',
        accent: '#B2DFDB',
        'accent-foreground': '#2D3436',
        border: '#E0E0E0',
        input: '#E8E8E8',
        ring: '#81C784',
        dark: {
          background: '#1A1A2E',
          foreground: '#EAEAEA',
          card: '#16213E',
          'card-foreground': '#EAEAEA',
          primary: '#66BB6A',
          'primary-foreground': '#1A1A2E',
          secondary: '#0F3460',
          muted: '#2D3436',
          'muted-foreground': '#B2BEC3',
          accent: '#0F3460',
          'accent-foreground': '#EAEAEA',
          border: '#3E4551',
          input: '#2D3436',
          ring: '#66BB6A',
        },
        mood: {
          happy: '#A5D6A7',
          sad: '#90CAF9',
          calm: '#BDBDBD',
          annoyed: '#EF9A9A',
          expectant: '#FFE082',
        },
      },
      fontFamily: {
        sans: ['Noto Sans SC', 'Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
    },
  },
  plugins: [],
}