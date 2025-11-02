import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#4169E1',
        'dark-bg': '#0f172a',
        'card-bg': '#1e293b',
        'text-gray': '#94a3b8',
        'border-gray': '#334155',
      },
    },
  },
  plugins: [],
}
export default config
