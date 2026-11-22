# SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
# Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
# Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
# Derivative work. All upstream attribution and rights retained.

"""display_kestrel_home() renders POSIX separators on every platform.

Maintainer catch (#95681 arc): on Windows with a custom HERMES_HOME under
the user profile (e.g. AppData/Local/hermes), ``"~/" +
str(home.relative_to(Path.home()))`` produced the mixed-separator chimera
``~/AppData\\Local\\hermes`` — which then leaked into every consumer that
appends sub-paths (the skill_manage schema showed the agent
``~/AppData\\Local\\hermes/skills/``). The ``~/`` shorthand implies POSIX
rendering; the whole string must be consistent.
"""
import os
import sys
import unittest
from pathlib import Path, PureWindowsPath
from unittest.mock import patch

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))


class TestDisplayHermesHomePosix(unittest.TestCase):
    def test_nested_home_renders_forward_slashes(self):
        """Simulate the Windows shape portably: home nested several levels
        under the user profile must render with forward slashes only."""
        import kestrel_constants as hc

        fake_userhome = Path.home()
        nested = fake_userhome / "AppData" / "Local" / "hermes"
        with patch.object(hc, "get_kestrel_home", return_value=nested):
            out = hc.display_kestrel_home()
        self.assertEqual(out, "~/AppData/Local/hermes")
        self.assertNotIn("\\", out)

    def test_default_home_unchanged(self):
        import kestrel_constants as hc

        with patch.object(hc, "get_kestrel_home",
                          return_value=Path.home() / ".hermes"):
            out = hc.display_kestrel_home()
        self.assertEqual(out, "~/.hermes")

    def test_outside_home_falls_back_to_absolute(self):
        import kestrel_constants as hc

        outside = Path("/opt/hermes-custom") if os.name != "nt" else Path("C:/opt/hermes-custom")
        with patch.object(hc, "get_kestrel_home", return_value=outside):
            out = hc.display_kestrel_home()
        self.assertEqual(out, str(outside))

    def test_no_serving_schema_carries_tilde_backslash_chimera(self):
        """Fleet guard: no served tool schema string may combine '~/' with
        a backslash — the class of bug, not the one site."""
        from model_tools import get_tool_definitions

        offenders = []

        def walk(o, tool):
            if isinstance(o, str):
                if "~/" in o and "\\" in o:
                    offenders.append((tool, o[:80]))
            elif isinstance(o, dict):
                for v in o.values():
                    walk(v, tool)
            elif isinstance(o, list):
                for v in o:
                    walk(v, tool)

        for t in get_tool_definitions(quiet_mode=True):
            walk(t, t["function"]["name"])
        self.assertEqual(offenders, [])


if __name__ == "__main__":
    unittest.main()
