// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import type { RunExternalProcess } from '@hermes/ink'
import type { SetupStatusResponse } from '@hermes/shared/gateway-types'

import { t } from '../i18n/runtime.js'
import type { LaunchResult } from '../lib/externalCli.js'

import type { SlashHandlerContext } from './interfaces.js'
import { patchUiState } from './uiStore.js'

export interface RunExternalSetupOptions {
  args: string[]
  ctx: Pick<SlashHandlerContext, 'gateway' | 'session' | 'transcript'>
  done: string
  launcher: (args: string[]) => Promise<LaunchResult>
  suspend: (run: RunExternalProcess) => Promise<void>
}

export async function runExternalSetup({ args, ctx, done, launcher, suspend }: RunExternalSetupOptions) {
  const { gateway, session, transcript } = ctx

  transcript.sys(t('session.handoff.launching', args.join(' ')))
  patchUiState({ status: t('session.status.setupRunning') })

  let result: LaunchResult = { code: null }

  await suspend(async () => {
    result = await launcher(args)
  })

  if (result.error) {
    transcript.sys(t('session.handoff.launchError', result.error))
    patchUiState({ status: t('session.status.setupRequired') })

    return
  }

  if (result.code !== 0) {
    transcript.sys(t('session.handoff.exitedWithCode', args[0], result.code))
    patchUiState({ status: t('session.status.setupRequired') })

    return
  }

  const setup = await gateway.rpc<SetupStatusResponse>('setup.status', {})

  if (setup?.provider_configured === false) {
    transcript.sys(t('session.handoff.stillNoProvider'))
    patchUiState({ status: t('session.status.setupRequired') })

    return
  }

  transcript.sys(done)
  session.newSession()
}
