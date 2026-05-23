/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        mint: { 50:'#f0fbf6',100:'#dcf5ea',200:'#b9ebd5',300:'#8bdcb9',400:'#5cc89a',500:'#3bb583',600:'#2a9269',700:'#247454',300:'#8bdcb9' },
        aqua: { 50:'#eff9fb',100:'#d6f0f5',200:'#aee0eb',300:'#7ccadd',400:'#48aec8',500:'#2a93ae',600:'#1f7791',700:'#1c5f74' },
        cream: '#fbfaf6'
      },
      fontFamily: { sans: ['Inter','system-ui','sans-serif'] },
      boxShadow: { soft: '0 8px 30px rgba(20,80,80,0.06)' }
    }
  },
  plugins: []
};
