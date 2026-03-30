tailwind.config = {
  darkMode: "class",
    theme: {
      extend: {
        colors: {
          "primary-light-blue": "var(--primary-light-blue)",
          "primary": "var(--primary)",
          "primary-dark": "var(--primary-dark)",
          "accent-indigo": "var(--accent-indigo)",
          "background-light": "var(--background-light)",
          "background-dark": "var(--background-dark)",
          "surface-light": "var(--surface-light)",
          "surface-dark": "var(--surface-dark)",
          "blue-50": "var(--blue-50)",
          "blue-100": "var(--blue-100)",
          "blue-500": "var(--blue-500)",
          "blue-900": "var(--blue-900)",
        },
        fontFamily: {
          "display": ["Inter", "sans-serif"]
        },
        borderRadius: {"DEFAULT": "0.5rem", "lg": "1rem", "xl": "1.5rem", "full": "9999px"},
        },
      },
    }
