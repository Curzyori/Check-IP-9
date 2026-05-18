import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          primary: "#0a0a0a",
          surface: "#111111",
          card: "#161616",
        },
        border: {
          default: "rgba(255, 255, 255, 0.07)",
          hover: "rgba(255, 255, 255, 0.15)",
        },
        accent: {
          DEFAULT: "#00ff88",
          glow: "rgba(0, 255, 136, 0.15)",
        },
        text: {
          primary: "#f0f0f0",
          secondary: "#888888",
          muted: "#444444",
          onAccent: "#000000",
        },
        status: {
          error: "#ff4444",
          warning: "#ffaa00",
        }
      },
      fontFamily: {
        mono: ['var(--font-jetbrains-mono)'],
        sans: ['var(--font-inter)'],
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        xxl: "48px",
        section: "80px",
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
        pill: "9999px",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(0, 255, 136, 0.15)",
      },
      animation: {
        'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'fade-in-up': 'fadeInUp 300ms ease-out forwards',
        'spin-slow': 'spin 600ms linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' }
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    },
  },
  plugins: [],
};
export default config;
