<script setup>
defineProps({
  notifications: {
    type: Array,
    required: true
  },
  history: {
    type: Array,
    required: true
  },
  historyOpen: {
    type: Boolean,
    required: true
  }
})

const emit = defineEmits(['dismiss', 'clear-history', 'close-history', 'notification-click'])
</script>

<template>
  <div class="pointer-events-none fixed top-16 right-4 z-50 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2.5 sm:right-6">
    <div
      v-for="item in notifications"
      :key="item.id"
      @click="emit('notification-click', item)"
      class="pointer-events-auto flex items-start gap-3 rounded-2xl border border-white/50 bg-zinc-200/75 p-3.5 shadow-2xl backdrop-blur-2xl transition-all duration-300 cursor-pointer"
    >
      <div
        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm text-white shadow-2xs"
        :style="{ backgroundColor: 'var(--accent)' }"
      >
        <i :class="item.icon" aria-hidden="true" />
      </div>

      <div class="min-w-0 flex-1">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
            {{ item.app }} · {{ item.time }}
          </span>
          <button
            type="button"
            @click="emit('dismiss', item.id)"
            aria-label="Tutup notifikasi"
            class="text-xs text-zinc-400 transition hover:text-zinc-700 cursor-pointer"
          >
            <i class="bi bi-x-lg" aria-hidden="true" />
          </button>
        </div>
        <p class="mt-0.5 text-xs font-extrabold text-zinc-900">{{ item.title }}</p>
        <p class="mt-0.5 text-[11px] leading-snug text-zinc-600">{{ item.message }}</p>
      </div>
    </div>
  </div>

  <div
    v-if="historyOpen"
    class="fixed inset-0 z-40 bg-zinc-950/20 backdrop-blur-[1px]"
    @click="emit('close-history')"
  />

  <aside
    v-if="historyOpen"
    class="fixed top-20 right-4 z-50 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-3xl border border-white/50 bg-zinc-200/80 shadow-2xl backdrop-blur-2xl sm:right-6"
  >
    <div class="flex items-center justify-between border-b border-zinc-900/10 bg-zinc-100/60 px-4 py-3">
      <div>
        <p class="text-xs font-extrabold text-zinc-900">Pusat Notifikasi</p>
        <p class="text-[10px] text-zinc-500">{{ history.length }} riwayat tersimpan</p>
      </div>

      <div class="flex items-center gap-2">
        <button
          v-if="history.length > 0"
          type="button"
          @click="emit('clear-history')"
          class="rounded-lg px-2 py-1 text-[11px] font-bold transition hover:bg-white cursor-pointer"
          :style="{ color: 'var(--accent)' }"
        >
          Bersihkan
        </button>
        <button
          type="button"
          @click="emit('close-history')"
          class="rounded-lg p-1 text-xs text-zinc-500 hover:bg-white cursor-pointer"
        >
          <i class="bi bi-x-lg" aria-hidden="true" />
        </button>
      </div>
    </div>

    <div class="max-h-80 overflow-y-auto p-3">
      <div v-if="history.length === 0" class="py-8 text-center text-xs text-zinc-400">
        Belum ada riwayat notifikasi.
      </div>

      <div v-else class="space-y-2">
        <div
          v-for="item in history"
          :key="item.id"
          class="flex items-start gap-2.5 rounded-2xl border border-zinc-900/8 bg-[#FAF7F2]/70 p-3"
        >
          <span
            class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs text-white"
            :style="{ backgroundColor: 'var(--accent)' }"
          >
            <i :class="item.icon" aria-hidden="true" />
          </span>
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-2">
              <p class="truncate text-xs font-bold text-zinc-900">{{ item.title }}</p>
              <span class="shrink-0 text-[10px] text-zinc-400">{{ item.time }}</span>
            </div>
            <p class="mt-0.5 text-[11px] text-zinc-600">{{ item.message }}</p>
          </div>
        </div>
      </div>
    </div>
  </aside>
</template>
