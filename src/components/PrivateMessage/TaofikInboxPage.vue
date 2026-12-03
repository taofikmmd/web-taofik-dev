<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  threads: {
    type: Array,
    required: true
  },
  isCloudConfigured: {
    type: Boolean,
    default: false
  },
  syncError: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['back', 'reply', 'refresh', 'delete-thread'])
const selectedId = ref(props.threads[0]?.id || null)
const replyText = ref('')
const isRecording = ref(false)
let mediaRecorder = null
let audioChunks = []

const activeThread = computed(() => {
  return props.threads.find((t) => t.id === selectedId.value) || props.threads[0] || null
})

function isAudioMessage(text) {
  return typeof text === 'string' && text.startsWith('__AUDIO__:')
}

function getPreviewText(text) {
  return isAudioMessage(text) ? '🎤 Pesan suara' : text
}

function sendReply() {
  if (!activeThread.value || !replyText.value.trim()) return
  emit('reply', { threadId: activeThread.value.id, text: replyText.value })
  replyText.value = ''
}

async function toggleRecording() {
  if (!activeThread.value) return
  if (isRecording.value && mediaRecorder) {
    mediaRecorder.stop()
    isRecording.value = false
    return
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    audioChunks = []
    mediaRecorder = new MediaRecorder(stream)
    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) audioChunks.push(e.data)
    }
    mediaRecorder.onstop = () => {
      stream.getTracks().forEach((t) => t.stop())
      const blob = new Blob(audioChunks, { type: 'audio/webm' })
      const reader = new FileReader()
      reader.onloadend = () => {
        if (typeof reader.result === 'string' && activeThread.value) {
          emit('reply', {
            threadId: activeThread.value.id,
            text: `__AUDIO__:${reader.result}`
          })
        }
      }
      reader.readAsDataURL(blob)
    }
    mediaRecorder.start()
    isRecording.value = true
  } catch {
    isRecording.value = false
  }
}
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 py-8">
    <div class="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div>
        <button
          type="button"
          @click="emit('back')"
          class="inline-flex items-center gap-1.5 rounded-xl border border-zinc-900/15 bg-white px-3.5 py-1.5 text-xs font-bold text-zinc-700 transition hover:bg-zinc-50 cursor-pointer"
        >
          <i class="bi bi-arrow-left" aria-hidden="true" />
          <span>Kembali ke Portofolio</span>
        </button>
        <h1 class="mt-3 text-2xl font-extrabold text-zinc-900">Inbox Pribadi TAOFIK</h1>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <span
          class="rounded-full px-3 py-1 text-[11px] font-bold"
          :class="isCloudConfigured && !syncError ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'"
        >
          {{ syncError ? `Error: ${syncError}` : isCloudConfigured ? 'Cloud Sync Aktif' : 'Mode Lokal (Env Belum Terbaca)' }}
        </span>

        <button
          type="button"
          @click="emit('refresh')"
          class="inline-flex items-center gap-1.5 rounded-xl border border-zinc-900/15 bg-white px-3 py-1.5 text-xs font-bold text-zinc-700 transition hover:bg-zinc-50 cursor-pointer"
        >
          <i class="bi bi-arrow-clockwise" aria-hidden="true" />
          <span>Refresh</span>
        </button>
      </div>
    </div>

    <div class="grid min-h-[460px] overflow-hidden rounded-3xl border border-zinc-900/12 bg-white shadow-xs md:grid-cols-12">
      <aside class="border-b border-zinc-900/10 bg-[#FAF7F2]/60 md:col-span-4 md:border-r md:border-b-0">
        <div class="border-b border-zinc-900/8 px-4 py-3 text-xs font-bold text-zinc-500">
          Pesan Masuk ({{ threads.length }})
        </div>

        <div v-if="threads.length === 0" class="p-6 text-center text-xs text-zinc-400">
          Belum ada pesan masuk.
        </div>

        <ul v-else class="divide-y divide-zinc-900/6">
          <li v-for="thread in threads" :key="thread.id">
            <button
              type="button"
              @click="selectedId = thread.id"
              class="w-full px-4 py-3.5 text-left transition cursor-pointer"
              :style="activeThread?.id === thread.id ? { backgroundColor: 'var(--accent-soft)' } : {}"
              :class="activeThread?.id === thread.id ? '' : 'hover:bg-white'"
            >
              <div class="flex items-center justify-between gap-2">
                <span class="truncate text-xs font-extrabold text-zinc-900">{{ thread.senderName }}</span>
                <span class="text-[10px] text-zinc-400">{{ thread.messages[thread.messages.length - 1]?.time }}</span>
              </div>
              <p class="mt-1 truncate text-xs text-zinc-600">
                {{ getPreviewText(thread.messages[thread.messages.length - 1]?.text) }}
              </p>
            </button>
          </li>
        </ul>
      </aside>

      <div class="flex flex-col justify-between md:col-span-8">
        <div v-if="!activeThread" class="flex flex-1 items-center justify-center p-8 text-xs text-zinc-400">
          Pilih pesan untuk membaca dan membalas.
        </div>

        <template v-else>
          <div class="flex items-center justify-between gap-3 border-b border-zinc-900/8 px-5 py-3.5">
            <div>
              <p class="text-sm font-extrabold text-zinc-900">{{ activeThread.senderName }}</p>
              <p class="text-[11px] text-zinc-500">{{ activeThread.messages.length }} pesan dalam percakapan</p>
            </div>

            <button
              type="button"
              @click="emit('delete-thread', activeThread.id)"
              class="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 transition hover:bg-red-100 cursor-pointer"
            >
              <i class="bi bi-trash3" aria-hidden="true" />
              <span>Hapus</span>
            </button>
          </div>

          <div class="flex-1 space-y-3 overflow-y-auto p-5">
            <div
              v-for="msg in activeThread.messages"
              :key="msg.id"
              class="flex flex-col"
              :class="msg.sender === 'taofik' ? 'items-end' : 'items-start'"
            >
              <span class="mb-1 text-[10px] font-bold text-zinc-400">
                {{ msg.sender === 'taofik' ? 'TAOFIK' : msg.senderName }} · {{ msg.time }}
              </span>
              <div
                class="max-w-[80%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed"
                :style="msg.sender === 'taofik' ? { backgroundColor: 'var(--accent)', color: '#fff' } : {}"
                :class="msg.sender === 'taofik' ? '' : 'bg-[#FAF7F2] text-zinc-800'"
              >
                <audio
                  v-if="isAudioMessage(msg.text)"
                  :src="msg.text.slice(10)"
                  controls
                  class="h-8 max-w-[220px]"
                />
                <span v-else>{{ msg.text }}</span>
              </div>
            </div>
          </div>

          <form @submit.prevent="sendReply" class="flex gap-2 border-t border-zinc-900/8 p-4">
            <input
              v-model="replyText"
              type="text"
              placeholder="Balas sebagai TAOFIK..."
              class="w-full rounded-xl border border-zinc-900/15 bg-[#FAF7F2] px-4 py-2.5 text-xs text-zinc-900 outline-none"
            />
            <button
              type="button"
              @click="toggleRecording"
              :title="isRecording ? 'Hentikan & Kirim Suara' : 'Rekam Pesan Suara'"
              class="inline-flex shrink-0 items-center justify-center rounded-xl border border-zinc-900/15 px-3 py-2.5 text-xs font-bold transition cursor-pointer"
              :class="isRecording ? 'animate-pulse bg-red-600 text-white border-red-600' : 'bg-[#FAF7F2] text-zinc-700 hover:bg-zinc-100'"
            >
              <i :class="isRecording ? 'bi bi-stop-circle-fill' : 'bi bi-mic-fill'" aria-hidden="true" />
            </button>
            <button
              type="submit"
              class="inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white transition hover:opacity-90 cursor-pointer"
              :style="{ backgroundColor: 'var(--accent)' }"
            >
              <i class="bi bi-reply-fill" aria-hidden="true" />
              <span>Balas</span>
            </button>
          </form>
        </template>
      </div>
    </div>
  </section>
</template>
