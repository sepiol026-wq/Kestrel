// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import { cleanup, fireEvent, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { useComposerEscCancel } from './use-composer-esc-cancel'

function Harness({ busy, onCancel }: { busy: boolean; onCancel: () => void }) {
  useComposerEscCancel({ awaitingInput: false, busy, onCancel, target: 'main' })

  return null
}

afterEach(() => {
  cleanup()
  document.body.innerHTML = ''
})

describe('useComposerEscCancel', () => {
  it('cancels the turn on Esc while busy with chat focus', () => {
    const onCancel = vi.fn()
    render(<Harness busy onCancel={onCancel} />)

    fireEvent.keyDown(window, { key: 'Escape' })

    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it('does not cancel on Esc when the turn is not busy', () => {
    const onCancel = vi.fn()
    render(<Harness busy={false} onCancel={onCancel} />)

    fireEvent.keyDown(window, { key: 'Escape' })

    expect(onCancel).not.toHaveBeenCalled()
  })

  it('does not cancel on Esc while an overlay surface covers the chat', () => {
    const onCancel = vi.fn()
    render(<Harness busy onCancel={onCancel} />)

    // OverlayView stamps `data-overlay-surface` on its root — the same signal
    // the type-to-focus path uses to stand down while an overlay is open.
    const overlay = document.createElement('div')
    overlay.setAttribute('data-overlay-surface', '')
    document.body.appendChild(overlay)

    fireEvent.keyDown(window, { key: 'Escape' })

    expect(onCancel).not.toHaveBeenCalled()
  })
})
