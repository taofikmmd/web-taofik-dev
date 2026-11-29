<script setup>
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
  }
})

const emit = defineEmits(['update:theme', 'update:category'])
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
        <a href="#ringkasan" class="transition-colors hover:text-zinc-950">Ringkasan</a>
        <a href="#info-tambahan" class="transition-colors hover:text-zinc-950">Info Tambahan</a>
        <a href="#karya" class="transition-colors hover:text-zinc-950">Karya</a>
        <a href="#media" class="transition-colors hover:text-zinc-950">Media</a>
        <a href="#kontak" class="transition-colors hover:text-zinc-950">Kontak</a>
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
      </div>
    </div>
  </header>
</template>
