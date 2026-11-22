# SPDX-License-Identifier: AGPL-3.0-or-later AND MIT
# Portions Copyright (c) 2024-2026 Nous Research, Hermes Agent & Qwerty Contributors (MIT License)
# Modifications Copyright (c) 2026 Sam Sepi0l <248708733+sepiol026-wq@users.noreply.github.com> (AGPL-3.0)
# Derivative work. All upstream attribution and rights retained.

"""A missing staging file must not hide a changed sibling on an exact retry."""
import pytest

from gateway.session_ingress_media import admit_attachments
from kestrel_state_runtime import RuntimeStoreError


@pytest.mark.parametrize('missing_index', [0, 1])
def test_missing_staging_sibling_does_not_skip_remaining_image_hashes(missing_index):
    from gateway.platforms.base import get_image_cache_dir
    staging = get_image_cache_dir()
    paths = [staging / 'first.png', staging / 'second.png']
    for index, path in enumerate(paths):
        path.write_bytes(b'\x89PNG\r\n\x1a\n' + str(index).encode())
    attachments = [{'path': str(path), 'mime': 'image/png'} for path in paths]
    committed = admit_attachments(attachments)
    row = {'status': 'queued', 'payload': committed}
    paths[missing_index].unlink()
    remaining = paths[1 - missing_index]
    remaining.write_bytes(b'\x89PNG\r\n\x1a\nchanged')
    with pytest.raises(RuntimeStoreError, match='admission_conflict'):
        admit_attachments(attachments, admitted=lambda: row)

    # Restore the surviving file: a partially pruned exact retry remains valid.
    remaining.write_bytes(b'\x89PNG\r\n\x1a\n' + str(1 - missing_index).encode())
    assert admit_attachments(attachments, admitted=lambda: row) == committed
