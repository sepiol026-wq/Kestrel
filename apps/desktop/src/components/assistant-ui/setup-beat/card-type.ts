// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

// Setup cards read the chat's conversation tokens, so the setup chat's larger scale reaches them too.
// Relative sizes follow main's setup cards: label and detail one rung under the options, prose above.

/** The card's question line and section labels. */
export const CARD_LABEL_CLASS =
  'text-[length:var(--conversation-tool-font-size)] leading-(--conversation-caption-line-height) text-(--ui-text-tertiary)'

/** Option names (pills, tiles, picker cards). */
export const CARD_OPTION_CLASS = 'text-[length:var(--conversation-caption-font-size)]'

/** The second line under an option name. */
export const CARD_DETAIL_CLASS = 'text-[length:var(--conversation-tool-font-size)]'

/** Chip draws its own fixed sizes; this restates both lines in the conversation tokens. */
export const CARD_CHIP_CLASS =
  'text-[length:var(--conversation-caption-font-size)] [&_.text-xs]:text-[length:var(--conversation-tool-font-size)]'

/** Continue and other card buttons. */
export const CARD_ACTION_CLASS =
  'h-auto text-[length:var(--conversation-caption-font-size)] leading-(--conversation-caption-line-height)'

/** A text box typed into like the composer. */
export const CARD_INPUT_CLASS = 'text-[length:var(--conversation-text-font-size)] leading-(--conversation-line-height)'
