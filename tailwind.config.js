/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './docs/**/*.html'],
  theme: {
    extend: {
      colors: {
        void: '#07070A',
        ink: '#0E0E12',
        line: 'rgba(255,255,255,0.07)',
        photonRed: '#FF2D2D',
        photonOrange: '#FF6B2D',
        photonYellow: '#FFC02E',
        photonicYellow: '#FFC02E',
      },
      fontFamily: {
        display: ['Bricolage Grotesque', 'Bricolage Fallback', 'system-ui', 'sans-serif'],
        sans: ['Instrument Sans', 'Instrument Fallback', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'JetBrains Fallback', 'ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
        brand: ['Manrope', 'Instrument Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
