// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import { type AppLocaleRegistration, type LanguageOption, languageOptions, registerAppLocale } from '@/i18n'

/** THE language-pack surface: add a whole UI language (or extend one) at
 *  runtime. A registration is a PARTIAL catalog — nested like `en.ts` or flat
 *  dotted keys (`{ "common.save": "Zapisz" }`) — merged over the bundled
 *  catalog for that id, or English for a new language; a plain string where
 *  English has a function becomes a positional `{0}`/`{1}` formatter. The
 *  switcher lists it by its endonym at once; `display.language` stays
 *  whatever the user chose (registering is not selecting).
 *
 *  Prefer `ctx.i18n.registerAppLocale` inside `register(ctx)`: same call,
 *  attributed to the plugin and disposed on unload. This host form is for
 *  code with no ctx in reach; hand its disposer to `ctx.onDispose`. */
export const i18nHost = {
  /** Register (or replace) a language. Returns the disposer that drops it. */
  registerAppLocale: (id: string, registration: AppLocaleRegistration): (() => void) =>
    registerAppLocale(id, registration, 'app'),

  /** Every selectable language right now — bundled ∪ plugin-registered ∪
   *  the backend's `i18n.languages` — endonym, direction and source. */
  languageOptions: (): LanguageOption[] => languageOptions()
}
