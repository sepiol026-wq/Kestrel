// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import { afterEach, describe, expect, it, vi } from 'vitest'

import { startWebAccess } from './webapp-access'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('startWebAccess', () => {
  it('waits as long as a Webapp build can take', async () => {
    // Start builds the bundle first, as `hermes webapp` does; that build can wait up to 30 minutes
    // for another one, far past the default request timeout.
    const api = vi.fn(async () => ({}))
    vi.stubGlobal('hermesDesktop', { api })

    await startWebAccess('lan')

    expect(api).toHaveBeenCalledWith(expect.objectContaining({ method: 'POST', path: '/api/webapp-access/start' }))
    expect((api.mock.calls[0] as unknown as [{ timeoutMs?: number }])[0].timeoutMs).toBeGreaterThan(30 * 60_000)
  })
})
