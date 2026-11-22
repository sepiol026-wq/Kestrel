// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

/** Neutral, unfinished state shared by pending tasks and goal criteria. */
export function StatusPendingIcon() {
  return (
    <span
      aria-hidden
      className="box-border size-[0.7rem] rounded-full border border-dashed border-muted-foreground/60"
    />
  )
}
