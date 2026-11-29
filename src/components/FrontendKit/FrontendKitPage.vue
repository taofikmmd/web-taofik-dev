<script setup>
import { computed, ref } from 'vue'
import { kitCategories, kitComponents } from '../../data/frontendKitCatalog'
import KitSidebar from './KitSidebar.vue'
import KitPreviewRenderer from './KitPreviewRenderer.vue'

const emit = defineEmits(['back'])

const activeId = ref(kitComponents[0].id)
const cssMode = ref('tailwind')
const copied = ref(false)

const activeComponent = computed(() => {
  return kitComponents.find((item) => item.id === activeId.value) || kitComponents[0]
})

const activeCategoryLabel = computed(() => {
  const cat = kitCategories.find((c) => c.id === activeComponent.value.category)
  return cat ? cat.label : ''
})

const activeCode = computed(() => {
  return cssMode.value === 'vanilla' ? activeComponent.value.vanilla : activeComponent.value.tailwind
})

async function copyCode() {
  try {
    await navigator.clipboard.writeText(activeCode.value)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 py-8">
    <div class="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <button
          type="button"
          @click="emit('back')"
          class="inline-flex items-center gap-1.5 rounded-xl border border-zinc-900/15 bg-white px-3.5 py-1.5 text-xs font-bold text-zinc-700 transition hover:bg-zinc-50 cursor-pointer"
        >
          <i class="bi bi-arrow-left" aria-hidden="true" />
          <span>Kembali ke Portofolio</span>
        </button>

        <h1 class="mt-3 text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl">
          Frontend Kit
        </h1>
        <p class="mt-1 text-sm text-zinc-600">
          Kumpulan 30 komponen UI siap pakai dengan pilihan Tailwind CSS dan Vanilla CSS.
        </p>
      </div>

      <div class="inline-flex rounded-xl border border-zinc-900/12 bg-white p-1 shadow-2xs">
        <button
          type="button"
          @click="cssMode = 'tailwind'"
          class="rounded-lg px-3.5 py-1.5 text-xs font-bold transition cursor-pointer"
          :style="cssMode === 'tailwind' ? { backgroundColor: 'var(--accent)', color: '#fff' } : {}"
          :class="cssMode === 'tailwind' ? '' : 'text-zinc-600 hover:text-zinc-900'"
        >
          Tailwind CSS
        </button>
        <button
          type="button"
          @click="cssMode = 'vanilla'"
          class="rounded-lg px-3.5 py-1.5 text-xs font-bold transition cursor-pointer"
          :style="cssMode === 'vanilla' ? { backgroundColor: 'var(--accent)', color: '#fff' } : {}"
          :class="cssMode === 'vanilla' ? '' : 'text-zinc-600 hover:text-zinc-900'"
        >
          Vanilla CSS
        </button>
      </div>
    </div>

    <div class="grid gap-6 lg:grid-cols-12">
      <div class="lg:col-span-4 xl:col-span-3">
        <KitSidebar
          :categories="kitCategories"
          :components="kitComponents"
          :active-id="activeId"
          :active-name="activeComponent.name"
          @select="activeId = $event"
        />
      </div>

      <div class="min-w-0 space-y-5 lg:col-span-8 xl:col-span-9">
        <div class="rounded-3xl border border-zinc-900/12 bg-white p-6 shadow-xs">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-4">
            <div>
              <span
                class="rounded-md px-2.5 py-0.5 text-[11px] font-bold"
                :style="{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }"
              >
                {{ activeCategoryLabel }}
              </span>
              <h2 class="mt-2 text-xl font-extrabold text-zinc-900">
                {{ activeComponent.name }}
              </h2>
              <p class="mt-1 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                {{ activeComponent.description }}
              </p>
            </div>
          </div>

          <div class="mt-5 rounded-2xl border border-zinc-900/8 bg-[#FAF7F2]/60 p-5 sm:p-6">
            <KitPreviewRenderer :component-id="activeComponent.id" />
          </div>
        </div>

        <div class="overflow-hidden rounded-3xl border border-zinc-900/12 bg-zinc-950 text-zinc-100 shadow-xs">
          <div class="flex items-center justify-between border-b border-zinc-800 px-5 py-3">
            <span class="text-xs font-bold text-zinc-400">
              {{ cssMode === 'vanilla' ? 'HTML + Vanilla CSS' : 'HTML + Tailwind CSS' }}
            </span>

            <button
              type="button"
              @click="copyCode"
              class="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold text-white transition cursor-pointer"
              :style="{ backgroundColor: copied ? '#059669' : 'var(--accent)' }"
            >
              <i :class="copied ? 'bi bi-check-lg' : 'bi bi-clipboard'" aria-hidden="true" />
              <span>{{ copied ? 'Tersalin' : 'Salin Kode' }}</span>
            </button>
          </div>

          <pre class="overflow-x-auto p-5 text-xs leading-relaxed text-zinc-200"><code>{{ activeCode }}</code></pre>
        </div>
      </div>
    </div>
  </section>
</template>
