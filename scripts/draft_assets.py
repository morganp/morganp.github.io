"""Pelican plugin: keep files used only by draft posts out of a production build.

Pelican copies everything in STATIC_PATHS, plus every file a draft links to, even
when the draft itself is not rendered. Loaded by publishconf.py only, so the
devserver still shows draft images.
"""
import logging
import posixpath
from urllib.parse import unquote

from pelican import signals

log = logging.getLogger(__name__)


def text_of(posts):
    return unquote('\n'.join(f"{p._content}\n{p.metadata.get('summary', '')}" for p in posts))


def drop_draft_assets(generator):
    context = generator.context
    drafts = context.get('drafts', [])
    live = text_of(context.get('articles', []) + context.get('hidden_articles', [])
                   + context.get('pages', []) + context.get('hidden_pages', []))
    draft = text_of(drafts)
    # A folder-style draft may keep images beside its markdown
    draft_dirs = {posixpath.dirname(d.relative_source_path) for d in drafts} - {'posts'}

    def draft_only(path):
        folder = posixpath.dirname(path)
        if path in live:
            return False
        if path in draft or folder in draft_dirs:
            return True
        # Unlinked files, such as spare renders, follow the rest of their folder
        return f'{folder}/' in draft and f'{folder}/' not in live

    dropped = [f for f in generator.staticfiles if draft_only(f.relative_source_path)]
    generator.staticfiles[:] = [f for f in generator.staticfiles if f not in dropped]
    log.info('draft_assets: kept %d draft-only files out of the build', len(dropped))


def register():
    signals.static_generator_finalized.connect(drop_draft_assets)
