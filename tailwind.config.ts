import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        body: ['"Space Grotesk"', 'sans-serif'],
        headline: ['"Space Grotesk"', 'sans-serif'],
        code: ['"Space Grotesk"', 'monospace'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-3px) rotate(-1deg)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(3px) rotate(1deg)' },
        },
        jitter: {
          '0%, 100%': { transform: 'translate(0, 0) skewX(0)' },
          '15%': { transform: 'translate(-2px, 2px) skewX(-3deg)' },
          '30%': { transform: 'translate(2px, -2px) skewX(3deg)' },
          '45%': { transform: 'translate(-2px, -2px) skewX(-3deg)' },
          '60%': { transform: 'translate(2px, 2px) skewX(3deg)' },
          '75%': { transform: 'translate(-2px, 2px) skewX(-3deg)' },
          '90%': { transform: 'translate(2px, -2px) skewX(3deg)' },
        },
        glow: {
          '0%, 100%': { textShadow: '0 0 8px currentColor, 0 0 15px currentColor' },
          '50%': { textShadow: '0 0 15px currentColor, 0 0 30px currentColor' }
        },
        'slow-fade': {
          '0%, 100%': { opacity: '0.8' },
          '50%': { opacity: '0.5' }
        },
        flicker: {
            '0%': { opacity: '0.27861' }, '5%': { opacity: '0.34769' }, '10%': { opacity: '0.23604' },
            '15%': { opacity: '0.90626' }, '20%': { opacity: '0.21312' }, '25%': { opacity: '0.66543' },
            '30%': { opacity: '0.34685' }, '35%': { opacity: '0.53676' }, '40%': { opacity: '0.24623' },
            '45%': { opacity: '0.84373' }, '50%': { opacity: '0.24542' }, '55%': { opacity: '0.34629' },
            '60%': { opacity: '0.75837' }, '65%': { opacity: '0.45448' }, '70%': { opacity: '0.24584' },
            '75%': { opacity: '0.56934' }, '80%': { opacity: '0.26803' }, '85%': { opacity: '0.43575' },
            '90%': { opacity: '0.24541' }, '95%': { opacity: '0.34593' }, '100%': { opacity: '0.34685' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        shake: 'shake 0.3s linear infinite',
        jitter: 'jitter 0.15s linear infinite',
        glow: 'glow 2s ease-in-out infinite',
        'slow-fade': 'slow-fade 6s ease-in-out infinite',
        flicker: 'flicker 0.15s infinite'
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
