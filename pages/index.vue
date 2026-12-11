<template>
  <div class="bg-[#F8FAFC] text-slate-800 font-sans min-h-screen flex flex-col justify-between overflow-x-hidden pt-[76px] md:pt-[88px]">
    
    <!-- NAVIGATION -->
    <nav class="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm z-50">
      <div class="max-w-7xl mx-auto px-4 py-3 md:py-4 flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <img src="/logo.jpeg" alt="Maë Zéro Défaut" class="h-10 md:h-14 w-auto object-contain rounded-lg" />
          <div class="hidden sm:block">
            <span class="block font-black text-[#001A4E] text-sm md:text-base tracking-tighter uppercase leading-none">Maë Zéro Défaut</span>
            <span class="text-[10px] text-[#00A3E0] font-bold uppercase tracking-widest">Artisan Propreté</span>
          </div>
        </div>
        
        <div class="flex items-center gap-3 md:gap-6 text-xs md:text-sm font-bold">
          <a href="tel:0745749722" class="flex items-center gap-2 bg-[#00A3E0]/10 text-[#003B93] px-3 py-2 rounded-xl hover:bg-[#00A3E0]/20 transition">
            <span>📞</span> <span class="tracking-wide">07 45 74 97 22</span>
          </a>
          <a href="#contact" class="bg-[#003B93] hover:bg-[#001A4E] text-white px-4 py-2 rounded-xl shadow-sm transition transform active:scale-95">
            Devis Gratuit
          </a>
        </div>
      </div>
    </nav>

    <div>
      <!-- HEADER -->
      <header class="bg-white border-b border-slate-100 py-12 px-6">
        <div class="max-w-6xl mx-auto text-center lg:text-left animate__animated animate__fadeIn">
          <div class="inline-flex gap-2 bg-blue-50 text-[#003B93] text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest mb-4">
            ✨ Laval & ses alentours
          </div>
          <h1 class="text-4xl md:text-6xl font-black text-[#001A4E] leading-[1.1] tracking-tight">
            Spécialiste du nettoyage de vitres à Laval
          </h1>
          <div class="h-1 w-20 bg-[#003B93] my-6 mx-auto lg:mx-0"></div>
          <p class="text-slate-600 text-lg md:text-xl font-bold max-w-3xl leading-relaxed">
            Fenêtres, baies vitrées, vérandas et vitrines : des vitres impeccables et sans traces, pour les particuliers comme pour les pros. Vous profitez de la vue, je m'occupe des vitres.
          </p>
        </div>
      </header>

      <main class="max-w-7xl mx-auto px-4 py-16">
        
        <!-- PRÉSENTATION -->
        <section class="reveal max-w-6xl mx-auto mb-24">
          <div class="bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden grid grid-cols-1 lg:grid-cols-2 items-center gap-12 p-8 md:p-12">
            
            <div class="space-y-6">
              <div class="inline-flex bg-blue-50 text-[#003B93] text-[10px] font-black px-3.5 py-1.5 rounded-full uppercase tracking-widest">
                👋 Faisons connaissance
              </div>
              <h2 class="text-3xl md:text-4xl font-black text-[#001A4E] leading-tight">
                Bonjour, moi c'est Maë
              </h2>
              <div class="h-1 w-12 bg-[#003B93]"></div>
              
              <div class="text-slate-600 space-y-4 text-base md:text-lg leading-relaxed font-medium">
                <p>
                  J'ai créé <strong>Maë Zéro Défaut</strong> à Laval pour vous libérer du temps. Avec moi, pas d'intermédiaire : je fais le devis, la prestation et le suivi, avec le goût du travail bien fait.
                </p>
              </div>
              
              <div class="pt-2">
                <a href="#contact" class="inline-flex items-center gap-3 bg-[#003B93] text-white font-black text-sm px-6 py-3 rounded-2xl hover:bg-[#001A4E] transition shadow-md">
                  <span>Me confier votre projet</span> <span>→</span>
                </a>
              </div>
            </div>

            <div class="w-full h-[450px] md:h-[550px] rounded-[2rem] overflow-hidden shadow-lg border-4 border-slate-50 relative group">
              <!-- Remplacer /mae-portrait.png par le nom exact de la nouvelle photo envoyée -->
              <img 
                src="/mae-portrait-nouveau.jpg" 
                alt="Maë - Maë Zéro Défaut" 
                class="w-full h-full object-cover group-hover:scale-102 transition duration-700"
                @error="$event.target.src = '/mae-portrait.png'"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-[#001A4E]/20 to-transparent pointer-events-none"></div>
            </div>

          </div>
        </section>

        <!-- BANDEAU CRÉDIT D'IMPÔT -->
        <section class="reveal bg-gradient-to-r from-[#003B93] to-[#001A4E] text-white p-8 md:p-12 rounded-[2.5rem] shadow-xl mb-24 text-center relative overflow-hidden">
          <span class="bg-[#00A3E0] text-white text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest shadow-md inline-block mb-4">
            🔥 Avantage Fiscal Particuliers
          </span>
          <h2 class="text-3xl md:text-5xl font-black tracking-tight max-w-3xl mx-auto leading-tight">
            Bénéficiez de 50 % de crédit d’impôt
          </h2>
          <p class="text-slate-200 text-lg md:text-xl mt-4 font-bold tracking-wide">
            sur les prestations éligibles (services à la personne)
          </p>
        </section>

        <!-- PRESTATIONS -->
        <div class="reveal text-center mb-12">
          <h2 class="text-3xl font-black text-[#001A4E] inline-block border-b-4 border-[#003B93] pb-3 px-4 uppercase tracking-tighter">
            Mes Prestations
          </h2>
        </div>

        <section class="reveal grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
          <div v-for="(service, index) in services" :key="index" class="bg-white rounded-3xl shadow-sm overflow-hidden border border-slate-100 flex flex-col group transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
            <div class="h-64 overflow-hidden relative">
              <img :src="service.image" :alt="service.title" class="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
              <span class="absolute top-6 left-6 bg-[#003B93] text-white text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest shadow-lg">{{ service.badge }}</span>
            </div>
            <div class="p-8 md:p-10 flex-grow flex flex-col justify-between">
              <div>
                <h3 class="text-2xl font-bold text-[#001A4E] mb-4">{{ service.title }}</h3>
                <p class="text-slate-500 leading-relaxed text-base font-medium whitespace-pre-line">
                  {{ service.description }}
                </p>
              </div>
              <div v-if="service.punchline" class="mt-6 pt-4 border-t border-slate-100 text-[#003B93] font-bold text-sm italic">
                {{ service.punchline }}
              </div>
            </div>
          </div>
        </section>

        <!-- BANDEAU : DEMANDE SPÉCIFIQUE -->
        <section class="reveal bg-blue-50 border-2 border-dashed border-[#003B93] rounded-[2.5rem] p-8 md:p-10 max-w-4xl mx-auto mb-24 text-center">
          <div class="text-3xl mb-3">🛠️</div>
          <h4 class="text-2xl font-black text-[#001A4E]">Besoin d’une prestation spécifique ?</h4>
          <p class="text-slate-600 font-medium mt-3 max-w-2xl mx-auto leading-relaxed text-base md:text-lg">
            Chaque besoin est différent. Parlez-nous de votre projet : nous étudions votre demande afin de vous proposer une solution adaptée lorsqu’elle entre dans notre domaine d’intervention.
          </p>
          <a href="#contact" class="inline-block bg-[#003B93] hover:bg-[#001A4E] text-white font-black text-xs tracking-wider px-6 py-3.5 rounded-2xl mt-6 transition shadow-md">
            CONTACTER MAE
          </a>
        </section>

        <!-- GALERIE EN IMAGES (SANS DOUBLONS) -->
        <section class="reveal mb-24 max-w-6xl mx-auto">
          <div class="text-center mb-8">
            <span class="text-[10px] uppercase font-black tracking-[0.2em] text-[#00A3E0]">En images</span>
            <h3 class="text-2xl font-black text-[#001A4E]">Maë Zéro Défaut en Action</h3>
          </div>
          <div class="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div v-for="(img, idx) in galleryImages" :key="idx" class="overflow-hidden rounded-2xl shadow-sm aspect-[4/3] group">
                <img 
                  :src="img" 
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  alt="Réalisation Maë Zéro Défaut" 
                />
              </div>
            </div>
          </div>
        </section>

        <!-- AVIS CLIENTS (JUSTE AVANT LE FORMULAIRE) -->
        <section class="reveal mb-24 max-w-6xl mx-auto">
          <div class="text-center mb-10">
            <span class="text-[10px] uppercase font-black tracking-[0.2em] text-[#00A3E0]">Témoignages</span>
            <h3 class="text-3xl font-black text-[#001A4E] mt-1">Ils m'ont fait confiance</h3>
            <p class="text-slate-500 font-medium mt-2">Quelques mots de clients qui ont retrouvé des vitres impeccables.</p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div 
              v-for="(avis, idx) in testimonials" 
              :key="idx" 
              class="bg-white p-7 md:p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between space-y-5"
            >
              <!-- En-tête étoiles -->
              <div class="text-amber-400 text-base tracking-widest">★★★★★</div>

              <!-- Texte centré verticalement avec taille adaptative -->
              <div class="flex-grow flex items-center">
                <p 
                  class="text-slate-600 font-medium italic"
                  :class="avis.text.length > 180 ? 'text-xs md:text-[13px] leading-relaxed' : 'text-sm md:text-base leading-relaxed'"
                >
                  « {{ avis.text }} »
                </p>
              </div>

              <!-- Pied de carte avec initiales -->
              <div class="pt-3 border-t border-slate-100 flex items-center gap-3">
                <div class="w-9 h-9 rounded-full bg-blue-50 text-[#003B93] font-black text-xs flex items-center justify-center shrink-0">
                  {{ avis.initials }}
                </div>
                <span class="text-xs font-bold text-[#001A4E] uppercase tracking-wider">Client vérifié</span>
              </div>
            </div>
          </div>
        </section>

        <!-- FORMULAIRE DE CONTACT -->
        <section id="contact" class="reveal bg-white rounded-[3rem] shadow-xl border border-slate-50 max-w-5xl mx-auto overflow-hidden grid grid-cols-1 md:grid-cols-5 mb-12 scroll-mt-24">
          
          <div class="p-8 md:p-12 md:col-span-3 space-y-5">
            <div class="mb-6">
              <h3 class="text-3xl font-black text-[#001A4E]">Un projet de nettoyage ?</h3>
              <p class="text-slate-400 text-sm mt-1 font-medium">Devis gratuit sous 48h maximum</p>
            </div>

            <form @submit.prevent="handleSubmit" class="space-y-4">
              <!-- Type de client -->
              <div class="space-y-1">
                <div class="grid grid-cols-2 gap-4">
                  <label class="flex items-center justify-center gap-2 p-3.5 rounded-2xl border cursor-pointer font-bold text-sm transition-all"
                         :class="form.clientType === 'particulier' ? 'border-[#003B93] bg-blue-50/50 text-[#003B93]' : 'border-slate-150 bg-slate-50 text-slate-500'">
                    <input type="radio" v-model="form.clientType" value="particulier" class="sr-only" />
                    <span>🏡</span> Particulier
                  </label>
                  <label class="flex items-center justify-center gap-2 p-3.5 rounded-2xl border cursor-pointer font-bold text-sm transition-all"
                         :class="form.clientType === 'professionnel' ? 'border-[#003B93] bg-blue-50/50 text-[#003B93]' : 'border-slate-150 bg-slate-50 text-slate-500'">
                    <input type="radio" v-model="form.clientType" value="professionnel" class="sr-only" />
                    <span>🏢</span> Professionnel
                  </label>
                </div>
              </div>

              <!-- Coordonnées -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="space-y-1">
                  <input v-model="form.name" type="text" required class="w-full px-4 py-3 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:outline-none focus:border-[#003B93] text-sm transition-all" placeholder="Nom / Prénom *" />
                </div>
                <div class="space-y-1">
                  <input v-model="form.phone" type="tel" required class="w-full px-4 py-3 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:outline-none focus:border-[#003B93] text-sm transition-all" placeholder="Téléphone *" />
                </div>
              </div>

              <div class="space-y-1">
                <input v-model="form.email" type="email" required class="w-full px-4 py-3 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:outline-none focus:border-[#003B93] text-sm transition-all" placeholder="Adresse Email *" />
              </div>

              <!-- Cases à cocher Prestations -->
              <div class="space-y-2 pt-1">
                <span class="block text-xs font-bold text-slate-500 uppercase tracking-wider">Prestation(s) souhaitée(s) :</span>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <label 
                    v-for="option in serviceOptions" 
                    :key="option" 
                    class="flex items-center gap-2.5 p-3 rounded-2xl border cursor-pointer text-xs font-bold transition-all"
                    :class="form.services.includes(option) ? 'border-[#003B93] bg-blue-50/50 text-[#003B93]' : 'border-slate-100 bg-slate-50 text-slate-600 hover:bg-slate-100/70'"
                  >
                    <input 
                      type="checkbox" 
                      :value="option" 
                      v-model="form.services" 
                      class="rounded text-[#003B93] focus:ring-[#003B93] w-4 h-4 accent-[#003B93]"
                    />
                    <span>{{ option }}</span>
                  </label>
                </div>
              </div>

              <!-- Message -->
              <div class="space-y-1">
                <textarea v-model="form.message" required rows="4" class="w-full px-4 py-3 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:outline-none focus:border-[#003B93] text-sm transition-all resize-none" placeholder="Précisez votre projet, surfaces... *"></textarea>
              </div>

              <button type="submit" :disabled="loading" class="w-full bg-[#001A4E] hover:bg-[#003B93] text-white font-black py-3.5 px-6 rounded-2xl text-sm transition-all active:scale-[0.98]">
                {{ loading ? 'ENVOI EN COURS...' : 'DEMANDER MON DEVIS GRATUIT' }}
              </button>
            </form>
          </div>

          <div class="bg-slate-900 md:col-span-2 relative min-h-[320px] md:min-h-full flex flex-col justify-between p-8 text-white overflow-hidden">
            <div class="absolute inset-0 opacity-35 pointer-events-none mix-blend-luminosity">
              <iframe width="100%" height="100%" frameborder="0" scrolling="no" src="https://www.openstreetmap.org/export/embed.html?bbox=-1.45%2C47.70%2C-0.05%2C48.45&amp;layer=mapnik&amp;marker=48.0705%2C-0.7712" class="w-full h-full object-cover"></iframe>
            </div>
            <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div class="w-48 h-48 rounded-full border-2 border-[#00A3E0] bg-[#00A3E0]/10 animate-pulse"></div>
            </div>
            <div class="relative z-10">
              <h4 class="text-2xl font-black tracking-tight">Zone d’intervention</h4>
            </div>
            <div class="relative z-10 bg-[#001A4E]/95 backdrop-blur-sm p-5 rounded-2xl border border-white/10 text-xs shadow-xl">
              <p class="leading-relaxed text-slate-200 font-semibold">
                J’interviens dans un rayon de <strong>30 km, avec les frais de déplacement inclus</strong>.
              </p>
              <p class="leading-relaxed text-slate-300 border-t border-white/10 pt-2 mt-2">
                Au-delà, je peux également me déplacer selon la prestation. N’hésitez pas à me contacter pour étudier votre demande.
              </p>
            </div>
          </div>
        </section>

      </main>
    </div>

    <!-- FOOTER -->
    <footer class="bg-[#001A4E] text-white py-12 border-t border-slate-900 text-center md:text-left">
      <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-between">
        <div class="space-y-1.5">
          <div class="text-xl font-black tracking-tighter uppercase mb-2">Maë Zéro Défaut</div>
          <p class="text-slate-300 text-xs font-medium">📍 205 boulevard des Trappistines, 53000 Laval - France</p>
          <p class="text-slate-400 text-xs font-medium">SIRET : 10221419400049 • Assurance Responsabilité Civile Professionnelle (RC Pro) incluse.</p>
        </div>
        <div class="flex flex-wrap justify-center md:justify-end gap-6 text-sm font-bold text-slate-300">
          <a href="tel:0745749722" class="hover:text-white transition">📞 07 45 74 97 22</a>
          <span class="hidden md:inline text-slate-600">|</span>
          <a href="mailto:maezerodefaut@gmail.com" class="hover:text-white transition">✉️ maezerodefaut@gmail.com</a>
        </div>
      </div>
    </footer>

  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'

const services = [
  {
    title: '1. Nettoyage de vitres',
    badge: 'Ma spécialité',
    image: '/vitres-mae.png',
    description: "Des vitres impeccables et sans traces, à l'intérieur comme à l'extérieur : fenêtres, baies vitrées, vérandas, velux et vitrines. Pour les particuliers comme pour les pros, en passage ponctuel ou régulier.",
    punchline: "Des vitres comme neuves, et jusqu'à 50 % pris en charge grâce au crédit d'impôt : pourquoi s'en priver ?"
  },
  {
    title: '2. Entretien des locaux',
    badge: 'Pro & Résidences',
    image: 'https://plus.unsplash.com/premium_photo-1683141112334-d7d404f6e716?auto=format&fit=crop&w=800&q=80',
    description: "Bureaux, commerces, cabinets, parties communes de résidences : un lieu propre et accueillant pour vos clients et vos équipes, à la fréquence qui vous arrange.",
    punchline: "Une bonne première impression, à chaque client qui passe la porte."
  },
  {
    title: '3. Remise en état & après travaux',
    badge: 'Particuliers & Pros',
    image: '/mae-nettoyage-apres-travaux.png',
    description: "Particulier ou professionnel, je remets votre logement ou votre local au propre après des travaux, un déménagement, une fin de location ou un Airbnb. Sols, vitres, cuisine, sanitaires : tout est nettoyé de fond en comble. Hors contamination biologique.",
    punchline: "Vous posez les cartons, je m'occupe du reste."
  },
  {
    title: '4. Nettoyage des extérieurs',
    badge: 'Terrasses & Panneaux',
    image: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=800&q=80',
    description: "Terrasses, mobilier de jardin, panneaux solaires faciles d'accès : votre extérieur retrouve tout son éclat.",
    punchline: "Une terrasse comme neuve, prête dès le premier rayon de soleil."
  }
]

// Galerie du bas sans doublons (remplacer par les chemins des nouvelles photos envoyées à part)
const galleryImages = [
  '/galerie-1.jpg',
  '/galerie-2.jpg',
  '/galerie-3.jpg'
]

// Bloc Avis Clients (3 avis maximum, faciles à mettre à jour)
const testimonials = [
  {
    initials: 'R.P.',
    text: "J'ai fait appel à ses services pour ma véranda et les fenêtres de ma maison. Prestation de qualité, Maé est très agréable et efficace, je recommande."
  },
  {
    initials: 'I.D.',
    text: "Maé Zéro Défaut est intervenu dans notre maison juste avant notre emménagement pour le nettoyage de toutes les vitres et du sol suite aux travaux de rénovation. Il est très méticuleux, attentionné et son travail est très bien. Après plusieurs mois de travaux, c'est très appréciable d'entrer dans une maison propre avec un agréable parfum, une belle attention. Je vous recommande vivement ses prestations. Merci."
  },
  {
    initials: 'J.M.',
    text: "Très bonne prestation et personne très agréable. Je recommande."
  }
]

const serviceOptions = [
  'Nettoyage de vitres',
  'Entretien des locaux',
  'Remise en état / après travaux',
  'Nettoyage des extérieurs',
  'Autre demande'
]

const loading = ref(false)
const form = reactive({ 
  clientType: 'particulier', 
  name: '', 
  phone: '', 
  email: '', 
  services: ['Nettoyage de vitres'], // Tableau pour les cases à cocher
  message: '' 
})

const handleSubmit = async () => {
  loading.value = true
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        ...form,
        // On envoie aussi une chaîne formatée au cas où ton API /api/contact attend un champ 'service' texte
        service: form.services.join(', ') || 'Non précisé'
      }
    })
    alert('✓ Message envoyé ! Je vous recontacte très vite.')
    Object.assign(form, { 
      clientType: 'particulier', 
      name: '', 
      phone: '', 
      email: '', 
      services: ['Nettoyage de vitres'], 
      message: '' 
    })
  } catch (err) {
    alert('Une erreur est survenue, merci de me contacter par téléphone.')
  }
  loading.value = false
}

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate__animated', 'animate__fadeInUp')
        entry.target.style.opacity = "1"
      }
    })
  }, { threshold: 0.1 })

  document.querySelectorAll('.reveal').forEach(el => {
    el.style.opacity = "0"
    observer.observe(el)
  })
})

useSeoMeta({
  title: 'Maë Zéro Défaut | Spécialiste du Nettoyage de Vitres & Entretien à Laval',
  description: 'Artisan propreté à Laval (53). Nettoyage de vitres, entretien des locaux, remise en état après travaux et nettoyage des extérieurs. 50% crédit d’impôt. Devis gratuit !',
  ogTitle: 'Maë Zéro Défaut - Spécialiste du Nettoyage de Vitres à Laval',
  ogDescription: 'Nettoyage de vitres, entretien des locaux, remise en état et extérieurs à Laval et ses alentours. Bénéficiez de 50% de crédit d’impôt.',
  ogImage: '/logo.jpeg',
  ogUrl: 'https://mae-zero-defaut.fr',
  ogType: 'website',
  ogLocale: 'fr_FR',
  keywords: 'nettoyage vitres laval, entreprise nettoyage laval, entretien locaux laval, nettoyage terrasse laval, credit impot nettoyage laval',
})
</script>

<style scoped>
.reveal { --animate-duration: 0.7s; }
html { scroll-behavior: smooth; }
</style>