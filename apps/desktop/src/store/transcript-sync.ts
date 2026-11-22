// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

// Cross-window transcript freshness. Each desktop window owns its own gateway
// transport for a session, so a turn that completes in window A never streams
// into window B. This bus pings peers with the stored session id so a window
// viewing that chat re-pulls history and stays current. Sends never wait on it:
// the backend folds other surfaces' rows into the model's context itself.
// Distinct from hermes:sessions (sidebar list).

export type TranscriptChangedPayload = {
  /** Stored session id shared across Desktop windows. */
  sessionId: string
  /** Chat-message length after the completed turn, when the sender has one. */
  messageCount?: number
}

const CHANNEL = 'hermes:transcript'

const channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel(CHANNEL)

export function broadcastTranscriptChanged(payload: TranscriptChangedPayload): void {
  if (!payload.sessionId) {
    return
  }

  channel?.postMessage(payload)
}

export function onTranscriptChanged(handler: (payload: TranscriptChangedPayload) => void): () => void {
  if (!channel) {
    return () => {}
  }

  const listener = (event: MessageEvent<TranscriptChangedPayload>) => {
    const data = event.data

    if (!data || typeof data.sessionId !== 'string' || !data.sessionId) {
      return
    }

    if (data.messageCount !== undefined && typeof data.messageCount !== 'number') {
      return
    }

    handler(data)
  }

  channel.addEventListener('message', listener)

  return () => channel.removeEventListener('message', listener)
}
