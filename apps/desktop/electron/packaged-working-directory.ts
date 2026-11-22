// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import os from 'node:os'
import path from 'node:path'

export interface WorkingDirectoryFacts {
  platform: NodeJS.Platform
  isPackaged: boolean
  execPath: string
  cwd: string
  homedir: string
}

/**
 * Where a packaged Windows app must move its CWD before main spawns anything, or null to stay.
 * Pure (the host is data) so every CI host checks the decision; the live EBUSY proof runs on Windows.
 */
export function packagedWorkingDirectoryTarget(facts: WorkingDirectoryFacts): string | null {
  if (facts.platform !== 'win32' || !facts.isPackaged) {
    return null
  }

  const relative = path.win32.relative(path.win32.dirname(facts.execPath), facts.cwd)

  // Preserve an explicitly supplied workspace outside the install directory.
  if (relative === '..' || relative.startsWith(`..${path.win32.sep}`) || path.win32.isAbsolute(relative)) {
    return null
  }

  return facts.homedir
}

function hostFacts(isPackaged: boolean): WorkingDirectoryFacts {
  return { platform: process.platform, isPackaged, execPath: process.execPath, cwd: process.cwd(), homedir: os.homedir() }
}

/**
 * Keep resident children from inheriting a CWD that pins the replaceable app tree. Runs before
 * main loads, so it never throws: a home folder that is missing or unreachable (a roaming profile
 * offline) leaves the CWD where it is, as before this move existed. Returns the new CWD or null.
 */
export function releasePackagedWorkingDirectory(
  isPackaged: boolean,
  facts: WorkingDirectoryFacts = hostFacts(isPackaged),
  chdir: (directory: string) => void = directory => process.chdir(directory)
): string | null {
  const target = packagedWorkingDirectoryTarget(facts)

  if (!target) {
    return null
  }

  try {
    chdir(target)

    return target
  } catch (error) {
    console.warn(`[startup] kept the working directory: could not move it to ${target}: ${(error as Error).message}`)

    return null
  }
}
