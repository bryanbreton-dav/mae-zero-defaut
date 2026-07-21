// server/api/contact.ts
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const config = useRuntimeConfig()
  
  // 1. Validation de sécurité des champs
  if (!body.name || !body.email || !body.message || !body.phone) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Tous les champs obligatoires doivent être remplis.',
    })
  }

  // Map des clés de services pour un affichage propre dans l'email
  const servicesMap: Record<string, string> = {
    vitres: 'Nettoyage de Vitres / Vitrerie',
    travaux: 'Après Travaux / Fin de chantier',
    location: 'Remise en état après location / Airbnb',
    bureaux: 'Entretien de Bureaux / Locaux pro',
    autre: 'Autre demande'
  }
  const selectedService = servicesMap[body.service] || body.service

  // 2. Envoi vers l'API de Brevo
  try {
    await $fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': config.brevoApiKey,
        'content-type': 'application/json'
      },
      body: {
        sender: { 
          name: "Site Web Maë Zéro Défaut", 
          email: "contact@mae-zero-defaut.fr" // Remplace par une adresse validée comme expéditeur sur ton Brevo (ex: liée à ton domaine)
        },
        to: [
          { 
            email: "maezerodefaut@gmail.com", // L'adresse où TU veux recevoir le mail du client
            name: "Maë Zéro Défaut" 
          }
        ],
        subject: `[Nouveau Devis] ${selectedService} - ${body.name}`,
        htmlContent: `
          <h3>Nouveau message de prospect reçu depuis le site internet</h3>
          <p><strong>Nom / Prénom :</strong> ${body.name}</p>
          <p><strong>Téléphone :</strong> ${body.phone}</p>
          <p><strong>Email :</strong> ${body.email}</p>
          <p><strong>Prestation demandée :</strong> ${selectedService}</p>
          <p><strong>Message :</strong></p>
          <p style="white-space: pre-wrap; background: #f4f4f5; padding: 15px; border-radius: 8px;">${body.message}</p>
        `
      }
    })

    return { success: true }
  } catch (error: any) {
    console.error("Erreur Brevo API :", error.data || error)
    console.log("Ma clé API Brevo commence par :", config.brevoApiKey?.substring(0, 15))
    throw createError({
      statusCode: 500,
      statusMessage: "Impossible d'envoyer l'email pour le moment.",
    })
  }
})