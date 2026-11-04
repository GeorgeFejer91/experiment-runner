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
The later immutable-plan fix from `1172b7f6f8e2d8a715d59fb8062dcc679ef41623` will be ported with its regression test.
Main's later master5-only browser CSV work is not merged into this extraction.
Historical masters1–5 keep active-video semantics; master6 policy v2 explicitly
selects activeVideoOnly/fullAttempt. Never infer a policy for a historical file.

## Active extraction checklist

- [x] Bootstrap the separate repository using the installed For-AI skill.
- [x] Extract Runner and its shared dependencies without Planner/VLC apps or data.
- [x] Preserve master6 compatibility and port the immutable-plan regression.
- [x] Pass tests, browser/desktop builds, native checks and For-AI context check.
- [ ] Publish publicly, invite afourcade with write access and verify GitHub CI.
- [ ] Add a synchronized local folder link under affect-tracker-research and
  reciprocal Planner documentation links.

Overall research-release readiness remains open. Repository extraction does not
qualify playback, input timing, real-session XDF, installers or endurance.

## Session handoff

2026-11-04: canonical local checkout is `Documents/GitHub/experiment-runner`, on
`codex/extract-runner`; publication and verification pending. The parent already
contains a tracked `experiment-runner/` directory, so the separate repository's
local alias will be `affect-tracker-research/experiment-runner-app/`.
Evidence: 273 Node tests passed, zero failures/skips; SurveyJS checks, both
frontend builds, Rust formatting and locked native all/no-default-feature checks
passed. The immutable-plan regression failed before the exact fix and passed
afterward. Headless Chrome at 800x680 booted the browser artifact without startup
errors, with Load present, Start disabled before loading, and honest CSV-only
capability text. Both Planners match all checked recipe readers.
Next action: publish, invite afourcade and verify CI/local links. The user's repeat-the-
process request authorizes public publication, afourcade invitations and the
local link. Keep this as the single task-state owner; recheck fresh Git next time.
