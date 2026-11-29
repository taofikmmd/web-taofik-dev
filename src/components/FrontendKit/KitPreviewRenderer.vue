<script setup>
import { computed, reactive, ref } from 'vue'

defineProps({
  componentId: {
    type: String,
    required: true
  }
})

const gridCols = ref(3)
const cardVariant = ref('artikel')
const mobileNavOpen = ref(false)
const activeTab = ref('ringkasan')
const currentPage = ref(1)
const currentStep = ref(2)
const showPassword = ref(false)
const loginState = reactive({ email: '', password: '', message: '' })
const selectOpen = ref(false)
const selectedOption = ref('Pilih Kategori')
const hoveredOption = ref(null)
const searchQuery = ref('')
const switchOn = ref(true)
const tableQuery = ref('')
const tableStatus = ref('all')
const toastVisible = ref(false)
const modalOpen = ref(false)
const drawerOpen = ref(false)
const accordionOpen = ref(0)

const selectOptions = ['Warm Orange', 'Crimson Red', 'Emerald Green', 'Sky Blue']

const tableRows = [
  { name: 'Template Dashboard Modular', category: 'Web & UI', status: 'Aktif' },
  { name: 'Dashboard Keuangan Pribadi', category: 'Web & UI', status: 'Aktif' },
  { name: 'Portal Informasi Desa', category: 'Web & UI', status: 'Aktif' },
  { name: 'Penjadwal Tangkap Layar', category: 'Tools', status: 'Arsip' }
]

const filteredRows = computed(() => {
  const q = tableQuery.value.trim().toLowerCase()
  return tableRows.filter((row) => {
    const matchesQuery = !q || row.name.toLowerCase().includes(q) || row.category.toLowerCase().includes(q)
    const matchesStatus = tableStatus.value === 'all' || row.status.toLowerCase() === tableStatus.value
    return matchesQuery && matchesStatus
  })
})

function handleLoginSubmit() {
  if (!loginState.email.includes('@') || loginState.password.length < 6) {
    loginState.message = 'Masukkan email valid dan password minimal 6 karakter.'
    return
  }
  loginState.message = 'Login berhasil divalidasi!'
}
</script>

<template>
  <div class="w-full">
    <div v-if="componentId === 'responsive-grid'" class="space-y-4">
      <div class="flex flex-wrap items-center gap-2">
        <span class="text-xs font-semibold text-zinc-500">Jumlah Kolom:</span>
        <button
          v-for="col in [2, 3, 4]"
          :key="col"
          type="button"
          @click="gridCols = col"
          class="rounded-lg px-3 py-1 text-xs font-bold transition cursor-pointer"
          :style="gridCols === col ? { backgroundColor: 'var(--accent)', color: '#fff' } : {}"
          :class="gridCols === col ? '' : 'border border-zinc-200 bg-white text-zinc-700'"
        >
          {{ col }} Kolom
        </button>
      </div>
      <div
        class="grid gap-3"
        :class="gridCols === 2 ? 'grid-cols-1 sm:grid-cols-2' : gridCols === 4 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'"
      >
        <div v-for="n in gridCols" :key="n" class="rounded-2xl border border-zinc-900/10 bg-[#FAF7F2] p-4 text-center text-xs font-bold text-zinc-800">
          Kolom {{ n }}
        </div>
      </div>
    </div>

    <div v-else-if="componentId === 'split-layout'" class="grid gap-4 lg:grid-cols-12">
      <div class="rounded-2xl border border-zinc-900/10 bg-[#FAF7F2] p-4 text-xs font-bold text-zinc-700 lg:col-span-4">
        Panel Samping (4 Col)
      </div>
      <div class="rounded-2xl border border-zinc-900/10 bg-[#FAF7F2] p-4 text-xs font-bold text-zinc-700 lg:col-span-8">
        Konten Utama (8 Col)
      </div>
    </div>

    <div v-else-if="componentId === 'container-section'" class="rounded-2xl border border-dashed border-zinc-300 bg-[#FAF7F2] p-6 text-center">
      <p class="text-sm font-bold text-zinc-900">Container max-w-6xl</p>
      <p class="mt-1 text-xs text-zinc-500">Terpusat otomatis dengan padding responsif</p>
    </div>

    <div v-else-if="componentId === 'responsive-navbar'" class="space-y-3">
      <div class="flex items-center justify-between rounded-2xl border border-zinc-900/10 bg-[#FAF7F2] px-4 py-3">
        <span class="text-sm font-extrabold text-zinc-900">BrandKit</span>
        <nav class="hidden gap-4 text-xs font-semibold text-zinc-600 sm:flex">
          <a href="#" @click.prevent class="hover:text-zinc-900">Beranda</a>
          <a href="#" @click.prevent class="hover:text-zinc-900">Komponen</a>
          <a href="#" @click.prevent class="hover:text-zinc-900">Kontak</a>
        </nav>
        <button
          type="button"
          @click="mobileNavOpen = !mobileNavOpen"
          class="rounded-lg border border-zinc-900/15 bg-white px-2.5 py-1 text-xs font-bold text-zinc-700 sm:hidden cursor-pointer"
        >
          <i :class="mobileNavOpen ? 'bi bi-x-lg' : 'bi bi-list'" aria-hidden="true" />
        </button>
      </div>
      <div v-if="mobileNavOpen" class="flex flex-col gap-2 rounded-2xl border border-zinc-900/10 bg-white p-3 text-xs font-semibold text-zinc-700 sm:hidden">
        <a href="#" @click.prevent>Beranda</a>
        <a href="#" @click.prevent>Komponen</a>
        <a href="#" @click.prevent>Kontak</a>
      </div>
    </div>

    <nav v-else-if="componentId === 'breadcrumb'" class="flex items-center gap-2 text-xs font-medium text-zinc-500">
      <a href="#" @click.prevent class="hover:text-zinc-900">Beranda</a>
      <span>/</span>
      <a href="#" @click.prevent class="hover:text-zinc-900">Frontend Kit</a>
      <span>/</span>
      <span class="font-bold text-zinc-900">Breadcrumb</span>
    </nav>

    <div v-else-if="componentId === 'tabs'" class="space-y-3">
      <div class="inline-flex rounded-xl bg-[#FAF7F2] p-1">
        <button
          v-for="tab in ['ringkasan', 'detail', 'riwayat']"
          :key="tab"
          type="button"
          @click="activeTab = tab"
          class="rounded-lg px-3.5 py-1.5 text-xs font-bold capitalize transition cursor-pointer"
          :class="activeTab === tab ? 'bg-white text-zinc-900 shadow-xs' : 'text-zinc-500'"
        >
          {{ tab }}
        </button>
      </div>
      <p class="text-xs text-zinc-600">Konten tab aktif: <strong class="capitalize">{{ activeTab }}</strong></p>
    </div>

    <div v-else-if="componentId === 'pagination'" class="flex items-center gap-1.5">
      <button type="button" @click="currentPage = Math.max(1, currentPage - 1)" class="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold cursor-pointer">Prev</button>
      <button
        v-for="p in [1, 2, 3]"
        :key="p"
        type="button"
        @click="currentPage = p"
        class="rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer"
        :style="currentPage === p ? { backgroundColor: 'var(--accent)', color: '#fff' } : {}"
        :class="currentPage === p ? '' : 'border border-zinc-200 bg-white text-zinc-700'"
      >
        {{ p }}
      </button>
      <button type="button" @click="currentPage = Math.min(3, currentPage + 1)" class="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold cursor-pointer">Next</button>
    </div>

    <div v-else-if="componentId === 'stepper'" class="flex flex-wrap items-center gap-3">
      <button
        v-for="step in [1, 2, 3]"
        :key="step"
        type="button"
        @click="currentStep = step"
        class="flex items-center gap-2 text-xs font-bold cursor-pointer"
      >
        <span
          class="flex h-6 w-6 items-center justify-center rounded-full"
          :style="step <= currentStep ? { backgroundColor: 'var(--accent)', color: '#fff' } : { border: '1px solid #d4d4d8', color: '#71717a' }"
        >
          {{ step }}
        </span>
        <span :class="step <= currentStep ? 'text-zinc-900' : 'text-zinc-400'">Tahap {{ step }}</span>
      </button>
    </div>

    <div v-else-if="componentId === 'grid-card'" class="space-y-4">
      <div class="flex flex-wrap gap-2">
        <button
          v-for="variant in ['artikel', 'produk', 'profil']"
          :key="variant"
          type="button"
          @click="cardVariant = variant"
          class="rounded-lg px-3 py-1 text-xs font-bold capitalize transition cursor-pointer"
          :style="cardVariant === variant ? { backgroundColor: 'var(--accent)', color: '#fff' } : {}"
          :class="cardVariant === variant ? '' : 'border border-zinc-200 bg-white text-zinc-700'"
        >
          Varian {{ variant }}
        </button>
      </div>

      <div class="grid gap-3 sm:grid-cols-2">
        <div v-for="i in 2" :key="i" class="rounded-2xl border border-zinc-900/10 bg-[#FAF7F2] p-4">
          <span class="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase" :style="{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }">
            {{ cardVariant }}
          </span>
          <h4 class="mt-2.5 text-sm font-bold text-zinc-900">
            {{ cardVariant === 'produk' ? `Template UI #${i}` : cardVariant === 'profil' ? `Anggota Tim #${i}` : `Artikel Desain #${i}` }}
          </h4>
          <p class="mt-1 text-xs text-zinc-600">
            {{ cardVariant === 'produk' ? 'Rp 149.000 • Siap pakai' : cardVariant === 'profil' ? 'Frontend Developer' : 'Panduan menyusun komponen modular.' }}
          </p>
        </div>
      </div>
    </div>

    <div v-else-if="componentId === 'stat-card'" class="grid gap-3 sm:grid-cols-2">
      <div class="rounded-2xl border border-zinc-900/10 bg-[#FAF7F2] p-4">
        <p class="text-xs font-medium text-zinc-500">Total Pengunjung</p>
        <p class="mt-1.5 text-2xl font-extrabold text-zinc-900">12.480</p>
        <span class="text-xs font-bold text-emerald-600">+14.2% bulan ini</span>
      </div>
      <div class="rounded-2xl border border-zinc-900/10 bg-[#FAF7F2] p-4">
        <p class="text-xs font-medium text-zinc-500">Komponen Aktif</p>
        <p class="mt-1.5 text-2xl font-extrabold text-zinc-900">30</p>
        <span class="text-xs font-bold" :style="{ color: 'var(--accent)' }">Siap disalin</span>
      </div>
    </div>

    <div v-else-if="componentId === 'pricing-card'" class="max-w-xs rounded-2xl border border-zinc-900/10 bg-[#FAF7F2] p-5">
      <h4 class="text-sm font-bold text-zinc-900">Paket Pro</h4>
      <p class="mt-1.5 text-2xl font-extrabold text-zinc-900">Rp 149rb<span class="text-xs font-normal text-zinc-500">/bln</span></p>
      <ul class="mt-3 space-y-1.5 text-xs text-zinc-600">
        <li>✓ 30+ Komponen UI</li>
        <li>✓ Mode Tailwind & Vanilla CSS</li>
      </ul>
      <button type="button" class="mt-4 w-full rounded-xl py-2 text-xs font-bold text-white" :style="{ backgroundColor: 'var(--accent)' }">
        Pilih Paket
      </button>
    </div>

    <ol v-else-if="componentId === 'timeline'" class="space-y-3 border-l-2 border-zinc-200 pl-4">
      <li>
        <p class="text-xs font-bold text-zinc-900">Rilis Frontend Kit v1.0</p>
        <p class="text-xs text-zinc-500">30 komponen siap pakai ditambahkan.</p>
      </li>
      <li>
        <p class="text-xs font-bold text-zinc-900">Integrasi Tema Dinamis</p>
        <p class="text-xs text-zinc-500">Mendukung 4 preset warna aksen.</p>
      </li>
    </ol>

    <div v-else-if="componentId === 'empty-state'" class="rounded-2xl border border-dashed border-zinc-300 bg-[#FAF7F2] p-6 text-center">
      <p class="text-sm font-bold text-zinc-900">Belum ada data tersimpan</p>
      <p class="mt-1 text-xs text-zinc-500">Mulai tambahkan item baru untuk melihat daftar.</p>
    </div>

    <form v-else-if="componentId === 'login-form'" @submit.prevent="handleLoginSubmit" class="max-w-sm space-y-3 rounded-2xl border border-zinc-900/10 bg-[#FAF7F2] p-5">
      <div>
        <label class="block text-xs font-semibold text-zinc-700">Email</label>
        <input v-model="loginState.email" type="email" placeholder="nama@email.com" class="mt-1 w-full rounded-xl border border-zinc-900/12 bg-white px-3 py-2 text-xs outline-none" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-zinc-700">Password</label>
        <div class="mt-1 flex items-center rounded-xl border border-zinc-900/12 bg-white pr-2">
          <input v-model="loginState.password" :type="showPassword ? 'text' : 'password'" placeholder="Minimal 6 karakter" class="w-full rounded-xl px-3 py-2 text-xs outline-none" />
          <button type="button" @click="showPassword = !showPassword" class="text-xs font-semibold text-zinc-500 cursor-pointer">
            <i :class="showPassword ? 'bi bi-eye-slash' : 'bi bi-eye'" aria-hidden="true" />
          </button>
        </div>
      </div>
      <p v-if="loginState.message" class="text-xs font-semibold" :style="{ color: 'var(--accent)' }">{{ loginState.message }}</p>
      <button type="submit" class="w-full rounded-xl py-2 text-xs font-bold text-white cursor-pointer" :style="{ backgroundColor: 'var(--accent)' }">
        Masuk
      </button>
    </form>

    <div v-else-if="componentId === 'custom-select'" class="relative w-60">
      <button
        type="button"
        @click="selectOpen = !selectOpen"
        class="flex w-full items-center justify-between rounded-xl border border-zinc-900/15 bg-white px-3.5 py-2.5 text-xs font-semibold text-zinc-800 cursor-pointer"
      >
        <span>{{ selectedOption }}</span>
        <i class="bi bi-chevron-down text-[10px]" aria-hidden="true" />
      </button>
      <div v-if="selectOpen" class="mt-1.5 rounded-xl border border-zinc-900/12 bg-white p-1.5 shadow-lg">
        <button
          v-for="opt in selectOptions"
          :key="opt"
          type="button"
          @mouseenter="hoveredOption = opt"
          @mouseleave="hoveredOption = null"
          @click="selectedOption = opt; selectOpen = false"
          class="block w-full rounded-lg px-3 py-2 text-left text-xs font-medium transition cursor-pointer"
          :style="
            hoveredOption === opt || selectedOption === opt
              ? { backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }
              : { color: '#3f3f46' }
          "
        >
          {{ opt }}
        </button>
      </div>
    </div>

    <div v-else-if="componentId === 'search-bar'" class="flex max-w-sm items-center gap-2 rounded-xl border border-zinc-900/15 bg-white px-3.5 py-2">
      <i class="bi bi-search text-xs text-zinc-400" aria-hidden="true" />
      <input v-model="searchQuery" type="text" placeholder="Cari komponen..." class="w-full text-xs outline-none" />
      <button v-if="searchQuery" type="button" @click="searchQuery = ''" class="text-xs text-zinc-400 cursor-pointer">×</button>
    </div>

    <div v-else-if="componentId === 'toggle-switch'" class="flex items-center gap-3">
      <button
        type="button"
        @click="switchOn = !switchOn"
        class="relative inline-flex h-6 w-11 items-center rounded-full p-0.5 transition cursor-pointer"
        :style="{ backgroundColor: switchOn ? 'var(--accent)' : '#d4d4d8' }"
      >
        <span class="h-5 w-5 rounded-full bg-white transition" :class="switchOn ? 'translate-x-5' : 'translate-x-0'" />
      </button>
      <span class="text-xs font-semibold text-zinc-700">{{ switchOn ? 'Aktif' : 'Nonaktif' }}</span>
    </div>

    <div v-else-if="componentId === 'checkbox-radio'" class="space-y-2 text-xs font-medium text-zinc-700">
      <label class="flex items-center gap-2"><input type="checkbox" checked /> Terima pembaruan komponen</label>
      <label class="flex items-center gap-2"><input type="radio" name="kit-plan" checked /> Lisensi Personal</label>
    </div>

    <label v-else-if="componentId === 'file-upload'" class="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-[#FAF7F2] p-6 text-center">
      <i class="bi bi-cloud-arrow-up text-xl" :style="{ color: 'var(--accent)' }" aria-hidden="true" />
      <span class="mt-2 text-xs font-bold text-zinc-800">Pilih berkas atau seret ke sini</span>
      <input type="file" class="hidden" />
    </label>

    <div v-else-if="componentId === 'interactive-table'" class="space-y-3">
      <div class="flex flex-wrap items-center gap-2">
        <input
          v-model="tableQuery"
          type="text"
          placeholder="Cari nama proyek..."
          class="rounded-xl border border-zinc-900/15 bg-white px-3 py-1.5 text-xs outline-none"
        />
        <button
          v-for="st in ['all', 'aktif', 'arsip']"
          :key="st"
          type="button"
          @click="tableStatus = st"
          class="rounded-lg px-3 py-1.5 text-xs font-bold capitalize cursor-pointer"
          :style="tableStatus === st ? { backgroundColor: 'var(--accent)', color: '#fff' } : {}"
          :class="tableStatus === st ? '' : 'border border-zinc-200 bg-white text-zinc-600'"
        >
          {{ st === 'all' ? 'Semua' : st }}
        </button>
      </div>
      <div class="overflow-hidden rounded-2xl border border-zinc-900/10 bg-white">
        <table class="w-full text-left text-xs">
          <thead class="bg-[#FAF7F2] text-zinc-500">
            <tr>
              <th class="px-4 py-2.5">Nama</th>
              <th class="px-4 py-2.5">Kategori</th>
              <th class="px-4 py-2.5">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-zinc-100">
            <tr v-for="row in filteredRows" :key="row.name">
              <td class="px-4 py-2.5 font-semibold text-zinc-900">{{ row.name }}</td>
              <td class="px-4 py-2.5 text-zinc-600">{{ row.category }}</td>
              <td class="px-4 py-2.5 font-bold" :style="{ color: 'var(--accent)' }">{{ row.status }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <dl v-else-if="componentId === 'data-list'" class="divide-y divide-zinc-100 rounded-2xl border border-zinc-900/10 bg-[#FAF7F2] px-4 text-xs">
      <div class="flex justify-between py-3"><dt class="text-zinc-500">Versi Kit</dt><dd class="font-bold text-zinc-900">v1.0.0</dd></div>
      <div class="flex justify-between py-3"><dt class="text-zinc-500">Total Komponen</dt><dd class="font-bold text-zinc-900">30 Item</dd></div>
    </dl>

    <div v-else-if="componentId === 'progress-bar'" class="max-w-sm space-y-1.5">
      <div class="flex justify-between text-xs font-semibold text-zinc-700"><span>Progres</span><span>72%</span></div>
      <div class="h-2.5 w-full overflow-hidden rounded-full bg-zinc-200">
        <div class="h-full w-[72%] rounded-full" :style="{ backgroundColor: 'var(--accent)' }" />
      </div>
    </div>

    <div v-else-if="componentId === 'alert-banner'" class="flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
      <i class="bi bi-check-circle-fill" aria-hidden="true" />
      <span>Perubahan berhasil disimpan.</span>
    </div>

    <div v-else-if="componentId === 'toast-notification'" class="space-y-2">
      <button type="button" @click="toastVisible = !toastVisible" class="rounded-xl px-4 py-2 text-xs font-bold text-white cursor-pointer" :style="{ backgroundColor: 'var(--accent)' }">
        {{ toastVisible ? 'Sembunyikan Toast' : 'Tampilkan Toast' }}
      </button>
      <div v-if="toastVisible" class="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg">
        <i class="bi bi-check2" aria-hidden="true" />
        <span>Tautan berhasil disalin</span>
      </div>
    </div>

    <div v-else-if="componentId === 'modal-dialog'" class="space-y-2">
      <button type="button" @click="modalOpen = !modalOpen" class="rounded-xl px-4 py-2 text-xs font-bold text-white cursor-pointer" :style="{ backgroundColor: 'var(--accent)' }">
        Buka Preview Modal
      </button>
      <div v-if="modalOpen" class="max-w-sm rounded-2xl border border-zinc-900/12 bg-white p-5 shadow-lg">
        <h4 class="text-sm font-bold text-zinc-900">Konfirmasi Aksi</h4>
        <p class="mt-1 text-xs text-zinc-600">Apakah Anda yakin ingin melanjutkan?</p>
        <div class="mt-4 flex justify-end gap-2">
          <button type="button" @click="modalOpen = false" class="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs cursor-pointer">Tutup</button>
        </div>
      </div>
    </div>

    <div v-else-if="componentId === 'drawer-panel'" class="space-y-2">
      <button type="button" @click="drawerOpen = !drawerOpen" class="rounded-xl px-4 py-2 text-xs font-bold text-white cursor-pointer" :style="{ backgroundColor: 'var(--accent)' }">
        {{ drawerOpen ? 'Tutup Drawer' : 'Buka Drawer' }}
      </button>
      <aside v-if="drawerOpen" class="w-64 rounded-2xl border border-zinc-900/12 bg-white p-4 shadow-lg">
        <p class="text-xs font-bold text-zinc-900">Panel Samping</p>
        <p class="mt-1 text-xs text-zinc-500">Konten filter atau navigasi tambahan.</p>
      </aside>
    </div>

    <div v-else-if="componentId === 'badge-tag'" class="flex flex-wrap gap-2">
      <span class="rounded-full px-3 py-1 text-xs font-bold" :style="{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }">Baru</span>
      <span class="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">Aktif</span>
      <span class="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700">Arsip</span>
    </div>

    <div v-else-if="componentId === 'accordion'" class="space-y-2">
      <div v-for="(q, idx) in ['Apa itu Frontend Kit?', 'Bagaimana cara menyalin kode?']" :key="q" class="rounded-2xl border border-zinc-900/10 bg-[#FAF7F2] p-3.5">
        <button type="button" @click="accordionOpen = accordionOpen === idx ? -1 : idx" class="flex w-full items-center justify-between text-left text-xs font-bold text-zinc-900 cursor-pointer">
          <span>{{ q }}</span>
          <span>{{ accordionOpen === idx ? '−' : '+' }}</span>
        </button>
        <p v-if="accordionOpen === idx" class="mt-2 text-xs text-zinc-600">
          Kumpulan komponen siap pakai dengan pilihan Tailwind CSS dan Vanilla CSS.
        </p>
      </div>
    </div>

    <div v-else-if="componentId === 'avatar-group'" class="flex -space-x-2">
      <span class="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white" :style="{ backgroundColor: 'var(--accent)' }">TD</span>
      <span class="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-zinc-800 text-xs font-bold text-white">AR</span>
      <span class="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-zinc-200 text-xs font-bold text-zinc-700">+4</span>
    </div>

    <div v-else-if="componentId === 'skeleton-tooltip'" class="max-w-sm space-y-2.5 rounded-2xl border border-zinc-900/10 bg-[#FAF7F2] p-4">
      <div class="h-3 w-1/2 animate-pulse rounded-full bg-zinc-300" />
      <div class="h-2.5 w-full animate-pulse rounded-full bg-zinc-200" />
    </div>
  </div>
</template>
