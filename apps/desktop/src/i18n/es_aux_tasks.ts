// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import type { AuxTaskCopyMap } from './types_aux_tasks'

export const esAuxTasks: AuxTaskCopyMap = {
  vision: {
    label: 'Visión',
    hint: 'Análisis de imágenes'
  },
  compression: {
    label: 'Compresión',
    hint: 'Compactación de contexto'
  },
  approval: {
    label: 'Aprobación',
    hint: 'Aprobación automática inteligente'
  },
  mcp: {
    label: 'MCP',
    hint: 'Enrutamiento de herramientas MCP'
  },
  title_generation: {
    label: 'Generación de títulos',
    hint: 'Títulos de sesión'
  },
  review: {
    label: 'Revisión',
    hint: 'subagente revisor de /review'
  },
  voice_chat: { label: 'Chat de voz', hint: 'Respuestas habladas del modo voz' },
  triage_specifier: {
    label: 'Especificador de triaje',
    hint: 'Detalle de especificaciones de Kanban'
  },
  kanban_decomposer: {
    label: 'Descomponedor de Kanban',
    hint: 'Descomposición de tareas'
  },
  profile_describer: {
    label: 'Descriptor de perfiles',
    hint: 'Descripciones automáticas de perfiles'
  },
  curator: {
    label: 'Curador',
    hint: 'Revisión de uso de skills'
  }
}
