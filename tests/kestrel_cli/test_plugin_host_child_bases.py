# SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
# Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
# Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
# Derivative work. All upstream attribution and rights retained.

"""The plugin host child recognises a provider object whichever module name its base was imported by."""
from __future__ import annotations

import sys
import types

from kestrel_agent.compat import moves
from kestrel_cli import plugin_host_child, plugin_isolation


def test_a_base_imported_under_its_moved_name_still_matches(monkeypatch):
    """HOST_OBJECT_BASES lists the old module name; a plugin that imported the base by its current name
    loaded only that name, and its provider object must still be recognised."""
    current = types.ModuleType("test_provider_base_current")

    class Base:
        pass

    current.Base = Base
    monkeypatch.setitem(sys.modules, "test_provider_base_current", current)
    monkeypatch.setitem(moves.MOVES, "test_provider_base_old", "test_provider_base_current")
    monkeypatch.setattr(plugin_isolation, "HOST_OBJECT_BASES", {"probe": "test_provider_base_old:Base"})

    assert plugin_host_child._provider_base(type("Impl", (Base,), {})()) is Base
