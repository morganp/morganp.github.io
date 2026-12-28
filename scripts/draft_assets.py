"""Pelican plugin: keep drafts, and files used only by drafts, out of a production build.

Drafts are never read, so an unfinished one cannot trip `--fatal warnings`.
Their source is searched for links instead, because Pelican copies everything in
STATIC_PATHS whether or not a published post uses it. Loaded by publishconf.py
only, so the devserver still shows drafts and their images.
"""
import logging
import posixpath
import re
from html import unescape
from pathlib import Path
from urllib.parse import unquote

from pelican import signals

log = logging.getLogger(__name__)

# Only these folders are filtered. Site files such as kit/ and extra/ always ship.
ASSET_FOLDERS = ('images/', 'pdf/', 'models/', 'posts/')
# Diagram caches also hold SVGs rendered for drafts, which only appear there as fences
DIAGRAM_FOLDERS = ('images/fretboard', 'images/fsm', 'images/wavedrom')

DRAFT = re.compile(r'^ {0,3}status:\s*draft\s*$', re.I | re.M)
# A link ends at a quote, an angle bracket, a quoted title or the closing bracket.
# Brackets and spaces inside a file name are kept.
LINK = re.compile(r"""[{|](?:static|attach)[|}](.+?)(?=["<>\n]|'[\s/>]|\s+["']|\)(?![\w./-])|$)""", re.M)

draft_sources = {}  # path relative to content/ -> source text


def is_draft(text):
    header = re.split(r'\n[ \t]*\n', text.lstrip('\ufeff'), maxsplit=1)[0]
    return bool(DRAFT.search(header))


def decode(text):
    return unquote(unescape(text))


def links(text, folder):
    """Paths, relative to content/, of the static files that text links to."""
    found = set()
    for target in LINK.findall(text):
        target = decode(re.split(r'[?#]', unescape(target))[0]).strip()
        path = target.lstrip('/') if target.startswith('/') else posixpath.join(folder, target)
        found.add(posixpath.normpath(path))
    return found


def skip_drafts(generator):
    draft_sources.clear()
    get_files = generator.get_files

    def get_published_files(*args, **kwargs):
        published = set()
        for path in get_files(*args, **kwargs):
            text = Path(generator.path, path).read_text(encoding='utf-8-sig')
            if is_draft(text):
                draft_sources[Path(path).as_posix()] = text
                # Known as a source file, so the static generator will not copy it
                generator._add_failed_source_path(path)
            else:
                published.add(path)
        return published

    generator.get_files = get_published_files


def drop_draft_assets(generator):
    context = generator.context
    live_posts = [post for key in ('articles', 'translations', 'hidden_articles',
                                   'hidden_translations', 'pages', 'hidden_pages')
                  for post in context.get(key, [])]
    live, live_text, live_folders = set(), '', set()
    for post in live_posts:
        folder = posixpath.dirname(post.relative_source_path)
        text = f"{post._content}\n{post.metadata.get('summary', '')}"
        live |= links(text, folder)
        live_text += decode(text) + '\n'
        live_folders.add(folder)
    live |= {posixpath.normpath(decode(path)) for path in context['static_links']}
    for path in live:
        live_folders.update(str(parent) for parent in Path(path).parents)

    draft = set()
    for source, text in draft_sources.items():
        draft |= links(text, posixpath.dirname(source))
    draft_text = decode('\n'.join(draft_sources.values()))
    # Unlinked files, such as spare renders, follow the rest of their folder. A
    # folder-style draft may also keep images beside its markdown.
    draft_folders = {posixpath.dirname(path) for path in [*draft, *draft_sources]} - live_folders

    def draft_only(path):
        if not path.startswith(ASSET_FOLDERS) or path in live or path in live_text:
            return False
        folder = posixpath.dirname(path)
        if folder in DIAGRAM_FOLDERS or path in draft or path in draft_text:
            return True
        return folder in draft_folders and f'{folder}/' not in live_text

    kept = [f for f in generator.staticfiles if not draft_only(Path(f.relative_source_path).as_posix())]
    log.info('draft_assets: skipped %d drafts and %d files no published post uses',
             len(draft_sources), len(generator.staticfiles) - len(kept))
    generator.staticfiles[:] = kept


def register():
    signals.article_generator_init.connect(skip_drafts)
    signals.static_generator_finalized.connect(drop_draft_assets)
