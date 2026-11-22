// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import { describe, expect, it, vi } from 'vitest'

import { handleInputSelectionClipboard } from '../app/useInputHandlers.js'

const selection = (start = 1, end = 4) => ({
  clear: vi.fn(),
  collapseToEnd: vi.fn(),
  copy: vi.fn(),
  cut: vi.fn(),
  end,
  start,
  value: 'hello'
})

describe('handleInputSelectionClipboard', () => {
  it('copies an active composer selection', () => {
    const active = selection()

    expect(handleInputSelectionClipboard(active, 'copy')).toBe(true)
    expect(active.copy).toHaveBeenCalledOnce()
    expect(active.cut).not.toHaveBeenCalled()
  })

  it('cuts an active composer selection', () => {
    const active = selection()

    expect(handleInputSelectionClipboard(active, 'cut')).toBe(true)
    expect(active.cut).toHaveBeenCalledOnce()
    expect(active.copy).not.toHaveBeenCalled()
  })

  it('leaves shortcuts available when there is no active selection', () => {
    expect(handleInputSelectionClipboard(null, 'copy')).toBe(false)
    expect(handleInputSelectionClipboard(selection(2, 2), 'cut')).toBe(false)
  })
})
