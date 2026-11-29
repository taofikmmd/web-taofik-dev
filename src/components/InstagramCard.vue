<script setup>
import { ref } from 'vue'

defineProps({
  username: {
    type: String,
    default: 'taofikmmd_'
  },
  displayName: {
    type: String,
    default: 'Taofik Muhammad Dimas'
  },
  bio: {
    type: String,
    default: 'Web & Frontend Developer • Vue 3 & Tailwind CSS'
  },
  avatarUrl: {
    type: String,
    default: ''
  },
  posts: {
    type: [String, Number],
    default: '—'
  },
  followers: {
    type: [String, Number],
    default: '—'
  },
  following: {
    type: [String, Number],
    default: '—'
  },
  profileUrl: {
    type: String,
    required: true
  }
})

const imageFailed = ref(false)
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 pb-6">
    <div class="flex flex-col justify-between gap-6 rounded-3xl border border-zinc-900/12 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-7">
      <div class="flex items-center gap-4 sm:gap-5">
        <div
          class="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 p-0.5 sm:h-20 sm:w-20"
          :style="{ borderColor: 'var(--accent)' }"
        >
          <img
            v-if="avatarUrl && !imageFailed"
            :src="avatarUrl"
            :alt="`@${username}`"
            class="h-full w-full rounded-full object-cover"
            @error="imageFailed = true"
          />
          <div
            v-else
            class="flex h-full w-full items-center justify-center rounded-full text-lg font-extrabold text-white sm:text-xl"
            :style="{ backgroundColor: 'var(--accent)' }"
          >
            {{ username.slice(0, 2).toUpperCase() }}
          </div>
        </div>

        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <h3 class="truncate text-base font-extrabold text-zinc-900 sm:text-lg">
              @{{ username }}
            </h3>
            <span
              class="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold"
              :style="{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }"
            >
              <i class="bi bi-instagram" aria-hidden="true" />
              Instagram
            </span>
          </div>

          <p class="mt-0.5 text-xs font-semibold text-zinc-700 sm:text-sm">
            {{ displayName }}
          </p>
          <p class="mt-1 text-xs text-zinc-500">
            {{ bio }}
          </p>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-5 sm:justify-end">
        <div class="grid grid-cols-3 gap-4 rounded-2xl bg-[#FAF7F2] px-4 py-3 text-center sm:gap-6 sm:px-5">
          <div>
            <p class="text-sm font-extrabold text-zinc-900 sm:text-base">{{ posts }}</p>
            <p class="text-[11px] font-medium text-zinc-500">Postingan</p>
          </div>
          <div>
            <p class="text-sm font-extrabold text-zinc-900 sm:text-base">{{ followers }}</p>
            <p class="text-[11px] font-medium text-zinc-500">Pengikut</p>
          </div>
          <div>
            <p class="text-sm font-extrabold text-zinc-900 sm:text-base">{{ following }}</p>
            <p class="text-[11px] font-medium text-zinc-500">Diikuti</p>
          </div>
        </div>

        <a
          :href="profileUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:opacity-95 active:scale-95"
          :style="{ backgroundColor: 'var(--accent)' }"
        >
          <i class="bi bi-person-plus-fill" aria-hidden="true" />
          <span>Follow</span>
        </a>
      </div>
    </div>
  </section>
</template>
