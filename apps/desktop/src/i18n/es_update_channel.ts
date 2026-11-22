// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

export const esUpdateChannel = {
  title: 'Canal de actualizaciones',
  description: 'Estable instala solo versiones publicadas. Cada commit sigue la rama main a medida que llegan cambios.',
  stable: 'Versiones estables',
  main: 'Cada commit',
  stableConfirmTitle: '¿Cambiar a versiones estables?',
  stableConfirmBody:
    'Hermes pasará a la última versión publicada, que puede ser más antigua que el código que usas ahora. Los datos escritos por código más nuevo podrían no leerse bien, así que haz una copia antes.',
  stableConfirm: 'Cambiar a estable',
  failed: 'No se pudo cambiar el canal de actualizaciones',
  detailsLabel: 'Canal',
  branch: (b: string) => `Rama: ${b}`,
  change: 'Cambiar',
  latestRelease: (v: string) => `Tienes la última versión estable (${v}).`,
  rollbackTitle: (v: string) => `Volver a la versión estable ${v}`,
  rollbackBody: (v: string) =>
    `Esta compilación es más reciente que la versión estable ${v}. Al instalarla, Hermes vuelve a esa versión.`,
  heldBody: (v: string) =>
    `Esta versión es más reciente que la versión estable ${v}, y tus sesiones ya usan su entorno de gateway, que ${v} no puede abrir. Hermes se queda en esta versión hasta que salga una versión estable más reciente.`,
  rollbackAction: (v: string) => `Volver a ${v}`,
  allChanges: 'Ver todos los cambios'
}
