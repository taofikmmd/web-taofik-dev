import { ref } from 'vue'

const HISTORY_KEY = 'taofik_notification_history_v1'

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function useMacNotifications() {
  const activeNotifications = ref([])
  const history = ref(loadHistory())
  const historyOpen = ref(false)
  let nextId = 1

  function saveHistory() {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.value))
  }

  function playNotificationSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return
      const ctx = new AudioCtx()
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(880, now)
      osc.frequency.exponentialRampToValueAtTime(1174.66, now + 0.08)
      gain.gain.setValueAtTime(0.08, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.28)
    } catch {
    }
  }

  function notify({ title, message, icon = 'bi bi-bell-fill', app = 'Portfolio' }) {
    const id = nextId++
    const time = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit'
    })

    const item = { id, title, message, icon, app, time }
    activeNotifications.value = [item, ...activeNotifications.value].slice(0, 3)
    history.value = [item, ...history.value].slice(0, 15)
    saveHistory()
    playNotificationSound()

    setTimeout(() => {
      dismissNotification(id)
    }, 4200)
  }

  function dismissNotification(id) {
    activeNotifications.value = activeNotifications.value.filter((item) => item.id !== id)
  }

  function clearHistory() {
    history.value = []
    saveHistory()
  }

  function toggleHistory() {
    historyOpen.value = !historyOpen.value
  }

  return {
    activeNotifications,
    history,
    historyOpen,
    notify,
    dismissNotification,
    clearHistory,
    toggleHistory
  }
}
