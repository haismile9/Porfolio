/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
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
        // Custom colors from the Figma design
        'dark-bg': '#020618',
        'dark-surface': '#0F172B',
        'dark-border': '#314158',
        'text-primary': '#F8FAFC',
        'text-secondary': '#90A1B9',
        'text-muted': '#62748E',
        'accent-orange': '#FFB86A',
        'accent-blue': '#615FFF',
        'accent-green': '#00D5BE',
        'accent-teal': '#43D9AD',
        'code-surface': '#1D293D',
        // Light, classic palette used by the blog
        'paper': '#FCFBF8',
        'paper-code': '#F3F2EE',
        'paper-border': '#E2DFD8',
        'ink': '#1F2328',
        'ink-muted': '#5F646B',
        'classic-accent': 'rgb(var(--classic-accent) / <alpha-value>)',
        // Dark left sidebar
        'sidebar': '#111111',
        'sidebar-text': '#A3A3A3',
        'sidebar-link': 'rgb(var(--sidebar-link) / <alpha-value>)',
      },
      fontFamily: {
        'fira': ['Fira Code', 'monospace'],
        'serif': ['var(--font-serif)', 'Georgia', 'Cambria', 'serif'],
      },
      gridTemplateColumns: {
        '20': 'repeat(20, minmax(0, 1fr))',
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require('@tailwindcss/container-queries'),
  ],
}
