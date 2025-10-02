/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
        grotesk: ['Space Grotesk', 'sans-serif'],
      },
      colors: {
        neon: {
          cyan: '#00E5FF',
          pink: '#FF3CAC',
          yellow: '#F9F871',
        },
        gray: {
          dark: '#121212',
          medium: '#727272',
          light: '#EAEAEA',
        }
      },
      keyframes: {
        flicker: {
          '0%, 2%, 4%, 6%, 8%, 35%, 38%, 65%, 68%, 100%': {
            opacity: '1',
            filter: 'drop-shadow(0 0 2px #0ff) drop-shadow(0 0 1px #0ff)',
          },
          '1%, 3%, 5%, 7%, 36%, 66%': {
            opacity: '0.5',
            filter: 'none',
          },
        },
        scroll: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
      },
      animation: {
        flicker: 'flicker 8s infinite',
        scroll: "scroll 20s linear infinite",
      },
    }
  },
  plugins: [],
}
