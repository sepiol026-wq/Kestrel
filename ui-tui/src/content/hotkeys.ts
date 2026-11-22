// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import { messages } from '../i18n/runtime.js'
import { isMac, isRemoteShell } from '../lib/platform.js'

const action = isMac ? 'Cmd' : 'Ctrl'
const paste = isMac ? 'Cmd' : 'Alt'

/** Hotkey table `[chord, description]`, resolved against the active language at call time. */
export function hotkeys(): [string, string][] {
  const h = messages().hints

  const copyHotkeys: [string, string][] = isMac
    ? [
        ['Cmd+C', h.copySelection],
        ['Ctrl+C', h.ctrlCMac]
      ]
    : isRemoteShell()
      ? [
          ['Cmd+C', h.copySelectionForwarded],
          ['Ctrl+C', h.ctrlC]
        ]
      : [['Ctrl+C', h.ctrlC]]

  return [
    ...copyHotkeys,
    [action + '+D', h.exit],
    [action + '+G / Alt+G', h.openEditor],
    [action + '+L', h.redraw],
    [paste + '+V / /paste', h.paste],
    ['Esc Esc', h.discardDraft],
    ['Esc Esc', h.rewindPicker],
    ['Tab', h.applyCompletion],
    ['↑/↓', h.arrows],
    ['Ctrl+X', h.sessionSwitcher],
    ['Ctrl+T', h.expandAgents],
    ['Ctrl+P', h.pasteExpand],
    ['Ctrl+R / F7', h.collapseAgents],
    ['Ctrl+O', h.modelPicker],
    [action + '+A/E', h.homeEnd],
    [action + '+Z / ' + action + '+Y', h.undoRedo],
    [action + '+W', h.deleteWord],
    [action + '+U/K', h.killLine],
    [action + '+←/→', h.jumpWord],
    ['Home/End', h.lineStartEnd],
    ['Shift+Enter / Alt+Enter', h.newline],
    ['\\+Enter', h.continuation],
    ['!<cmd>', h.shell],
    ['{!<cmd>}', h.interpolate]
  ]
}
