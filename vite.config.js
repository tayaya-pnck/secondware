import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api/create-midtrans-token': {
          target: 'https://app.sandbox.midtrans.com',
          changeOrigin: true,
          rewrite: () => '/snap/v1/transactions',
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              const serverKey = env.VITE_MIDTRANS_SERVER_KEY || ''
              const encoded = Buffer.from(serverKey + ':').toString('base64')
              proxyReq.setHeader('Authorization', `Basic ${encoded}`)
              proxyReq.setHeader('Content-Type', 'application/json')
            })
          },
        },
      },
    },
  }
})