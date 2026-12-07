<script setup>
defineProps({
  activePage: {
    type: String,
    default: 'portfolio'
  },
  activeSection: {
    type: String,
    default: 'ringkasan'
  }
})

const emit = defineEmits(['navigate', 'open-message'])

const navItems = [
  { id: 'ringkasan', label: 'Ringkasan', href: '#ringkasan', icon: 'bi bi-person-badge' },
  { id: 'info-tambahan', label: 'Info', href: '#info-tambahan', icon: 'bi bi-info-circle' },
  { id: 'karya', label: 'Karya', href: '#karya', icon: 'bi bi-grid-1x2-fill' },
  { id: 'media', label: 'Media', href: '#media', icon: 'bi bi-share-fill' }
]
</script>

<template>
  <nav
    aria-label="Navigasi Utama"
    class="fixed bottom-3 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-xl -translate-x-1/2 rounded-full border border-zinc-900/12 bg-white/90 px-2 py-1.5 shadow-xl backdrop-blur-xl"
  >
    <div class="grid grid-cols-6 gap-1">
      <a
        v-for="item in navItems"
        :key="item.href"
        :href="item.href"
        @click="emit('navigate', 'portfolio')"
        class="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold transition"
        :style="
          activePage === 'portfolio' && activeSection === item.id
            ? { backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }
            : {}
        "
        :class="activePage === 'portfolio' && activeSection === item.id ? 'font-bold' : 'text-zinc-600 hover:bg-[#FAF7F2] hover:text-zinc-950'"
      >
        <i :class="item.icon" class="text-sm sm:text-base" :style="{ color: 'var(--accent)' }" aria-hidden="true" />
        <span class="truncate">{{ item.label }}</span>
      </a>

      <button
        type="button"
        @click="emit('open-message')"
        class="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold text-zinc-600 transition hover:bg-[#FAF7F2] hover:text-zinc-950 cursor-pointer"
      >
        <i class="bi bi-chat-dots-fill text-sm sm:text-base" :style="{ color: 'var(--accent)' }" aria-hidden="true" />
        <span class="truncate">Pesan</span>
      </button>

      <button
        type="button"
        @click="emit('navigate', 'frontend-kit')"
        class="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-bold transition cursor-pointer"
        :style="
          activePage === 'frontend-kit'
            ? { backgroundColor: 'var(--accent)', color: '#fff' }
            : { color: 'var(--accent)' }
        "
      >
        <i class="bi bi-layers-fill text-sm sm:text-base" aria-hidden="true" />
        <span class="truncate">Kit</span>
      </button>
    </div>
  </nav>
</template>
