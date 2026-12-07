<script setup>
import { ref } from 'vue'
import { Motion } from 'motion-v'

defineProps({
  project: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['select-project', 'preview-demo'])
const thumbnailFailed = ref(false)
</script>

<template>
  <Motion
    as="article"
    :initial="{ opacity: 0, y: 24, scale: 0.98 }"
    :whileInView="{ opacity: 1, y: 0, scale: 1 }"
    :inViewOptions="{ once: true, amount: 0.15 }"
    :whileHover="{ y: -6, scale: 1.015 }"
    :whileTap="{ scale: 0.985 }"
    :transition="{ duration: 0.35, ease: 'easeOut' }"
    @click="emit('select-project', project)"
    class="project-card group flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-900/12 bg-white shadow-xs transition-colors duration-300 hover:shadow-xl cursor-pointer"
  >
    <div>
      <div class="relative aspect-[16/10] w-full overflow-hidden border-b border-zinc-900/8 bg-[#FAF7F2]">
        <img
          v-if="project.thumbnail && !thumbnailFailed"
          :src="project.thumbnail"
          :alt="project.title"
          class="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
          loading="lazy"
          @error="thumbnailFailed = true"
        />

        <div
          v-else
          class="flex h-full w-full flex-col justify-between p-4 transition duration-500 group-hover:scale-[1.03]"
        >
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-1.5">
              <span class="h-2 w-2 rounded-full bg-zinc-300" />
              <span class="h-2 w-2 rounded-full bg-zinc-300" />
              <span class="h-2 w-2 rounded-full bg-zinc-300" />
            </div>
            <span
              class="rounded-full px-2 py-0.5 text-[10px] font-semibold"
              :style="{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }"
            >
              Preview
            </span>
          </div>

          <div class="grid grid-cols-12 gap-2 pt-2">
            <div class="col-span-3 space-y-1.5 rounded-xl bg-white/90 p-2 shadow-2xs border border-zinc-900/5">
              <div class="h-2 w-3/4 rounded-full bg-zinc-200" />
              <div class="h-1.5 w-full rounded-full" :style="{ backgroundColor: 'var(--accent-soft)' }" />
              <div class="h-1.5 w-5/6 rounded-full bg-zinc-100" />
              <div class="h-1.5 w-2/3 rounded-full bg-zinc-100" />
            </div>
            <div class="col-span-9 space-y-2">
              <div class="grid grid-cols-3 gap-1.5">
                <div class="rounded-lg bg-white/90 p-2 border border-zinc-900/5">
                  <div class="h-1.5 w-1/2 rounded-full bg-zinc-200" />
                  <div class="mt-1.5 h-2.5 w-3/4 rounded-full" :style="{ backgroundColor: 'var(--accent)' }" />
                </div>
                <div class="rounded-lg bg-white/90 p-2 border border-zinc-900/5">
                  <div class="h-1.5 w-1/2 rounded-full bg-zinc-200" />
                  <div class="mt-1.5 h-2.5 w-2/3 rounded-full bg-zinc-800" />
                </div>
                <div class="rounded-lg bg-white/90 p-2 border border-zinc-900/5">
                  <div class="h-1.5 w-1/2 rounded-full bg-zinc-200" />
                  <div class="mt-1.5 h-2.5 w-4/5 rounded-full bg-zinc-300" />
                </div>
              </div>
              <div class="flex h-14 items-end gap-1.5 rounded-xl bg-white/90 p-2.5 border border-zinc-900/5">
                <div class="h-4 w-full rounded-t-sm bg-zinc-200" />
                <div class="h-7 w-full rounded-t-sm bg-zinc-200" />
                <div class="h-5 w-full rounded-t-sm" :style="{ backgroundColor: 'var(--accent-soft)' }" />
                <div class="h-9 w-full rounded-t-sm" :style="{ backgroundColor: 'var(--accent)' }" />
                <div class="h-6 w-full rounded-t-sm bg-zinc-200" />
                <div class="h-8 w-full rounded-t-sm bg-zinc-300" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="p-6 pb-0">
        <div class="flex items-center justify-between gap-2">
          <span
            class="rounded-lg px-2.5 py-1 text-[11px] font-bold"
            :style="{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }"
          >
            {{ project.categoryLabel }}
          </span>
          <span class="text-xs font-medium text-zinc-400">{{ project.year }}</span>
        </div>

        <h3 class="mt-4 text-lg font-bold text-zinc-900 transition-colors group-hover:text-zinc-700">
          {{ project.title }}
        </h3>

        <p class="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">
          {{ project.summary }}
        </p>
      </div>
    </div>

    <div class="p-6 pt-5">
      <div class="flex flex-wrap gap-1.5">
        <span
          v-for="tag in project.stack"
          :key="tag"
          class="rounded-md bg-[#FAF7F2] px-2 py-0.5 text-[11px] font-medium text-zinc-700"
        >
          {{ tag }}
        </span>
      </div>

      <div class="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-4">
        <div class="flex flex-wrap items-center gap-2">
          <button
            v-if="project.demoUrl"
            type="button"
            @click.stop="emit('preview-demo', project)"
            class="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:opacity-90 active:scale-[0.98] cursor-pointer"
            :style="{ backgroundColor: 'var(--accent)' }"
          >
            <i :class="project.demoIcon || 'bi bi-box-arrow-up-right'" aria-hidden="true" />
            <span>{{ project.demoLabel || 'Live Demo' }}</span>
          </button>

          <a
            v-if="project.downloadUrl"
            :href="project.downloadUrl"
            download
            @click.stop
            class="inline-flex items-center gap-1.5 rounded-xl border border-zinc-900/15 bg-[#FAF7F2] px-3 py-2 text-xs font-bold text-zinc-700 transition hover:bg-zinc-100 active:scale-[0.98]"
          >
            <svg class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M10.75 2.75a.75.75 0 0 0-1.5 0v8.614L6.295 8.235a.75.75 0 1 0-1.09 1.03l4.25 4.5a.75.75 0 0 0 1.09 0l4.25-4.5a.75.75 0 0 0-1.09-1.03l-2.955 3.129V2.75Z" />
              <path d="M3.5 12.75a.75.75 0 0 0-1.5 0v2.5A2.75 2.75 0 0 0 4.75 18h10.5A2.75 2.75 0 0 0 18 15.25v-2.5a.75.75 0 0 0-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5Z" />
            </svg>
            <span>ZIP</span>
          </a>
        </div>

        <span
          class="ml-auto text-xs font-bold transition group-hover:translate-x-0.5"
          :style="{ color: 'var(--accent)' }"
        >
          Detail →
        </span>
      </div>
    </div>
  </Motion>
</template>
