# SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
# Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
# Modifications Copyleft (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
# Derivative work. All upstream attribution and rights retained.

"""A named-profile update's refusal tells the user to reopen THAT profile for its snapshot."""
import subprocess

from kestrel_cli import update_downgrade_guard as guard
from tests.kestrel_cli import test_update_downgrade_guard as base

repo = base.repo  # the real git repo fixture: an old tag predating the runtime ledger


def _rev(root, ref):
    return subprocess.run(["git", "rev-parse", ref], cwd=root, check=True, capture_output=True,
                          text=True, encoding="utf-8").stdout.strip()


def test_named_profile_refusal_names_its_own_profile(repo, tmp_path, monkeypatch):
    root = tmp_path / "root"
    acme = root / "profiles" / "acme"
    monkeypatch.setenv("HERMES_HOME", str(acme))  # `hermes -p acme update`
    base._ledgered_store(acme)
    base._pre_cutover_snapshot(acme, "20261001-000000-pre-update")
    out = guard.downgrade_refusal(["git"], repo, _rev(repo, "old-release"), home=acme)
    assert f"{acme}: run `kestrel -p acme` and enter `/snapshot restore 20261001-000000-pre-update`" in out
    assert "run `kestrel` and" not in out
    # The default root's own update still points at bare `hermes`.
    base._ledgered_store(root)
    base._pre_cutover_snapshot(root, "20261002-000000-pre-update")
    monkeypatch.setenv("HERMES_HOME", str(root))
    out = guard.downgrade_refusal(["git"], repo, _rev(repo, "old-release"), home=root)
    assert f"{root}: run `kestrel` and enter `/snapshot restore 20261002-000000-pre-update`" in out
