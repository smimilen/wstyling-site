import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Change 'wstyling-site' to your actual GitHub repository name
const REPO_NAME = 'wstyling-site'

export default defineConfig({
  plugins: [react()],
  base: process.env.NODE_ENV === 'production' ? `/${REPO_NAME}/` : '/',
})
