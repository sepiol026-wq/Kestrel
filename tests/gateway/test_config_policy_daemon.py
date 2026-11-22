# SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
# Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
# Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
# Derivative work. All upstream attribution and rights retained.

import json


def test_config_policy_recovery_on_ordinary_daemon(tmp_path):
    from tests.gateway.fixtures.config_policy_recovery_probe import probe
    print(json.dumps(probe(tmp_path)))
