<script setup>
import { ref } from 'vue'

defineProps({
  device: {
    type: String,
    required: true
  },
  activePage: {
    type: String,
    default: 'portfolio'
  }
})

const emit = defineEmits(['navigate', 'window-action'])
const isCompactWindow = ref(false)

const quickLinks = [
  { label: 'Ringkasan', href: '#ringkasan', icon: 'bi bi-person-badge' },
  { label: 'Karya', href: '#karya', icon: 'bi bi-grid-1x2-fill' },
  { label: 'Media', href: '#media', icon: 'bi bi-share-fill' },
  { label: 'Kontak', href: '#kontak', icon: 'bi bi-envelope-fill' }
]
</script>

<template>
  <div class="mx-auto w-full px-2 py-4 sm:px-5">
    <div
      class="mx-auto overflow-hidden transition-all duration-300"
      :class="[
        device === 'iphone'
          ? 'max-w-[430px] rounded-[2.5rem] border-[6px] border-zinc-900 bg-[#FAF7F2] shadow-2xl'
          : device === 'ipad'
            ? 'max-w-4xl rounded-[2rem] border-4 border-zinc-800/85 bg-[#FAF7F2] shadow-xl'
            : isCompactWindow
              ? 'max-w-5xl rounded-3xl border border-zinc-900/15 bg-[#FAF7F2] shadow-xl'
              : 'max-w-full rounded-3xl border border-zinc-900/12 bg-[#FAF7F2] shadow-sm'
      ]"
    >
      <div
        v-if="device === 'macbook'"
        class="flex items-center justify-between border-b border-zinc-900/10 bg-white/85 px-4 py-2.5 backdrop-blur-md"
      >
        <div class="flex items-center gap-2">
          <button
            type="button"
            @click="emit('window-action', 'Tutup jendela dinonaktifkan di mode preview')"
            aria-label="Close"
            class="h-3 w-3 rounded-full bg-[#FF5F56] transition hover:opacity-80 cursor-pointer"
          />
          <button
            type="button"
            @click="isCompactWindow = true; emit('window-action', 'Jendela diperkecil')"
            aria-label="Minimize"
            class="h-3 w-3 rounded-full bg-[#FFBD2E] transition hover:opacity-80 cursor-pointer"
          />
          <button
            type="button"
            @click="isCompactWindow = !isCompactWindow; emit('window-action', isCompactWindow ? 'Mode ringkas' : 'Mode layar penuh')"
            aria-label="Zoom"
            class="h-3 w-3 rounded-full bg-[#27C93F] transition hover:opacity-80 cursor-pointer"
          />
        </div>

        <span class="rounded-lg bg-[#FAF7F2] px-3 py-0.5 text-[11px] font-semibold text-zinc-500">
          taofik-dimas — macOS Safari
        </span>

        <span class="text-[11px] font-semibold text-zinc-400">
          {{ activePage === 'frontend-kit' ? 'Frontend Kit' : 'Portfolio' }}
        </span>
      </div>

      <div
        v-else-if="device === 'ipad'"
        class="flex items-center justify-between border-b border-zinc-900/10 bg-white/85 px-5 py-2.5 backdrop-blur-md"
      >
        <span class="text-[11px] font-bold text-zinc-500">iPadOS View</span>
        <div class="flex items-center gap-1.5 rounded-full bg-[#FAF7F2] p-1">
          <a
            v-for="link in quickLinks"
            :key="link.href"
            :href="link.href"
            @click="emit('navigate', 'portfolio')"
            class="rounded-full px-3 py-1 text-[11px] font-semibold text-zinc-600 transition hover:bg-white hover:text-zinc-900"
          >
            {{ link.label }}
          </a>
        </div>
        <button
          type="button"
          @click="emit('navigate', activePage === 'frontend-kit' ? 'portfolio' : 'frontend-kit')"
          class="rounded-full px-2.5 py-1 text-[11px] font-bold cursor-pointer"
          :style="{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }"
        >
          {{ activePage === 'frontend-kit' ? 'Portofolio' : 'UI Kit' }}
        </button>
      </div>

      <div
        v-else
        class="flex items-center justify-between border-b border-zinc-900/10 bg-white/90 px-6 py-2.5"
      >
        <span class="text-[11px] font-bold text-zinc-900">9:41</span>
        <div class="h-4 w-20 rounded-full bg-zinc-900" />
        <div class="flex items-center gap-1.5 text-[11px] text-zinc-700">
          <i class="bi bi-wifi" aria-hidden="true" />
          <i class="bi bi-battery-full" aria-hidden="true" />
        </div>
      </div>

      <div class="pb-24">
        <slot />
      </div>
    </div>
  </div>
</template>
