module.exports = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/modules/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      transitionProperty: {
        width: "width margin",
        height: "height",
        bg: "background-color",
        display: "display opacity",
        visibility: "visibility",
        padding: "padding-top padding-right padding-bottom padding-left",
      },
      colors: {
        // Primary CTA Color
        primary: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
          900: "#7c2d12",
        },
        // Neutral Grays for clean UI
        neutral: {
          0: "#ffffff",
          50: "#fafafa",
          100: "#f5f5f5",
          200: "#e5e5e5",
          300: "#d4d4d4",
          400: "#a3a3a3",
          500: "#737373",
          600: "#525252",
          700: "#404040",
          800: "#262626",
          900: "#171717",
        },
      },
      backgroundImage: {
        'clay-gradient': 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      },
      boxShadow: {
        'clay-card': '8px 8px 16px #d1d9e6, -8px -8px 16px #ffffff',
        'clay-button': '5px 5px 10px #d1d9e6, -5px -5px 10px #ffffff',
        'clay-button-active': 'inset 5px 5px 10px #d1d9e6, inset -5px -5px 10px #ffffff',
        'glass-float': '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
      },
      grey: {
        0: "#FFFFFF",
        5: "#F9FAFB",
        10: "#F3F4F6",
        20: "#E5E7EB",
        30: "#D1D5DB",
        40: "#9CA3AF",
        50: "#6B7280",
        60: "#4B5563",
        70: "#374151",
        80: "#1F2937",
        90: "#111827",
      },
      // Culori speciale pentru badge-uri și alerte
      sale: "#ef4444",    // Roșu pentru reduceri
      new: "#ff00ff",     // Purple for new products (neon theme)
      hot: "#ff0077",     // Pink for hot products
      borderRadius: {
        none: "0px",
        soft: "2px",
        base: "4px",
        rounded: "8px",
        large: "16px",
        circle: "9999px",
      },
      maxWidth: {
        "8xl": "100rem",
      },
      screens: {
        "2xsmall": "320px",
        xsmall: "512px",
        small: "1024px",
        medium: "1280px",
        large: "1440px",
        xlarge: "1680px",
        "2xlarge": "1920px",
      },
      fontSize: {
        "3xl": "2rem",
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Ubuntu",
          "sans-serif",
        ],
      },
      keyframes: {
      ring: {
        "0%": { transform: "rotate(0deg)" },
        "100%": { transform: "rotate(360deg)" },
      },
      "fade-in-right": {
        "0%": {
          opacity: "0",
          transform: "translateX(10px)",
        },
        "100%": {
          opacity: "1",
          transform: "translateX(0)",
        },
      },
      "fade-in-top": {
        "0%": {
          opacity: "0",
          transform: "translateY(-10px)",
        },
        "100%": {
          opacity: "1",
          transform: "translateY(0)",
        },
      },
      "fade-out-top": {
        "0%": {
          height: "100%",
        },
        "99%": {
          height: "0",
        },
        "100%": {
          visibility: "hidden",
        },
      },
      "accordion-slide-up": {
        "0%": {
          height: "var(--radix-accordion-content-height)",
          opacity: "1",
        },
        "100%": {
          height: "0",
          opacity: "0",
        },
      },
      "accordion-slide-down": {
        "0%": {
          "min-height": "0",
          "max-height": "0",
          opacity: "0",
        },
        "100%": {
          "min-height": "var(--radix-accordion-content-height)",
          "max-height": "none",
          opacity: "1",
        },
      },
      enter: {
        "0%": { transform: "scale(0.9)", opacity: 0 },
        "100%": { transform: "scale(1)", opacity: 1 },
      },
      leave: {
        "0%": { transform: "scale(1)", opacity: 1 },
        "100%": { transform: "scale(0.9)", opacity: 0 },
      },
      "slide-in": {
        "0%": { transform: "translateY(-100%)" },
        "100%": { transform: "translateY(0)" },
      },
    },
    animation: {
      ring: "ring 2.2s cubic-bezier(0.5, 0, 0.5, 1) infinite",
      "fade-in-right":
        "fade-in-right 0.3s cubic-bezier(0.5, 0, 0.5, 1) forwards",
      "fade-in-top": "fade-in-top 0.2s cubic-bezier(0.5, 0, 0.5, 1) forwards",
      "fade-out-top":
        "fade-out-top 0.2s cubic-bezier(0.5, 0, 0.5, 1) forwards",
      "accordion-open":
        "accordion-slide-down 300ms cubic-bezier(0.87, 0, 0.13, 1) forwards",
      "accordion-close":
        "accordion-slide-up 300ms cubic-bezier(0.87, 0, 0.13, 1) forwards",
      enter: "enter 200ms ease-out",
      "slide-in": "slide-in 1.2s cubic-bezier(.41,.73,.51,1.02)",
      leave: "leave 150ms ease-in forwards",
    },
  },
  },
  plugins: [require("tailwindcss-radix")()],
}
