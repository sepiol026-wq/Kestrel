# SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
# Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
# Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
# Derivative work. All upstream attribution and rights retained.

"""``hermes send`` without ``--json`` prints the result's warnings, so a failed media upload shows
its cause ("Timed out ...") instead of only the generic "No deliverable" error (#133164)."""

import json

from kestrel_cli.send_cmd import _emit_result


def test_plain_output_prints_warnings_before_the_error(capsys):
    payload = {"error": "No deliverable text or media remained after processing MEDIA tags",
               "warnings": ["Failed to send media /x.pdf: Timed out (Telegram may still deliver it; do not resend)"]}
    assert _emit_result(json.dumps(payload), json_mode=False, quiet=False) != 0
    err = capsys.readouterr().err
    assert "warning: Failed to send media /x.pdf: Timed out" in err
    assert "No deliverable" in err
