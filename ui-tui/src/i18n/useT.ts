// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import { useStore } from '@nanostores/react'

import { $catalog, $locale } from './runtime.js'
import type { Translations } from './types.js'

/** The active merged catalog, re-rendering the caller when the language changes. */
export function useT(): Translations {
  return useStore($catalog)
}

export function useLocale(): string {
  return useStore($locale)
}
