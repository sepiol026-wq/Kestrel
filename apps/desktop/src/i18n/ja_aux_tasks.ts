// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import type { AuxTaskCopyMap } from './types_aux_tasks'

export const jaAuxTasks: AuxTaskCopyMap = {
  vision: { label: 'ビジョン', hint: '画像分析' },
  compression: { label: '圧縮', hint: 'コンテキストの圧縮' },
  approval: { label: '承認', hint: 'スマート自動承認' },
  mcp: { label: 'MCP', hint: 'MCP ツールルーティング' },
  title_generation: { label: 'タイトル生成', hint: 'セッションタイトル' },
  review: { label: 'レビュー', hint: '/review レビューサブエージェント' },
  voice_chat: { label: '音声チャット', hint: '音声モードの応答' },
  triage_specifier: { label: 'トリアージ指定', hint: 'カンバン仕様の具体化' },
  kanban_decomposer: { label: 'カンバン分解', hint: 'タスク分解' },
  profile_describer: { label: 'プロファイル記述', hint: 'プロファイル概要の自動生成' },
  curator: { label: 'キュレーター', hint: 'スキル使用レビュー' }
}
