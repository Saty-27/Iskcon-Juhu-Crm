import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        /* Brand palette. Single source of truth lives in
           client/src/styles/temple.css as CSS variables; these keys mirror
           it so Tailwind utilities and raw CSS never drift apart. */
        temple: {
          purple: {
            DEFAULT: "#430B3D",  // primary dark purple
            soft: "#5A1550",     // lighter end of purple gradients
            900: "#430B3D",
            800: "#4E1047",
            700: "#5A1550",
            600: "#6B2160",
          },
          plum: "#31052D",       // deep plum
          magenta: {
            DEFAULT: "#A50059",  // buttons and interactive accents
            soft: "#C4216F",
            deep: "#8A0049",
          },
          cream: {
            DEFAULT: "#FFF0D7",  // warm cream
            50: "#FFF8EA",       // light ivory
            100: "#FFF4E2",
            200: "#FFF0D7",
            300: "#F2E1C2",      // cream-on-cream hairline
          },
          ivory: "#FFF8EA",
          gold: {
            DEFAULT: "#D5A64B",
            soft: "#E8C987",
            deep: "#B88A32",
          },
          ink: {
            DEFAULT: "#230D25",  // dark text
            soft: "#4D3A4C",
          },
          navy: "#0B1332",       // footer
          /* Legacy aliases kept so older pages keep compiling. */
          rose: {
            DEFAULT: "#A50059",
            light: "#C4216F",
            deep: "#8A0049",
          },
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
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      keyframes: {
        marquee: {
          from: { transform: "translate3d(0, 0, 0)" },
          to: { transform: "translate3d(-50%, 0, 0)" },
        },
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "marquee": "marquee 38s linear infinite",
      },
      boxShadow: {
        pill: "0 6px 20px -8px rgba(35, 13, 37, 0.25)",
        card: "0 1px 2px rgba(35,13,37,0.04), 0 10px 28px -18px rgba(35, 13, 37, 0.30)",
        lift: "0 2px 4px rgba(35,13,37,0.06), 0 18px 40px -20px rgba(35, 13, 37, 0.40)",
      },
      maxWidth: {
        shell: "1280px",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
