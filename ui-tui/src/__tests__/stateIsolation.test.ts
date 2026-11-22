// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import { beforeEach, describe, expect, it } from 'vitest'

import { patchTurnState, resetTurnState } from '../app/turnStore.js'
import { $uiState, resetUiState } from '../app/uiStore.js'

const shallowEqual = <T extends Record<string, unknown>>(a: T, b: T) =>
  Object.keys(a).length === Object.keys(b).length && Object.keys(a).every(key => Object.is(a[key], b[key]))

const subscribeSelected = <T extends Record<string, unknown>>(selector: () => T) => {
  let current = selector()
  let calls = 0

  const unsubscribe = $uiState.listen(() => {
    const next = selector()

    if (shallowEqual(next, current)) {
      return
    }

    current = next
    calls++
  })

  return { calls: () => calls, unsubscribe }
}

describe('TUI state isolation', () => {
  beforeEach(() => {
    resetUiState()
    resetTurnState()
  })

  it('does not notify ui/composer subscribers for high-frequency turn updates', () => {
    const composerRelevant = subscribeSelected(() => ({ busy: $uiState.get().busy, sid: $uiState.get().sid }))

    try {
      for (let i = 0; i < 50; i++) {
        patchTurnState({ streaming: `token ${i}` })
      }
    } finally {
      composerRelevant.unsubscribe()
    }

    expect(composerRelevant.calls()).toBe(0)
  })
})
