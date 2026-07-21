<template>
  <div class="bg-[#F8FAFC] text-slate-800 font-sans min-h-screen flex flex-col justify-between overflow-x-hidden pt-[76px] md:pt-[88px]">
    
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
      <header class="bg-white border-b border-slate-100 py-12 px-6">
        <div class="max-w-6xl mx-auto text-center lg:text-left animate__animated animate__fadeIn">
          <div class="inline-flex gap-2 bg-blue-50 text-[#003B93] text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest mb-4">
            ✨ Laval & ses alentours
          </div>
          <h1 class="text-4xl md:text-6xl font-black text-[#001A4E] leading-[1.1] tracking-tight">
            Votre Expert Propreté
          </h1>
          <div class="h-1 w-20 bg-[#003B93] my-6 mx-auto lg:mx-0"></div>
          <p class="text-slate-500 text-lg md:text-xl font-semibold max-w-2xl leading-relaxed">
            Un service artisanal de nettoyage, fiable, soigné et à l’écoute de vos besoins.
          </p>
        </div>
      </header>

      <main class="max-w-7xl mx-auto px-4 py-16">
        
        <section class="reveal max-w-6xl mx-auto mb-24">
          <div class="bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden grid grid-cols-1 lg:grid-cols-2 items-center gap-12 p-8 md:p-12">
            
            <div class="space-y-6">
              <div class="inline-flex bg-blue-50 text-[#003B93] text-[10px] font-black px-3.5 py-1.5 rounded-full uppercase tracking-widest">
                👋 Faisons connaissance
              </div>
              <h2 class="text-3xl md:text-4xl font-black text-[#001A4E] leading-tight">
                Bonjour, moi c'est Mae Seite Massard
              </h2>
              <div class="h-1 w-12 bg-[#003B93]"></div>
              
              <div class="text-slate-600 space-y-4 text-base md:text-lg leading-relaxed font-medium">
                <p>
                  J’ai créé <strong>Maë Zéro Défaut</strong> avec une idée simple : construire une entreprise sur le long terme en proposant des prestations de qualité, adaptées aux besoins de chaque client.
                </p>
                <p>
                  Parce que chaque demande est différente, je prends le temps d’apporter une solution adaptée, avec sérieux, proximité et le souci du travail bien fait.
                </p>
                <p class="text-[#003B93] font-bold">
                  Merci de votre confiance. Il ne vous reste plus qu’à cliquer pour que je puisse vous accompagner dans votre projet. À bientôt.
                </p>
              </div>
              
              <div class="pt-2">
                <a href="#contact" class="inline-flex items-center gap-3 bg-[#003B93] text-white font-black text-sm px-6 py-3 rounded-2xl hover:bg-[#001A4E] transition shadow-md">
                  <span>Me confier votre projet</span> <span>→</span>
                </a>
              </div>
            </div>

            <div class="w-full h-[450px] md:h-[550px] rounded-[2rem] overflow-hidden shadow-lg border-4 border-slate-50 relative group">
              <img 
                src="/mae-portrait.png" 
                alt="Mae Seite Massard - Maë Zéro Défaut" 
                class="w-full h-full object-cover group-hover:scale-102 transition duration-700"
                @error="$event.target.src = 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&h=1000&q=80'"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-[#001A4E]/20 to-transparent pointer-events-none"></div>
            </div>

          </div>
        </section>

        <section class="reveal bg-gradient-to-r from-[#003B93] to-[#001A4E] text-white p-8 md:p-12 rounded-[2.5rem] shadow-xl mb-24 text-center relative overflow-hidden">
          <span class="bg-[#00A3E0] text-white text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest shadow-md inline-block mb-4">
            🔥 Avantage Fiscal Particuliers
          </span>
          <h2 class="text-3xl md:text-5xl font-black tracking-tight max-w-3xl mx-auto leading-tight">
            Bénéficiez de 50 % de crédit d’impôt
          </h2>
          <p class="text-slate-200 text-lg md:text-xl mt-4 font-bold tracking-wide">
            sur les prestations éligibles
          </p>
          <p class="text-[11px] text-slate-400 mt-6 italic">* selon la législation en vigueur</p>
        </section>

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

        <section class="reveal bg-blue-50 border-2 border-dashed border-[#003B93] rounded-[2.5rem] p-8 md:p-10 max-w-4xl mx-auto mb-24 text-center">
          <div class="text-3xl mb-3">🛠️</div>
          <h4 class="text-2xl font-black text-[#001A4E]">Une demande particulière ? Parlons-en !</h4>
          <p class="text-slate-600 font-medium mt-3 max-w-2xl mx-auto leading-relaxed">
            Vous ne trouvez pas exactement la prestation que vous recherchez ? Aucun problème. Chaque besoin est différent, c’est pourquoi je prends le temps d’échanger avec vous afin de comprendre vos attentes et de vous proposer une solution adaptée.
          </p>
          <p class="text-[#003B93] font-bold italic mt-4">
            Que votre demande soit ponctuelle ou plus spécifique, n’hésitez pas à me contacter : je serai ravi d’en discuter avec vous. Le plus simple reste encore d’en parler. 😉
          </p>
          <a href="#contact" class="inline-block bg-[#003B93] hover:bg-[#001A4E] text-white font-black text-xs tracking-wider px-6 py-3.5 rounded-2xl mt-6 transition shadow-md">
            CONTACTER MAE
          </a>
        </section>

        <section class="reveal mb-24 max-w-6xl mx-auto">
          <div class="text-center mb-6">
            <span class="text-[10px] uppercase font-black tracking-[0.2em] text-[#00A3E0]">En images</span>
            <h3 class="text-2xl font-black text-[#001A4E]">Maë Zéro Défaut en Action</h3>
          </div>
          <div class="w-full overflow-hidden bg-white py-6 rounded-3xl border border-slate-100 shadow-sm relative before:absolute before:left-0 before:top-0 before:bottom-0 before:w-16 before:bg-gradient-to-r before:from-white before:to-transparent before:z-10 after:absolute after:right-0 after:top-0 after:bottom-0 after:w-16 after:bg-gradient-to-l after:from-white after:to-transparent after:z-10">
            <div class="flex gap-6 animate-marquee whitespace-nowrap">
              <img v-for="(img, idx) in marqueeImages" :key="idx" :src="img" class="h-40 w-60 object-cover rounded-2xl inline-block shadow-sm hover:scale-105 transition-transform duration-300" alt="Actualité chantier propreté" />
              <img v-for="(img, idx) in marqueeImages" :key="'dup-'+idx" :src="img" class="h-40 w-60 object-cover rounded-2xl inline-block shadow-sm" alt="Actualité chantier propreté" />
            </div>
          </div>
        </section>

        <section id="contact" class="reveal bg-white rounded-[3rem] shadow-xl border border-slate-50 max-w-5xl mx-auto overflow-hidden grid grid-cols-1 md:grid-cols-5 mb-12 scroll-mt-24">
          
          <div class="p-8 md:p-12 md:col-span-3 space-y-5">
            <div class="mb-6">
              <h3 class="text-3xl font-black text-[#001A4E]">Un projet de nettoyage ?</h3>
              <p class="text-slate-400 text-sm mt-1 font-medium">Devis gratuit sous 48h maximum</p>
            </div>

            <form @submit.prevent="handleSubmit" class="space-y-4">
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

              <div class="space-y-1">
                <select v-model="form.service" class="w-full px-4 py-3 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:outline-none focus:border-[#003B93] text-sm transition-all cursor-pointer">
                  <option value="vitres">Nettoyage de vitres et vitreries</option>
                  <option value="travaux">Nettoyage après travaux et fin de chantier</option>
                  <option value="location">Remise en état & nettoyage complet</option>
                  <option value="bureaux">Entretien régulier des bureaux & locaux</option>
                  <option value="autre">Une demande particulière / Sur-mesure</option>
                </select>
              </div>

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

    <footer class="bg-[#001A4E] text-white py-12 border-t border-slate-900 text-center md:text-left">
      <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-between">
        <div>
          <div class="text-xl font-black tracking-tighter uppercase mb-2">Maë Zéro Défaut</div>
          <p class="text-slate-400 text-xs font-medium">Laval, Mayenne. Assurance Responsabilité Civile Professionnelle (RC Pro) incluse.</p>
        </div>
        <div class="flex flex-wrap justify-center md:justify-end gap-6 text-sm font-bold text-slate-300">
          <a href="tel:0745749722" class="hover:text-white">📞 07 45 74 97 22</a>
          <span class="hidden md:inline">|</span>
          <span>✉️ maezerodefaut@gmail.com</span>
        </div>
      </div>
    </footer>

  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'

const services = [
  {
    title: 'Nettoyage de vitres et vitreries',
    badge: 'Pro & Particuliers',
    // C'est ici qu'il mettra sa photo dédiée aux vitres, exemple : '/vitres-mae.jpeg'
    image: '/vitres-mae.png',
    description: 'Parce que des vitres propres font toute la différence, j’interviens pour le nettoyage de vos fenêtres, baies vitrées, vérandas, verrières, vitrines de magasins et locaux professionnels. Que ce soit en intérieur ou en extérieur, chaque intervention est réalisée avec soin pour vous offrir un résultat impeccable.',
    punchline: 'Et promis, vous regarderez le paysage… pas les traces !'
  },
  {
    title: 'Nettoyage après travaux et fin de chantier',
    badge: 'Chantiers',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80',
    description: 'Après des travaux ou une rénovation, il reste souvent beaucoup de poussière et de résidus. J’interviens pour remettre les lieux en état en éliminant les poussières fines, les traces, les résidus et les salissures, afin de vous rendre un espace propre, sain et prêt à être utilisé.',
    punchline: 'À vous de profiter du résultat… sans passer par la case ménage !'
  },
  {
    title: 'Remise en état & nettoyage complet',
    badge: 'Logements & Pro',
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80',
    description: 'Que ce soit avant une vente, une location, après un déménagement, entre deux locations saisonnières (Airbnb, gîtes…) ou simplement pour redonner une seconde vie à vos espaces, j’interviens pour réaliser un nettoyage complet et soigné. Maison, appartement, garage, parking ou local professionnel : chaque prestation est adaptée à vos besoins afin de vous rendre des lieux propres, accueillants et prêts à être utilisés.',
    punchline: 'Parce qu’un bon nettoyage, ça ne s’explique pas… ça se voit.'
  },
  {
    title: 'Entretien régulier des bureaux & locaux',
    badge: 'Entreprises',
    image: 'https://plus.unsplash.com/premium_photo-1683141112334-d7d404f6e716?auto=format&fit=crop&w=800&q=80',
    description: 'Un environnement propre, c’est un environnement où l’on se sent bien. J’assure l’entretien régulier ou ponctuel de vos bureaux, locaux professionnels, commerces, halls d’immeubles, parties communes de copropriétés, cabinets, open spaces et salles de réunion, en m’adaptant à votre activité et à vos besoins afin de vous garantir des espaces toujours propres, agréables et bien entretenus.',
    punchline: 'Parce qu’on travaille toujours mieux dans un environnement propre.'
  }
]

// Photos d'attente cohérentes pour le bandeau d'actualité défilant
const marqueeImages = [
  'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=500&q=80', // Karcher / Eau
  'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=500&q=80', // Sol propre
  'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=500&q=80', // Vitres raclette
]

const loading = ref(false)
const form = reactive({ clientType: 'particulier', name: '', phone: '', email: '', service: 'vitres', message: '' })

const handleSubmit = async () => {
  loading.value = true
  try {
    // Envoi des données à ta route API Nuxt
    await $fetch('/api/contact', {
      method: 'POST',
      body: form
    })
    alert('✓ Message envoyé ! Je vous recontacte très vite.')
    // Réinitialisation du formulaire
    Object.assign(form, { clientType: 'particulier', name: '', phone: '', email: '', service: 'vitres', message: '' })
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
  // Titre qui apparaît dans les onglets et les recherches Google (Max 60 caractères)
  title: 'Maë Zéro Défaut | Nettoyage & Entretien Professionnel à Laval',
  
  // Description qui apparaît sous le titre dans Google (Max 155 caractères)
  description: 'Artisan propreté à Laval et en Mayenne (53). Nettoyage de vitres, fin de chantier, locaux pro et remise en état. 50% de crédit d’impôt. Devis gratuit sous 48h !',
  
  // Balises OpenGraph (Aperçus quand tu partages le lien sur WhatsApp, Facebook, iMessage)
  ogTitle: 'Maë Zéro Défaut - Artisan Propreté à Laval',
  ogDescription: 'Services de nettoyage sur-mesure pour particuliers et professionnels en Mayenne. Bénéficiez de 50% de crédit d’impôt.',
  ogImage: '/logo.jpeg', // L'image qui s'affiche lors du partage
  ogUrl: 'https://mae-zero-defaut.fr', // Remplace par ton domaine officiel
  ogType: 'website',
  ogLocale: 'fr_FR',
  
  // Mots-clés principaux pour guider Google
  keywords: 'nettoyage laval, entreprise de nettoyage mayenne, nettoyage vitres laval, fin de chantier laval, credit impot nettoyage',
})
</script>

<style scoped>
.reveal { --animate-duration: 0.7s; }
html { scroll-behavior: smooth; }

/* Styles spécifiques pour le bandeau d'actualité défilant (Marquee) */
@keyframes marquee {
  0% { transform: translateX(0%); }
  100% { transform: translateX(-50%); }
}
.animate-marquee {
  display: flex;
  width: max-content;
  animation: marquee 25s linear infinite;
}
.animate-marquee:hover {
  animation-play-state: paused;
}
</style>