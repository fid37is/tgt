import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
export default defineConfig(({ isSsrBuild }) => ({
  build: { copyPublicDir: !isSsrBuild },
  plugins: [react(), !isSsrBuild && VitePWA({
    registerType: 'autoUpdate',
    includeAssets: ['apple-touch-icon.png', 'icon.svg', 'logo-on-light.svg', 'logo-on-dark.svg'],
    manifest: {
      name: 'Travel Groups and Tours', short_name: 'TG Tours',
      description: 'Tours, hotels, flights, car hire, courier and tickets across countries.',
      theme_color: '#111111', background_color: '#faf9f7', display: 'standalone', start_url: '/',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }]
    },
    workbox: { navigateFallbackDenylist: [/^\/api/] }
  })].filter(Boolean)
}))
