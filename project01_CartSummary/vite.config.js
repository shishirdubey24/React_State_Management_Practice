import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react()],
  // This project lives in OneDrive, where native filesystem change events
  // can be delayed or missed. Polling keeps Vite's HMR watcher in sync.
  server: {
    watch: {
      usePolling: true,
      interval: 300,
    },
  },
})
