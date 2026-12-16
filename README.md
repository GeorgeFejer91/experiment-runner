# Experiment Runner

Local-first execution of video-affect research experiments. Load a versioned
recipe authored by [Planner Ledger](https://github.com/GeorgeFejer91/experiment-planner-ledger)
or [Planner Classic](https://github.com/GeorgeFejer91/experiment-planner-classic),
choose participant/variant/language, and present the authored sequence with
continuous affect feedback and questionnaires. Native Windows owns input,
timing, durable evidence, outbound LSL and XDF recording.

This public repository is extracted from [Affect Research](https://github.com/GeorgeFejer91/affect-tracker-research).
See [source provenance](docs/extraction.json). It preserves masters1–6 and
their distinct acquisition policies. The separate Planners own authoring; Runner
never edits the recipe to make it executable.

## Windows x64 prerelease

[Download Experiment Runner 0.4.0-alpha.1 build 2](https://github.com/GeorgeFejer91/experiment-runner/releases/download/v0.4.0-alpha.1-build.2/Experiment_Runner_0.4.0-alpha.1_x64-setup.exe).
The [release](https://github.com/GeorgeFejer91/experiment-runner/releases/tag/v0.4.0-alpha.1-build.2)
includes checksums and test results. The installer is unsigned. Build 2 keeps the
same application version and fixes the mapped Flubber color at neutral input.

Keep the exported JSON and its assets together. Use **Load new experiment**
and select the JSON from Ledger. Choose the participant, variant and language
within the saved study. Check the displayed study before starting, then test
the configured input in Session settings. For XDF, arm recording before the
attempt. Use the same project files for VLC+ experiment mode.

The Windows tests used synthetic media and input. Check timing on the intended
equipment before collecting data. The observed recording rate varied with load.

## Build and check

Node >=22.12, pnpm and Git are required. Native builds additionally require the
pinned Rust toolchain, Windows C++ build tools and WebView2.

```powershell
pnpm install --frozen-lockfile
pnpm test
pnpm surveyjs:check
pnpm runner:build
pnpm build:pages
pnpm runner:desktop:build
```

`runner:build` builds the desktop frontend. `runner:desktop:build` embeds it in
`affect-runner`; it never launches the application. `runner:desktop` explicitly
launches a developer build. The original independent Runner application ID is
retained. The Windows installer workflow enables NSIS for the packaged build.

`build:pages` produces the browser artifact under `dist-pages/`; `pnpm serve`
serves it at http://127.0.0.1:8000/. No website is automatically deployed.
The extracted browser path executes supported master3–5 recipes to CSV, with
browser-local partial-result retention. It has no native input, LSL/XDF or native
timing authority. Master6 execution fails closed in browser. Later browser CSV
reconstruction refinements from the master5-only main branch are not merged into
this master6-capable source. A rendered launcher is not execution evidence.

## Evidence and limits

For source formats, WebView2 playback results, and video preparation, see the
[video format compatibility matrix](docs/video-format-compatibility.md).

Playback uses HTML video with observed lifecycle events, not physical onset
guarantees. Preserve partial attempts and label incomplete evidence. A passing
build or synthetic test is not an installed experiment or research release.
Installed Windows checks cover synthetic sessions. Physical input, endurance
and research-session timing need separate qualification.
Master-protocol resume and controller override execution are
not implemented. Professor and phone QR views are preview placeholders.

No participant results, bundled video corpus or private instrument installation
is included. Shared contract source retains its historical
`experiment-planner/web/src/research/` path to avoid an invasive import rewrite;
this is not a delivered Planner app. Coupled native modules remain implementation
dependencies. Questionnaire wording, response codes, scientific provenance and
licences remain preserved under `docs/` and its [provenance](docs/research-provenance.md).

Start development at [AGENTS.md](AGENTS.md) and [for-ai/README.md](for-ai/README.md).
[PROJECT.md](for-ai/PROJECT.md) owns scope and task state;
[VERIFICATION.md](for-ai/VERIFICATION.md) owns readiness gates and evidence limits.
Shared recipe changes require correspondence with both Planner repositories.
