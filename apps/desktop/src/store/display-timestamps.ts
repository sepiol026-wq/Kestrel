// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

/**
 * `display.timestamps` — one config key for message timestamps everywhere.
 *
 * The same config.yaml key that puts [HH:MM] stamps on classic-CLI labels
 * gates the desktop transcript's per-message / per-tool-run timeline
 * timestamps (#41531, #65272, #68052). Off by default, matching the CLI
 * default in hermes_cli/config_defaults.py.
 *
 * Display-only: reading or toggling it never mutates model context, so it is
 * prompt-cache safe. Hover tooltips with the exact time (#70450) are NOT
 * gated — they add no visual noise until the user asks for them.
 */

import { atom } from 'nanostores'

export const $displayTimestamps = atom<boolean>(false)

// `/timestamps` is a this-window choice: it outranks the config default until the window closes,
// so a routine config refresh does not undo it.
let windowOverride: boolean | null = null

export function setDisplayTimestampsFromConfig(value: unknown): void {
  $displayTimestamps.set(windowOverride ?? (value === true || value === 'true' || value === 1))
}

export function setDisplayTimestampsWindowOverride(value: boolean): void {
  windowOverride = value
  $displayTimestamps.set(value)
}
