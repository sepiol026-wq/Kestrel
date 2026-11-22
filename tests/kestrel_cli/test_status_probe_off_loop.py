# SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
# Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
# Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
# Derivative work. All upstream attribution and rights retained.

"""/api/status does its local file reads off the event loop (#143561).

The handler runs on the loop that also serves the session WebSocket (Desktop), so a blocking read
of config.yaml / auth.json there stalls every other request for as long as the disk takes.
"""

import asyncio
import threading

import pytest


class _Stop(Exception):
    pass


@pytest.mark.asyncio
async def test_status_config_stamp_read_runs_off_the_event_loop(monkeypatch):
    import kestrel_cli.config as config_mod
    from kestrel_cli.web_routers import status as status_router

    loop_thread = threading.get_ident()
    seen = []

    def _check_config_version(*_a, **_kw):
        seen.append(threading.get_ident())
        raise _Stop()

    monkeypatch.setattr(config_mod, "check_config_version", _check_config_version)
    with pytest.raises(_Stop):
        await asyncio.wait_for(status_router.get_status(), 10)
    assert seen, "the config stamp was never read"
    assert seen[0] != loop_thread, "check_config_version ran on the event loop thread"
