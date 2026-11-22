# SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
# Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
# Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
# Derivative work. All upstream attribution and rights retained.

"""Native interactive viewers retain registered presentation sidecars."""
from types import SimpleNamespace
import pytest
from gateway.runtime_bootstrap import _PURPOSE_CAPABILITIES
from gateway.session_authority import SessionAuthority
from gateway.session_controls import AuthorityConnection
from kestrel_state import SessionDB
from kestrel_state_runtime import begin_runtime_epoch
from tui_gateway import server
from tui_gateway.ws import _dispatch_request

@pytest.mark.asyncio
# The two namespaces only this test pins: the legacy fallback gate's own tests do not cover them.
@pytest.mark.parametrize('method,params', [('pet.info.meta', {}), ('projects.list', {})])
async def test_registered_presentation_sidecar_remains_available_on_canonical_transport(method, params, tmp_path, monkeypatch):
    monkeypatch.setattr(server, '_LONG_HANDLERS', server._LONG_HANDLERS - {method})
    home = str(server._launch_home())
    with SessionDB(db_path=tmp_path / 'state.db') as db:
        authority = SessionAuthority(SimpleNamespace(), profile_id=home, instance_id='review', db=db,
                                     epoch=begin_runtime_epoch(db, instance_id='review'))
        viewer = AuthorityConnection(authority, None, {'user_id': 'human', 'profile_id': home,
            'capabilities': _PURPOSE_CAPABILITIES['interactive']})
        try:
            req = {'jsonrpc': '2.0', 'id': 7, 'method': method, 'params': params}
            old = await _dispatch_request(None, req, method, None)
            assert old is not None and old.get('error', {}).get('code') != -32601
            result = await _dispatch_request(viewer, req, method, None)
            assert result is not None and result.get('error', {}).get('code') != -32601
        finally:
            await viewer.close()
