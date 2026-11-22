// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import type { AuxTaskCopyMap } from './types_aux_tasks'

export const deAuxTasks: AuxTaskCopyMap = {
  vision: {
    label: 'Sehen',
    hint: 'Bildanalyse'
  },
  compression: {
    label: 'Kompression',
    hint: 'Kontext-Verdichtung'
  },
  approval: {
    label: 'Freigabe',
    hint: 'Intelligente Auto-Freigabe'
  },
  mcp: {
    label: 'MCP',
    hint: 'MCP-Tool-Routing'
  },
  title_generation: {
    label: 'Titel-Generierung',
    hint: 'Session-Titel'
  },
  review: {
    label: 'Review',
    hint: '/review Bewertungs-Subagent'
  },
  voice_chat: { label: 'Sprachchat', hint: 'Gesprochene Antworten im Sprachmodus' },
  triage_specifier: {
    label: 'Triage-Spezifizierer',
    hint: 'Kanban-Spezifikation ausarbeiten'
  },
  kanban_decomposer: {
    label: 'Kanban-Zerleger',
    hint: 'Aufgaben zerlegen'
  },
  profile_describer: {
    label: 'Profil-Beschreiber',
    hint: 'Automatische Profilbeschreibungen'
  },
  curator: {
    label: 'Kurator',
    hint: 'Skill-Nutzungs-Review'
  }
}
