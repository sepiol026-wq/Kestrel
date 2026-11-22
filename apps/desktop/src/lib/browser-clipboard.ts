// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import { IMAGE_EXTENSION_BY_MIME } from '@/lib/browser-uploads'
import { copyTextThroughSelection } from '@/lib/clipboard'

interface BrowserClipboardOptions {
  /** Stores clipboard image bytes where the agent can read them. */
  saveBuffer: (data: ArrayBuffer | Uint8Array, ext: string) => Promise<string>
}

export function createBrowserClipboardBridge({
  saveBuffer
}: BrowserClipboardOptions): Pick<Window['hermesDesktop'], 'readClipboard' | 'saveClipboardImage' | 'writeClipboard'> {
  // Bound at install: installClipboardShim later routes navigator.clipboard.writeText
  // through writeClipboard, so a late lookup would call itself.
  const nativeWriteClipboard = navigator.clipboard?.writeText?.bind(navigator.clipboard)

  return {
    readClipboard: async () => navigator.clipboard?.readText?.() || '',
    saveClipboardImage: async () => {
      const clipboard = navigator.clipboard as Clipboard & {
        read?: () => Promise<ClipboardItems>
      }

      if (!clipboard?.read) {return ''}

      const items = await clipboard.read()

      for (const item of items) {
        const mimeType = item.types.find(type => type.startsWith('image/'))

        if (!mimeType) {continue}

        const blob = await item.getType(mimeType)
        const extension = IMAGE_EXTENSION_BY_MIME[mimeType] || '.png'

        return saveBuffer(await blob.arrayBuffer(), extension)
      }

      return ''
    },
    writeClipboard: async (text: string) => {
      // No Clipboard API on an insecure origin: the same selection copy as writeClipboardText.
      if (!nativeWriteClipboard) {return copyTextThroughSelection(text)}

      await nativeWriteClipboard(text)

      return true
    }
  }
}
