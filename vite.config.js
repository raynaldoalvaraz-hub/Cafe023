import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/Cafe023/', // ใส่ชื่อ Repository ของคุณระหว่างเครื่องหมาย / /
})