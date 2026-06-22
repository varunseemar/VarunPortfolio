import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "/" for a custom domain or user site; "/repo/" for a project page.
export default defineConfig({
  base: "/VarunPortfolio/",
  plugins: [react()],
});
