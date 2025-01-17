/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        lil: '320px',
        xsm: '480px',
      },
      fontFamily: {
        roboto: ['Roboto', 'sans-serif'],
        alata: ['Alata', 'sans-serif'],
      },
      fontSize: {
        xs: '13px',
        sm: '15px',
        base: '17px',
        xl: '32px',
        headline: '46px',
      },
      colors: {
        tg: {
          background: 'var(--background)',
          'secondary-background': 'var(--secondary-background)',
          title: 'var(--title)',
          subtitle: 'var(--subtitle)',
          button: 'var(--button)',
          'button-text': 'var(--button-text)',
          border: 'rgba(var(--border))',
          destructive: 'var(--destructive)',
        },
        blue: '#2990FF',
        green: '#32E55E',
      },
    },
  },
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  plugins: [require('tailwindcss-animate'), require('tailwindcss-motion')],
};
