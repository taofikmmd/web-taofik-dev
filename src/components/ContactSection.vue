<script setup>
import { reactive, ref } from 'vue'

defineProps({
  email: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['copied-email'])
const copied = ref(false)
const sent = ref(false)

const form = reactive({
  name: '',
  topic: '',
  message: ''
})

async function copyEmail(value) {
  try {
    await navigator.clipboard.writeText(value)
    copied.value = true
    emit('copied-email', value)
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    copied.value = false
  }
}

function submitForm() {
  if (!form.name.trim() || !form.message.trim()) return
  sent.value = true
  form.name = ''
  form.topic = ''
  form.message = ''
  setTimeout(() => {
    sent.value = false
  }, 2500)
}
</script>

<template>
  <section id="kontak" class="mx-auto max-w-6xl px-5 pt-4 pb-16">
    <div class="grid gap-8 rounded-3xl border border-zinc-900/12 bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-12 lg:items-stretch">
      <div class="flex flex-col justify-between gap-6 lg:col-span-5">
        <div>
          <span
            class="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
            :style="{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }"
          >
            <span class="h-1.5 w-1.5 rounded-full" :style="{ backgroundColor: 'var(--accent)' }" />
            Kolaborasi & Pesan
          </span>

          <h2 class="gsap-word-reveal mt-3 text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl">
            Ayo mulai sesuatu
          </h2>
          <p class="mt-2.5 text-sm leading-relaxed text-zinc-600">
            Terbuka untuk pembuatan website, antarmuka web modern, atau diskusi proyek. Jangan ragu untuk menghubungi saya langsung.
          </p>
        </div>

        <div class="rounded-2xl border border-zinc-900/10 bg-[#FAF7F2] p-4 sm:p-5">
          <div class="flex items-center justify-between gap-2">
            <p class="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              Email Langsung
            </p>
            <span class="text-[11px] font-medium text-emerald-600">Respon cepat</span>
          </div>

          <div class="mt-2.5 flex items-center justify-between gap-3">
            <a
              :href="`mailto:${email}`"
              class="truncate text-sm font-bold text-zinc-900 transition hover:underline sm:text-base"
            >
              {{ email }}
            </a>

            <button
              type="button"
              @click="copyEmail(email)"
              :aria-label="copied ? 'Email tersalin' : 'Salin email'"
              class="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-white shadow-2xs transition duration-200 hover:opacity-90 active:scale-95 cursor-pointer"
              :style="{ backgroundColor: copied ? '#059669' : 'var(--accent)' }"
            >
              <svg
                v-if="copied"
                class="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fill-rule="evenodd"
                  d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                  clip-rule="evenodd"
                />
              </svg>
              <svg
                v-else
                class="h-3.5 w-3.5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M7 3.5A1.5 1.5 0 0 1 8.5 2h3.879a1.5 1.5 0 0 1 1.06.44l3.122 3.12A1.5 1.5 0 0 1 17 6.622V12.5a1.5 1.5 0 0 1-1.5 1.5h-1v-3.379a3 3 0 0 0-.879-2.121L10.5 5.379A3 3 0 0 0 8.379 4.5H7v-1Z" />
                <path d="M4.5 6A1.5 1.5 0 0 0 3 7.5v9A1.5 1.5 0 0 0 4.5 18h7a1.5 1.5 0 0 0 1.5-1.5v-5.879a1.5 1.5 0 0 0-.44-1.06L9.44 6.439A1.5 1.5 0 0 0 8.378 6H4.5Z" />
              </svg>
              <span>{{ copied ? 'Tersalin' : 'Salin' }}</span>
            </button>
          </div>
        </div>
      </div>

      <form
        @submit.prevent="submitForm"
        class="flex flex-col justify-between space-y-4 rounded-2xl border border-zinc-900/8 bg-[#FAF7F2]/65 p-5 sm:p-6 lg:col-span-7"
      >
        <div class="space-y-4">
          <div class="grid gap-4 sm:grid-cols-2">
            <div>
              <label class="block text-xs font-semibold text-zinc-700">Nama</label>
              <input
                v-model="form.name"
                type="text"
                required
                placeholder="Nama kamu"
                class="mt-1.5 w-full rounded-xl border border-zinc-900/12 bg-white px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition"
                @focus="(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.boxShadow = '0 0 0 3px var(--accent-ring)' }"
                @blur="(e) => { e.currentTarget.style.borderColor = ''; e.currentTarget.style.boxShadow = 'none' }"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold text-zinc-700">Topik</label>
              <input
                v-model="form.topic"
                type="text"
                placeholder="Pembuatan website / UI / lainnya"
                class="mt-1.5 w-full rounded-xl border border-zinc-900/12 bg-white px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition"
                @focus="(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.boxShadow = '0 0 0 3px var(--accent-ring)' }"
                @blur="(e) => { e.currentTarget.style.borderColor = ''; e.currentTarget.style.boxShadow = 'none' }"
              />
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold text-zinc-700">Pesan</label>
            <textarea
              v-model="form.message"
              rows="4"
              required
              placeholder="Ceritakan kebutuhan atau pesan singkat..."
              class="mt-1.5 w-full rounded-xl border border-zinc-900/12 bg-white px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition"
              @focus="(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.boxShadow = '0 0 0 3px var(--accent-ring)' }"
              @blur="(e) => { e.currentTarget.style.borderColor = ''; e.currentTarget.style.boxShadow = 'none' }"
            />
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span v-if="sent" class="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
            <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path
                fill-rule="evenodd"
                d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                clip-rule="evenodd"
              />
            </svg>
            Pesan siap dicatat. Terima kasih!
          </span>
          <span v-else class="text-xs text-zinc-400">Atau kirim langsung ke email di samping</span>

          <button
            type="submit"
            class="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:opacity-95 active:scale-95 cursor-pointer"
            :style="{ backgroundColor: 'var(--accent)' }"
          >
            <span>Kirim Pesan</span>
            <svg class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M3.105 2.288a.75.75 0 0 0-.826.95l1.414 4.926A1.5 1.5 0 0 0 5.135 9.25h6.115a.75.75 0 0 1 0 1.5H5.135a1.5 1.5 0 0 0-1.442 1.086l-1.414 4.926a.75.75 0 0 0 .826.95 28.897 28.897 0 0 0 15.293-7.155.75.75 0 0 0 0-1.114A28.897 28.897 0 0 0 3.105 2.288Z" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  </section>
</template>
