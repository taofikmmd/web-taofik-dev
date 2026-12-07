<script setup>
import { Motion } from 'motion-v'
import profilePhoto from '../img/profil/fotosaya.jpeg'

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
      <Motion
        as="div"
        :initial="{ opacity: 0, y: 20 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.5, ease: 'easeOut' }"
        :whileHover="{ y: -3 }"
        class="flex flex-col justify-between rounded-3xl border border-zinc-900/12 bg-white p-7 shadow-xs lg:col-span-7"
      >
        <div>
          <div class="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold" :style="{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }">
            <span class="h-2 w-2 rounded-full animate-pulse" :style="{ backgroundColor: 'var(--accent)' }" />
            <span>{{ profile.status }}</span>
          </div>

          <h1 class="gsap-word-reveal mt-4 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
            {{ profile.headline }}
          </h1>

          <p class="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            {{ profile.summary }}
          </p>
        </div>

        <div class="mt-7 flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-100">
          <a
            href="#karya"
            class="rounded-full px-6 py-2.5 text-xs font-extrabold tracking-wide text-black shadow-sm transition duration-200 hover:scale-[1.03] hover:brightness-110"
            :style="{ backgroundColor: 'var(--accent)' }"
          >
            Lihat Karya
          </a>
          <a
            href="#kontak"
            class="rounded-full border border-zinc-900/15 bg-[#FAF7F2] px-6 py-2.5 text-xs font-bold text-zinc-800 transition duration-200 hover:scale-[1.03] hover:bg-zinc-100"
          >
            Hubungi Saya
          </a>
        </div>
      </Motion>

      <Motion
        as="div"
        :initial="{ opacity: 0, y: 20 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.5, delay: 0.08, ease: 'easeOut' }"
        :whileHover="{ y: -3 }"
        class="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-900/12 bg-white p-6 shadow-xs lg:col-span-5"
      >
        <div class="flex items-center gap-4 border-b border-zinc-200/80 pb-4">
          <div
            class="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 p-0.5 shadow-sm sm:h-20 sm:w-20"
            :style="{ borderColor: 'var(--accent)' }"
          >
            <img
              :src="profilePhoto"
              :alt="profile.name"
              class="h-full w-full rounded-xl object-cover"
            />
          </div>
          <div class="min-w-0 flex-1">
            <span
              class="inline-block rounded-lg px-2 py-0.5 text-[10px] font-extrabold text-white"
              :style="{ backgroundColor: 'var(--accent)' }"
            >
              {{ profile.code }}
            </span>
            <p class="mt-1 truncate text-base font-extrabold text-zinc-900">{{ profile.name }}</p>
            <p class="truncate text-xs text-zinc-500">{{ profile.role }}</p>
          </div>
        </div>

        <div class="my-5 grid grid-cols-2 gap-3">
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
          <span class="font-bold" :style="{ color: 'var(--accent)' }">Verified</span>
        </div>
      </Motion>
    </div>
  </section>
</template>
