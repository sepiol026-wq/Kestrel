# SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
# Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
# Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
# Derivative work. All upstream attribution and rights retained.

"""`hermes doctor` reports a plugin listed in both plugins.enabled and plugins.disabled.

Such a plugin loads nowhere because the disable wins. Older updates left plugins in that state when
they had to turn them off (#131216), and nothing else said so.
"""
from __future__ import annotations

from kestrel_cli.doctor_state import _check_plugins_in_both_lists


def test_plugin_in_both_lists_is_an_issue_with_the_command_that_settles_it(tmp_path, monkeypatch):
    """Doctor sees what the loader skips, under any spelling the loader matches."""
    home = tmp_path / ".hermes"
    for rel, name in (("obs/intake", "intake-probe"), ("kept", "kept"), ("parked", "parked")):
        plugin = home / "plugins" / rel
        plugin.mkdir(parents=True)
        (plugin / "plugin.yaml").write_text(f"name: {name}\nversion: '1.0'\n", encoding="utf-8")
        (plugin / "__init__.py").write_text("def register(ctx):\n    pass\n", encoding="utf-8")
    (home / "config.yaml").write_text(
        "plugins:\n  enabled: [kept, intake-probe]\n  disabled: [obs/intake, parked]\n", encoding="utf-8")
    monkeypatch.setenv("HERMES_HOME", str(home))

    finding = _check_plugins_in_both_lists(False)

    assert len(finding.manual_issues) == 1
    assert "hermes plugins enable obs/intake" in finding.manual_issues[0]
