// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

export class CircularBuffer<T> {
  private buf: T[]
  private readonly capacity: number
  private head = 0
  private len = 0

  constructor(capacity: number) {
    if (!Number.isInteger(capacity) || capacity <= 0) {
      throw new RangeError(`CircularBuffer capacity must be a positive integer, got ${capacity}`)
    }

    this.capacity = capacity
    this.buf = new Array<T>(capacity)
  }

  push(item: T) {
    this.buf[this.head] = item
    this.head = (this.head + 1) % this.capacity

    if (this.len < this.capacity) {
      this.len++
    }
  }

  tail(n = this.len): T[] {
    const take = Math.min(Math.max(0, n), this.len)
    const start = this.len < this.capacity ? 0 : this.head
    const out: T[] = new Array<T>(take)

    for (let i = 0; i < take; i++) {
      out[i] = this.buf[(start + this.len - take + i) % this.capacity]!
    }

    return out
  }

  drain(): T[] {
    const out = this.tail()

    this.clear()

    return out
  }

  clear() {
    this.buf = new Array<T>(this.capacity)
    this.head = 0
    this.len = 0
  }
}
