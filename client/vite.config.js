import { defineConfig } from 'vite';
import tailwindcss from "@tailwindcss/vite";
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  resolve: {
    alias: {
      // Remove the xlsx alias if it's causing problems
    }
  },
  optimizeDeps: {
    // Remove these from optimizeDeps if they're causing issues
    exclude: ['xlsx', 'jspdf', 'jspdf-autotable']
  }
});