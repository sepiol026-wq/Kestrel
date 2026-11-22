# SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
# Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
# Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
# Derivative work. All upstream attribution and rights retained.

"""The arrival signal that ends a plugin turn's background wait (``SessionAuthority._schedule``) runs
on the gateway loop: its ledger read must run in a worker, never block the loop, and still end the
wait; called from a plain thread it ends the wait before returning."""
from __future__ import annotations

import asyncio
import threading
from types import SimpleNamespace

import pytest

from tests.waiting import async_wait_until

_PERSON_QUEUED = {"status": "queued", "principal_id": "messaging:42", "payload": {}}


def _waiting_session(monkeypatch):
    import kestrel_state_runtime
    from gateway.session_contract import SessionRef

    readers = []

    def list_session_admissions(db, *, session_id):
        readers.append(threading.current_thread())
        return [_PERSON_QUEUED]

    monkeypatch.setattr(hermes_state_runtime, "list_session_admissions", list_session_admissions)
    live = SimpleNamespace(background_wait=threading.Event())
    authority = SimpleNamespace(sessions={"sid": live}, db=object())
    return authority, SessionRef("default", "sid"), live.background_wait, readers


@pytest.mark.asyncio
async def test_the_wake_on_the_loop_reads_the_ledger_off_the_loop(monkeypatch):
    from gateway.run_plugin_injection import wake_background_wait

    authority, ref, wait, readers = _waiting_session(monkeypatch)
    wake_background_wait(authority, ref)
    await async_wait_until(wait.is_set, timeout=5, what="the wait ended")

    assert readers and threading.current_thread() not in readers


def test_the_wake_from_a_plain_thread_ends_the_wait_before_returning(monkeypatch):
    from gateway.run_plugin_injection import wake_background_wait

    authority, ref, wait, _readers = _waiting_session(monkeypatch)
    worker = threading.Thread(target=wake_background_wait, args=(authority, ref))
    worker.start()
    worker.join(5)

    assert wait.is_set()
