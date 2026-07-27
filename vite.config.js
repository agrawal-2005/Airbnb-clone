import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Desktop-only pixel-accurate Airbnb listing clone. No backend.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
