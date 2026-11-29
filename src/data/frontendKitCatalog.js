export const kitCategories = [
  { id: 'layout', label: 'Layout & Grid' },
  { id: 'navigation', label: 'Navigasi' },
  { id: 'cards', label: 'Card & Konten' },
  { id: 'forms', label: 'Form & Input' },
  { id: 'tables', label: 'Tabel & Data' },
  { id: 'feedback', label: 'Feedback & Overlay' },
  { id: 'utilities', label: 'Utilitas UI' }
]

export const kitComponents = [
  {
    id: 'responsive-grid',
    category: 'layout',
    name: 'Grid Responsif',
    description: 'Tata letak grid yang dapat diatur jumlah kolomnya (2, 3, atau 4 kolom) dan otomatis menyesuaikan layar.',
    tailwind: `<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
  <div class="rounded-2xl border border-zinc-200 bg-white p-5">Item 1</div>
  <div class="rounded-2xl border border-zinc-200 bg-white p-5">Item 2</div>
  <div class="rounded-2xl border border-zinc-200 bg-white p-5">Item 3</div>
</div>`,
    vanilla: `<div class="kit-grid">
  <div class="kit-grid-item">Item 1</div>
  <div class="kit-grid-item">Item 2</div>
  <div class="kit-grid-item">Item 3</div>
</div>

<style>
.kit-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}
.kit-grid-item {
  background: #ffffff;
  border: 1px solid rgba(24, 24, 27, 0.12);
  border-radius: 1rem;
  padding: 1.25rem;
}
</style>`
  },
  {
    id: 'split-layout',
    category: 'layout',
    name: 'Split Layout',
    description: 'Layout dua kolom asimetris untuk memisahkan konten utama dan panel samping.',
    tailwind: `<div class="grid gap-6 lg:grid-cols-12">
  <aside class="rounded-2xl bg-white p-5 lg:col-span-4">Sidebar</aside>
  <main class="rounded-2xl bg-white p-5 lg:col-span-8">Konten Utama</main>
</div>`,
    vanilla: `<div class="split-layout">
  <aside class="split-side">Sidebar</aside>
  <main class="split-main">Konten Utama</main>
</div>

<style>
.split-layout {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 1.5rem;
}
@media (max-width: 768px) {
  .split-layout { grid-template-columns: 1fr; }
}
</style>`
  },
  {
    id: 'container-section',
    category: 'layout',
    name: 'Container Section',
    description: 'Pembungkus section dengan lebar maksimal terpusat dan padding responsif.',
    tailwind: `<section class="mx-auto max-w-6xl px-5 py-10">
  <h2 class="text-2xl font-bold text-zinc-900">Judul Section</h2>
  <p class="mt-2 text-sm text-zinc-600">Deskripsi ringkas section.</p>
</section>`,
    vanilla: `<section class="kit-container">
  <h2>Judul Section</h2>
  <p>Deskripsi ringkas section.</p>
</section>

<style>
.kit-container {
  max-width: 72rem;
  margin: 0 auto;
  padding: 2.5rem 1.25rem;
}
</style>`
  },
  {
    id: 'responsive-navbar',
    category: 'navigation',
    name: 'Navbar Responsif',
    description: 'Bar navigasi dengan menu desktop dan tombol hamburger untuk tampilan mobile.',
    tailwind: `<header class="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white px-5 py-3">
  <span class="font-bold text-zinc-900">Brand</span>
  <nav class="hidden gap-5 text-sm font-medium md:flex">
    <a href="#">Beranda</a>
    <a href="#">Fitur</a>
    <a href="#">Kontak</a>
  </nav>
  <button class="rounded-lg border px-2.5 py-1 text-sm md:hidden">Menu</button>
</header>`,
    vanilla: `<header class="kit-navbar">
  <span class="kit-brand">Brand</span>
  <nav class="kit-nav-links">
    <a href="#">Beranda</a>
    <a href="#">Fitur</a>
    <a href="#">Kontak</a>
  </nav>
  <button class="kit-hamburger">Menu</button>
</header>

<style>
.kit-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1.25rem;
  background: #fff;
  border-radius: 1rem;
  border: 1px solid #e4e4e7;
}
.kit-nav-links { display: flex; gap: 1.25rem; }
.kit-hamburger { display: none; }
@media (max-width: 768px) {
  .kit-nav-links { display: none; }
  .kit-hamburger { display: inline-flex; }
}
</style>`
  },
  {
    id: 'breadcrumb',
    category: 'navigation',
    name: 'Breadcrumb',
    description: 'Penunjuk posisi halaman saat ini dalam struktur navigasi bertingkat.',
    tailwind: `<nav class="flex items-center gap-2 text-xs font-medium text-zinc-500">
  <a href="#" class="hover:text-zinc-900">Beranda</a>
  <span>/</span>
  <a href="#" class="hover:text-zinc-900">Komponen</a>
  <span>/</span>
  <span class="font-bold text-zinc-900">Breadcrumb</span>
</nav>`,
    vanilla: `<nav class="kit-breadcrumb">
  <a href="#">Beranda</a>
  <span>/</span>
  <a href="#">Komponen</a>
  <span>/</span>
  <strong>Breadcrumb</strong>
</nav>

<style>
.kit-breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  color: #71717a;
}
.kit-breadcrumb strong { color: #18181b; }
</style>`
  },
  {
    id: 'tabs',
    category: 'navigation',
    name: 'Tabs Interaktif',
    description: 'Navigasi tab untuk berpindah antar panel konten tanpa memuat ulang halaman.',
    tailwind: `<div class="inline-flex rounded-xl bg-zinc-100 p-1">
  <button class="rounded-lg bg-white px-4 py-1.5 text-xs font-bold text-zinc-900 shadow-xs">Ringkasan</button>
  <button class="rounded-lg px-4 py-1.5 text-xs font-medium text-zinc-600">Detail</button>
  <button class="rounded-lg px-4 py-1.5 text-xs font-medium text-zinc-600">Riwayat</button>
</div>`,
    vanilla: `<div class="kit-tabs">
  <button class="kit-tab active">Ringkasan</button>
  <button class="kit-tab">Detail</button>
  <button class="kit-tab">Riwayat</button>
</div>

<style>
.kit-tabs {
  display: inline-flex;
  background: #f4f4f5;
  padding: 0.25rem;
  border-radius: 0.75rem;
}
.kit-tab {
  border: 0;
  background: transparent;
  padding: 0.375rem 1rem;
  border-radius: 0.5rem;
  font-size: 0.75rem;
  cursor: pointer;
}
.kit-tab.active { background: #fff; font-weight: 700; }
</style>`
  },
  {
    id: 'pagination',
    category: 'navigation',
    name: 'Pagination',
    description: 'Kontrol perpindahan halaman untuk daftar data atau hasil pencarian.',
    tailwind: `<div class="flex items-center gap-1.5">
  <button class="rounded-lg border px-3 py-1.5 text-xs">Prev</button>
  <button class="rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-bold text-white">1</button>
  <button class="rounded-lg border px-3 py-1.5 text-xs">2</button>
  <button class="rounded-lg border px-3 py-1.5 text-xs">Next</button>
</div>`,
    vanilla: `<div class="kit-pagination">
  <button>Prev</button>
  <button class="active">1</button>
  <button>2</button>
  <button>Next</button>
</div>

<style>
.kit-pagination { display: flex; gap: 0.375rem; }
.kit-pagination button {
  padding: 0.375rem 0.75rem;
  border: 1px solid #e4e4e7;
  border-radius: 0.5rem;
  background: #fff;
  cursor: pointer;
}
.kit-pagination button.active {
  background: #18181b;
  color: #fff;
  border-color: #18181b;
}
</style>`
  },
  {
    id: 'stepper',
    category: 'navigation',
    name: 'Stepper',
    description: 'Indikator tahapan proses bertahap seperti checkout atau pendaftaran.',
    tailwind: `<ol class="flex items-center gap-3 text-xs font-semibold">
  <li class="flex items-center gap-2 text-zinc-900"><span class="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-900 text-white">1</span>Data</li>
  <span class="h-px w-8 bg-zinc-300"></span>
  <li class="flex items-center gap-2 text-zinc-500"><span class="flex h-6 w-6 items-center justify-center rounded-full border">2</span>Konfirmasi</li>
</ol>`,
    vanilla: `<ol class="kit-stepper">
  <li class="done"><span>1</span> Data</li>
  <li><span>2</span> Konfirmasi</li>
</ol>

<style>
.kit-stepper { display: flex; align-items: center; gap: 1rem; list-style: none; padding: 0; }
.kit-stepper li { display: flex; align-items: center; gap: 0.5rem; font-size: 0.75rem; }
.kit-stepper span { width: 1.5rem; height: 1.5rem; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid #d4d4d8; }
.kit-stepper li.done span { background: #18181b; color: #fff; border-color: #18181b; }
</style>`
  },
  {
    id: 'grid-card',
    category: 'cards',
    name: 'Grid Card',
    description: 'Koleksi kartu dalam grid dengan pilihan varian Artikel, Produk, dan Profil.',
    tailwind: `<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
  <article class="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs">
    <span class="rounded-md bg-orange-100 px-2 py-0.5 text-[11px] font-bold text-orange-600">Artikel</span>
    <h3 class="mt-3 text-base font-bold text-zinc-900">Judul Kartu</h3>
    <p class="mt-1.5 text-xs text-zinc-600">Ringkasan singkat konten kartu.</p>
  </article>
</div>`,
    vanilla: `<div class="kit-card-grid">
  <article class="kit-card">
    <span class="kit-card-badge">Artikel</span>
    <h3>Judul Kartu</h3>
    <p>Ringkasan singkat konten kartu.</p>
  </article>
</div>

<style>
.kit-card-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; }
.kit-card { background: #fff; border: 1px solid #e4e4e7; border-radius: 1rem; padding: 1.25rem; }
.kit-card-badge { font-size: 0.6875rem; font-weight: 700; padding: 0.125rem 0.5rem; border-radius: 0.375rem; background: #ffedd5; color: #ea580c; }
</style>`
  },
  {
    id: 'stat-card',
    category: 'cards',
    name: 'Stat Card',
    description: 'Kartu ringkasan metrik atau KPI dengan angka utama dan persentase perubahan.',
    tailwind: `<div class="rounded-2xl border border-zinc-200 bg-white p-5">
  <p class="text-xs font-medium text-zinc-500">Total Pengunjung</p>
  <p class="mt-2 text-2xl font-extrabold text-zinc-900">12.480</p>
  <span class="mt-1 inline-block text-xs font-bold text-emerald-600">+14.2% bulan ini</span>
</div>`,
    vanilla: `<div class="kit-stat-card">
  <p class="label">Total Pengunjung</p>
  <p class="value">12.480</p>
  <span class="trend">+14.2% bulan ini</span>
</div>

<style>
.kit-stat-card { background: #fff; border: 1px solid #e4e4e7; border-radius: 1rem; padding: 1.25rem; }
.kit-stat-card .label { font-size: 0.75rem; color: #71717a; }
.kit-stat-card .value { font-size: 1.5rem; font-weight: 800; margin: 0.5rem 0 0.25rem; }
.kit-stat-card .trend { font-size: 0.75rem; font-weight: 700; color: #059669; }
</style>`
  },
  {
    id: 'pricing-card',
    category: 'cards',
    name: 'Pricing Card',
    description: 'Kartu paket harga dengan daftar fitur dan tombol aksi utama.',
    tailwind: `<div class="rounded-2xl border border-zinc-200 bg-white p-6">
  <h3 class="text-sm font-bold text-zinc-900">Paket Pro</h3>
  <p class="mt-2 text-3xl font-extrabold text-zinc-900">Rp 149rb<span class="text-xs font-normal text-zinc-500">/bln</span></p>
  <ul class="mt-4 space-y-2 text-xs text-zinc-600">
    <li>✓ Akses penuh komponen</li>
    <li>✓ Update berkala</li>
  </ul>
  <button class="mt-5 w-full rounded-xl bg-zinc-900 py-2.5 text-xs font-bold text-white">Pilih Paket</button>
</div>`,
    vanilla: `<div class="kit-pricing">
  <h3>Paket Pro</h3>
  <p class="price">Rp 149rb <span>/bln</span></p>
  <ul>
    <li>✓ Akses penuh komponen</li>
    <li>✓ Update berkala</li>
  </ul>
  <button>Pilih Paket</button>
</div>

<style>
.kit-pricing { background: #fff; border: 1px solid #e4e4e7; border-radius: 1rem; padding: 1.5rem; }
.kit-pricing .price { font-size: 1.75rem; font-weight: 800; margin: 0.5rem 0 1rem; }
.kit-pricing button { width: 100%; padding: 0.625rem; border: 0; border-radius: 0.75rem; background: #18181b; color: #fff; font-weight: 700; }
</style>`
  },
  {
    id: 'timeline',
    category: 'cards',
    name: 'Timeline',
    description: 'Daftar kronologis aktivitas atau riwayat pembaruan dengan garis vertikal.',
    tailwind: `<ol class="space-y-4 border-l-2 border-zinc-200 pl-4">
  <li>
    <p class="text-xs font-bold text-zinc-900">Rilis Versi 1.0</p>
    <p class="text-xs text-zinc-500">Peluncuran awal komponen UI.</p>
  </li>
</ol>`,
    vanilla: `<ol class="kit-timeline">
  <li>
    <strong>Rilis Versi 1.0</strong>
    <p>Peluncuran awal komponen UI.</p>
  </li>
</ol>

<style>
.kit-timeline { border-left: 2px solid #e4e4e7; padding-left: 1rem; list-style: none; }
.kit-timeline li { margin-bottom: 1rem; font-size: 0.75rem; }
</style>`
  },
  {
    id: 'empty-state',
    category: 'cards',
    name: 'Empty State',
    description: 'Tampilan informatif ketika data belum tersedia atau hasil pencarian kosong.',
    tailwind: `<div class="rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center">
  <p class="text-sm font-bold text-zinc-900">Belum ada data</p>
  <p class="mt-1 text-xs text-zinc-500">Tambahkan item baru untuk mulai menampilkan daftar.</p>
  <button class="mt-4 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-bold text-white">Tambah Data</button>
</div>`,
    vanilla: `<div class="kit-empty">
  <strong>Belum ada data</strong>
  <p>Tambahkan item baru untuk mulai menampilkan daftar.</p>
  <button>Tambah Data</button>
</div>

<style>
.kit-empty { border: 1px dashed #d4d4d8; border-radius: 1rem; padding: 2rem; text-align: center; background: #fff; }
.kit-empty button { margin-top: 1rem; padding: 0.5rem 1rem; border: 0; border-radius: 0.75rem; background: #18181b; color: #fff; }
</style>`
  },
  {
    id: 'login-form',
    category: 'forms',
    name: 'Form Login',
    description: 'Form autentikasi dengan input email, toggle lihat password, dan feedback validasi.',
    tailwind: `<form class="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6">
  <div>
    <label class="block text-xs font-semibold text-zinc-700">Email</label>
    <input type="email" required class="mt-1 w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm" placeholder="nama@email.com" />
  </div>
  <div>
    <label class="block text-xs font-semibold text-zinc-700">Password</label>
    <input type="password" required class="mt-1 w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm" placeholder="••••••••" />
  </div>
  <button type="submit" class="w-full rounded-xl bg-zinc-900 py-2.5 text-xs font-bold text-white">Masuk</button>
</form>`,
    vanilla: `<form class="kit-login">
  <label>Email</label>
  <input type="email" required placeholder="nama@email.com" />
  <label>Password</label>
  <input type="password" required placeholder="••••••••" />
  <button type="submit">Masuk</button>
</form>

<style>
.kit-login { display: flex; flex-direction: column; gap: 0.75rem; background: #fff; padding: 1.5rem; border-radius: 1rem; border: 1px solid #e4e4e7; }
.kit-login input { padding: 0.625rem 0.75rem; border: 1px solid #e4e4e7; border-radius: 0.75rem; }
.kit-login button { padding: 0.625rem; border: 0; border-radius: 0.75rem; background: #18181b; color: #fff; font-weight: 700; }
</style>`
  },
  {
    id: 'custom-select',
    category: 'forms',
    name: 'Custom Select',
    description: 'Dropdown kustom yang warna hover opsinya mengikuti aksen tema aktif, bukan biru bawaan browser.',
    tailwind: `<div class="relative inline-block w-56">
  <button class="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold">
    <span>Pilih Opsi</span>
    <span>▾</span>
  </button>
  <div class="mt-1.5 rounded-xl border border-zinc-200 bg-white p-1 shadow-lg">
    <button class="block w-full rounded-lg px-3 py-2 text-left text-xs hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]">Opsi Pertama</button>
    <button class="block w-full rounded-lg px-3 py-2 text-left text-xs hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]">Opsi Kedua</button>
  </div>
</div>`,
    vanilla: `<div class="kit-select">
  <button class="kit-select-trigger">Pilih Opsi ▾</button>
  <div class="kit-select-menu">
    <button class="kit-select-option">Opsi Pertama</button>
    <button class="kit-select-option">Opsi Kedua</button>
  </div>
</div>

<style>
.kit-select { position: relative; width: 14rem; }
.kit-select-trigger { width: 100%; padding: 0.5rem 0.875rem; border-radius: 0.75rem; border: 1px solid #e4e4e7; background: #fff; text-align: left; }
.kit-select-menu { margin-top: 0.375rem; padding: 0.25rem; border-radius: 0.75rem; border: 1px solid #e4e4e7; background: #fff; }
.kit-select-option { width: 100%; padding: 0.5rem 0.75rem; border: 0; background: transparent; text-align: left; border-radius: 0.5rem; cursor: pointer; }
.kit-select-option:hover { background: var(--accent-soft); color: var(--accent); }
</style>`
  },
  {
    id: 'search-bar',
    category: 'forms',
    name: 'Search Bar',
    description: 'Kolom pencarian dengan ikon dan tombol reset cepat.',
    tailwind: `<div class="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2">
  <i class="bi bi-search text-xs text-zinc-400"></i>
  <input type="text" placeholder="Cari sesuatu..." class="w-full text-xs outline-none" />
</div>`,
    vanilla: `<div class="kit-search">
  <input type="text" placeholder="Cari sesuatu..." />
</div>

<style>
.kit-search { display: flex; align-items: center; border: 1px solid #e4e4e7; border-radius: 0.75rem; padding: 0.5rem 0.875rem; background: #fff; }
.kit-search input { border: 0; outline: none; width: 100%; font-size: 0.75rem; }
</style>`
  },
  {
    id: 'toggle-switch',
    category: 'forms',
    name: 'Toggle Switch',
    description: 'Sakelar biner untuk mengaktifkan atau menonaktifkan pengaturan.',
    tailwind: `<button type="button" class="relative inline-flex h-6 w-11 items-center rounded-full bg-zinc-900 p-0.5 transition">
  <span class="h-5 w-5 translate-x-5 rounded-full bg-white transition"></span>
</button>`,
    vanilla: `<button type="button" class="kit-switch active">
  <span class="kit-switch-thumb"></span>
</button>

<style>
.kit-switch { width: 2.75rem; height: 1.5rem; border-radius: 999px; border: 0; background: #d4d4d8; padding: 2px; cursor: pointer; }
.kit-switch.active { background: var(--accent); }
.kit-switch-thumb { display: block; width: 1.25rem; height: 1.25rem; border-radius: 999px; background: #fff; transition: transform 0.2s; }
.kit-switch.active .kit-switch-thumb { transform: translateX(1.25rem); }
</style>`
  },
  {
    id: 'checkbox-radio',
    category: 'forms',
    name: 'Checkbox & Radio',
    description: 'Pilihan ganda dan pilihan tunggal dengan label yang mudah diklik.',
    tailwind: `<div class="space-y-2 text-xs font-medium text-zinc-700">
  <label class="flex items-center gap-2"><input type="checkbox" checked /> Terima notifikasi</label>
  <label class="flex items-center gap-2"><input type="radio" name="plan" checked /> Bulanan</label>
</div>`,
    vanilla: `<div class="kit-checks">
  <label><input type="checkbox" checked /> Terima notifikasi</label>
  <label><input type="radio" name="plan" checked /> Bulanan</label>
</div>

<style>
.kit-checks { display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.75rem; }
.kit-checks label { display: flex; align-items: center; gap: 0.5rem; }
</style>`
  },
  {
    id: 'file-upload',
    category: 'forms',
    name: 'File Upload',
    description: 'Area unggah berkas dengan batas garis putus-putus dan instruksi jelas.',
    tailwind: `<label class="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-center hover:bg-zinc-50">
  <i class="bi bi-cloud-arrow-up text-xl text-zinc-500"></i>
  <span class="mt-2 text-xs font-bold text-zinc-800">Pilih berkas atau seret ke sini</span>
  <input type="file" class="hidden" />
</label>`,
    vanilla: `<label class="kit-upload">
  <span>Pilih berkas atau seret ke sini</span>
  <input type="file" hidden />
</label>

<style>
.kit-upload { display: flex; justify-content: center; padding: 1.5rem; border: 1px dashed #d4d4d8; border-radius: 1rem; cursor: pointer; font-size: 0.75rem; font-weight: 700; }
</style>`
  },
  {
    id: 'interactive-table',
    category: 'tables',
    name: 'Tabel Interaktif',
    description: 'Tabel data yang dilengkapi fitur pencarian dan filter status secara real-time.',
    tailwind: `<div class="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
  <table class="w-full text-left text-xs">
    <thead class="bg-zinc-50 text-zinc-500">
      <tr><th class="px-4 py-3">Nama</th><th class="px-4 py-3">Status</th></tr>
    </thead>
    <tbody class="divide-y divide-zinc-100">
      <tr><td class="px-4 py-3 font-semibold">Dashboard UI</td><td class="px-4 py-3">Aktif</td></tr>
    </tbody>
  </table>
</div>`,
    vanilla: `<table class="kit-table">
  <thead><tr><th>Nama</th><th>Status</th></tr></thead>
  <tbody><tr><td>Dashboard UI</td><td>Aktif</td></tr></tbody>
</table>

<style>
.kit-table { width: 100%; border-collapse: collapse; background: #fff; font-size: 0.75rem; }
.kit-table th, .kit-table td { padding: 0.75rem 1rem; border-bottom: 1px solid #f4f4f5; text-align: left; }
</style>`
  },
  {
    id: 'data-list',
    category: 'tables',
    name: 'Data List',
    description: 'Daftar pasangan label dan nilai untuk menampilkan detail profil atau ringkasan.',
    tailwind: `<dl class="divide-y divide-zinc-100 rounded-2xl border border-zinc-200 bg-white px-4 text-xs">
  <div class="flex justify-between py-3"><dt class="text-zinc-500">Versi</dt><dd class="font-bold">v1.0.0</dd></div>
  <div class="flex justify-between py-3"><dt class="text-zinc-500">Lisensi</dt><dd class="font-bold">MIT</dd></div>
</dl>`,
    vanilla: `<dl class="kit-datalist">
  <div><dt>Versi</dt><dd>v1.0.0</dd></div>
  <div><dt>Lisensi</dt><dd>MIT</dd></div>
</dl>

<style>
.kit-datalist { border: 1px solid #e4e4e7; border-radius: 1rem; padding: 0 1rem; background: #fff; font-size: 0.75rem; }
.kit-datalist div { display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid #f4f4f5; }
</style>`
  },
  {
    id: 'progress-bar',
    category: 'tables',
    name: 'Progress Bar',
    description: 'Indikator persentase penyelesaian tugas atau kapasitas.',
    tailwind: `<div class="space-y-1.5">
  <div class="flex justify-between text-xs font-semibold"><span>Progres</span><span>72%</span></div>
  <div class="h-2.5 w-full overflow-hidden rounded-full bg-zinc-100">
    <div class="h-full w-[72%] rounded-full bg-zinc-900"></div>
  </div>
</div>`,
    vanilla: `<div class="kit-progress">
  <div class="kit-progress-bar" style="width: 72%"></div>
</div>

<style>
.kit-progress { height: 0.625rem; width: 100%; background: #f4f4f5; border-radius: 999px; overflow: hidden; }
.kit-progress-bar { height: 100%; background: var(--accent); border-radius: 999px; }
</style>`
  },
  {
    id: 'alert-banner',
    category: 'feedback',
    name: 'Alert Banner',
    description: 'Kotak pesan informasi, sukses, atau peringatan di dalam halaman.',
    tailwind: `<div class="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
  <i class="bi bi-check-circle-fill"></i>
  <span>Perubahan berhasil disimpan.</span>
</div>`,
    vanilla: `<div class="kit-alert">
  <span>Perubahan berhasil disimpan.</span>
</div>

<style>
.kit-alert { padding: 0.75rem 1rem; border-radius: 1rem; background: #ecfdf5; border: 1px solid #a7f3d0; color: #065f46; font-size: 0.75rem; }
</style>`
  },
  {
    id: 'toast-notification',
    category: 'feedback',
    name: 'Toast Notification',
    description: 'Notifikasi melayang singkat yang muncul sementara setelah aksi pengguna.',
    tailwind: `<div class="inline-flex items-center gap-2.5 rounded-xl bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg">
  <span>Tautan berhasil disalin</span>
</div>`,
    vanilla: `<div class="kit-toast">Tautan berhasil disalin</div>

<style>
.kit-toast { display: inline-flex; padding: 0.625rem 1rem; border-radius: 0.75rem; background: #18181b; color: #fff; font-size: 0.75rem; font-weight: 600; }
</style>`
  },
  {
    id: 'modal-dialog',
    category: 'feedback',
    name: 'Modal Dialog',
    description: 'Jendela dialog terpusat untuk konfirmasi atau detail tambahan.',
    tailwind: `<div class="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xl">
  <h4 class="text-sm font-bold text-zinc-900">Konfirmasi Aksi</h4>
  <p class="mt-1 text-xs text-zinc-600">Apakah Anda yakin ingin melanjutkan?</p>
  <div class="mt-4 flex justify-end gap-2">
    <button class="rounded-lg border px-3 py-1.5 text-xs">Batal</button>
    <button class="rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-bold text-white">Lanjut</button>
  </div>
</div>`,
    vanilla: `<div class="kit-modal">
  <h4>Konfirmasi Aksi</h4>
  <p>Apakah Anda yakin ingin melanjutkan?</p>
  <div class="kit-modal-actions">
    <button>Batal</button>
    <button class="primary">Lanjut</button>
  </div>
</div>

<style>
.kit-modal { background: #fff; border: 1px solid #e4e4e7; border-radius: 1rem; padding: 1.25rem; }
.kit-modal-actions { display: flex; justify-content: flex-end; gap: 0.5rem; margin-top: 1rem; }
</style>`
  },
  {
    id: 'drawer-panel',
    category: 'feedback',
    name: 'Drawer Panel',
    description: 'Panel geser dari sisi layar untuk filter, keranjang, atau menu samping.',
    tailwind: `<aside class="w-64 rounded-2xl border border-zinc-200 bg-white p-5 shadow-lg">
  <div class="flex items-center justify-between">
    <span class="text-sm font-bold">Panel Samping</span>
    <button class="text-xs text-zinc-500">Tutup</button>
  </div>
</aside>`,
    vanilla: `<aside class="kit-drawer">
  <div class="kit-drawer-head">
    <strong>Panel Samping</strong>
    <button>Tutup</button>
  </div>
</aside>

<style>
.kit-drawer { width: 16rem; background: #fff; border: 1px solid #e4e4e7; border-radius: 1rem; padding: 1.25rem; }
.kit-drawer-head { display: flex; justify-content: space-between; align-items: center; }
</style>`
  },
  {
    id: 'badge-tag',
    category: 'utilities',
    name: 'Badge & Tag',
    description: 'Label ringkas untuk menandai status, kategori, atau teknologi.',
    tailwind: `<div class="flex flex-wrap gap-2">
  <span class="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">Baru</span>
  <span class="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">Aktif</span>
  <span class="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700">Arsip</span>
</div>`,
    vanilla: `<div class="kit-badges">
  <span class="badge accent">Baru</span>
  <span class="badge success">Aktif</span>
  <span class="badge neutral">Arsip</span>
</div>

<style>
.kit-badges { display: flex; gap: 0.5rem; }
.badge { padding: 0.25rem 0.75rem; border-radius: 999px; font-size: 0.75rem; font-weight: 700; }
.badge.accent { background: #ffedd5; color: #c2410c; }
.badge.success { background: #d1fae5; color: #047857; }
.badge.neutral { background: #f4f4f5; color: #3f3f46; }
</style>`
  },
  {
    id: 'accordion',
    category: 'utilities',
    name: 'Accordion',
    description: 'Daftar konten lipat untuk FAQ atau pengelompokan informasi.',
    tailwind: `<div class="rounded-2xl border border-zinc-200 bg-white p-4">
  <button class="flex w-full items-center justify-between text-xs font-bold text-zinc-900">
    <span>Bagaimana cara menggunakan kit ini?</span>
    <span>+</span>
  </button>
  <p class="mt-2 text-xs text-zinc-600">Salin kode Tailwind atau Vanilla CSS lalu tempel ke proyek Anda.</p>
</div>`,
    vanilla: `<div class="kit-accordion">
  <button class="kit-acc-trigger">Bagaimana cara menggunakan kit ini?</button>
  <p class="kit-acc-body">Salin kode Tailwind atau Vanilla CSS lalu tempel ke proyek Anda.</p>
</div>

<style>
.kit-accordion { border: 1px solid #e4e4e7; border-radius: 1rem; padding: 1rem; background: #fff; }
.kit-acc-trigger { width: 100%; text-align: left; border: 0; background: transparent; font-weight: 700; font-size: 0.75rem; cursor: pointer; }
.kit-acc-body { margin-top: 0.5rem; font-size: 0.75rem; color: #52525b; }
</style>`
  },
  {
    id: 'avatar-group',
    category: 'utilities',
    name: 'Avatar Group',
    description: 'Tumpukan avatar bulat untuk menampilkan anggota tim atau kontributor.',
    tailwind: `<div class="flex -space-x-2">
  <span class="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-orange-500 text-xs font-bold text-white">TD</span>
  <span class="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-zinc-800 text-xs font-bold text-white">AR</span>
  <span class="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-zinc-200 text-xs font-bold text-zinc-700">+4</span>
</div>`,
    vanilla: `<div class="kit-avatars">
  <span>TD</span>
  <span>AR</span>
  <span>+4</span>
</div>

<style>
.kit-avatars { display: flex; }
.kit-avatars span { width: 2.25rem; height: 2.25rem; border-radius: 999px; border: 2px solid #fff; display: inline-flex; align-items: center; justify-content: center; margin-left: -0.5rem; background: #18181b; color: #fff; font-size: 0.75rem; font-weight: 700; }
.kit-avatars span:first-child { margin-left: 0; background: var(--accent); }
</style>`
  },
  {
    id: 'skeleton-tooltip',
    category: 'utilities',
    name: 'Skeleton & Tooltip',
    description: 'Placeholder animasi saat memuat data serta petunjuk singkat saat hover.',
    tailwind: `<div class="space-y-2.5 rounded-2xl border border-zinc-200 bg-white p-4">
  <div class="h-3 w-1/2 animate-pulse rounded-full bg-zinc-200"></div>
  <div class="h-2.5 w-full animate-pulse rounded-full bg-zinc-100"></div>
</div>`,
    vanilla: `<div class="kit-skeleton">
  <div class="line short"></div>
  <div class="line"></div>
</div>

<style>
.kit-skeleton { border: 1px solid #e4e4e7; border-radius: 1rem; padding: 1rem; background: #fff; }
.kit-skeleton .line { height: 0.625rem; background: #e4e4e7; border-radius: 999px; margin-bottom: 0.5rem; }
.kit-skeleton .line.short { width: 50%; }
</style>`
  }
]
