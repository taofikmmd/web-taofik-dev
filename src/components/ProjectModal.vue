<script setup>
defineProps({
  project: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close'])
</script>

<template>
  <Transition
    enter-active-class="transition duration-150 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition duration-100 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="project"
      @click.self="emit('close')"
      class="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-xs"
    >
      <div class="w-full max-w-lg rounded-3xl border border-zinc-900/15 bg-white p-6 shadow-2xl">
        <div class="flex items-start justify-between gap-4">
          <div>
            <span
              class="inline-block rounded-lg px-2.5 py-1 text-[11px] font-bold"
              :style="{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }"
            >
              {{ project.categoryLabel }} · {{ project.year }}
            </span>
            <h3 class="mt-2.5 text-xl font-extrabold text-zinc-900">{{ project.title }}</h3>
          </div>

          <button
            type="button"
            @click="emit('close')"
            class="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-900/10 text-sm font-bold text-zinc-600 transition hover:bg-zinc-100 cursor-pointer"
          >
            ✕
          </button>
        </div>

        <p class="mt-4 text-sm leading-relaxed text-zinc-600">
          {{ project.details }}
        </p>

        <div class="mt-5">
          <p class="text-[11px] font-bold uppercase tracking-wider text-zinc-400">Teknologi</p>
          <div class="mt-2 flex flex-wrap gap-2">
            <span
              v-for="item in project.stack"
              :key="item"
              class="rounded-xl bg-[#FAF7F2] px-3 py-1 text-xs font-semibold text-zinc-800"
            >
              {{ item }}
            </span>
          </div>
        </div>

        <div class="mt-6 flex justify-end">
          <button
            type="button"
            @click="emit('close')"
            class="rounded-xl px-4 py-2 text-xs font-bold text-white cursor-pointer"
            :style="{ backgroundColor: 'var(--accent)' }"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>
