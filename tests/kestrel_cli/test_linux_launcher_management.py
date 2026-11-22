# SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
# Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
# Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
# Derivative work. All upstream attribution and rights retained.

"""Native Linux launcher management through real config and filesystem I/O."""
from pathlib import Path

import pytest

from kestrel_cli.linux_desktop_entry import DESKTOP_ENTRY_NAME, install_desktop_entry


@pytest.mark.platforms("linux")
def test_launcher_optout_preserves_custom_entry_but_creates_missing(tmp_path, monkeypatch):
    home = tmp_path / "home"
    home.mkdir()
    monkeypatch.setenv("HOME", str(home))
    monkeypatch.setenv("HERMES_HOME", str(home))
    monkeypatch.setenv("XDG_DATA_HOME", str(tmp_path / "xdg"))
    monkeypatch.setenv("PATH", "/usr/bin:/bin")
    monkeypatch.setattr(Path, "home", lambda: home)
    config = home / "config.yaml"
    config.write_text("desktop:\n  manage_launcher_entry: false\n", encoding="utf-8")
    root = tmp_path / "checkout"
    root.mkdir()
    entry = tmp_path / "xdg" / "applications" / DESKTOP_ENTRY_NAME
    entry.parent.mkdir(parents=True)
    custom = b"[Desktop Entry]\nType=Application\nName=Custom Hermes\nExec=/opt/custom-hermes desktop\n"
    for setting in ("false", '"false"'):
        config.write_text(f"desktop:\n  manage_launcher_entry: {setting}\n", encoding="utf-8")
        entry.write_bytes(custom)
        assert install_desktop_entry(root) == entry
        assert entry.read_bytes() == custom
    entry.unlink()
    assert install_desktop_entry(root) == entry
    assert b"Name=Hermes\n" in entry.read_bytes()
    config.write_text("desktop: {}\n", encoding="utf-8")
    entry.write_bytes(custom)
    assert install_desktop_entry(root) == entry
    assert entry.read_bytes() != custom
