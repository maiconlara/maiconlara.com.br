import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const themed = (variable: string) => `rgb(var(--${variable}) / <alpha-value>)`;

export default {
  darkMode: ["class"],
  content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        md: "2.5rem",
      },
      screens: {
        "2xl": "80rem",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        tiny: ["0.75rem", { lineHeight: "1.5" }],
        small: ["0.875rem", { lineHeight: "1.5" }],
        regular: ["1rem", { lineHeight: "1.5" }],
        medium: ["1.25rem", { lineHeight: "1.5" }],
        large: ["1.5rem", { lineHeight: "1.4" }],
      },
      colors: {
        brand: {
          50: "#fef0f6",
          100: "#feddea",
          200: "#fdc4db",
          DEFAULT: "#fdaccd",
          400: "#f782b2",
          500: "#eb5c96",
          600: "#da2f75",
          ink: "#b2245e",
          800: "#841f48",
          900: "#4f172e",
        },
        ink: {
          300: "#b3a9ae",
          500: "#8a7f85",
          700: "#342a30",
          800: "#251d22",
          900: "#1a1418",
          950: "#120e11",
        },
        page: themed("page"),
        subtle: themed("subtle"),
        fg: {
          DEFAULT: themed("fg"),
          muted: themed("fg-muted"),
          inverse: themed("fg-inverse"),
        },
        line: {
          DEFAULT: themed("line"),
          strong: themed("line-strong"),
        },
        link: themed("link"),
        chip: {
          DEFAULT: themed("chip"),
          hover: themed("chip-hover"),
          ink: themed("chip-ink"),
        },
        chart: themed("chart"),
        focus: themed("focus"),
        border: themed("line"),
        input: themed("line-strong"),
        ring: themed("focus"),
        background: themed("page"),
        foreground: themed("fg"),
        primary: {
          DEFAULT: "#fdaccd",
          foreground: "#000000",
        },
        secondary: {
          DEFAULT: themed("subtle"),
          foreground: themed("fg"),
        },
        destructive: {
          DEFAULT: themed("danger"),
          foreground: "#ffffff",
        },
        muted: {
          DEFAULT: themed("subtle"),
          foreground: themed("fg-muted"),
        },
        accent: {
          DEFAULT: themed("chip"),
          foreground: themed("chip-ink"),
        },
        popover: {
          DEFAULT: themed("popover"),
          foreground: themed("fg"),
        },
        card: {
          DEFAULT: themed("subtle"),
          foreground: themed("fg"),
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        card: "8px",
        feature: "12px",
        pill: "80px",
      },
      maxWidth: {
        prose: "40rem",
      },
      transitionTimingFunction: {
        "out-custom": "cubic-bezier(0.2, 0, 0, 1)",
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
        "caret-blink": {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "caret-blink": "caret-blink 1.1s steps(1) infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
