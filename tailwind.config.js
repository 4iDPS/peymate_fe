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
        xs: '12px',
        sm: '14px',
        base: '16px',
        xl: '20px',
        headline: '2rem', //32px
      },
      colors: {
        tg: {
          background: 'var(--background)',
          'secondary-background': 'var(--secondary-background)',
          title: 'var(--title)',
          subtitle: 'var(--subtitle)',
          button: 'var(--button)',
          'button-text': 'var(--button-text)',
        },
        blue: '#2990FF',
        green: '#32E55E',
      },
    },
  },
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  plugins: [require('tailwindcss-animate')],
};
