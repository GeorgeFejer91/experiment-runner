# Experiment Runner project contract

## Purpose and product boundary

Execute local affect-research experiments authored by
[Planner Ledger](https://github.com/GeorgeFejer91/experiment-planner-ledger) or
[Planner Classic](https://github.com/GeorgeFejer91/experiment-planner-classic).
Both Planners own authoring. Runner loads and validates the versioned recipe,
selects participants/variants/languages, presents the protocol, acquires feedback,
collects questionnaire answers and owns session recording and recovery policy.

Native Windows owns workspace permissions, input, sampling/timestamps, durable
evidence, outbound LSL and XDF. The browser has no native input/timing authority,
LSL or XDF. The browser runs supported masters3–5 to CSV with browser-local partial
retention; master6 execution must fail closed. HTML video provides observed
events, not physical or frame-accurate onset. Partial attempts stay recoverable
and labelled incomplete. Master recovery remains unimplemented.

## Architecture

- `experiment-runner/`: actual desktop/browser frontend and Runner-only assets.
- `native/`: Rust authority and sole delivered binary `affect-runner`.
- `experiment-planner/web/src/research/`: inherited shared contracts, readers,
  renderer and runtime dependencies; historical path retained to avoid changing
  imports. No Planner HTML, composition or authoring executable is delivered.
- `docs/`: wire contracts, version support, scientific provenance and licences.
- `test/`: Runner/shared contract tests and synthetic fixtures.
- `scripts/`: Runner builds, validators and explicitly invoked qualification.

The native library retains coupled authoring/session internals. Do not treat
those dependencies as additional product scope or remove them without evidence.
No VLC app, remote recorder, game engine, network control or installed private
instrument is included. Professor/phone controls remain preview placeholders;
they must not imply a real connection. Remote Panel/1 applies only if a real
HTML remote viewer is separately requested and qualified.

## Source and compatibility decision

Base: [master6-capable recovery](https://github.com/GeorgeFejer91/affect-tracker-research/tree/25a429024ace0074119c2a44fb4e661670f0e84d).
The newer monorepo main only handles masters1–5. Use the recovery source to keep
both new Planners' master6 output readable without downgrade or policy changes.
The later immutable-plan fix from `1172b7f6f8e2d8a715d59fb8062dcc679ef41623` is ported with its original regression test.
Main's later master5-only browser CSV work is not merged into this extraction.
Historical masters1–5 keep active-video semantics; master6 policy v2 explicitly
selects activeVideoOnly/fullAttempt. Never infer a policy for a historical file.

## Active extraction checklist

- [x] Bootstrap the separate repository using the installed For-AI skill.
- [x] Extract Runner and its shared dependencies without Planner/VLC apps or data.
- [x] Preserve master6 compatibility and port the immutable-plan regression.
- [x] Pass tests, browser/desktop builds, native checks and For-AI context check.
- [x] Publish publicly, invite afourcade with write access and verify GitHub CI.
- [x] Add a synchronized local folder link under affect-tracker-research and
  reciprocal Planner documentation links.

Overall research-release readiness remains open. Repository extraction does not
qualify playback, input timing, real-session XDF, installers or endurance.

## Session handoff — 2026-11-04

Extraction complete. Public repository:
[Experiment Runner](https://github.com/GeorgeFejer91/experiment-runner).
Canonical checkout: `Documents/GitHub/experiment-runner`; linked local folder:
`Documents/GitHub/affect-tracker-research/experiment-runner-app`.
The link resolves to this same checkout, preserving one copy, and is excluded
locally from the parent Git repository. The parent's original tracked
`experiment-runner/` remains intact and its tracked tree stays clean.

Observed `main` and actual origin/main both matched product commit `206a0310eb8058659db64d302a7656e28bae3fa8`
with a clean working tree before this documentation-only handoff. Public
visibility and main default were verified. All new local commits and intended
tracked files passed the bounded high-confidence secret-pattern/result-path
review; no participant results, video corpus or unrelated app is published.
The remote-required For-AI context check passed. [Source CI](https://github.com/GeorgeFejer91/experiment-runner/actions/runs/41832045846) passed
frozen install, SurveyJS checks, all 273 Node tests and both frontend builds.
Final handoff documentation is the subsequent checkpoint; inspect fresh Git
state rather than assuming this observation persists.

Antonin Fourcade ([afourcade](https://github.com/afourcade)) was invited with
write permission; GitHub reported the invitation pending acceptance. Pending
invitation is not active write access. Both Planner READMEs/contracts now link
to this repository, and Runner links back. Those documentation changes were
pushed and their local trees synchronized. There is no automatic source merge
between repositories.

Local Rust formatting and locked all/no-default-feature checks passed. All
273 Node tests passed with zero failures/skips, including master6 correspondence
and the immutable-plan regression (observed red before its exact source fix,
green after). Eleven JavaScript and nine Rust recipe modules match both Planners
byte-for-byte. Headless Chrome at 800x680 booted with honest browser CSV capability
text, Load available, Start disabled before loading and no startup errors.

No extraction blocker remains. Overall research-release readiness stays open.
Next concrete gate: create a recipe in either Planner and qualify installed
Runner save/intake, media/input, partial-result durability and independently
reconstructable real-session XDF against that exact artifact. Full native
runtime, endurance, master resume, installer and accessibility/geometry evidence
remain outside this repository-extraction receipt. No participant run occurred.
The user's request authorized public publication, the collaborator invitation,
reciprocal documentation and local link. Future work follows matching current
authorization and the existing scientific contracts.

## Video-format qualification — 2026-12-01

- [x] Reproduced audio-only false video completion in WebView2 and added a
  regression that first failed and then passed. Reject media without a
  decodable picture before playback.
- [x] VLC 3.0.20 decoded all 30 originals. Three WebView2 158 rounds each
  played 14 originals and all 30 H.264 preparations. All 16 unsupported
  originals and the corrupt control failed cleanly in each round.
  See [the format matrix](../docs/video-format-compatibility.md).
- [x] Standalone Chrome 158.0.8127.89 decoded and completed all 30 prior
  Planner Ledger imports over loopback HTTP in one isolated headless round.
  Fourteen originals played directly. The remaining originals and the corrupt
  control failed without emitting a start or completion. The baseline MP4 also
  passed pause and resume. The local receipt is at
  `.for-ai-local/video-stress/chrome-ledger-baseline/format-stress.json`.
- [x] Chrome and WebView2 played all 30 verified outputs from the Planner's
  copy-first MP4 import. The corpus included five byte copies, two remuxes
  with matching decoded video and audio, and 23 approved playback copies.
- [x] Expanded the Windows matrix to 61 originals and the corresponding
  automatic desktop imports. Chrome 158 and WebView2 158 completed all
  prepared files. Each round played 25 originals directly and rejected
  the remaining 36 plus malformed and audio-only controls.
- [x] VLC 3.0.20 reported a first picture and end of playlist for all
  61 prepared files and 60 originals. The 160 ms VP8 original reached
  playlist end before VLC reported a picture.

## ISI fixation cross — 2026-12-12

- [x] Added a white 24 × 24 CSS pixel fixation cross centered in the
  viewport for positive-duration Planner ISIs. The existing presentation
  controller selects the cross from the interval step.
- [x] Rebuilt the Windows release locally and completed the exact keyboard
  recipe in an isolated validation attempt. WebView2 rendered the white cross
  on black during the 1,500 ms authored ISI and hid it during both advancing
  videos. The painted center was (960, 540) at 1920 × 1080 device pixels.
  Recipe SHA-256 starts `4be13bd24ff6` and executable SHA-256 starts
  `e9962709c216`. Local receipt, screenshot and pixel check are under
  `.for-ai-local/runner-playback-input/isi-fixation-1797099878286/`.
- [x] All 275 Node tests, the browser and desktop build boundary checks,
  and 73 headless master6 validation-flow checks passed.
- The verification used the working tree on `codex/mp4-chrome-qualification`
  based on `b6f58dc`, including earlier local compatibility changes. The
  rebuilt executable is local. The installed Runner remains on its previous
  build.

## Flubber viewport transparency — 2026-12-14

- [x] Made both Runner feedback viewport layers transparent when the renderer
  shows Flubber. Headless Chrome verified current and legacy Flubber rendering,
  and confirmed that Grid and procedural Face still use black viewport layers.
  The screenshot check showed the colored backdrop through the viewport corner
  while Flubber remained visible. Receipts and before/after screenshots are
  under `.for-ai-local/flubber-transparency/`.
- [x] All 275 Node tests and both frontend builds passed. The checks ran locally
  on `codex/mp4-chrome-qualification` based on `8a7db3a` with pre-existing edits.
  The installed Windows app has no verification for this change.

## Saved Affect Grid color — 2026-12-14

- [x] Accept P5 v3 with its required six-digit grid color. Continuous
  guides and Stepwise tile lines both paint that color. P5 v2 keeps
  its previous shape and color behavior. All 275 Node tests and the
  Runner desktop frontend boundary check passed.
- [x] Installed updated Runner 0.4.0-alpha.1. Setup exited 0 and the
  installer SHA-256 begins `4EFAEF91055D7A01`.
  The installed executable matched the release payload apart from the
  expected NSIS marker. A normal launch responded with Load enabled.
- [x] The installed binary opened two synthetic Master6 recipes and
  played video in the no-recording validation view. Inspected WebView
  screenshots and confirmed blue Continuous guides and magenta
  Stepwise tiles from the exact authored recipe bytes. No LSL markers
  or participant recording were enabled.

Runner code is local on `codex/mp4-chrome-qualification` at `ac99aad`.
The installed build included the checkout's existing local changes. Receipts
are under `.for-ai-local/affect-grid-color/` in Runner and Ledger.

## Affect Grid parity with Planner Ledger — 2026-12-15

- [x] Reused Ledger's transparent perimeter and center axes for both modes
  of the current Grid renderer. The cursor follows the response, including
  discrete Stepwise positions. Saved line and cursor styling still apply.
- [x] Chrome and Edge rendered the exact supplied Master6 recipe, SHA-256
  starting `f76553c574a4`. The focused regression rejected the previous
  renderer and passed both modes, the P5 v2 white default, and the optional
  outline behavior. Sampled screenshot pixels confirmed the backdrop shows
  through. Evidence is under `.for-ai-local/affect-grid-parity-*`.
- [x] All 275 Node tests, both frontend builds, 73 synthetic Master6 validation
  checks, and 39 synthetic validation traversal checks passed. The older
  standalone master UI script stopped at questionnaire setup before reaching
  video in both the baseline and updated checkout.
- [x] Built the unsigned Windows x64 NSIS package locally. Installer SHA-256
  starts `cc411f853440`, and the release executable embeds the verified CSS
  and JavaScript. The build log, receipt and installer are under
  `.for-ai-local/affect-grid-parity-exact/`.

The checks ran locally on `codex/mp4-chrome-qualification` based on `2cd4d16`
with pre-existing edits, including support for the supplied 75 ms repeat
setting. The verification covered rendering and synthetic workflow behavior.

- [x] Installed the verified x64 package on request. Setup exited 0 and
  Windows registered version `0.4.0-alpha.1`. The executable matched the
  release payload after the expected NSIS marker patch. Its installed SHA-256
  starts `1d8218beee23`.
- [x] Launched from the Start menu shortcut on the Windows desktop. The
  installed process and WebView were visible and responding. A follow-up
  check found the launcher with **Load new experiment** enabled. Install and
  launch receipts are under `.for-ai-local/affect-grid-parity-exact/`.

The next desktop qualification is rendering the exact recipe in the installed
Runner's nonrecording validation view. The branch and installer are local.

## Formatted Planner recipe JSON — 2026-12-15

- [x] Desktop Runner accepts JSON whitespace between the canonical tokens of
  version 6 manifests. Loaded receipts retain the exact source text and byte
  SHA-256. The manifest, segments and questionnaire assets still pass their
  existing integrity checks.
- [x] All 275 Node tests, the SurveyJS checks and browser build passed.
  The Runner plan checks produced identical selected content and steps for
  the compact and indented forms. The previous installed Runner loaded a
  compact control written from the same synthetic Ledger export.
- [x] The locked Windows x64 build and Runner frontend boundary check passed.
  Setup exited 0 and its SHA-256 begins `5AD756B7900FFAC1`. Installed
  `0.4.0-alpha.1` matched the release executable apart from Tauri's three-byte
  NSIS marker. The build used the checkout's existing local changes.
- [x] The installed Runner loaded the exact 409-line export from the installed
  Ledger, its compact form and its CRLF form in isolated profiles. The native
  planning command produced the same selected content and one ordered stimulus
  step for every file. Each receipt matched the file's byte SHA-256.
- [x] Normal Runner launch from the Start menu responded and enabled Load
  after restoring the prior launcher state. Runner remained open.

The compatibility change is local on `codex/mp4-chrome-qualification` at
`7a0e5d7`. Detailed evidence is under `.for-ai-local/recipe-json-format/`.
