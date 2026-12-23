import { defineConfig } from "vite";

export default defineConfig({
  server: {
    proxy: {
      "/videos": "http://localhost:3000",
    },
  },
});
