# SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
# Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
# Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
# Derivative work. All upstream attribution and rights retained.

"""Cron status orders persisted next runs by instant, including a DST fold."""

from datetime import datetime
from zoneinfo import ZoneInfo

import pytest

from cron import jobs as job_store
from kestrel_cli.cron import _print_active_jobs_summary


@pytest.fixture(autouse=True)
def _frozen_clock(monkeypatch):
    # Freeze both the scheduler's clock (normalisation) and the CLI's (overdue check): the
    # fixtures below are 2026-11 instants and must never start reading as overdue.
    now = datetime(2026, 10, 31, tzinfo=ZoneInfo("America/New_York"))
    monkeypatch.setattr(job_store, "_hermes_now", lambda: now)
    monkeypatch.setattr("hermes_time.now", lambda: now)


@pytest.mark.parametrize("later,earlier", [
    ("2026-11-01T01:15:00-05:00", "2026-11-01T01:45:00-04:00"),
    ("2026-11-02T09:00:00-05:00", "2026-11-02T08:00:00-05:00"),
    ("2026-11-02T08:00:00-05:00", "2026-11-02T12:30:00+00:00"),
])
def test_status_earliest_persisted_instant(later, earlier, capsys):
    # Only the clock is frozen: creation, persistence, normalization and listing are real.
    late_job = job_store.create_job(prompt="later", schedule=later)
    early_job = job_store.create_job(prompt="earlier", schedule=earlier)
    jobs = job_store.list_jobs()
    assert {job["id"] for job in jobs} == {late_job["id"], early_job["id"]}
    expected = next(job["next_run_at"] for job in jobs if job["id"] == early_job["id"])

    _print_active_jobs_summary(jobs)

    out = capsys.readouterr().out
    assert "2 active job(s)" in out
    assert f"Next run: {expected}\n" in out
    assert job_store.list_jobs() == jobs  # Rendering never reschedules a job.


@pytest.mark.parametrize("jobs,expected", [
    ([], "  No active jobs\n"),
    ([{}, {"next_run_at": None}, {"next_run_at": ""}], "  3 active job(s)\n"),
    ([{"next_run_at": "bad"}, {"next_run_at": 123}], "  2 active job(s)\n"),
    ([{"next_run_at": "bad"}, {"next_run_at": "2026-11-01T06:15:00Z"}],
     "  2 active job(s)\n  Next run: 2026-11-01T06:15:00Z\n"),
    ([{"next_run_at": "2026-11-01T06:15:00Z"},
      {"next_run_at": "2026-11-01T01:15:00-05:00"}],
     "  2 active job(s)\n  Next run: 2026-11-01T06:15:00Z\n"),
])
def test_status_missing_invalid_and_equivalent_instants(jobs, expected, capsys):
    _print_active_jobs_summary(jobs)
    assert capsys.readouterr().out == expected
