<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    required: true
  },
  options: {
    type: Array,
    required: true
  },
  label: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue'])

const isOpen = ref(false)
const rootRef = ref(null)

const selectedOption = computed(() => {
  return props.options.find((item) => item.value === props.modelValue) || props.options[0]
})

function toggleDropdown() {
  isOpen.value = !isOpen.value
}

function selectItem(value) {
  emit('update:modelValue', value)
  isOpen.value = false
}

function handleClickOutside(event) {
  if (rootRef.value && !rootRef.value.contains(event.target)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<template>
  <div ref="rootRef" class="relative select-none">
    <span v-if="label" class="sr-only">{{ label }}</span>

    <button
      type="button"
      @click="toggleDropdown"
      class="flex items-center justify-between gap-2.5 rounded-xl border border-zinc-900/15 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 shadow-xs transition duration-200 hover:-translate-y-0.5 cursor-pointer"
      :style="{
        borderColor: isOpen ? 'var(--accent)' : '',
        boxShadow: isOpen ? '0 0 0 3px var(--accent-ring)' : ''
      }"
    >
      <span class="flex items-center gap-2">
        <span
          class="h-2.5 w-2.5 rounded-full transition-transform duration-200"
          :class="isOpen ? 'scale-125' : ''"
          :style="{ backgroundColor: selectedOption?.dot || 'var(--accent)' }"
        />
        <span>{{ selectedOption?.label }}</span>
      </span>

      <svg
        class="h-3.5 w-3.5 text-zinc-500 transition-transform duration-200"
        :class="isOpen ? 'rotate-180' : ''"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fill-rule="evenodd"
          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
          clip-rule="evenodd"
        />
      </svg>
    </button>

    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0 -translate-y-1 scale-98"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 -translate-y-1 scale-98"
    >
      <ul
        v-if="isOpen"
        class="absolute right-0 z-40 mt-2 min-w-44 overflow-hidden rounded-xl border border-zinc-900/15 bg-white p-1 shadow-xl"
      >
        <li v-for="option in options" :key="option.value">
          <button
            type="button"
            @click="selectItem(option.value)"
            class="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors duration-150 cursor-pointer"
            :style="
              modelValue === option.value
                ? { backgroundColor: 'var(--accent)', color: '#FFFFFF' }
                : { color: '#27272A' }
            "
            @mouseenter="(e) => {
              if (modelValue !== option.value) {
                e.currentTarget.style.backgroundColor = 'var(--accent-soft)'
                e.currentTarget.style.color = '#18181B'
              }
            }"
            @mouseleave="(e) => {
              if (modelValue !== option.value) {
                e.currentTarget.style.backgroundColor = 'transparent'
                e.currentTarget.style.color = '#27272A'
              }
            }"
          >
            <span class="flex items-center gap-2">
              <span
                class="h-2 w-2 rounded-full"
                :style="{
                  backgroundColor: modelValue === option.value ? '#FFFFFF' : (option.dot || 'var(--accent)')
                }"
              />
              <span>{{ option.label }}</span>
            </span>

            <span v-if="modelValue === option.value" class="text-[11px] font-bold">✓</span>
          </button>
        </li>
      </ul>
    </Transition>
  </div>
</template>
