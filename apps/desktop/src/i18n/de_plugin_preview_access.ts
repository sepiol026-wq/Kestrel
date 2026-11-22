// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import type { PluginPreviewAccessTranslations } from './types_plugin_preview_access'

/** Copy for the preview-script consent prompt and the per-plugin grant list (Capabilities ▸ Plugins). */
export const dePluginPreviewAccess: PluginPreviewAccessTranslations = {
  previewScriptPromptTitle: (plugin: string) => `${plugin} Skripte auf dieser Seite ausführen lassen?`,
  previewScriptPromptBody: (plugin: string, origin: string) =>
    `${plugin} möchte im Vorschau-Browser JavaScript auf ${origin} ausführen.`,
  previewScriptPromptRisk: 'Skripte können alles auf dieser Website lesen und ändern, auch Seiten von Konten, bei denen du dort angemeldet bist.',
  previewScriptPromptRevokeHint: 'Gilt nur für diese Website. Du kannst den Zugriff unter Fähigkeiten ▸ Plugins widerrufen.',
  previewScriptAllow: 'Auf dieser Website erlauben',
  previewScriptDeny: 'Nicht erlauben',
  previewScriptAccessLabel: 'Seitenskripte',
  previewScriptAccessNone: 'Fragt vor dem Ausführen von Skripten auf einer Seite',
  previewScriptRevoke: (origin: string) => `Zugriff auf ${origin} widerrufen`,
  previewScriptRevoked: (plugin: string, origin: string) => `${plugin} kann keine Skripte mehr auf ${origin} ausführen.`,
  previewScriptRevokeUnsaved: (plugin: string, origin: string) =>
    `Die Änderung konnte nicht gespeichert werden und gilt nur bis zum Neustart von Hermes. ${plugin} ist auf ${origin} vorerst gesperrt.`
}
