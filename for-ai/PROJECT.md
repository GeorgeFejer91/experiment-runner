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

## Windows laptop install and launch — 2026-12-08

- [x] Built Experiment Runner `0.4.0-alpha.1` from clean source at
  `f571193285e3b4c62c6f19687dcde596276bdec4` on
  `codex/mp4-chrome-qualification`. The local unsigned x64 NSIS installer used
  a per-user overlay. Windows registered the app and its Start menu shortcut.
  The installed executable matched the built executable after accounting for
  Tauri's three-byte NSIS bundle marker.
- [x] Launched the installed executable on the laptop. Windows UI Automation
  confirmed a visible, responding launcher with **Load new experiment**
  enabled and **Start experiment** disabled in the idle state. Build, install,
  and launch evidence is under `.for-ai-local/windows-install/`.

This verifies a local install and startup on one laptop. The installed recipe
intake, playback, input, and session recording gates remain open.

## Saved-video preflight repair — 2026-12-08

- [x] Reproduced the exact duration error with a supplied master6 recipe on the
  prior installed Runner. Its three media files matched the saved hashes and
  byte lengths. The scan had reset decode evidence, and Runner advanced directly
  to native catalogue binding without collecting fresh WebView evidence.
- [x] Runner now submits representative-frame and muted-playback evidence through
  the workspace adapter before catalogue binding. Ported Ledger's whole-ms
  duration normalization so fractional WebView durations compare under the
  same rules used when saving the recipe.
- [x] Rebuilt and updated the laptop installation. The installed binary in an
  isolated workspace verified all three original media files against a copy of
  the recipe. No experiment attempt was started. All 274 Node tests and both
  frontend builds passed. Local receipts are under `.for-ai-local/video-preflight/`.

Live input, full protocol execution, and XDF reconstruction remain separate
qualification gates.

## Fullscreen input-test recovery — 2026-12-08

- [x] Reproduced the missing **Session settings** control in the rendered
  preparation page. Restored access to the existing dialog and keyboard focus
  on its opener when Start needs an input test. **Continue** becomes available
  after a valid test receipt and retries the selected language without opting
  in to any other mode.
- [x] Updated and reopened Runner on the laptop. The installed WebView2
  verified three recipe videos and rendered the preparation settings opener
  and enabled test control in an isolated check. The master6 UI qualification
  passed in English and German with synthetic native input receipts, including
  the retry after a missing receipt. A narrow rendering check also passed with
  enlarged button labels. All 274 Node tests passed. Local receipts are under
  `.for-ai-local/runner-input-settings/`. The physical test remains a user step.

## Keyboard-arrow test focus — 2026-12-09

- [x] Confirmed the supplied master6 recipe binds all four directions to the
  corresponding arrow keys. Reproduced the installed input test staying idle
  with the Runner foreground and focus inside WebView2.
- [x] The native input service now checks its Tauri focus-event state when
  starting a test. The installed update entered `testing` with the exact recipe
  and displayed all four remaining directions. Runner was reopened on the
  laptop. All 274 Node tests and Rust formatting passed. The focused Rust test
  build was stopped during dependency compilation. Physical key delivery still
  requires the operator's test. Receipts are under `.for-ai-local/runner-arrow-test/`.

## Installed arrow-key delivery check — 2026-12-09

- [x] Used an isolated copy of the installed Runner with the supplied recipe.
  The first operator check produced WebView arrow events while the native
  checklist stayed empty. The later check observed all four operator arrows in
  Windows' low-level keyboard stream. Runner's native checklist reached
  **Input ready** during that check, which also included one injected Right-arrow
  control. A separate set of four immediate Windows scan-code taps also passed.
- [x] Reopened the existing installed Runner. The product and recipe required
  no changes for this check. Receipts are under `.for-ai-local/runner-arrow-desktop/`.

The difference between the two operator input-delivery observations remains
unresolved. No experiment was started during either diagnostic.

Reinstalled the latest available local `0.4.0-alpha.1` package on request.
The installer and installed executable matched the keyboard-focus build, and
the fresh launcher was visible and responding. Reinstall and launch receipts
are under `.for-ai-local/runner-reinstall/`.

## Native input listener recovery — 2026-12-09

- [x] Observed all four physical arrow presses at the Windows keyboard hook
  while investigating the recurring setup failure. A controlled delay in an
  isolated copy reproduced a press reaching WebView2 while the Runner
  checklist missed it. The prior build retained the same listener epoch when
  the test was restarted.
- [x] A fresh keyboard or pointer test now re-registers the native listener,
  waits for hook readiness off the UI thread, and invalidates previous input
  receipts. The rebuilt and installed Runner passed the controlled retry with
  a new listener epoch and all four Windows scan-code taps. The update was
  relaunched on the laptop. All 274 Node tests and Rust formatting passed.
  Evidence is under `.for-ai-local/runner-arrow-recurrence/`. No participant
  attempt was started during qualification.
- [x] Observed all four physical press and release pairs in Windows and the
  corresponding progress to **All directions tested. Input ready.** in the
  updated installed Runner with the operator's recipe.

## Repeated Windows arrow-key checks — 2026-12-09

- [x] Reproduced the reported failure in three armed tests with the exact
  supplied Master6 recipe. The focused WebView received all four physical
  arrow keys in each test. The native status showed no accepted directions
  or last input, with no window blur during the presses.
- [x] Reproduced the failure in three automated rounds using Windows scan-code
  taps without a companion low-level hook. A separate Raw Input observer
  confirmed four complete press and release pairs while the Runner checklist
  remained empty. Ten earlier automated rounds with a companion low-level
  hook passed. The observer-assisted result alone could miss the fault.
- [x] Rebuilt the Windows Runner with the arrow preset routed through the
  Tauri backend's Raw Input events. The Rust input service owns the test
  receipt, focus gate, native timestamp and deduplicated rating edges.
  All six observer-free rounds reached **All directions tested. Input ready.**
  with fresh receipts across three launcher and three fullscreen tests.
- [x] Installed and launched the verified local `0.4.0-alpha.1` build.
  The installed executable matched the new NSIS payload and its Start menu
  shortcut resolved to the verified executable. All 274 Node tests and Rust
  formatting checks passed. All 26 native input tests passed, including
  the Raw Input test for one press and release source in Setup and Run.
- [x] Observed the operator's installed Runner checklist count each of the
  four arrow presses and reach **All directions tested. Input ready.** without
  a companion keyboard hook. The operator confirmed it worked. The
  verification stopped at input readiness.
  Baseline traces are in `.for-ai-local/runner-arrow-recurrence/`. Build,
  repeat-test and install receipts are in `.for-ai-local/runner-arrow-raw/`.
  The checkout remains on `codex/mp4-chrome-qualification` at `b6f58dc`
  with local changes. No participant attempt was started.

## Installed playback and recorded arrow input — 2026-12-09

- [x] Tested the exact December 9 Master6 recipe in an isolated local
  validation workspace. The installed build passed the native arrow check
  and started the attempt, but rejected the first video URL with
  `run_already_active`. The IPC trace identifies the playback request; the
  attempt's native journal contains a session start and partial outcome.
- [x] Rebuilt Runner so the active native occurrence hands its verified media
  URL to the WebView and releases the grant when the occurrence ends.
  The same recipe completed all six planned steps. All three 1080p clips
  started, advanced and ended. The native input journal records one press
  and release per direction on each clip, all within the corresponding
  native video start and end timestamps.
- [x] Verified the finalized checksums of the input journal, event journal
  and sample CSV. Installed and launched the tested build, verified the
  executable and Start menu shortcut, and confirmed the launcher controls
  after recipe loading. All 274 Node tests and Rust formatting passed.
  The test used guarded Windows keyboard taps and was labeled local
  validation. Logs and isolated artifacts are under
  `.for-ai-local/runner-playback-input/`.

## Installed keyboard recipe feedback check — 2026-12-12

- [x] Tested the exact `video-affect-study-recipe_keyboard.json` in an isolated
  copy of installed Windows Runner `0.4.0-alpha.1` (executable SHA-256 starts
  `4d7e0029739f`, recipe SHA-256 starts `4be13bd24ff6`). The installed app
  rejected it at load. The recipe reader identified `repeatDelayMs: 70`
  outside the supported 500–5,000 ms range.
- [x] Recompiled an isolated diagnostic copy with a 500 ms interval and
  verified every other recipe setting matched. The native local validation
  attempt completed, with Flubber visible and the grid hidden while both
  video clocks advanced. The separate `video-affect-study-recipe_grid.json`
  showed the affect grid while its first video played. The original Grid
  playback report for the keyboard recipe remains unreproduced.
- Local receipts and playback screenshots are under
  `.for-ai-local/runner-keyboard-feedback/`. The user recipe and product code
  were untouched. The checkout remains `codex/mp4-chrome-qualification` at
  `b6f58dc` with pre-existing local changes and this evidence entry.

## Planner repeat interval compatibility — 2026-12-12

- [x] Traced the 500 ms floor to the older shared feedback reader. Planner
  Ledger commit `5e28227` changed its slider to 5–3,000 ms and its saved recipe
  range to 5–5,000 ms. Runner now accepts those same whole milliseconds in
  both JavaScript and Rust, preserving the original values and recipe identity.
- [x] The Runner JavaScript reader opened the original 70 ms Master6 keyboard
  recipe with source SHA-256 `4be13bd24ff697e9ae11a323b89c3c58f25df3f5b39c6e3ca55998ede943ff49`.
  All 275 Node tests, Rust formatting, and the desktop and browser frontend
  build boundaries passed.
- [x] Built the locked Windows x64 release and NSIS installer. The isolated
  run of the rebuilt executable completed the original three-step plan with
  the exact source SHA-256 and 70 ms interval. Flubber was visible during
  both advancing video clips. Local validation receipts and screenshots
  are under `.for-ai-local/runner-keyboard-feedback/isolated-1797098934871/`.
  The package was built from `codex/mp4-chrome-qualification` at `b6f58dc`
  with this change and pre-existing local changes. Installer SHA-256 starts
  `a5377e03a493`. The current Windows installation still has the previous build.
- [x] All eight focused native feedback and response tests passed, including
  the 5 and 70 ms repeat deadlines with controlled timestamps and acceptance
  of the historical 5,000 ms endpoint.

## Flubber and Affect Grid viewport comparison — 2026-12-12

- [x] Compared the two recipes and playback captures. The Flubber recipe
  saves a P4 feedback viewport side of 10% of the reference short side.
  The Affect Grid recipe saves 24%. The Runner projected those settings
  to 86.4 and approximately 207.36 CSS pixels in the 1536 × 864 test viewport.
  Switching only the renderer in the layout check preserved the box.
- [x] Recompiled an isolated Grid recipe with the sole authored change
  `segments.P4.feedback.overlayViewportSide = 10`. The rebuilt Windows
  Runner displayed the Grid during video playback in the same 86.4 × 86.4
  CSS px box as Flubber. Both original recipes were preserved. Evidence
  is under `.for-ai-local/runner-keyboard-feedback/isolated-1797099335592/`.
  The checkout remains `codex/mp4-chrome-qualification` at `b6f58dc`
  with local changes.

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

## Exact 65 ms keyboard recipe validation — 2026-12-14

- [x] Opened the supplied Master6 keyboard recipe without editing its bytes
  (SHA-256 starts `84392ef7f9cf`). All three catalogue files matched their
  saved hashes and lengths. The installed Runner executable (SHA-256 starts
  `4d7e0029739f`) rejected the recipe. Its native planner reported that a
  feedback duration was outside its allowed range. The 65 ms repeat setting
  is below that build's 500 ms minimum.
- [x] Completed all three steps in an isolated Windows local validation
  attempt with the newer release executable (SHA-256 starts `e9962709c216`).
  Verified Flubber was visible and the affect grid was hidden during both
  clips. Variant 1 played the road through the hills, showed a centered white
  fixation cross on black for the 1,500 ms authored ISI (1,501.8 ms between
  native journal markers), then played the moving subway. The squirrel clip
  was present in the catalogue and absent from the selected variant.
- [x] The native input check accepted all four Windows arrow keys. The
  controlled repeat logged eight press/release edges per clip, confirmed
  the initial step in each direction and observed a held Right key repeat
  before release on both clips. Verified 382 active-video samples configured
  at 10 Hz and checked finalized event, input, sample journal and CSV digests
  against the native result manifest. The test used automated Windows
  keypresses in local validation mode. The first run logged additional arrow
  events, so the input count comes from the controlled repeat.
- [x] All 275 Node tests passed. Generated a local unsigned NSIS installer
  from the tested build (SHA-256 starts `4748d5eb6f28`). The checkout is on
  `codex/mp4-chrome-qualification` at `8a7db3a` with pre-existing edits
  and this receipt. Evidence is under
  `.for-ai-local/runner-playback-input/keyboard-65ms-1797244562449/` and
  `.for-ai-local/runner-playback-input/old-intake-1797244653327/`.
- [x] Installed the tested build on request. Windows registered version
  `0.4.0-alpha.1` and the Start menu shortcut launched the updated,
  responding Runner. The installed executable (SHA-256 starts
  `ac39b8e12d54`) matches the tested release after the expected NSIS
  marker patch. An isolated copy of the installed executable loaded the exact
  recipe and enabled Start with Flubber, arrow keys and the 65 ms repeat
  setting. Installation, launch and intake receipts are under
  `.for-ai-local/runner-keyboard-65ms-install/` and
  `.for-ai-local/runner-playback-input/installed-keyboard-65ms-1797244938797/`.

## Flubber viewport transparency — 2026-12-14

- [x] Made both Runner feedback viewport layers transparent when the renderer
  shows Flubber. Headless Chrome verified current and legacy Flubber rendering,
  and confirmed that Grid and procedural Face still use black viewport layers.
  The screenshot check showed the colored backdrop through the viewport corner
  while Flubber remained visible. Receipts and before/after screenshots are
  under `.for-ai-local/flubber-transparency/`.
- [x] All 275 Node tests and both frontend builds passed. The checks ran locally
  on `codex/mp4-chrome-qualification` based on `8a7db3a` with pre-existing edits.
- [x] Built and installed the local Windows x64 NSIS package from `d43470b`
  with the existing working-tree changes. Windows registered version
  `0.4.0-alpha.1` and its Start menu shortcut launched the responding Runner.
  The installed executable matched the new package and embedded the exact
  verified Flubber stylesheet. Installer SHA-256 starts `41a415b4851c` and
  installed executable SHA-256 starts `bd4eb603c72b`. Build, install, and launch
  evidence is under `.for-ai-local/flubber-transparency-install/`.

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

## Mapped Flubber at neutral — 2026-12-16

- [x] Removed the Base color override around zero. The new neutral-frame
  test failed before the fix. All 278 tests and the desktop frontend build
  passed at `c534d02` on `codex/mp4-chrome-qualification`. Chrome rendered
  RGB (128, 64, 64) on the interval and playing MP4 in the nonrecording
  traversal of synthetic Ledger master `5f0e08893ff0`. Host replies were
  simulated. Ledger owns the joint evidence in `.for-ai-local/flubber-origin/`.
  The later Windows prerelease checks below cover installation and recording.

## Saved Visual Feedback mapping switches — 2026-12-16

- Runner accepts Ledger P5 v4 in JavaScript and Rust. It applies the six
  fixed numeric values, projects the saved palette mode with fixed saturation,
  includes the fixed geometry in layout bounds, and writes effective mapping
  values in native master samples.
- All 277 Runner Node tests and both frontend builds passed. A synthetic
  Master6 round-trip preserved v4 through exact save bytes, reopen, and selected
  feedback. Chrome passed
  48 nonrecording traversal checks with synthetic native replies, including
  fixed saturation and shape under changing inputs on the participant stage.
  Receipts are under `.for-ai-local/feedback-mapping-toggles/`.
- The focused native tests compiled in debug and release. Windows stopped
  both test executables before test startup with `0xc0000139`
  (`STATUS_ENTRYPOINT_NOT_FOUND`). The previously built release test
  executable reproduced the same loader failure on this host.

This local checkpoint preceded the Windows prerelease. The later tests used
a Common Controls manifest to resolve the test executable startup failure.

## Windows prerelease · 2026-12-16

- [x] [Source checks](https://github.com/GeorgeFejer91/experiment-runner/actions/runs/49824850779)
  and [installer](https://github.com/GeorgeFejer91/experiment-runner/actions/runs/49822191628)
  match `503531477d62753ce159b4081dc9dccfd29d0f08`. Release
  [v0.4.0-alpha.1-build.2](https://github.com/GeorgeFejer91/experiment-runner/releases/tag/v0.4.0-alpha.1-build.2)
  has installer SHA-256 `def4330a781af471a364e8a15846fffc6038e29b4b2497adb7839395bfc789a5`.
  Build 2 keeps the 0.4.0-alpha.1 application version and fixes the neutral
  Flubber palette. It retains the early XDF language fix and the hash-bound
  video geometry check.
- [x] Both native feature configurations passed. With the Common Controls
  test manifest, 54 focused tests passed. The separate multi-video worker
  test passed and an independent reader opened its XDF.
- [x] [Installed sessions](https://github.com/GeorgeFejer91/experiment-runner/actions/runs/49824177165)
  opened the exports through the native picker. At 137 Hz requested, Grid
  recorded 3,250 samples with zero missed slots, Flubber 3,217 with one,
  and Responsive Face 3,237 with three. Earlier Grid runs missed up to 105
  slots. Independent live receivers joined after startup. Before the first
  response to a video, 649 sampled pixels matched the authored Flubber
  corner mix at fixed saturation 0.4 within two RGB levels per channel.

[Experiment Runner](https://github.com/GeorgeFejer91/experiment-runner/actions/runs/49824177165)
at `5035314` and [VLC+](https://github.com/GeorgeFejer91/vlc-plus/actions/runs/49828334106)
at `d58144c` executed the same exports from Ledger `3593834`.
For each renderer, both installed builds used the same recipe digest,
plan identity and 11 ordered steps. Independent receivers observed LSL state
and markers. Native, CSV, TSV and XDF sample counts agreed within each
session. Timing and sample counts vary by host. The
[Runner](https://github.com/GeorgeFejer91/experiment-runner/actions/runs/49824177321)
and [VLC+](https://github.com/GeorgeFejer91/vlc-plus/actions/runs/49827203247)
refusal checks covered an unknown requirement and missing or altered media.
An unknown policy key currently produces a generic manifest error.

These [synthetic studies](https://github.com/GeorgeFejer91/experiment-runner/tree/61c59cbd2d151eea81bda7e1705319bb94c5e5b9/qa)
used the same asset tree, language path `both → en`, first participant
and `variant-3`. Both runners showed the mapped Flubber fill
at neutral input, RGB (115, 192, 123) within two levels per channel.
Recheck every new or changed setting in both runners.

| Feedback | Ledger JSON SHA-256 |
| --- | --- |
| Grid | `c7c351c600097a937fddacf2e121455c15a45cfc53e89a4e0319f807a03becca` |
| Flubber | `b2a335816694fbe95b1310f7a5b18eed16b7b6dfeddecef25876d7510d68d5b5` |
| Responsive Face | `680c085e922ff8bfb02c8096003464d319cac30d128984bfc92910a4878b7c3c` |

A [fourth export](https://github.com/GeorgeFejer91/experiment-runner/blob/71405af280611638444d4a651ca8bc2e84b41420/qa/flubber.json)
with SHA-256 `a884aa98b2da39aea25d41af9ce54d0779b12e4e05f17bb238472f21c473e30b`
disabled both color and saturation mapping. Fresh installs from the public
downloads verified the fixed values in all 3,190 [Runner samples](https://github.com/GeorgeFejer91/experiment-runner/actions/runs/49831127189)
and 3,467 [VLC+ samples](https://github.com/GeorgeFejer91/vlc-plus/actions/runs/49831157543).
Both displayed RGB (0, 64, 175) within two levels per channel with saturation
1. The checks compared each installer and installed binary with the release
receipts and confirmed the same 11 steps and plan identity in both sessions.

The 1024×768 screen checks found the same video origin in both runners.
Grid and Responsive Face matched in size. With the larger Flubber viewport,
the visible landscape region was 291×164 in Runner and 291×163 in VLC+.
Portrait measured 291×517 and 290×517 respectively. The one-pixel difference
is consistent with rounding the fitted short sides of 163.6875 and 290.8125.
Pixel-exact equivalence remains unverified.

The checks used generated videos and injected input on disposable Windows
hosts. Physical input, display onset and sustained research timing remain
unqualified. XR and resumption of incomplete master attempts are unsupported.
