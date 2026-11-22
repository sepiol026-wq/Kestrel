# SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
# Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
# Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
# Derivative work. All upstream attribution and rights retained.

"""Absent optional editor state cannot revoke an older credential reference."""
from dataclasses import asdict
import hashlib
import json


def test_policy_identity_preserves_pre_editor_credential_binding(tmp_path):
    from gateway.session_policy import build_policy
    from gateway.session_policy_credentials import policy_identity
    policy = build_policy({'source': 'cli', 'cwd': str(tmp_path), 'model': 'local'}, {})
    legacy = asdict(policy)
    legacy.pop('credential_ref')
    legacy.pop('config_secret_ref')
    legacy.pop('editor_mcp_json')
    legacy.pop('coding_posture')
    legacy.pop('client_env_json')
    legacy.pop('client_env_remote')
    legacy.pop('client_env_rules_json')
    legacy.pop('edit_approval_policy')
    expected = hashlib.sha256(json.dumps(legacy, sort_keys=True).encode()).hexdigest()
    assert policy_identity(policy) == expected
