import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Fira Sans'", "ui-sans-serif", "system-ui"], // Replace default sans
      },
    },
  },
  plugins: [tailwindcss(), react()],
});
