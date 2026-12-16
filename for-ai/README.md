# Agent route

**Standing forward compatibility rule.** Ledger authors the settings once.
The same exported JSON and assets must work in **both Experiment Runner and
VLC+**. For every change affecting a setting, default, asset or its meaning,
apply the [two-runner gate](VERIFICATION.md#two-runner-gate), even if the
schema version stays the same.

This repository owns one Experiment Runner, not a Planner, VLC player or remote
recorder. Read PROJECT.md and SKILLS.md at session start. Direct instructions
outrank repository guidance. Fresh Git/checks outrank historical receipts.

| Task | Read next |
| --- | --- |
| Product scope, architecture, resume/handoff | [PROJECT.md](PROJECT.md) |
| Skill selection | [SKILLS.md](SKILLS.md) |
| Routine Git, file, packaging, and launch work | [SAIA task routing](SKILLS.md#saia-task-routing) |
| Build/test/release evidence | [VERIFICATION.md](VERIFICATION.md) |
| Git, publication and session loop | [WORKFLOW.md](WORKFLOW.md) |
| Source/compatibility decisions | [DECISIONS.md](DECISIONS.md) |
| Protocol, timing, recovery and evidence | [architecture](../docs/source-architecture.md), [requirements](../docs/source-runner-requirements.md), relevant `docs/runner-*.md` |
| Recipe generations/readers | [compatibility](../docs/compatibility.md), relevant `docs/planner-*.md` |
| UI geometry/text | [UI contract](../docs/ui-layout.md) |
| Questionnaires/licensing | [provenance](../docs/research-provenance.md), [assets](../docs/planner-questionnaire-assets.md) |

Product source, contracts, assets and deliverables stay outside for-ai/.
Extracted references keep their original scientific material; dated allocations
and receipts are historical, not fresh authority to execute extra work.
