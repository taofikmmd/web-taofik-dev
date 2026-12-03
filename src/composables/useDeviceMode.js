import { computed, onMounted, onUnmounted, ref } from 'vue'

export function useDeviceMode() {
  const selectedMode = ref('auto')
  const viewportWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1280)

  const deviceOptions = [
    { id: 'auto', label: 'Auto', icon: 'bi bi-magic' },
    { id: 'macbook', label: 'MacBook', icon: 'bi bi-laptop' },
    { id: 'ipad', label: 'iPad', icon: 'bi bi-tablet' },
    { id: 'iphone', label: 'iPhone', icon: 'bi bi-phone' }
  ]

  function updateWidth() {
    viewportWidth.value = window.innerWidth
  }

  onMounted(() => {
    window.addEventListener('resize', updateWidth)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', updateWidth)
  })

  const resolvedDevice = computed(() => {
    if (selectedMode.value !== 'auto') {
      return selectedMode.value
    }
    if (viewportWidth.value < 640) return 'iphone'
    if (viewportWidth.value < 1024) return 'ipad'
    return 'macbook'
  })

  function setDeviceMode(mode) {
    selectedMode.value = mode
  }

  return {
    selectedMode,
    resolvedDevice,
    deviceOptions,
    setDeviceMode
  }
}
