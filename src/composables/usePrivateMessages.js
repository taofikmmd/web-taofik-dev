import { computed, onMounted, onUnmounted, ref } from 'vue'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

const STORAGE_KEY = 'taofik_portfolio_private_threads_v1'
const VISITOR_THREAD_KEY = 'taofik_portfolio_visitor_thread_id'
const CHANNEL_NAME = 'taofik_portfolio_messages_channel'
const TABLE_NAME = 'private_messages'

function loadLocalThreads() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function groupRowsToThreads(rows) {
  const map = new Map()

  for (const row of rows) {
    if (!map.has(row.thread_id)) {
      map.set(row.thread_id, {
        id: row.thread_id,
        senderName: row.sender === 'visitor' ? row.sender_name : 'Pengunjung',
        updatedAt: new Date(row.created_at).getTime(),
        messages: []
      })
    }

    const thread = map.get(row.thread_id)
    if (row.sender === 'visitor' && row.sender_name) {
      thread.senderName = row.sender_name
    }

    thread.messages.push({
      id: row.id,
      sender: row.sender,
      senderName: row.sender_name,
      text: row.text,
      time: row.time
    })

    const ts = new Date(row.created_at).getTime()
    if (ts > thread.updatedAt) {
      thread.updatedAt = ts
    }
  }

  return Array.from(map.values()).sort((a, b) => b.updatedAt - a.updatedAt)
}

export function usePrivateMessages(onTaofikReply, onVisitorMessage) {
  const threads = ref(isSupabaseConfigured ? [] : loadLocalThreads())
  const visitorThreadId = ref(localStorage.getItem(VISITOR_THREAD_KEY) || '')
  const syncError = ref('')
  const channel = !isSupabaseConfigured && typeof BroadcastChannel !== 'undefined'
    ? new BroadcastChannel(CHANNEL_NAME)
    : null
  let realtimeChannel = null
  let pollTimer = null

  function saveLocalThreads() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(threads.value))
  }

  function syncFromLocalStorage() {
    if (!isSupabaseConfigured) {
      threads.value = loadLocalThreads()
    }
  }

  async function fetchCloudMessages() {
    if (!supabase) return
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .select('*')
      .order('created_at', { ascending: true })

    if (error) {
      syncError.value = error.message
      return
    }
    syncError.value = ''
    threads.value = groupRowsToThreads(data || [])
  }

  onMounted(async () => {
    if (isSupabaseConfigured && supabase) {
      await fetchCloudMessages()

      realtimeChannel = supabase
        .channel('private_messages_realtime')
        .on(
          'postgres_changes',
          { event: 'INSERT', schema: 'public', table: TABLE_NAME },
          async (payload) => {
            await fetchCloudMessages()
            const row = payload.new
            if (row?.sender === 'taofik' && row?.thread_id === visitorThreadId.value) {
              onTaofikReply?.(row.text)
            } else if (row?.sender === 'visitor') {
              onVisitorMessage?.(row.sender_name, row.text)
            }
          }
        )
        .on(
          'postgres_changes',
          { event: 'DELETE', schema: 'public', table: TABLE_NAME },
          async () => {
            await fetchCloudMessages()
          }
        )
        .subscribe()

      pollTimer = setInterval(async () => {
        const prevTotal = threads.value.reduce((acc, t) => acc + t.messages.length, 0)
        const prevCount = visitorThread.value?.messages?.length || 0
        await fetchCloudMessages()
        const nextTotal = threads.value.reduce((acc, t) => acc + t.messages.length, 0)
        const nextMessages = visitorThread.value?.messages || []
        if (nextMessages.length > prevCount) {
          const latest = nextMessages[nextMessages.length - 1]
          if (latest?.sender === 'taofik') {
            onTaofikReply?.(latest.text)
          }
        } else if (nextTotal > prevTotal && threads.value[0]?.messages?.length) {
          const latestThread = threads.value[0]
          const latestMsg = latestThread.messages[latestThread.messages.length - 1]
          if (latestMsg?.sender === 'visitor') {
            onVisitorMessage?.(latestMsg.senderName, latestMsg.text)
          }
        }
      }, 1800)
    } else {
      if (channel) {
        channel.onmessage = (event) => {
          syncFromLocalStorage()
          if (event.data?.type === 'taofik-reply' && event.data.threadId === visitorThreadId.value) {
            onTaofikReply?.(event.data.text)
          }
        }
      }
      window.addEventListener('storage', syncFromLocalStorage)
    }
  })

  onUnmounted(() => {
    if (pollTimer) {
      clearInterval(pollTimer)
    }
    if (realtimeChannel && supabase) {
      supabase.removeChannel(realtimeChannel)
    }
    window.removeEventListener('storage', syncFromLocalStorage)
    channel?.close()
  })

  const visitorThread = computed(() => {
    if (!visitorThreadId.value) return null
    return threads.value.find((t) => t.id === visitorThreadId.value) || null
  })

  async function sendMessageFromVisitor({ senderName, text }) {
    const cleanText = text.trim()
    if (!cleanText) return null

    const now = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit'
    })

    const threadId = visitorThreadId.value || `thread_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
    const cleanName = visitorThread.value?.senderName || senderName.trim() || 'Pengunjung'

    if (!visitorThreadId.value) {
      visitorThreadId.value = threadId
      localStorage.setItem(VISITOR_THREAD_KEY, threadId)
    }

    if (isSupabaseConfigured && supabase) {
      if (visitorThread.value) {
        visitorThread.value.messages.push({
          id: Date.now(),
          sender: 'visitor',
          senderName: cleanName,
          text: cleanText,
          time: now
        })
        visitorThread.value.updatedAt = Date.now()
      } else {
        threads.value = [
          {
            id: threadId,
            senderName: cleanName,
            updatedAt: Date.now(),
            messages: [{ id: Date.now(), sender: 'visitor', senderName: cleanName, text: cleanText, time: now }]
          },
          ...threads.value
        ]
      }

      const { error } = await supabase.from(TABLE_NAME).insert({
        thread_id: threadId,
        sender: 'visitor',
        sender_name: cleanName,
        text: cleanText,
        time: now
      })

      if (error) {
        syncError.value = error.message
        return null
      }

      fetchCloudMessages()
      return visitorThread.value
    }

    if (visitorThread.value) {
      visitorThread.value.messages.push({
        id: Date.now(),
        sender: 'visitor',
        senderName: cleanName,
        text: cleanText,
        time: now
      })
      visitorThread.value.updatedAt = Date.now()
      saveLocalThreads()
      channel?.postMessage({ type: 'visitor-message', threadId })
      return visitorThread.value
    }

    const newThread = {
      id: threadId,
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
    saveLocalThreads()
    channel?.postMessage({ type: 'visitor-message', threadId })
    return newThread
  }

  async function replyAsTaofik(threadId, text) {
    const cleanText = text.trim()
    if (!cleanText) return

    const now = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit'
    })

    if (isSupabaseConfigured && supabase) {
      const target = threads.value.find((t) => t.id === threadId)
      if (target) {
        target.messages.push({
          id: Date.now(),
          sender: 'taofik',
          senderName: 'TAOFIK',
          text: cleanText,
          time: now
        })
        target.updatedAt = Date.now()
      }

      const { error } = await supabase.from(TABLE_NAME).insert({
        thread_id: threadId,
        sender: 'taofik',
        sender_name: 'TAOFIK',
        text: cleanText,
        time: now
      })

      if (error) {
        syncError.value = error.message
        return
      }

      fetchCloudMessages()
      return
    }

    const target = threads.value.find((t) => t.id === threadId)
    if (!target) return

    target.messages.push({
      id: Date.now(),
      sender: 'taofik',
      senderName: 'TAOFIK',
      text: cleanText,
      time: now
    })
    target.updatedAt = Date.now()
    saveLocalThreads()

    if (threadId === visitorThreadId.value) {
      onTaofikReply?.(cleanText)
    }
    channel?.postMessage({ type: 'taofik-reply', threadId, text: cleanText })
  }

  async function deleteThread(threadId) {
    if (!threadId) return

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from(TABLE_NAME)
        .delete()
        .eq('thread_id', threadId)

      if (error) {
        syncError.value = error.message
        return
      }

      await fetchCloudMessages()
      return
    }

    threads.value = threads.value.filter((t) => t.id !== threadId)
    saveLocalThreads()
  }

  return {
    threads,
    visitorThread,
    isCloudConfigured: isSupabaseConfigured,
    syncError,
    refreshMessages: fetchCloudMessages,
    sendMessageFromVisitor,
    replyAsTaofik,
    deleteThread
  }
}
