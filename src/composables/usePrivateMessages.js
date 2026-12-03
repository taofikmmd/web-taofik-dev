import { computed, onUnmounted, ref } from 'vue'

const STORAGE_KEY = 'taofik_portfolio_private_threads_v1'
const VISITOR_THREAD_KEY = 'taofik_portfolio_visitor_thread_id'
const CHANNEL_NAME = 'taofik_portfolio_messages_channel'

function loadThreads() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function usePrivateMessages(onTaofikReply) {
  const threads = ref(loadThreads())
  const visitorThreadId = ref(localStorage.getItem(VISITOR_THREAD_KEY) || '')
  const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(CHANNEL_NAME) : null

  function saveThreads() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(threads.value))
  }

  function syncFromStorage() {
    threads.value = loadThreads()
  }

  if (channel) {
    channel.onmessage = (event) => {
      syncFromStorage()
      if (event.data?.type === 'taofik-reply' && event.data.threadId === visitorThreadId.value) {
        onTaofikReply?.(event.data.text)
      }
    }
  }

  window.addEventListener('storage', syncFromStorage)

  onUnmounted(() => {
    window.removeEventListener('storage', syncFromStorage)
    channel?.close()
  })

  const visitorThread = computed(() => {
    if (!visitorThreadId.value) return null
    return threads.value.find((t) => t.id === visitorThreadId.value) || null
  })

  function sendMessageFromVisitor({ senderName, text }) {
    const cleanText = text.trim()
    if (!cleanText) return null

    const now = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit'
    })

    if (visitorThread.value) {
      visitorThread.value.messages.push({
        id: Date.now(),
        sender: 'visitor',
        senderName: visitorThread.value.senderName,
        text: cleanText,
        time: now
      })
      visitorThread.value.updatedAt = Date.now()
      saveThreads()
      channel?.postMessage({ type: 'visitor-message', threadId: visitorThread.value.id })
      return visitorThread.value
    }

    const cleanName = senderName.trim() || 'Pengunjung'
    const newThread = {
      id: `thread_${Date.now()}`,
      senderName: cleanName,
      updatedAt: Date.now(),
      messages: [
        {
          id: Date.now(),
          sender: 'visitor',
          senderName: cleanName,
          text: cleanText,
          time: now
        }
      ]
    }

    threads.value = [newThread, ...threads.value]
    visitorThreadId.value = newThread.id
    localStorage.setItem(VISITOR_THREAD_KEY, newThread.id)
    saveThreads()
    channel?.postMessage({ type: 'visitor-message', threadId: newThread.id })
    return newThread
  }

  function replyAsTaofik(threadId, text) {
    const cleanText = text.trim()
    if (!cleanText) return

    const target = threads.value.find((t) => t.id === threadId)
    if (!target) return

    const now = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit'
    })

    target.messages.push({
      id: Date.now(),
      sender: 'taofik',
      senderName: 'TAOFIK',
      text: cleanText,
      time: now
    })
    target.updatedAt = Date.now()
    saveThreads()

    if (threadId === visitorThreadId.value) {
      onTaofikReply?.(cleanText)
    }
    channel?.postMessage({ type: 'taofik-reply', threadId, text: cleanText })
  }

  return {
    threads,
    visitorThread,
    sendMessageFromVisitor,
    replyAsTaofik
  }
}
