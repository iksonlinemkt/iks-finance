/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // IKS CI: น้ำเงิน (ตามโลโก้ #1A489E) + ทองแดง
        brand: {
          50:  '#eef3fb',
          100: '#dce6f7',
          500: '#2a5bb5',
          600: '#1a489e',
          700: '#153a82',
          800: '#102d66',
          900: '#0b1f4a',
        },
        copper: {
          50:  '#fbf1ed',
          100: '#f4dcd2',
          300: '#d9a08a',
          500: '#b76649',
          600: '#9b4121',
          700: '#7d3319',
        },
        accent: '#b76649',
      },
      fontFamily: {
        sans: ['Sarabun', 'sans-serif'],
        display: ['Prompt', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
