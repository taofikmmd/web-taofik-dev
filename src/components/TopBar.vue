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
  },
  notificationCount: {
    type: Number,
    default: 0
  },
  isDark: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:theme', 'update:category', 'navigate', 'toggle-notifications', 'toggle-dark', 'open-pin', 'open-message'])
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-zinc-900/10 bg-[#FAF7F2]/90 backdrop-blur-md">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
      <button type="button" @click="emit('open-pin')" class="group flex shrink-0 items-center gap-2.5 text-left cursor-pointer">
        <img
          :src="profilePhoto"
          alt="Taofik Dimas"
          class="h-9 w-9 rounded-full border border-zinc-900/10 object-cover shadow-xs transition-transform duration-300 group-hover:scale-105"
        />
        <div class="leading-tight">
          <p class="text-sm font-bold tracking-tight text-zinc-900">Taofik Dimas</p>
          <p class="text-[11px] text-zinc-500">Field Pass · Sumedang</p>
        </div>
      </button>

      <div class="flex flex-wrap items-center gap-2">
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
          @click="emit('toggle-dark')"
          :aria-label="isDark ? 'Mode Terang' : 'Mode Gelap'"
          :title="isDark ? 'Mode Terang' : 'Mode Gelap'"
          class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-900/12 bg-white text-sm text-zinc-700 shadow-2xs transition hover:bg-[#FAF7F2] cursor-pointer"
        >
          <i :class="isDark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill'" :style="{ color: 'var(--accent)' }" aria-hidden="true" />
        </button>

        <button
          type="button"
          @click="emit('toggle-notifications')"
          aria-label="Pusat Notifikasi"
          class="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-900/12 bg-white text-sm text-zinc-700 shadow-2xs transition hover:bg-[#FAF7F2] cursor-pointer"
        >
          <i class="bi bi-bell-fill" :style="{ color: 'var(--accent)' }" aria-hidden="true" />
          <span
            v-if="notificationCount > 0"
            class="absolute -top-1 -right-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white"
            :style="{ backgroundColor: 'var(--accent)' }"
          >
            {{ notificationCount }}
          </span>
        </button>
      </div>
    </div>
  </header>
</template>
