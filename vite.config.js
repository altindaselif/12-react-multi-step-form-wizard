import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  base: "/12-react-multi-step-form-wizard/",
  plugins: [react()],
});
