// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import { atom } from 'nanostores'

/** Reactive twin of `isTourActive` for UI that must wait out a tour. Lives apart from
 *  run-tour.ts, which is dynamic-imported to keep driver.js off the boot path. */
export const $tourActive = atom(false)
