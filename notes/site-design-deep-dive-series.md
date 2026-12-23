# Site design: simplified look and Deep Dive Series

Agreed from a throwaway mock-up on 2026-12-23. Nothing in the theme, content or
live site has changed yet. The mock-up lived in a session scratchpad, so this note
and the screenshots in `notes/site-design/` are the record.

## Status

Built and released as `v2.0.0` on 2026-12-23. Differences from the plan below:

- The header script is injected into built explorer pages by `copy-webapps`, so no
  submodule repo changed. It works on the compiled network explorer bundles.
- Explorer fonts and colours are restyled in the built copies by
  `scripts/restyle_explorers.py`, with light and dark modes and a header toggle.
- Series definitions are in `seriesconf.py`.

## Goals

- One consistent feel across articles and the interactive explorers.
- Room for more deep topics: AMBA now, then FFT, JPEG compression, video codecs.
- Show that these go deeper than single posts and are read in order.
- Easier reading, with fewer character mix-ups.

## Navigation

One header, shared by every page: `Lizard Spock` on the left, then

    Articles | Deep Dive Series | Tools | About

- "Deep Dive Series" is one entry, stacked on two lines.
- Each entry opens a hub page. No dropdowns.
- The current entry is underlined in the brand colour.
- AMBA Explorer moves from Tools into Deep Dive Series. Keep the
  `/amba-explorer/` URL.

## Articles hub

![Articles hub](site-design/hub-articles.png)

- Second row of rounded selectors: Latest, Engineering, Hardware & Homelab,
  Programming, Unix & Tools, Home & Garden, Music, Outdoor, Photography, Woodwork.
- Current selector filled dark. The old "Tech" grouping goes.
- Below it, the latest 10 posts: newest has a larger title, then title, date,
  category, summary, "Read more".
- Tags and author are left off lists and kept on article pages.
- A category selector shows the same list for that category.
- Older posts need pagination (only a dummy link in the mock-up). Category pages
  are currently unpaginated in `pelicanconf.py`.

## Deep Dive Series hub

![Series hub](site-design/hub-series.png)

- Intro line: "One subject, taken further than a single article, in order."
- A card per subject with its own hue and line drawing: chip (SoC), bus arrows
  (AMBA), waveforms (digital design), spectrum bars (FFT), block grid
  (compression).
- Parts shown as numbered stops on a route, with "All N titles" to expand.
- System on Chip is one wide card with Foundations then Intermediate.
- Planned subjects are dashed and faded.
- Card titles link to the series page.

## Series page (roadmap)

![Series page](site-design/series-soc.png)

- Back link, series art, title, blurb, part count, total reading time,
  "Start at part 1".
- Vertical road with numbered stops grouped into stages. Each stop has the title,
  the post's `Summary`, and reading time.
- End of Foundations points to Intermediate.

Stage names used in the mock-up (proposals, not yet confirmed):

| Series | Stages (parts) |
|---|---|
| System on Chip | the big picture (1-3), the building blocks (4-8), designing one (9-11) |
| SoC Intermediate | moving data (1-3), getting to silicon (4-6), talking to software (7-9) |
| Digital design | from mask to metastability (1-3) |
| AMBA | APB, AHB, AXI, ACE, CHI |

The AMBA order leaves out LPI, ATB and AXI-Stream, which still need a place.

## Article page

![Article page](site-design/article-new.png)

- No white card, narrow column, 18px text.
- Proposed, not mocked: a "part 4 of 11" strip with previous and next links at
  the top of each series article, since most readers arrive from search.

## Type

- Atkinson Hyperlegible Next for text, headings and interface.
- Atkinson Hyperlegible Mono for code and signal names.
- Self-host (SIL Open Font License). Get the variable files, or one file per
  weight with distinct names. The mock-up first saved every weight to one name,
  and everything rendered extra bold.
- Body 18px, line height 1.6, column about 70 characters.
- The fonts are chosen for telling characters apart. Do not claim they speed up
  reading.
- At equal size Atkinson looks smaller than the current Trebuchet, so change font
  and size together.

## Colour tokens

The light background is the measured cream of the site artwork, with ink softened
to match.

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#F6F0E5` | `#0E0F0F` |
| `--panel` | `#EDE5D5` | `#191A1A` |
| `--line` | `#DCD2BF` | `#323433` |
| `--ink` | `#2E2B27` | `#ECEBE6` |
| `--muted` | `#5E584E` | `#A9ABA6` |
| `--brand` | `#A82D3B` | `#F07A85` |

Series hues (oklch hue angle, lightness 0.48 light and 0.78 dark, chroma about
0.12): SoC 250, SoC Intermediate 275, AMBA 195, digital 140, FFT 60,
compression 320.

## Explorers

Articles use a reading column, explorers keep a full-width canvas. Both share
fonts, tokens and header. Changes mocked on the AMBA hub folder:

- Fonts swapped to Atkinson.
- Blue-grey neutrals (oklch hue 258) made neutral grey.
- Small labels raised to at least 12.5px and lighter.
- Channel and state colours unchanged: colour carries meaning and should mean the
  same thing in every explorer.

## Shared header script

Explorers are separate apps pulled in as submodules, so the site header cannot
come from the Pelican theme. One script supplies it:

    <script src="/kit/header.js" defer></script>

Each explorer source includes that line. The script loads `tokens.css` and puts
the header at the top of `body`, outside the app's own root (`<x-dc>` in the AMBA
pages). Navigation changes are then made once.

- Links are root-relative (`/articles/`, `/deep-dives/`, and so on; final URLs
  not yet decided), so they work at any folder depth.
- The header marks the current section and uses the dark tokens on explorers.
- The theme template and the script must list the same entries. Generate both
  from one setting in `pelicanconf.py`.
- Opened outside the site, an explorer shows no header. Accepted.
- Test with a compiled network explorer bundle first: it may replace the
  document on load and remove the header. If so, run the script after the bundle
  has rendered, or re-insert the header when it is removed.

Rejected: pasting header HTML into each explorer (copies drift, as happened in
the mock-up, where explorer header links stayed as placeholders), and injecting
it at `copy-webapps` time (no source edits, but the same bundle risk).

## Build plan

1. Branch. `kit/` served at `/kit/`: `tokens.css`, fonts and `header.js`.
2. Theme: new header, type and tokens in `themes/lizard-spock` (needs explicit
   permission to edit the theme, see `CLAUDE.md`). `templates/base.html` and
   `templates/index.html` override parts of it.
3. Series as data, replacing the title matching used in the mock-up:
   - `Series:` and `Stage:` metadata on each post, with the part number.
   - One small file per series: title, blurb, hue, art, stage names, planned
     stops, and interactive stops that are not posts.
   - A plugin or template builds the hub, the roadmap pages and the article strip.
4. Articles hub and category selectors, with pagination.
5. New explorer template repo: `CLAUDE.md`, starter page that includes
   `/kit/header.js`. Use it for FFT and JPEG.
6. Restyle existing explorers last, by editing their sources and rebuilding.
7. Preview locally. Deploy only when asked.

## Open questions and untested

- Phone widths: nothing has been checked.
- Dark mode: tokens defined, not reviewed screen by screen.
- Compiled network explorer bundles: header and fonts not tried. Their colours
  are hard-coded, and injecting a header at `copy-webapps` time may be wiped when
  the bundle loads.
- WaveDrom, Graphviz and Mermaid SVGs load as images, so page web fonts do not
  reach them.
- Only Latin font subsets were used. Check arrows and symbols.
- AHB and CHI stops have no page to link to from the roadmap yet.
- The intermediate SoC posts say "Article 1 of 10" and 9 exist.
- Keep or drop planned subjects on the hub.
- Do the Tools and About pages need anything beyond a plain list?
