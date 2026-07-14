import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Load all env vars (including non-VITE_ ones) so GROQ_API_KEY stays server-side.
  const env = loadEnv(mode, '.', '')

  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        // Proxy to the Groq API. Avoids browser CORS and keeps the key
        // out of the client bundle by injecting it from GROQ_API_KEY here.
        '/groq': {
          target: 'https://api.groq.com',
          changeOrigin: true,
          rewrite: (p) => p.replace(/^\/groq/, ''),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              if (env.GROQ_API_KEY && !proxyReq.getHeader('authorization')) {
                proxyReq.setHeader('authorization', `Bearer ${env.GROQ_API_KEY}`)
              }
            })
          },
        },
        // Proxy to the Anthropic (Claude) API. Same purpose as the Groq proxy:
        // injects the secret key server-side so it never ships in the client
        // bundle, and avoids the browser CORS block on api.anthropic.com.
        // The key is read here at config time and is NOT exposed to the browser
        // (despite the VITE_ prefix) as long as no client code references it.
        '/claude': {
          target: 'https://api.anthropic.com',
          changeOrigin: true,
          rewrite: (p) => p.replace(/^\/claude/, ''),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              const key = env.VITE_CLAUDE_API_KEY || env.CLAUDE_API_KEY
              if (key) proxyReq.setHeader('x-api-key', key)
              if (!proxyReq.getHeader('anthropic-version')) {
                proxyReq.setHeader('anthropic-version', '2023-06-01')
              }
            })
          },
        },
      },
    },
  }
})
