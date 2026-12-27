# Todo

## Posts

- [ ] **Packing list: packing animation.** Both packing posts are published (2026-12-07). The
      kit list is one HTML table with section rows (data is in the post). The typeset PDF idea
      moved to SecondBrain (`create-typesetting-repo-for-printable-guides`), as a separate repo
      so PDFs do not bulk out the web deploy. Flat-lay image concept and prompts:
      `notes/packing-list-flatlay/`. Next: click-to-pack rucksack animation (self-contained
      HTML/SVG, reuse the cutaway zones), then write it up as a reusable skill. Open: scout award
      pairing (Platinum, Diamond, King's Scout) still to confirm on scouts.org.uk.

- [ ] **AArch64 assembly primer post.** Introduce the Arm 64-bit instruction set and
      basic assembly for readers with no prior knowledge: registers (`x`/`w` names),
      fixed 32-bit instruction width, building constants with `mov`/`movk`, loads and
      stores with base plus offset, branches and labels, reading compiler output
      (`clang -O2 -S`). Prompted by SoC Intermediate 09, whose hook walks through
      clang AArch64 output and currently carries a four-point primer inline. Link the
      two once published.

- [ ] **AdSense ads break layout, fix after the 2026-11-19 woodland hunt deploy.** Auto ads
      drop an in-page ad into the narrow "Published / By / In" column on list pages, plus
      an anchor bar. Plan: in `templates/base.html` load the AdSense script only on
      article pages (`{% if article %}`), add a `.google-auto-placed` max-width rule to
      `content/extra/custom.css`, then commit and redeploy. In the AdSense console turn
      off Anchor, In-page and Vignette formats and lower the ad load.
- [ ] **openGrid rod holder: add browser editor link.** Published 2026-09-26 at
      `content/posts/2026-09-26_OpenGrid_Rod_Holder/` without the OpenSCAD GUI deep
      link, because `?github=morganp/Openscad_rod_holder/rod_holder.scad` blocks the
      page main thread for 6+ minutes (about 80 CSG cuts at `$fn=64`, run on the main
      thread). Chosen fix: move evaluation and CSG in `openscad-gui` into a Web
      Worker, or add progress and abort. Then add the link to "Files and parts",
      bump the `content/openscad-gui` submodule, and have the rod holder repo tag v2.0.1
      (the `@github` tag is already on main, b9170bd).
- [ ] **openGrid rod holder: print photos, PAUSED 2026-10-02.** Photos IMG_2931 and
      IMG_2927 (iCloud Downloads) were not good enough. Nano Banana cleanups redrew the
      part (IMG_2927's tree support came out as hands); no-AI crops kept clutter and
      are only 400 px wide. Reshoot against a plain background before resuming. When
      resumed, also update the post: replace "Not yet printed" with the print result,
      and fix the printing section (the test print was upright with tree supports,
      the post says front face down, no supports). Then prepare the MakerWorld listing.

- [x] **SecondBrain / reMarkable series (3 parts, Hardware & Homelab).** Drafts,
      images, diagrams and review passes done 2026-09-25 (`content/posts/2026-09-25_Giving_AI_Agents_Memory/`,
      `..._A_Daily_Brief_on_the_reMarkable/`, `..._Handwriting_Back_into_the_Second_Brain/`).
      Public repos live 2026-09-25: morganp/secondbrain-mcp v0.8.0, morganp/rmbriefing
      v1.0.0, morganp/rmocr v1.0.0. All 3 parts published (part 2 on 2026-09-26, part 3
      on 2026-09-27, cross-linked). Gitea tokens rmbriefing-setup and -setup2
      revoked 2026-09-27.
- [ ] **SecondBrain repos, optional tidy.** Clone the public repos out of the
      scratchpad and reconcile the live /opt copies with them.

- [ ] **Opinel knives post.** The Opinel drawing from the `multi-tool-or-separate-tools`
      hero came out well and should carry its own post. Reference crop kept at
      `content/images/Outdoor/OpinelKnives/opinel-sketch-reference.png`, cut from the
      512 px hero prototype, so it is too low resolution to publish. Regenerate at
      2K from the same prompt language when the post is written. Full prototype
      kept at `notes/opinel-knives/hero-prototype-source-512px.png`.
- [x] **Multi-tool or separate tools.** Published 2026-08-29 at
      `content/posts/2026-08-29_Multi_Tool_Or_Separate_Tools/`.

- [x] **Digital Design 03: Metastability.** Published 2026-08-29. Uses tau and T0
      measured in `~/Code/flipflop-mtbf` from the sky130 `dfxtp_1` cell.
- [ ] **Digital Design 04: Boolean algebra.** The other branch promised at the end
      of article 02. Article 02 now describes the split, so 03 and 04 are parallel
      successors rather than a sequence.
- [ ] **A classic.** Stub draft at `content/posts/2026-12-08_A_Classic/`, one
      sentence and a placeholder image. Left deliberately undeveloped.

- [ ] **Printer dimensional accuracy.** Draft at 653 words, parked 2026-08-31.
      Full state, open questions and verified profile facts in
      `notes/printer-dimensional-accuracy/STATE.md`. Waiting on three prints:
      rod diameter, elephant foot at 0.15, and the three-way auto compensation
      comparison.
- [ ] **Three-way ladder experiment.** Print `hole-ladder-gauge` three times on
      the same filament: stock, manual X-Y hole and contour compensation, and
      `enable_circle_compensation` on. Record the smallest hole the pin enters
      each time, plus pin diameter. If auto lands the pin at 4.05 unaided, the
      dimensional accuracy post changes from "set these numbers" to "turn on the
      curve Bambu already fitted, and here is why it ships disabled". Also
      confirm elephant foot at 0.15 lets the pin pass the first layer.
- [ ] **Z accuracy: Precise Z height.** Follow-up to the dimensional accuracy
      post, which covers X-Y only. Layer rounding leaves a part up to one layer
      height short, worst on coarse layers. Off by default, and off in all 100
      top rated MakerWorld profiles and all 30 top dragon profiles.
- [ ] **What the top rated MakerWorld models actually set.** MakerWorld ratings
      are notionally about the print settings shipped with a model rather than the
      model itself, so the highest rated profiles are a settings dataset. Pull the
      profile values from a sample of top rated models and look for what they agree
      on. Needs a scrape or the MakerWorld API, and a check on their terms first.

- [ ] **Cubs and Scouts hike permits and leader kit lists.** Parked 2026-12-11, no
      post file created. Research and lists in `notes/cubs-hike-permits.md`,
      `notes/cubs-kit-terrain-zero.md`, `notes/cubs-kit-terrain-one.md`, each split
      into required (rule or guidance, with source) and suggested. Image prompts and
      512px prototypes in `notes/cubs-kit-flatlay/` (prompts 10 and 11 are the
      required-only images, approved apart from boots that look like trainers). Next:
      full-size render of the pair, rebuild suggested images, write the overnight
      Lightweight Expedition list. Open: group shelter at Terrain One, FS120409 and
      checklist AC120913 unread.

- [ ] **Number formats post.** Binary number formats for hardware: unsigned, two's
      complement, fixed point and Q notation (ARM Q1.23 counts the sign bit, Texas
      Instruments Q0.23 does not). Must cover bit growth for arithmetic: add and
      subtract, multiply, accumulate over N values, shifts, plus sign extension,
      truncation, rounding, saturation and overflow. Source material with examples:
      `github.com/morganp/DigitalDesignersHandbook`, `docs/Chapter4/chapter4.md`
      (arithmetic bit widths). No existing blog post covers this. Link with the I2S
      and DSP audio formats post once both are published.

- [ ] **Monotonicity and linearity post.** Explain non-monotonic behaviour (the
      output goes down when the input code goes up) and define linear alongside it.
      Natural home for DAC and ADC examples, including DNL and INL (differential and
      integral non-linearity). No existing blog post covers this.

- [ ] **Designers handbook: include the I2S post.** Add the material from
      `content/posts/2026-12-23_I2S_DSP_Audio_Formats.md` (audio serial formats,
      full scale and dBFS, WaveDrom diagrams) to
      `github.com/morganp/DigitalDesignersHandbook`.

## Site

- [x] **New site design and Deep Dive Series.** Released as v2.0.0 on 2026-12-23.
      Rollback steps in `CLAUDE.md`.
- [x] **Explorer restyle and dark mode.** Released as v2.1.0 on 2026-12-23, done at
      build time by `scripts/restyle_explorers.py`.
- [ ] **Design follow-ups.** Make explorers usable on phones; drop the hand-written
      "Series: ... of 10" lines in SoC Intermediate posts.

- [x] Commit the AMBA network explorer work: LPI and APB submodule bumps, new AXI
      submodule, `copy-webapps` same-name rsync lines, `CLAUDE.md` update.
