# SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
# Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
# Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
# Derivative work. All upstream attribution and rights retained.

"""The dashboard's "Update all" and "Auto-update" plugin controls, through the real app and routes."""

from __future__ import annotations

import pytest


@pytest.fixture
def client(monkeypatch, _isolate_kestrel_home):
    starlette = pytest.importorskip("starlette.testclient")
    import kestrel_state
    from kestrel_cli.web_server import app, _SESSION_HEADER_NAME, _SESSION_TOKEN
    from kestrel_constants import get_kestrel_home

    monkeypatch.setattr(hermes_state, "DEFAULT_DB_PATH", get_kestrel_home() / "state.db")
    return starlette.TestClient(app, raise_server_exceptions=False,
                                headers={_SESSION_HEADER_NAME: _SESSION_TOKEN})


def test_auto_update_switch_round_trips_through_the_profile_config(client):
    from kestrel_cli.config import load_config

    assert client.get("/api/dashboard/plugins/auto-update").json()["auto_apply"] is False
    on = client.put("/api/dashboard/plugins/auto-update", json={"enabled": True})
    assert on.status_code == 200 and on.json()["auto_apply"] is True, on.text
    assert load_config()["plugins"]["auto_apply"] is True
    assert client.get("/api/dashboard/plugins/auto-update").json()["auto_apply"] is True


def test_auto_update_refused_on_a_managed_install_is_a_400_with_the_reason(client, monkeypatch):
    from kestrel_cli import config

    monkeypatch.setattr(config, "is_managed", lambda: True)
    resp = client.put("/api/dashboard/plugins/auto-update", json={"enabled": True})
    assert resp.status_code == 400 and "package manager" in resp.json()["detail"]


def test_update_all_is_not_captured_by_the_named_plugin_routes(client):
    resp = client.post("/api/dashboard/agent-plugins/update-all")
    assert resp.status_code == 200, resp.text
    assert resp.json() == {"results": [], "skipped": [], "current": 0}
