/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primario: '#0F4C5C',
        secundario: '#2EC4B6',
        acento: '#88D4D4',
        fondo: '#F7FAFC',
        tarjeta: '#FFFFFF',
        texto: '#1B2A32',
      },
      boxShadow: {
        suave: '0 10px 30px rgba(15, 76, 92, 0.08)',
      },
    },
  },
  plugins: [],
}
