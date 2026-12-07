<script setup>
defineProps({
  extraInfo: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section id="info-tambahan" class="mx-auto max-w-6xl px-5 py-4">
    <div class="rounded-3xl border border-zinc-900/12 bg-white p-6 shadow-xs">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-4">
        <div class="flex items-center gap-2.5">
          <span
            class="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-extrabold text-white"
            :style="{ backgroundColor: 'var(--accent)' }"
          >
            +
          </span>
          <div>
            <h2 class="gsap-word-reveal text-base font-bold text-zinc-900">{{ extraInfo.title }}</h2>
            <p class="text-xs text-zinc-500">{{ extraInfo.subtitle }}</p>
          </div>
        </div>

        <span
          class="rounded-full px-3 py-1 text-[11px] font-bold"
          :style="{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }"
        >
          {{ extraInfo.badge }}
        </span>
      </div>

      <div v-if="extraInfo.items.length > 0" class="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="entry in extraInfo.items"
          :key="entry.label"
          class="rounded-2xl border border-zinc-900/10 bg-[#FAF7F2] p-4 transition duration-200 hover:-translate-y-0.5"
        >
          <p class="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            {{ entry.label }}
          </p>
          <p class="mt-1 text-sm font-bold text-zinc-900">{{ entry.value }}</p>
          <p v-if="entry.note" class="mt-1 text-xs leading-relaxed text-zinc-600">
            {{ entry.note }}
          </p>
        </div>
      </div>

      <div
        v-else
        class="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-zinc-900/20 bg-[#FAF7F2] p-5 sm:flex-row sm:items-center"
      >
        <div>
          <p class="text-sm font-bold text-zinc-800">Belum ada informasi tambahan diisikan</p>
          <p class="mt-0.5 text-xs text-zinc-500">
            Tambahkan catatan ketersediaan, jadwal, layanan, atau detail lain di properti <code class="font-semibold text-zinc-700">extraInfo</code> pada <code class="font-semibold text-zinc-700">App.vue</code>.
          </p>
        </div>
        <span
          class="shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold text-white"
          :style="{ backgroundColor: 'var(--accent)' }"
        >
          Slot Siap Pakai
        </span>
      </div>
    </div>
  </section>
</template>
