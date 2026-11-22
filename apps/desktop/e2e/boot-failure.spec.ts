// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

/**
 * E2E boot-failure tests — verify the app shows an error overlay when the
 * backend can't start.
 *
 * Injects a fake boot error (HERMES_DESKTOP_BOOT_FAKE_ERROR) so the backend
 * resolution fails with a controlled error message. The app should show the
 * BootFailureOverlay with retry/repair actions.
 *
 * Prerequisite: `pnpm run build` must have been run so dist/ exists.
 */

import { allowErrorBanners, test } from './test'

import {
  type DeadBackendFixture,
  setupDeadBackend,
  waitForBootFailure,
} from './fixtures'
import { expectVisualSnapshot } from './visual-snapshot'

let fixture: DeadBackendFixture | null = null

test.afterAll(async () => {
  await fixture?.cleanup()
  fixture = null
})

test.describe('boot failure with dead backend', () => {
  test.beforeEach(() => {
    // These tests deliberately trigger boot errors — error banners
    // (notifyError → [role="alert"]) are expected, not failures.
    allowErrorBanners()
  })

  test('app shows error state', async () => {
    // Inject a fake boot error so the backend resolution "fails" with a
    // controlled error message. This is the only reliable way to trigger
    // BootFailureOverlay in dev mode.
    fixture = await setupDeadBackend({ fakeError: true })

    await waitForBootFailure(fixture.page, 90_000)
  })

  test('screenshot of error state', async () => {
    if (!fixture) {
      test.skip(true, 'Previous test failed — no app running')

      return
    }

    await expectVisualSnapshot(fixture!.page, { name: 'boot-failure-error-state', app: fixture.app })
  })
})
