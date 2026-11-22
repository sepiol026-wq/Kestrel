// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import { normalizeBasePath } from '@hermes/shared'

import { webappSessionKey } from '@/lib/browser-launch-session'

type WebappWindow = Window & { __HERMES_BASE_PATH__?: string; __HERMES_UI_SURFACE__?: string }

/**
 * A Webapp tab after its private launch link, on an unauthenticated bind: the browser host's only
 * credential, as `readWebappSession` reads it back. Seeds the grant for the base path the window
 * carries at call time, so set `__HERMES_BASE_PATH__` first.
 */
export function seedWebappSession(token: string): void {
  const win = window as WebappWindow
  win.__HERMES_UI_SURFACE__ = 'webapp'
  sessionStorage.setItem(webappSessionKey(normalizeBasePath(win.__HERMES_BASE_PATH__)), token)
}

export function clearWebappSession(): void {
  delete (window as WebappWindow).__HERMES_UI_SURFACE__

  for (const key of Object.keys(sessionStorage)) {
    if (key.startsWith('hermes.webapp.session.v1:')) {sessionStorage.removeItem(key)}
  }
}
