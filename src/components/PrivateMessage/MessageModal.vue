<script setup>
import { ref } from 'vue'

const props = defineProps({
  open: {
    type: Boolean,
    default: false
  },
  thread: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close', 'send'])

const senderName = ref('')
const messageText = ref('')
const isRecording = ref(false)
let mediaRecorder = null
let audioChunks = []

function isAudioMessage(text) {
  return typeof text === 'string' && text.startsWith('__AUDIO__:')
}

function getAudioSrc(text) {
  return text.slice(10)
}

function handleSend() {
  if (!messageText.value.trim()) return
  emit('send', {
    senderName: props.thread ? props.thread.senderName : senderName.value,
    text: messageText.value
  })
  messageText.value = ''
}

async function toggleRecording() {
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
        if (typeof reader.result === 'string') {
          emit('send', {
            senderName: props.thread ? props.thread.senderName : senderName.value,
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
  <div
    v-if="open"
    @click.self="emit('close')"
    class="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-xs"
  >
    <div class="flex max-h-[85vh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-zinc-900/15 bg-white shadow-2xl">
      <div class="flex items-center justify-between border-b border-zinc-900/10 bg-[#FAF7F2] px-5 py-3.5">
        <div class="flex items-center gap-2.5">
          <span
            class="flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold text-white"
            :style="{ backgroundColor: 'var(--accent)' }"
          >
            T
          </span>
          <div>
            <p class="text-sm font-extrabold text-zinc-900">TAOFIK</p>
            <p class="text-[11px] text-zinc-500">Pesan Pribadi</p>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <button
            type="button"
            @click="emit('close')"
            aria-label="Tutup"
            class="group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FF5F56] text-[9px] text-red-950 cursor-pointer"
          >
            <i class="bi bi-x opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
          </button>
          <span class="h-3.5 w-3.5 rounded-full bg-[#FFBD2E]" />
          <span class="h-3.5 w-3.5 rounded-full bg-[#27C93F]" />
        </div>
      </div>

      <div v-if="thread" class="flex-1 space-y-3 overflow-y-auto bg-[#FAF7F2]/50 p-4">
        <div
          v-for="msg in thread.messages"
          :key="msg.id"
          class="flex flex-col"
          :class="msg.sender === 'visitor' ? 'items-end' : 'items-start'"
        >
          <span class="mb-1 text-[10px] font-bold text-zinc-400">
            {{ msg.sender === 'taofik' ? 'TAOFIK' : msg.senderName }} · {{ msg.time }}
          </span>
          <div
            class="max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-2xs"
            :style="msg.sender === 'visitor' ? { backgroundColor: 'var(--accent)', color: '#fff' } : {}"
            :class="msg.sender === 'visitor' ? 'rounded-br-sm' : 'rounded-bl-sm border border-zinc-900/10 bg-white text-zinc-800'"
          >
            <audio
              v-if="isAudioMessage(msg.text)"
              :src="getAudioSrc(msg.text)"
              controls
              class="h-8 max-w-[220px]"
            />
            <span v-else>{{ msg.text }}</span>
          </div>
        </div>
      </div>

      <form @submit.prevent="handleSend" class="space-y-3 border-t border-zinc-900/10 bg-white p-4">
        <div v-if="!thread">
          <label class="block text-xs font-semibold text-zinc-700">Nama Kamu</label>
          <input
            v-model="senderName"
            type="text"
            required
            placeholder="Masukkan nama..."
            class="mt-1 w-full rounded-xl border border-zinc-900/15 bg-[#FAF7F2] px-3.5 py-2 text-xs text-zinc-900 outline-none"
          />
        </div>

        <div>
          <label v-if="!thread" class="block text-xs font-semibold text-zinc-700">Pesan untuk TAOFIK</label>
          <div class="mt-1 flex gap-2">
            <input
              v-model="messageText"
              type="text"
              :placeholder="thread ? 'Tulis balasan lanjutan...' : 'Tulis pesan singkat...'"
              class="w-full rounded-xl border border-zinc-900/15 bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-zinc-900 outline-none"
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
              <i class="bi bi-send-fill" aria-hidden="true" />
              <span>Kirim</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>
