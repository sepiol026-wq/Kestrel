// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

// The right sidebar's copy (file tree, folder picker, terminals); `Translations.rightSidebar`.
export interface RightSidebarTranslations {
  aria: string
  panelsAria: string
  files: string
  terminal: string
  noFolderSelected: string
  changeCwdTitle: string
  remotePickerTitle: string
  remotePickerDescription: string
  remotePickerSelect: string
  remotePickerNewFolder: string
  remotePickerFolderName: string
  remotePickerCreateFolder: string
  remotePickerInvalidFolderName: string
  remotePickerCreateFolderFailed: (error: string) => string
  folderTip: (cwd: string) => string
  openFolder: string
  refreshTree: string
  collapseAll: string
  showIgnored: string
  hideIgnored: string
  previewUnavailable: string
  couldNotPreview: (path: string) => string
  noProjectTitle: string
  noProjectBody: string
  noProjectOpen: string
  noDiffs: string
  unreadableTitle: string
  unreadableBody: (error: string) => string
  emptyTitle: string
  emptyBody: string
  treeErrorTitle: string
  treeErrorBody: string
  tryAgain: string
  loadingTree: string
  loadingFiles: string
  terminalHide: string
  terminalsAria: string
  terminalNew: string
  terminalReadOnly: string
  terminalReadOnlyHelp: string
  terminalOpenInteractive: string
  terminalCloseOthers: string
  terminalCloseAll: string
  terminalNewOn: string
  terminalGatewayRemoved: string
  terminalGatewayRemovedBody: string
  terminalGatewayNoShellBody: string
  terminalDisconnectedBody: string
  terminalDropUploadFailed: (name: string) => string
  terminalDropTooLargeTitle: string
  terminalDropTooLarge: (names: string, limit: string) => string
  terminalDropControlTitle: string
  terminalDropControl: (paths: string) => string
  terminalDropUnquotable: (shell: string, paths: string) => string
  addToChat: string
}
