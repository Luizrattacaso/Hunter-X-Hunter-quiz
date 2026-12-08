// Tiny hash router (no dependency; works on any static host without rewrites).
import { useSyncExternalStore } from 'react'

const subscribe = (cb) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}
const getSnapshot = () => window.location.hash || '#/'
const getServerSnapshot = () => '#/'

export const useHash = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

// '#/resultado/ENFJ-T?d=62,71' → { segments: ['resultado','ENFJ-T'], query: URLSearchParams }
export function parseHash(hash) {
  const raw = (hash || '#/').replace(/^#/, '')
  const [path, qs = ''] = raw.split('?')
  return { segments: path.split('/').filter(Boolean), query: new URLSearchParams(qs) }
}

export const go = (to) => { window.location.hash = to }
