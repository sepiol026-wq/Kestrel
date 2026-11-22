// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import { describe, expect, it } from 'vitest'

import { refAttrs, refAttrsHtml } from '@/components/assistant-ui/directive-text'
import { REFERENCE_STYLES, referenceKind } from '@/components/assistant-ui/reference-kinds'

/**
 * There is ONE inline-reference system: `class="ref"` + `data-ref="<kind>"`.
 * A pasted link, an `@file:` chip, a `/skill`, a `@session:` the agent wrote —
 * all the same markup, styled by the `.ref` rules in styles.css.
 */
describe('the inline reference contract', () => {
  it('marks any element as a reference of a given kind', () => {
    expect(refAttrs('file')).toEqual({ className: 'ref', 'data-ref': 'file' })
    expect(refAttrsHtml('skill')).toBe('class="ref" data-ref="skill"')
  })

  it('an unkinded reference is a plain link, not a broken one', () => {
    // A bare external link has no kind — it keeps the default link colour
    // rather than being tagged with a wrong one.
    expect(refAttrs()).toEqual({ className: 'ref' })
    expect(refAttrsHtml()).toBe('class="ref"')
  })

  it('normalises an unknown kind instead of emitting it raw', () => {
    // A kind CSS has no rule for would silently render unstyled; coercing to
    // `other` keeps it inside the system.
    expect(refAttrs('wat')['data-ref']).toBe('other')
    expect(referenceKind('wat')).toBe('other')
  })

  it('gives every kind a glyph and a label', () => {
    for (const [kind, style] of Object.entries(REFERENCE_STYLES)) {
      expect(style.codicon, `${kind} codicon`).toBeTruthy()
      expect(style.label, `${kind} label`).toBeTruthy()

      // Emoji rows render the emoji itself instead of a glyph.
      if (kind !== 'emoji') {
        expect(style.paths.length, `${kind} paths`).toBeGreaterThan(0)
      }
    }
  })
})
