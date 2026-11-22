// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import { GatewayReauthRequiredError } from '@hermes/shared'
import { describe, expect, it, vi } from 'vitest'

import { connectInitialGateway } from './use-gateway-boot'

const never = () => false

describe('connectInitialGateway (initial-boot dial retry, #49645)', () => {
  it('retries past transient transport failures and resolves once a connect succeeds', async () => {
    const connect = vi
      .fn<() => Promise<void>>()
      .mockRejectedValueOnce(new Error('WebSocket connection closed (1006)'))
      .mockRejectedValueOnce(new Error('connect ECONNREFUSED'))
      .mockResolvedValueOnce(undefined)

    await expect(connectInitialGateway({ connect, delayMs: 0, isCancelled: never })).resolves.toBeUndefined()
    expect(connect).toHaveBeenCalledTimes(3)
  })

  it('throws the last error after exhausting all attempts', async () => {
    const connect = vi.fn<() => Promise<void>>().mockRejectedValue(new Error('backend cold'))

    await expect(connectInitialGateway({ attempts: 3, connect, delayMs: 0, isCancelled: never })).rejects.toThrow(
      'backend cold'
    )
    expect(connect).toHaveBeenCalledTimes(3)
  })

  it('fails fast on reauth errors without retrying', async () => {
    const connect = vi.fn<() => Promise<void>>().mockRejectedValue(new GatewayReauthRequiredError('sign in again'))

    await expect(connectInitialGateway({ connect, delayMs: 0, isCancelled: never })).rejects.toBeInstanceOf(
      GatewayReauthRequiredError
    )
    expect(connect).toHaveBeenCalledTimes(1)
  })

  it('stops retrying once cancelled (component unmounted)', async () => {
    let cancelled = false

    const connect = vi.fn<() => Promise<void>>().mockImplementation(() => {
      cancelled = true

      return Promise.reject(new Error('connect ECONNREFUSED'))
    })

    await expect(connectInitialGateway({ connect, delayMs: 0, isCancelled: () => cancelled })).rejects.toThrow(
      'connect ECONNREFUSED'
    )
    expect(connect).toHaveBeenCalledTimes(1)
  })
})
