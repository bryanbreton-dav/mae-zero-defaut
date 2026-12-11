// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  routeRules: {
    '/': { headers: { 'cache-control': 'no-store' } }
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/sitemap'],
  nitro: {
    preset: 'node_server' // Indique à Nitro de préparer les fichiers pour l'écosystème Firebase/Google Cloud
  },
  site: {
    url: 'https://mae-zero-defaut.fr',
  },
  sitemap: {
    autoLastmod: true,
  },
  runtimeConfig: {
    // Nuxt va lire directement process.env.BREVO_API_KEY en production
    brevoApiKey: process.env.BREVO_API_KEY || ''
  },
  app: {
    head: {
      title: 'Maë Zéro Défaut',
      link: [
        // 1. Ton logo pour la Favicon de l'onglet du navigateur
        { rel: 'icon', type: 'image/jpeg', href: '/logo.jpeg' },
        
        // 2. Animate.css pour tes animations
        { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css' }
      ]
    }
  }
})