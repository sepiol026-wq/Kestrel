# SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
# Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
# Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
# Derivative work. All upstream attribution and rights retained.

"""Watch identifies the board selected by the production command parser."""

import argparse

import pytest

from kestrel_cli import kanban_db as kb
from kestrel_cli import kanban_ops
from kestrel_cli.kanban import kanban_command
from kestrel_cli.kanban_parser import build_parser


@pytest.mark.parametrize(
    "environment,explicit,expected",
    [(None, None, "alpha"), ("beta", None, "beta"), ("alpha", "beta", "beta")],
)
def test_watch_names_resolved_board(tmp_path, monkeypatch, capsys, environment, explicit, expected):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    monkeypatch.setenv("HERMES_KANBAN_HOME", str(tmp_path))
    monkeypatch.delenv("HERMES_KANBAN_DB", raising=False)
    monkeypatch.delenv("HERMES_KANBAN_BOARD", raising=False)
    kb.create_board("alpha")
    kb.create_board("beta")
    kb.set_current_board("alpha")
    if environment:
        monkeypatch.setenv("HERMES_KANBAN_BOARD", environment)
    parser = argparse.ArgumentParser()
    build_parser(parser.add_subparsers())
    argv = ["kanban"] + (["--board", explicit] if explicit else []) + ["watch"]

    def interrupt(_interval):
        raise KeyboardInterrupt

    monkeypatch.setattr(kanban_ops.time, "sleep", interrupt)
    assert kanban_command(parser.parse_args(argv)) == 0
    assert f"initial board '{expected}'" in capsys.readouterr().out
