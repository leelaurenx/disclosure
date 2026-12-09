/** @type {import('tailwindcss').Config} */
// Vendored from prosperhealth/core → packages/frontend/tailwind.config.js.
// The color tokens are the single source of truth for the Prosper palette; each
// token keeps its inline role annotation from core. Semantic roles:
//   Success → text `clover`, bg `mint`   Warning → text `burnt`, bg `butter`
//   Error   → text `maroon`, bg `rose`   Info    → text `royal`, bg `sky`
// Accessibility: on white, only `black`, `gray-800`, `gray-700` pass for text.
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        black: "#000000",
        white: "#FFFFFF",
        gray: {
          50: "#FAFAFA",
          100: "#F4F4F4",
          200: "#EAEAE9",
          300: "#DFDDDC",
          400: "#D1CECC",
          600: "#8E8A86",
          700: "#737373",
          800: "#504E4D",
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        // Green — primary brand family.
        lime: "#D0D66C",
        evergreen: "#0D584B",
        clover: "#1B7867",
        grass: "#45AD8C",
        seafoam: "#56d7a6",
        mint: "#DCFCE7",
        honeydew: "#EDFDF3",
        // Reds.
        burgundy: "#980C0C",
        maroon: "#C33232",
        coral: "#F05454",
        rose: "#FEE2E2",
        // Orange / yellow.
        burnt: "#974420",
        cream: "#FFEDD5",
        butter: "#FEF9C3",
        banana: "#FFFCE1",
        carrot: "#EBA12F",
        // Blues.
        navy: "#0C3D9E",
        royal: "#1D5FE2",
        sky: "#EFF6FF",
        // Browns / warm neutrals.
        eggshell: "#FFFAF5",
        sand: "#E5CBB9",
        suede: "#EBE2D6",
        beige: "#F7F0E6",
        palomino: "#CA9673",
        mauve: "#86727C",
        blush: "#FFF1F1",
      },
      fontFamily: {
        figtree: ['"Figtree"', "system-ui", "sans-serif"],
        "libre-caslon": ['"Libre Caslon Text"', "serif"],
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
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(18%, -16%) scale(1.15)" },
          "66%": { transform: "translate(-14%, 14%) scale(0.9)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.2s ease-out",
        drift: "drift 14s ease-in-out infinite",
      },
      fontSize: {
        xxs: "0.625rem",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
