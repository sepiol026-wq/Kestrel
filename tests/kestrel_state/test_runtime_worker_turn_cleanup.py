# SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
# Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
# Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
# Derivative work. All upstream attribution and rights retained.

"""Logical turn cleanup remains holder-fenced after physical rotation."""
from types import SimpleNamespace

import pytest

from agent.turn_facade_lease import DurableTurnLease
from kestrel_state_runtime import mutate_worker_execution


def test_admitted_parent_lease_releases_after_rotation_without_stealing_successor(worker):
    db, store = worker
    agent = SimpleNamespace(session_id='owned', _active_session_turn_lease_holder='original')
    assert store.try_acquire_session_turn_lease('owned', 'original')
    lease = DurableTurnLease(agent, store, 'owned', 'original')
    assert store.try_acquire_compression_lock('owned', 'compressor')
    store.publish_compression_child(parent_session_id='owned', child_session_id='child', source='cli',
        messages=[{'role': 'assistant', 'content': 'summary'}], compression_lock_holder='compressor')
    agent.session_id = 'child'
    lease.release()
    assert db._read_one('SELECT COUNT(*) FROM session_turn_leases')[0] == 0
    assert store.try_acquire_session_turn_lease('child', 'successor')
    lease.release()
    assert db._read_one('SELECT holder FROM session_turn_leases')[0] == 'successor'
    with pytest.raises(Exception, match='permission_denied'):
        mutate_worker_execution(db, **store.scope, sequence=store.journal['next_sequence'],
            operation='turn.cleanup', payload={'target': 'foreign', 'holder': 'successor'})
    assert db._read_one('SELECT holder FROM session_turn_leases')[0] == 'successor'
    store.release_session_turn_lease('child', 'successor')
