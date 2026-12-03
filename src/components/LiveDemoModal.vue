<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  project: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close'])
const isLoading = ref(true)

const handleKeydown = (e) => {
  if (e.key === 'Escape') {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div
    v-if="project"
    class="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-3 backdrop-blur-xs sm:p-6"
    @click.self="emit('close')"
  >
    <div class="flex h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-zinc-900/15 bg-white shadow-2xl">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-[#FAF7F2] px-4 py-3 sm:px-6">
        <div class="min-w-0">
          <div class="flex items-center gap-2">
            <span
              class="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
              :style="{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }"
            >
              Live Demo
            </span>
            <h3 class="truncate text-sm font-bold text-zinc-900 sm:text-base">
              {{ project.title }}
            </h3>
          </div>
          <p class="mt-0.5 truncate text-xs text-zinc-500">
            {{ project.demoUrl }}
          </p>
        </div>

        <div class="flex items-center gap-2">
          <button
            type="button"
            @click="emit('close')"
            aria-label="Tutup"
            title="Tutup"
            class="group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FF5F56] text-[9px] font-bold text-red-950 transition hover:scale-110 cursor-pointer"
          >
            <i class="bi bi-x opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
          </button>

          <button
            type="button"
            @click="emit('close')"
            aria-label="Perkecil"
            title="Perkecil"
            class="group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FFBD2E] text-[9px] font-bold text-amber-950 transition hover:scale-110 cursor-pointer"
          >
            <i class="bi bi-dash opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
          </button>

          <a
            :href="project.demoUrl"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Buka Layar Penuh"
            title="Buka Layar Penuh"
            class="group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#27C93F] text-[8px] font-bold text-emerald-950 transition hover:scale-110"
          >
            <i class="bi bi-arrows-angle-expand opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div class="relative flex-1 bg-zinc-100">
        <div
          v-if="isLoading"
          class="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#FAF7F2] text-xs font-medium text-zinc-500"
        >
          <span
            class="h-6 w-6 animate-spin rounded-full border-2 border-zinc-300"
            :style="{ borderTopColor: 'var(--accent)' }"
          />
          <span>Memuat preview dashboard...</span>
        </div>

        <iframe
          :src="project.demoUrl"
          :title="`Live Demo - ${project.title}`"
          class="h-full w-full border-0"
          loading="lazy"
          @load="isLoading = false"
        />
      </div>
    </div>
  </div>
</template>
