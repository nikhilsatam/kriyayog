/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
      screens: { '2xl': '1400px' }
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' },
        secondary: { DEFAULT: 'hsl(var(--secondary))', foreground: 'hsl(var(--secondary-foreground))' },
        destructive: { DEFAULT: 'hsl(var(--destructive))', foreground: 'hsl(var(--destructive-foreground))' },
        muted: { DEFAULT: 'hsl(var(--muted))', foreground: 'hsl(var(--muted-foreground))' },
        accent: { DEFAULT: 'hsl(var(--accent))', foreground: 'hsl(var(--accent-foreground))' },
        popover: { DEFAULT: 'hsl(var(--popover))', foreground: 'hsl(var(--popover-foreground))' },
        card: { DEFAULT: 'hsl(var(--card))', foreground: 'hsl(var(--card-foreground))' },
        // Brand spiritual palette
        saffron: { DEFAULT: '#d2391a', 50: '#fbf1ec', 100: '#f4d9cb', 200: '#eab19a', 300: '#df8867', 400: '#d75e3a', 500: '#d2391a', 600: '#a82c14', 700: '#7d2010', 800: '#52150a', 900: '#2a0a05' },
        gold:    { DEFAULT: '#FFCF00', 50: '#FFFBE6', 100: '#FFF4B8', 200: '#FFE96B', 300: '#FFDC2E', 400: '#FFCF00', 500: '#E5B900', 600: '#B38F00', 700: '#806600', 800: '#4D3D00', 900: '#1F1900' },
        cream:   { DEFAULT: '#FAF5EB', 50: '#FFFCF6', 100: '#FAF5EB', 200: '#F2E9D4', 300: '#E8D8B4', 400: '#D9BF85', 500: '#BFA463' },
        ink:     { DEFAULT: '#1B1410', 700: '#2A1F18', 500: '#4A3A2D', 300: '#7C6852' }
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Cormorant Garamond', 'serif'],
        sans:  ['var(--font-sans)', 'Inter', 'sans-serif'],
        hand:  ['var(--font-hand)', 'cursive'],
        deva:  ['var(--font-deva)', 'serif']
      },
      borderRadius: { lg: 'var(--radius)', md: 'calc(var(--radius) - 2px)', sm: 'calc(var(--radius) - 4px)' },
      keyframes: {
        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
        'glow-pulse': { '0%,100%': { opacity: '0.55', transform: 'scale(1)' }, '50%': { opacity: '0.9', transform: 'scale(1.08)' } },
        'mist-drift': { '0%': { transform: 'translateX(-3%) translateY(0)' }, '100%': { transform: 'translateX(3%) translateY(-2%)' } },
        'slow-spin': { from: { transform: 'rotate(0deg)' }, to: { transform: 'rotate(360deg)' } },
        'shimmer': { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'glow-pulse': 'glow-pulse 6s ease-in-out infinite',
        'mist-drift': 'mist-drift 18s ease-in-out infinite alternate',
        'slow-spin': 'slow-spin 120s linear infinite',
        'shimmer': 'shimmer 3.5s linear infinite'
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
}
