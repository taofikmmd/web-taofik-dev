<script setup>
import ProjectCard from './ProjectCard.vue'

defineProps({
  projects: {
    type: Array,
    required: true
  },
  activeCategory: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['select-project', 'preview-demo', 'reset-filter'])
</script>

<template>
  <section id="karya" class="mx-auto max-w-6xl px-5 py-8">
    <div class="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <p class="text-xs font-bold uppercase tracking-wider" :style="{ color: 'var(--accent)' }">
          Arsip Pilihan
        </p>
        <h2 class="gsap-word-reveal mt-1 text-2xl font-extrabold tracking-tight text-zinc-900">
          Proyek & Eksperimen
        </h2>
      </div>

      <button
        v-if="activeCategory !== 'all'"
        type="button"
        @click="emit('reset-filter')"
        class="rounded-xl border border-zinc-900/15 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50 cursor-pointer"
      >
        Tampilkan Semua
      </button>
    </div>

    <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      <ProjectCard
        v-for="project in projects"
        :key="project.id"
        :project="project"
        @select-project="emit('select-project', $event)"
        @preview-demo="emit('preview-demo', $event)"
      />
    </div>
  </section>
</template>
