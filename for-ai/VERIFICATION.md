# Verification

## Extraction checks

```powershell
pnpm install --frozen-lockfile
pnpm test
pnpm surveyjs:check
pnpm runner:build
pnpm build:pages
cargo fmt --manifest-path native/Cargo.toml --all -- --check
cargo check --locked --manifest-path native/Cargo.toml --all-features
cargo check --locked --manifest-path native/Cargo.toml --no-default-features
```

Run Cargo serially. The native check compiles only the explicitly delivered
Runner binary/library, not a Planner app. Use the native-tests wrapper for
applicable native tests; it temporarily applies the Common Controls test manifest
and restores the original executable bytes. Never alter research binaries to
pretend a qualification gate passed.

Check the recursively immutable published-plan regression and master6 recipe
reconstruction using real production parsers and synthetic fixtures. Compare
shared recipe readers against both Planner repositories without changing old
generations. Browser artifacts must have the Runner entrypoint and no native IPC
entrypoint or Planner composition.

Before public publication scan tracked source and all new commits for
high-confidence secret patterns and participant-result paths; review provenance
and licences. This is bounded review, not a full security/privacy audit.

Run `pwsh -NoProfile -File for-ai/scripts/check-context.ps1 -ProjectRoot . -RequireRemote`
after publication. Verify public visibility, main default, clean Git, actual
remote SHA equality, CI status and afourcade invitation/permission. Confirm the
local linked folder resolves to this checkout and stays excluded from its parent.

## Evidence limits and remaining gates

Use VERIFIED, PARTIAL, BLOCKED or NOT RUN for the tested scope. Unit tests prove
logic, mocked video tests prove event wiring, and cargo check proves compilation.
None proves installed playback, physical input/timing or a real recorded attempt.
No live desktop/window control without user opt-in for that particular check.
Headless browser tests may qualify only their named browser surface.

Native executable/CLI diagnostics, installed-media validation, complete session
XDF reconstruction, endurance/adversity, full accessibility/geometry and
installer release need separate evidence. Preserve unsupported-version errors,
master6 browser rejection, incomplete artifacts and recovery limitations.
Generated logs/screenshots remain in ignored .for-ai-local/.

## Current evidence — 2026-11-04

VERIFIED for source extraction: 273 Node tests passed with zero failures/skips.
The immutable-plan regression failed before porting the original fix and passed
after it. Master6 reconstruction and questionnaire asset contracts remain intact.
Frozen dependency install, full SurveyJS bundle/fixture checks, desktop frontend
build, static browser build, Rust formatting and native `cargo check --locked`
with all features and no default features passed. Native checks cover the
delivered Runner library/binary, not execution on a participant device.

11 shared JavaScript recipe modules and 9 Rust recipe modules
are byte-identical to both extracted Planner repositories. Production import
graph checks exclude Planner composition/editors from the Runner bundle. The
retained Planner composition for inherited compatibility tests lives only under
test/compatibility; it is not a delivered app.

Headless Chrome at 800x680 loaded the built browser artifact: no startup errors,
Load present, Start disabled before loading, and CSV-only text explicitly denying
native input/timing/LSL/XDF. The screenshot was inspected. The first smoke-harness
attempt used an incorrect Load selector; correcting the harness to the actual
`runner-open` control passed without a product change. This is not a recorded
session or complete UI/accessibility matrix. Local receipts stay ignored.

PARTIAL overall research readiness: installed playback, real input/timing,
complete recorded XDF, master resume, endurance, installers and the full UI matrix
remain unqualified or NOT RUN. Public visibility, main default, actual remote SHA equality and clean Git were
verified for product commit `206a0310eb8058659db64d302a7656e28bae3fa8`. [GitHub CI](https://github.com/GeorgeFejer91/experiment-runner/actions/runs/41832045846) passed all extracted
checks for that exact source. The remote-required For-AI check passed. The
local link resolves to the canonical checkout and is ignored by the original
parent repository. Both Planners received reciprocal documentation links.
The afourcade write invitation is pending acceptance. PROJECT.md owns the
next installed/research qualification gate; this final handoff changes docs only.
