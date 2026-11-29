<script setup>
defineProps({
  profile: {
    type: Object,
    required: true
  },
  highlights: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <section id="ringkasan" class="mx-auto max-w-6xl px-5 pt-10 pb-8">
    <div class="grid items-stretch gap-6 lg:grid-cols-12">
      <div class="flex flex-col justify-between rounded-3xl border border-zinc-900/12 bg-white p-7 shadow-xs lg:col-span-7">
        <div>
          <div class="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold" :style="{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }">
            <span class="h-2 w-2 rounded-full animate-pulse" :style="{ backgroundColor: 'var(--accent)' }" />
            <span>{{ profile.status }}</span>
          </div>

          <h1 class="mt-4 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
            {{ profile.headline }}
          </h1>

          <p class="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            {{ profile.summary }}
          </p>
        </div>

        <div class="mt-7 flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-100">
          <a
            href="#karya"
            class="rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:opacity-95"
            :style="{ backgroundColor: 'var(--accent)' }"
          >
            Lihat Karya
          </a>
          <a
            href="#kontak"
            class="rounded-xl border border-zinc-900/15 bg-[#FAF7F2] px-4 py-2.5 text-xs font-bold text-zinc-800 transition duration-200 hover:-translate-y-0.5 hover:bg-zinc-100"
          >
            Hubungi Saya
          </a>
        </div>
      </div>

      <div class="relative flex flex-col justify-between rounded-3xl border-2 border-dashed border-zinc-900/20 bg-white p-7 lg:col-span-5">
        <div class="flex items-center justify-between border-b border-zinc-200/80 pb-4">
          <div>
            <p class="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Boarding Pass</p>
            <p class="text-base font-extrabold text-zinc-900">{{ profile.name }}</p>
          </div>
          <span
            class="animate-float-slow rounded-xl px-3 py-1.5 text-xs font-extrabold text-white"
            :style="{ backgroundColor: 'var(--accent)' }"
          >
            {{ profile.code }}
          </span>
        </div>

        <div class="my-5 grid grid-cols-2 gap-4">
          <div
            v-for="item in highlights"
            :key="item.label"
            class="rounded-2xl bg-[#FAF7F2] p-3.5 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <p class="text-[11px] font-medium text-zinc-500">{{ item.label }}</p>
            <p class="mt-0.5 text-sm font-bold text-zinc-900">{{ item.value }}</p>
          </div>
        </div>

        <div class="flex items-center justify-between border-t border-zinc-200/80 pt-4 text-xs text-zinc-500">
          <span>Route: {{ profile.route }}</span>
          <span class="font-semibold text-zinc-800">{{ profile.role }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
