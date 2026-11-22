// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import { readKey, writeKey } from './storage'

type ZoomState = { level: number; percent: number }

/** App scale is independent of browser zoom and monitor pixel density. */
export function createBrowserZoom(basePath: string): NonNullable<Window['hermesDesktop']['zoom']> {
  const storageKey = `hermes:browser:ui-scale:${basePath || '/'}`
  const listeners = new Set<(state: ZoomState) => void>()
  let percent = 100

  const normalize = (value: number) =>
    Number.isFinite(value) && value > 0 ? Math.round(Math.min(200, Math.max(50, value))) : 100

  const state = (): ZoomState => ({ level: Math.log(percent / 100) / Math.log(1.2), percent })

  const apply = (value: number) => {
    percent = normalize(value)
    document.documentElement.style.zoom = String(percent / 100)
  }

  // Private browsing can deny storage; the current tab can still scale.
  apply(Number(readKey(storageKey)) || 100)

  const setPercent = (value: number) => {
    apply(value)
    // Keep the applied value even when persistence is unavailable.
    writeKey(storageKey, String(percent))
    listeners.forEach(callback => callback(state()))
    // Layout consumers such as terminal fit need to remeasure at the new scale.
    window.dispatchEvent(new Event('resize'))
  }

  return {
    get: async () => state(),
    factor: () => percent / 100,
    onChanged: callback => {
      listeners.add(callback)

      return () => {
        listeners.delete(callback)
      }
    },
    setPercent
  }
}
