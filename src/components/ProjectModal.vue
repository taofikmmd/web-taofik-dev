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

          <div class="flex items-center gap-2 pt-1">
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
            <span
              class="group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#27C93F] text-[8px] font-bold text-emerald-950"
            >
              <i class="bi bi-arrows-angle-expand opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
            </span>
          </div>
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
