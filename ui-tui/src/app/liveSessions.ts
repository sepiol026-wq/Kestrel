// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyleft (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import type {
  SessionActiveItem,
  SessionActiveListResponse
} from '@hermes/shared/gateway-types'

import type { GatewayClient } from '../gatewayClient.js'

import { getUiState, patchUiState } from './uiStore.js'

/** The live-session roster the status bar's title and count read: on the shared owner its own
 * `session.list` (live scope); the sidecar's `session.active_list` never holds those sessions. */
export const requestLiveSessions = (gw: Pick<GatewayClient, 'isCanonical' | 'request'>, currentSid: null | string) =>
  gw.isCanonical
    ? gw.request<SessionActiveListResponse>('session.list', { limit: 200 })
    : gw.request<SessionActiveListResponse>('session.active_list', { current_session_id: currentSid })

/** The status bar's live count and the terminal titlebar's session title from one poll. Patches only
 * on a change: patchUiState always notifies every $uiState subscriber, and patching on each 1.5 s
 * poll re-renders the whole TUI (idle flicker). */
export function applyLiveSessionRoster(sessions: SessionActiveItem[]) {
  const prev = getUiState()
  const liveSessionCount = sessions.length
  const sessionTitle = sessions.find(s => s.current || s.id === prev.sid)?.title?.trim() ?? ''

  // Tab strip order: oldest session first, so a busy sibling never reorders the strip
  // between two 1.5 s polls.
  const roster = [...sessions]
    .sort((a, b) => (a.started_at ?? 0) - (b.started_at ?? 0))
    .map(s => ({
      id: s.id,
      running: s.status === 'starting' || s.status === 'working',
      title: s.title?.trim() ?? ''
    }))

  const signature = (rows: typeof roster) => rows.map(r => `${r.id}:${r.title}:${r.running ? 1 : 0}`).join('|')

  if (
    prev.liveSessionCount !== liveSessionCount ||
    prev.sessionTitle !== sessionTitle ||
    signature(prev.roster) !== signature(roster)
  ) {
    patchUiState({ liveSessionCount, roster, sessionTitle })
  }
}
