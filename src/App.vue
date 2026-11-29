<script setup>
import { ref, computed, watchEffect } from 'vue'
import TopBar from './components/TopBar.vue'
import HeroBoardingCard from './components/HeroBoardingCard.vue'
import ExtraInfoSection from './components/ExtraInfoSection.vue'
import ProjectGridSection from './components/ProjectGridSection.vue'
import ProjectModal from './components/ProjectModal.vue'
import LiveDemoModal from './components/LiveDemoModal.vue'
import SocialMediaSection from './components/SocialMediaSection.vue'
import ContactSection from './components/ContactSection.vue'
import FrontendKitPage from './components/FrontendKit/FrontendKitPage.vue'

const theme = ref('orange')
const category = ref('all')
const activePage = ref('portfolio')
const selectedProject = ref(null)
const demoProject = ref(null)

const themePresets = {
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
  const preset = themePresets[theme.value] || themePresets.orange
  const root = document.documentElement
  root.style.setProperty('--accent', preset.accent)
  root.style.setProperty('--accent-soft', preset.soft)
  root.style.setProperty('--accent-ring', preset.ring)
})

const themeOptions = [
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
      v-model:theme="theme"
      v-model:category="category"
      :theme-options="themeOptions"
      :category-options="categoryOptions"
      :active-page="activePage"
      @navigate="activePage = $event"
    />

    <main v-if="activePage === 'frontend-kit'">
      <FrontendKitPage @back="activePage = 'portfolio'" />
    </main>

    <main v-else>
      <HeroBoardingCard :profile="profile" :highlights="highlights" />

      <ExtraInfoSection :extra-info="extraInfo" />

      <ProjectGridSection
        :projects="filteredProjects"
        :active-category="category"
        @select-project="selectedProject = $event"
        @preview-demo="demoProject = $event"
        @reset-filter="category = 'all'"
      />

      <SocialMediaSection />

      <ContactSection email="taofikdimas@gmail.com" />
    </main>

    <ProjectModal
      :project="selectedProject"
      @close="selectedProject = null"
    />

    <LiveDemoModal
      :project="demoProject"
      @close="demoProject = null"
    />
  </div>
</template>
