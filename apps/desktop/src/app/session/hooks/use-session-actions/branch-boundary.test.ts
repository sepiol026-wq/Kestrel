// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import { expect, test } from 'vitest'

import { toChatMessages } from '@/lib/chat-messages/hydration'

import { branchThroughRowId } from './branch-boundary'
import { selectBranchMessages } from './utils'

test('branching from a folded assistant bubble keeps through its last durable row, not its first', () => {
  const messages = toChatMessages([
    { row_id: 10, role: 'user', content: 'first question', timestamp: 1 },
    { row_id: 11, role: 'assistant', content: '', tool_calls: [{ id: 'c1', type: 'function', function: { name: 'terminal', arguments: '{}' } }], timestamp: 2 },
    { row_id: 12, role: 'tool', content: 'ran', tool_call_id: 'c1', timestamp: 3 },
    { row_id: 13, role: 'assistant', content: 'first answer', timestamp: 4 },
    { row_id: 14, role: 'user', content: 'later question the branch must leave out', timestamp: 5 },
    { row_id: 15, role: 'assistant', content: 'later answer', timestamp: 6 }
  ] as never)

  const answer = messages.find(message => message.role === 'assistant' && JSON.stringify(message.parts).includes('first answer'))!
  const branch = selectBranchMessages(messages, messages, answer.id)

  expect(branch.map(message => message.content)).toEqual(['first question', 'first answer'])
  expect(branchThroughRowId(branch)).toBe(13)
  // An optimistic bubble with no durable row has no boundary (the adapter refuses it).
  expect(branchThroughRowId([{ content: 'x', role: 'user', source: { id: 'local', role: 'user', parts: [] } }])).toBeUndefined()
})
