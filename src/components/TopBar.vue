<script setup>
import { ref } from 'vue'
import CustomSelect from './CustomSelect.vue'
import profilePhoto from '../img/profil/fotosaya.jpeg'

defineProps({
  theme: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  themeOptions: {
    type: Array,
    required: true
  },
  categoryOptions: {
    type: Array,
    required: true
  },
  activePage: {
    type: String,
    default: 'portfolio'
  }
})

const emit = defineEmits(['update:theme', 'update:category', 'navigate'])
const mobileMenuOpen = ref(false)

function navigateTo(page) {
  emit('navigate', page)
  mobileMenuOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-zinc-900/10 bg-[#FAF7F2]/85 backdrop-blur-md">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-3.5">
      <a href="#top" class="group flex items-center gap-2.5">
        <img
          :src="profilePhoto"
          alt="Taofik Dimas"
          class="h-9 w-9 rounded-full border border-zinc-900/10 object-cover shadow-sm transition-transform duration-300 group-hover:scale-105"
        />
        <div>
          <p class="text-sm font-bold tracking-tight text-zinc-900">Taofik Dimas</p>
          <p class="text-[11px] text-zinc-500">Field Pass · Sumedang</p>
        </div>
      </a>

      <nav class="hidden items-center gap-6 text-xs font-semibold text-zinc-600 md:flex">
        <a href="#ringkasan" @click="navigateTo('portfolio')" class="transition-colors hover:text-zinc-950">Ringkasan</a>
        <a href="#info-tambahan" @click="navigateTo('portfolio')" class="transition-colors hover:text-zinc-950">Info Tambahan</a>
        <a href="#karya" @click="navigateTo('portfolio')" class="transition-colors hover:text-zinc-950">Karya</a>
        <a href="#media" @click="navigateTo('portfolio')" class="transition-colors hover:text-zinc-950">Media</a>
        <a href="#kontak" @click="navigateTo('portfolio')" class="transition-colors hover:text-zinc-950">Kontak</a>
        <button
          type="button"
          @click="navigateTo('frontend-kit')"
          class="rounded-lg px-2.5 py-1 text-xs font-bold transition cursor-pointer"
          :style="activePage === 'frontend-kit' ? { backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' } : {}"
        >
          Frontend Kit
        </button>
      </nav>

      <div class="flex flex-wrap items-center gap-2.5">
        <CustomSelect
          :model-value="category"
          :options="categoryOptions"
          label="Filter Kategori"
          @update:model-value="emit('update:category', $event)"
        />

        <CustomSelect
          :model-value="theme"
          :options="themeOptions"
          label="Tema Warna"
          @update:model-value="emit('update:theme', $event)"
        />

        <button
          type="button"
          @click="mobileMenuOpen = !mobileMenuOpen"
          aria-label="Toggle Menu"
          class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-900/15 bg-white text-zinc-700 md:hidden cursor-pointer"
        >
          <i :class="mobileMenuOpen ? 'bi bi-x-lg' : 'bi bi-list'" aria-hidden="true" />
        </button>
      </div>
    </div>

    <div v-if="mobileMenuOpen" class="border-t border-zinc-900/10 bg-[#FAF7F2] px-5 py-3 md:hidden">
      <nav class="flex flex-col gap-2 text-xs font-semibold text-zinc-700">
        <a href="#ringkasan" @click="navigateTo('portfolio')" class="rounded-lg px-2 py-1.5 hover:bg-white">Ringkasan</a>
        <a href="#info-tambahan" @click="navigateTo('portfolio')" class="rounded-lg px-2 py-1.5 hover:bg-white">Info Tambahan</a>
        <a href="#karya" @click="navigateTo('portfolio')" class="rounded-lg px-2 py-1.5 hover:bg-white">Karya</a>
        <a href="#media" @click="navigateTo('portfolio')" class="rounded-lg px-2 py-1.5 hover:bg-white">Media</a>
        <a href="#kontak" @click="navigateTo('portfolio')" class="rounded-lg px-2 py-1.5 hover:bg-white">Kontak</a>
        <button
          type="button"
          @click="navigateTo('frontend-kit')"
          class="rounded-lg px-2 py-1.5 text-left font-bold cursor-pointer"
          :style="{ color: 'var(--accent)' }"
        >
          Frontend Kit
        </button>
      </nav>
    </div>
  </header>
</template>
