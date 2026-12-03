<script setup>
defineProps({
  selectedMode: {
    type: String,
    required: true
  },
  resolvedDevice: {
    type: String,
    required: true
  },
  deviceOptions: {
    type: Array,
    required: true
  },
  historyCount: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['select-mode', 'toggle-history', 'test-notification'])
</script>

<template>
  <div class="border-b border-zinc-900/8 bg-white/70 backdrop-blur-md">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-2">
      <div class="flex flex-wrap items-center gap-1.5">
        <span class="mr-1 hidden text-[11px] font-bold uppercase tracking-wider text-zinc-400 sm:inline">
          Perangkat:
        </span>

        <button
          v-for="opt in deviceOptions"
          :key="opt.id"
          type="button"
          @click="emit('select-mode', opt.id)"
          class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold transition cursor-pointer"
          :style="
            selectedMode === opt.id
              ? { backgroundColor: 'var(--accent)', color: '#fff' }
              : {}
          "
          :class="selectedMode === opt.id ? 'shadow-2xs' : 'bg-[#FAF7F2] text-zinc-600 hover:text-zinc-900'"
        >
          <i :class="opt.icon" aria-hidden="true" />
          <span>{{ opt.label }}</span>
        </button>

        <span class="ml-1 hidden rounded-md bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold text-zinc-500 md:inline">
          Aktif: {{ resolvedDevice }}
        </span>
      </div>

      <div class="flex items-center gap-2">
        <button
          type="button"
          @click="emit('test-notification')"
          class="inline-flex items-center gap-1.5 rounded-full border border-zinc-900/12 bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-700 transition hover:bg-[#FAF7F2] cursor-pointer"
        >
          <i class="bi bi-stars" :style="{ color: 'var(--accent)' }" aria-hidden="true" />
          <span class="hidden sm:inline">Uji Notifikasi</span>
        </button>

        <button
          type="button"
          @click="emit('toggle-history')"
          class="relative inline-flex items-center gap-1.5 rounded-full border border-zinc-900/12 bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-700 transition hover:bg-[#FAF7F2] cursor-pointer"
        >
          <i class="bi bi-bell-fill" :style="{ color: 'var(--accent)' }" aria-hidden="true" />
          <span class="hidden sm:inline">Notifikasi</span>
          <span
            v-if="historyCount > 0"
            class="inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white"
            :style="{ backgroundColor: 'var(--accent)' }"
          >
            {{ historyCount }}
          </span>
        </button>
      </div>
    </div>
  </div>
</template>
