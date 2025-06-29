// import { defineConfig } from 'vite'
// import tailwindcss from "@tailwindcss/vite"
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [
//     react(),
//     tailwindcss()
//   ],
// })


import { defineConfig } from 'vite';
import tailwindcss from "@tailwindcss/vite";
import react from '@vitejs/plugin-react';
import path from 'path';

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