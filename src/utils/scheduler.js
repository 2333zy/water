export function scheduleIdleTask(task) {
  if (typeof window === 'undefined') {
    task()
    return
  }

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(task, { timeout: 1200 })
    return
  }

  window.setTimeout(task, 0)
}
