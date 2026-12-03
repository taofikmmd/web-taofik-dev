<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  open: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'unlock'])
const pin = ref('')
const error = ref('')

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      pin.value = ''
      error.value = ''
    }
  }
)

function submitPin() {
  const cleaned = pin.value.replace(/\D/g, '')
  if (cleaned === '030926') {
    error.value = ''
    emit('unlock')
    return
  }
  error.value = 'PIN salah. Coba lagi.'
}
</script>

<template>
  <div
    v-if="open"
    @click.self="emit('close')"
    class="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/35 p-4 backdrop-blur-sm"
  >
    <div class="w-full max-w-xs rounded-3xl border border-white/50 bg-zinc-200/75 p-6 shadow-2xl backdrop-blur-2xl">
      <div class="flex items-center justify-between">
        <span
          class="rounded-lg px-2.5 py-1 text-[11px] font-bold"
          :style="{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }"
        >
          Akses Inbox
        </span>

        <button
          type="button"
          @click="emit('close')"
          aria-label="Tutup"
          class="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FF5F56] cursor-pointer"
        />
      </div>

      <h3 class="mt-3 text-lg font-extrabold text-zinc-900">Masukkan PIN</h3>
      <p class="mt-1 text-xs text-zinc-500">Khusus untuk membuka inbox pribadi TAOFIK.</p>

      <form @submit.prevent="submitPin" class="mt-4 space-y-3">
        <input
          v-model="pin"
          type="password"
          inputmode="numeric"
          maxlength="6"
          placeholder="••••••"
          autofocus
          class="w-full rounded-xl border border-zinc-900/15 bg-[#FAF7F2] px-4 py-2.5 text-center text-base font-bold tracking-[0.35em] text-zinc-900 outline-none"
        />

        <p v-if="error" class="text-center text-xs font-semibold text-red-600">{{ error }}</p>

        <button
          type="submit"
          class="w-full rounded-xl py-2.5 text-xs font-bold text-white transition hover:opacity-90 cursor-pointer"
          :style="{ backgroundColor: 'var(--accent)' }"
        >
          Buka Inbox
        </button>
      </form>
    </div>
  </div>
</template>
