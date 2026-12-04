/**
 * Keep the prerendered HTML on the critical path: defer the React bundle until
 * after `load` + idle time, and boot immediately on the first interaction.
 */
import './index.css'

let started = false

function start() {
  if (started) return
  started = true
  void import('./boot').then((mod) => mod.start())
}

function schedule() {
  const idle = (window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
  }).requestIdleCallback
  if (typeof idle === 'function') idle(start, { timeout: 1500 })
  else window.setTimeout(start, 400)
}

if (document.readyState === 'complete') schedule()
else window.addEventListener('load', schedule, { once: true })

for (const event of ['pointerdown', 'keydown', 'touchstart', 'focusin'] as const) {
  window.addEventListener(event, start, { once: true, passive: true, capture: true })
}
