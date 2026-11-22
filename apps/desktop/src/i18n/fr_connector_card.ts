// SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
// Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
// Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
// Derivative work. All upstream attribution and rights retained.

import type { TranslationOverrides } from './define-locale'

export const frConnectorCard: TranslationOverrides['connectors'] = {
  title: 'Connectez vos applications',
  connect: 'Connecter',
  skip: 'Pas maintenant',
  cancel: "Arrêter l'attente",
  retry: 'Réessayer',
  grant: 'Reconnecter',
  connected: 'Connecté',
  checking: 'Vérification de vos applications…',
  notConnected: 'Non connecté',
  skipped: 'Ignoré',
  disabled: 'Indisponible',
  failed: 'Connexion impossible',
  needsAuth: 'Accès expiré',
  opening: 'Ouverture de la connexion…',
  waiting: 'Terminez la connexion dans votre navigateur…',
  timeout: "Toujours en attente de l'autorisation.",
  refresh: "Actualiser l'état",
  connectError: "Impossible de démarrer l'autorisation. Réessayez.",
  connectErrorFor: app => `Impossible de démarrer l'autorisation pour ${app}.`,
  unavailable: 'Les connecteurs ne sont pas disponibles pour cette session.',
  ownerMissing: 'Rouvrez cette conversation pour gérer ses connexions.',
  search: 'Rechercher une application',
  empty: 'Aucune application correspondante',
  disclaimer: "La connexion est facultative. N'autorisez que les applications que vous voulez confier à Hermes.",
  execution: 'Outils des connecteurs',
  setup: server => `Configurer ${server}`,
  openInBrowser: 'Ouvrir dans le navigateur',
  setupCancel: 'Annuler',
  authorizedToolsUnavailable: 'Autorisé. Outils indisponibles.',
  required: 'Obligatoire',
  namedAccount: (app: string, alias: string) => `Hermes a nommé ce compte ${app} ${alias}.`,
  renameAccount: 'Renommer',
  directory: {
    suggested: 'Suggérées',
    allApps: 'Toutes les apps',
    receiptConnected: apps => `Connectées : ${apps}`,
    receiptNone: 'Aucune nouvelle app connectée',
    receiptTimedOut: 'Fermé après 10 minutes',
    finishInBrowser: 'Terminez dans votre navigateur',
    signInFailed: 'Échec de la connexion. Cliquez pour réessayer'
  }
}
