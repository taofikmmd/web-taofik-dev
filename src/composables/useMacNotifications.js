import { ref } from 'vue'

export function useMacNotifications() {
  const activeNotifications = ref([])
  const history = ref([])
  const historyOpen = ref(false)
  let nextId = 1

  function notify({ title, message, icon = 'bi bi-bell-fill', app = 'Portfolio' }) {
    const id = nextId++
    const time = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit'
    })

    const item = { id, title, message, icon, app, time }
    activeNotifications.value = [item, ...activeNotifications.value].slice(0, 3)
    history.value = [item, ...history.value].slice(0, 15)

    setTimeout(() => {
      dismissNotification(id)
    }, 4200)
  }

  function dismissNotification(id) {
    activeNotifications.value = activeNotifications.value.filter((item) => item.id !== id)
  }

  function clearHistory() {
    history.value = []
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
