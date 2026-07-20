// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  nitro: {
    preset: 'node_server' // Indique à Nitro de préparer les fichiers pour l'écosystème Firebase/Google Cloud
  },
  runtimeConfig: {
    // Les clés ici ne sont accessibles que côté serveur (sécurisé)
    brevoApiKey: import.meta.env.BREVO_API_KEY || 'METS_TA_CLE_API_BREVO_ICI'
  },
  app: {
    head: {
      link: [
        { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css' }
      ]
    }
  }
})
