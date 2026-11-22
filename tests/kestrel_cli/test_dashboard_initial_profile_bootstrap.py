# SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
# Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
# Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
# Derivative work. All upstream attribution and rights retained.

from fastapi import FastAPI
from starlette.testclient import TestClient

from kestrel_cli import web_server


def test_spa_bootstrap_includes_dashboard_initial_profile(tmp_path, monkeypatch):
    dist = tmp_path / "web_dist"
    (dist / "assets").mkdir(parents=True)
    (dist / "index.html").write_text(
        "<html><head></head><body>Dashboard</body></html>",
        encoding="utf-8",
    )
    monkeypatch.setattr(web_server, "WEB_DIST", dist)
    monkeypatch.delenv("HERMES_SERVE_HEADLESS", raising=False)

    app = FastAPI()
    app.state.initial_profile = "worker_x"
    web_server.mount_spa(app)

    response = TestClient(app).get("/chat?resume=session-1")

    assert response.status_code == 200
    assert 'window.__HERMES_INITIAL_PROFILE__="worker_x";' in response.text


def test_spa_bootstrap_escapes_initial_profile_for_script_context(
    tmp_path, monkeypatch
):
    dist = tmp_path / "web_dist"
    (dist / "assets").mkdir(parents=True)
    (dist / "index.html").write_text(
        "<html><head></head><body>Dashboard</body></html>",
        encoding="utf-8",
    )
    monkeypatch.setattr(web_server, "WEB_DIST", dist)
    monkeypatch.delenv("HERMES_SERVE_HEADLESS", raising=False)

    app = FastAPI()
    app.state.initial_profile = "bad</script><script>alert(1)</script>"
    web_server.mount_spa(app)

    response = TestClient(app).get("/chat")

    assert response.status_code == 200
    assert "bad<\\/script><script>alert(1)<\\/script>" in response.text
    assert "bad</script><script>alert(1)</script>" not in response.text
