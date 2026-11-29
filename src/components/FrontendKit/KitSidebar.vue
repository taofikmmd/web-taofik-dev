<script setup>
import { ref } from 'vue'

defineProps({
  categories: {
    type: Array,
    required: true
  },
  components: {
    type: Array,
    required: true
  },
  activeId: {
    type: String,
    required: true
  },
  activeName: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['select'])
const mobileOpen = ref(false)

function getByCategory(components, categoryId) {
  return components.filter((item) => item.category === categoryId)
}

function selectItem(id) {
  emit('select', id)
  mobileOpen.value = false
}
</script>

<template>
  <aside class="rounded-3xl border border-zinc-900/12 bg-white p-4 shadow-xs lg:sticky lg:top-24 lg:max-h-[calc(100vh-7.5rem)] lg:overflow-y-auto">
    <button
      type="button"
      @click="mobileOpen = !mobileOpen"
      class="flex w-full items-center justify-between gap-2 rounded-2xl bg-[#FAF7F2] px-3.5 py-2.5 text-left lg:hidden cursor-pointer"
    >
      <div class="min-w-0">
        <p class="text-[10px] font-bold uppercase tracking-wider" :style="{ color: 'var(--accent)' }">
          Pilih Komponen (30)
        </p>
        <p class="truncate text-xs font-bold text-zinc-900">{{ activeName }}</p>
      </div>
      <i :class="mobileOpen ? 'bi bi-chevron-up' : 'bi bi-chevron-down'" class="text-xs text-zinc-600" aria-hidden="true" />
    </button>

    <div class="mb-3 hidden items-center justify-between px-2 lg:flex">
      <p class="text-xs font-bold uppercase tracking-wider" :style="{ color: 'var(--accent)' }">
        30 Komponen
      </p>
      <span class="rounded-md bg-[#FAF7F2] px-2 py-0.5 text-[11px] font-semibold text-zinc-600">
        {{ categories.length }} Kategori
      </span>
    </div>

    <div :class="mobileOpen ? 'mt-4 block max-h-[60vh] overflow-y-auto pr-1' : 'hidden lg:block'" class="space-y-4">
      <div v-for="category in categories" :key="category.id">
        <p class="px-2 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
          {{ category.label }}
        </p>

        <ul class="mt-1.5 space-y-1">
          <li v-for="item in getByCategory(components, category.id)" :key="item.id">
            <button
              type="button"
              @click="selectItem(item.id)"
              class="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold transition cursor-pointer"
              :style="
                activeId === item.id
                  ? { backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }
                  : {}
              "
              :class="activeId === item.id ? 'font-bold' : 'text-zinc-600 hover:bg-[#FAF7F2] hover:text-zinc-900'"
            >
              <span class="truncate">{{ item.name }}</span>
              <i
                v-if="activeId === item.id"
                class="bi bi-chevron-right text-[10px]"
                aria-hidden="true"
              />
            </button>
          </li>
        </ul>
      </div>
    </div>
  </aside>
</template>
