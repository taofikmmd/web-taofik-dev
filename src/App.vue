<script setup>
import { ref, computed, watchEffect, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import TopBar from './components/TopBar.vue'
import BottomNav from './components/BottomNav.vue'
import HeroBoardingCard from './components/HeroBoardingCard.vue'
import ExtraInfoSection from './components/ExtraInfoSection.vue'
import ProjectGridSection from './components/ProjectGridSection.vue'
import ProjectModal from './components/ProjectModal.vue'
import LiveDemoModal from './components/LiveDemoModal.vue'
import SocialMediaSection from './components/SocialMediaSection.vue'
import ContactSection from './components/ContactSection.vue'
import FrontendKitPage from './components/FrontendKit/FrontendKitPage.vue'
import MacNotificationCenter from './components/AppleShell/MacNotificationCenter.vue'
import MessageModal from './components/PrivateMessage/MessageModal.vue'
import PinModal from './components/PrivateMessage/PinModal.vue'
import TaofikInboxPage from './components/PrivateMessage/TaofikInboxPage.vue'
import { useMacNotifications } from './composables/useMacNotifications'
import { usePrivateMessages } from './composables/usePrivateMessages'

const theme = ref('spotify')
const isDark = ref(localStorage.getItem('taofik_dark_mode') !== 'false')
const category = ref('all')
const activePage = ref(localStorage.getItem('taofik_active_page') || 'portfolio')
const activeSection = ref('ringkasan')

watchEffect(() => {
  localStorage.setItem('taofik_active_page', activePage.value)
})

watchEffect(() => {
  localStorage.setItem('taofik_dark_mode', String(isDark.value))
  document.documentElement.classList.toggle('dark', isDark.value)
})
const selectedProject = ref(null)
const demoProject = ref(null)
const messageModalOpen = ref(false)
const pinModalOpen = ref(false)

const {
  activeNotifications,
  history: notificationHistory,
  historyOpen: notificationHistoryOpen,
  notify,
  dismissNotification,
  clearHistory,
  toggleHistory
} = useMacNotifications()

const {
  threads: privateThreads,
  visitorThread,
  isCloudConfigured,
  syncError,
  refreshMessages,
  sendMessageFromVisitor,
  replyAsTaofik,
  deleteThread
} = usePrivateMessages(
  (replyText) => {
    const preview = replyText?.startsWith('__AUDIO__:') ? '🎤 Pesan suara' : replyText
    notify({
      app: 'Pesan Baru',
      title: `TAOFIK: ${preview}`,
      message: 'Klik untuk membuka percakapan dan membalas.',
      icon: 'bi bi-chat-heart-fill',
      action: 'open-message'
    })
  },
  (senderName, text) => {
    if (activePage.value !== 'inbox' && localStorage.getItem('taofik_admin_unlocked') !== 'true') {
      return
    }
    const preview = text?.startsWith('__AUDIO__:') ? '🎤 Pesan suara' : text
    notify({
      app: 'Inbox Admin',
      title: `${senderName}: ${preview}`,
      message: 'Pesan baru masuk ke Inbox TAOFIK.',
      icon: 'bi bi-envelope-fill'
    })
  }
)

function handleCategoryChange(nextCategory) {
  category.value = nextCategory
  const found = categoryOptions.find((c) => c.value === nextCategory)
  notify({
    app: 'Filter',
    title: 'Kategori Diperbarui',
    message: `Menampilkan: ${found ? found.label : nextCategory}.`,
    icon: 'bi bi-funnel-fill'
  })
}

function handleThemeChange(nextTheme) {
  theme.value = nextTheme
  const found = themeOptions.find((t) => t.value === nextTheme)
  notify({
    app: 'Appearance',
    title: 'Tema Warna Aktif',
    message: `Aksen diubah ke ${found ? found.label : nextTheme}.`,
    icon: 'bi bi-palette-fill'
  })
}

function handlePreviewDemo(project) {
  demoProject.value = project
  notify({
    app: 'Safari Preview',
    title: project.demoLabel || 'Live Demo',
    message: `Membuka preview ${project.title}.`,
    icon: 'bi bi-window-fullscreen'
  })
}

function handleUnlockAdmin() {
  localStorage.setItem('taofik_admin_unlocked', 'true')
  pinModalOpen.value = false
  activePage.value = 'inbox'
}

gsap.registerPlugin(ScrollTrigger)

let gsapCtx = null
let sectionObserver = null
let lenisInstance = null
let lenisTicker = null

function splitWordsForReveal(el) {
  if (!el || el.dataset.splitDone === 'true') return []
  const text = el.textContent?.trim() || ''
  if (!text) return []
  el.dataset.splitDone = 'true'
  const words = text.split(/\s+/)
  el.innerHTML = words
    .map(
      (word) =>
        `<span class="gsap-word-wrap"><span class="gsap-word">${word}</span></span>`
    )
    .join(' ')
  return Array.from(el.querySelectorAll('.gsap-word'))
}

onMounted(() => {
  lenisInstance = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
  })

  lenisInstance.on('scroll', ScrollTrigger.update)
  lenisTicker = (time) => {
    lenisInstance?.raf(time * 1000)
  }
  gsap.ticker.add(lenisTicker)
  gsap.ticker.lagSmoothing(0)

  sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeSection.value = entry.target.id
        }
      }
    },
    { rootMargin: '-35% 0px -55% 0px' }
  )

  document.querySelectorAll('#ringkasan, #info-tambahan, #karya, #media').forEach((el) => {
    sectionObserver.observe(el)
  })

  gsapCtx = gsap.context(() => {
    gsap.fromTo(
      '#ringkasan',
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity' }
    )

    gsap.utils.toArray('.gsap-word-reveal').forEach((heading) => {
      const wordSpans = splitWordsForReveal(heading)
      if (!wordSpans.length) return
      gsap.fromTo(
        wordSpans,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: heading,
            start: 'top 90%',
            once: true
          }
        }
      )
    })

    gsap.utils.toArray('#info-tambahan, #kontak').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            once: true
          }
        }
      )
    })
  })
})

onUnmounted(() => {
  sectionObserver?.disconnect()
  gsapCtx?.revert()
  if (lenisTicker) {
    gsap.ticker.remove(lenisTicker)
  }
  lenisInstance?.destroy()
})

const themePresets = {
  spotify: {
    accent: '#1DB954',
    soft: 'rgba(29, 185, 84, 0.16)',
    ring: 'rgba(29, 185, 84, 0.42)'
  },
  orange: {
    accent: '#F48221',
    soft: 'rgba(244, 130, 33, 0.14)',
    ring: 'rgba(244, 130, 33, 0.35)'
  },
  crimson: {
    accent: '#BB1716',
    soft: 'rgba(187, 23, 22, 0.14)',
    ring: 'rgba(187, 23, 22, 0.35)'
  },
  emerald: {
    accent: '#059669',
    soft: 'rgba(5, 150, 105, 0.14)',
    ring: 'rgba(5, 150, 105, 0.35)'
  },
  sky: {
    accent: '#0284C7',
    soft: 'rgba(2, 132, 199, 0.14)',
    ring: 'rgba(2, 132, 199, 0.35)'
  }
}

watchEffect(() => {
  const preset = themePresets[theme.value] || themePresets.spotify
  const root = document.documentElement
  root.style.setProperty('--accent', preset.accent)
  root.style.setProperty('--accent-soft', preset.soft)
  root.style.setProperty('--accent-ring', preset.ring)
})

const themeOptions = [
  { value: 'spotify', label: 'Spotify Green', dot: '#1DB954' },
  { value: 'orange', label: 'Warm Orange', dot: '#F48221' },
  { value: 'crimson', label: 'Crimson Red', dot: '#BB1716' },
  { value: 'emerald', label: 'Emerald', dot: '#059669' },
  { value: 'sky', label: 'Sky Blue', dot: '#0284C7' }
]

const categoryOptions = [
  { value: 'all', label: 'Semua Kategori', dot: '#71717A' },
  { value: 'web', label: 'Web & UI', dot: '#F48221' },
  { value: 'tool', label: 'Tools & Otomasi', dot: '#059669' },
  { value: 'media', label: 'Visual & Media', dot: '#0284C7' }
]

const profile = {
  name: 'Taofik Muhammad Dimas',
  code: 'SMD-26',
  status: 'Tersedia untuk proyek & kolaborasi',
  headline: 'Membangun antarmuka web yang rapi, cepat, dan fungsional.',
  summary: 'Mahasiswa Informatika dan pengembang web yang fokus pada antarmuka bersih, struktur komponen modular, serta pengalaman pengguna yang mudah dipahami.',
  route: 'Cimanggung → Sumedang',
  role: 'Web & Frontend Developer'
}

const highlights = [
  { label: 'Fokus Utama', value: 'Vue 3 & Tailwind' },
  { label: 'Gaya Kerja', value: 'Modular & Bersih' },
  { label: 'Layanan', value: 'Pembuatan Website' },
  { label: 'Domisili', value: 'Jawa Barat' }
]

const extraInfo = {
  title: 'Informasi Tambahan',
  subtitle: 'Ruang khusus untuk detail pelengkap yang ingin kamu tampilkan',
  badge: 'Catatan',
  items: []
}

const projects = [
  {
    id: 1,
    title: 'Template Dashboard Modular',
    category: 'web',
    categoryLabel: 'Web & UI',
    year: '2026',
    summary: 'Kerangka dashboard admin berbasis komponen dengan navigasi terstruktur, modal CRUD, dan visualisasi data.',
    details: 'Dirancang dengan pendekatan komponen terpisah agar mudah dikembangkan kembali untuk berbagai kebutuhan aplikasi web dan panel administrasi.',
    stack: ['Vue 3', 'Tailwind CSS', 'Chart'],
    demoUrl: 'https://dashboard-template-delta-black.vercel.app/',
    thumbnail: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fdashboard-template-delta-black.vercel.app%2F?w=800',
    downloadUrl: '/downloads/template-dashboard-modular.zip'
  },
  {
    id: 2,
    title: 'Dashboard Keuangan Pribadi',
    category: 'web',
    categoryLabel: 'Web & UI',
    year: '2026',
    summary: 'Pencatatan pemasukan dan pengeluaran harian, mingguan, hingga bulanan dengan tampilan ringkas.',
    details: 'Membantu memantau arus kas secara sederhana tanpa tabel yang membingungkan, dilengkapi ringkasan periode yang mudah dibaca.',
    stack: ['Vue 3', 'Tailwind CSS', 'State'],
    demoUrl: 'https://financialweb-eight.vercel.app/',
    thumbnail: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Ffinancialweb-eight.vercel.app%2F?w=800',
    downloadUrl: '/downloads/dashboard-keuangan-pribadi.zip'
  },
  {
    id: 3,
    title: 'Penjadwal Tangkap Layar Dashboard',
    category: 'tool',
    categoryLabel: 'Tools & Otomasi',
    year: '2026',
    summary: 'Utilitas otomatis untuk mengambil tangkapan layar halaman web secara berkala sesuai jadwal yang ditentukan.',
    details: 'Mengotomatiskan proses pemantauan visual berkala sehingga tim dapat meninjau tampilan status tanpa harus mengecek satu per satu secara manual.',
    stack: ['Python', 'FastAPI', 'Playwright']
  },
  {
    id: 4,
    title: 'Editor Klip & Sorotan Browser',
    category: 'media',
    categoryLabel: 'Visual & Media',
    year: '2026',
    summary: 'Prototipe pengolah visual dan potongan klip langsung di peramban dengan kontrol tata letak instan.',
    details: 'Mengeksplorasi pemrosesan grafis dan audio di sisi klien agar proses pembuatan klip pendek terasa ringan dan langsung terlihat hasilnya.',
    stack: ['HTML5 Canvas', 'Web Audio', 'MediaRecorder']
  },
  {
    id: 5,
    title: 'Portal Informasi Desa & UMKM',
    category: 'web',
    categoryLabel: 'Web & UI',
    year: '2026',
    summary: 'Halaman informasi warga yang memadukan daftar usaha lokal dan peta lokasi interaktif.',
    details: 'Menyajikan data potensi wilayah dan direktori usaha kecil dalam tata letak yang ramah dibuka di ponsel maupun layar lebar.',
    stack: ['Web', 'Leaflet', 'Responsive UI'],
    demoUrl: 'https://desasukamajurancakalong.com/',
    thumbnail: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fdesasukamajurancakalong.com%2F?w=800',
    demoLabel: 'Preview',
    demoIcon: 'bi bi-eye'
  },
  {
    id: 6,
    title: 'Layanan Website Kustom',
    category: 'tool',
    categoryLabel: 'Tools & Otomasi',
    year: '2026',
    summary: 'Pembuatan situs profil, katalog, dan aplikasi web ringan sesuai kebutuhan pengguna atau klien.',
    details: 'Fokus pada kejelasan alur, kecepatan muat, serta tampilan yang konsisten di berbagai ukuran layar.',
    stack: ['Laravel', 'Vue 3', 'Tailwind CSS']
  }
]

const filteredProjects = computed(() => {
  if (category.value === 'all') return projects
  return projects.filter((item) => item.category === category.value)
})
</script>

<template>
  <div id="top" class="min-h-screen text-zinc-900">
    <TopBar
      :theme="theme"
      :category="category"
      :theme-options="themeOptions"
      :category-options="categoryOptions"
      :active-page="activePage"
      :notification-count="notificationHistory.length"
      :is-dark="isDark"
      @update:theme="handleThemeChange"
      @update:category="handleCategoryChange"
      @navigate="activePage = $event"
      @toggle-notifications="toggleHistory"
      @toggle-dark="isDark = !isDark"
      @open-pin="pinModalOpen = true"
      @open-message="messageModalOpen = true"
    />

    <MacNotificationCenter
      :notifications="activeNotifications"
      :history="notificationHistory"
      :history-open="notificationHistoryOpen"
      @dismiss="dismissNotification"
      @clear-history="clearHistory"
      @close-history="notificationHistoryOpen = false"
      @notification-click="messageModalOpen = true"
    />

    <main v-if="activePage === 'frontend-kit'" class="pb-24">
      <FrontendKitPage @back="activePage = 'portfolio'" />
    </main>

    <main v-else-if="activePage === 'inbox'" class="pb-24">
      <TaofikInboxPage
        :threads="privateThreads"
        :is-cloud-configured="isCloudConfigured"
        :sync-error="syncError"
        @back="activePage = 'portfolio'"
        @reply="({ threadId, text }) => replyAsTaofik(threadId, text)"
        @refresh="refreshMessages"
        @delete-thread="deleteThread"
      />
    </main>

    <main v-else class="pb-24">
      <HeroBoardingCard :profile="profile" :highlights="highlights" />

      <ExtraInfoSection :extra-info="extraInfo" />

      <ProjectGridSection
        :projects="filteredProjects"
        :active-category="category"
        @select-project="selectedProject = $event"
        @preview-demo="handlePreviewDemo"
        @reset-filter="handleCategoryChange('all')"
      />

      <SocialMediaSection />

      <ContactSection
        email="taofikdimas@gmail.com"
        @copied-email="(val) => notify({ app: 'Clipboard', title: 'Email Tersalin', message: `${val} siap ditempel.`, icon: 'bi bi-check-circle-fill' })"
      />
    </main>

    <ProjectModal
      :project="selectedProject"
      @close="selectedProject = null"
    />

    <LiveDemoModal
      :project="demoProject"
      @close="demoProject = null"
    />

    <BottomNav
      :active-page="activePage"
      :active-section="activeSection"
      @navigate="activePage = $event"
      @open-message="messageModalOpen = true"
    />

    <MessageModal
      :open="messageModalOpen"
      :thread="visitorThread"
      @close="messageModalOpen = false"
      @send="(payload) => { sendMessageFromVisitor(payload); notify({ app: 'Pesan', title: 'Pesan Terkirim', message: 'Pesan kamu sudah dikirim ke TAOFIK.', icon: 'bi bi-send-check-fill' }) }"
    />

    <PinModal
      :open="pinModalOpen"
      @close="pinModalOpen = false"
      @unlock="handleUnlockAdmin"
    />
  </div>
</template>
