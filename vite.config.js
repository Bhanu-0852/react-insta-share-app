import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  server: {
    port: 3000,
    host: '0.0.0.0',
    allowedHosts: true,
    hmr: {
      // This routes the WebSocket perfectly through NxtWave's proxy
      host: 'bharathkumarkzv91rjscpafmmq.drops.nxtwave.tech',
      clientPort: 443,
      protocol: 'wss',
    },
  },
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
})
