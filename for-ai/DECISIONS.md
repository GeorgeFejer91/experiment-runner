# Decisions

## 2026-11-04: Separate public Runner repository — accepted

The user requested the same process as the two Planner repositories: focused
source and For-AI guidance, public GitHub publication, afourcade write invitation
and a synchronized linked subfolder under affect-tracker-research. Keep the
canonical checkout at Documents/GitHub/experiment-runner. Use the local alias
experiment-runner-app because the parent already owns tracked experiment-runner
source; never replace that existing directory.

## 2026-11-04: Preserve master6 compatibility — implementation choice

Use `25a429024ace0074119c2a44fb4e661670f0e84d`, the same recovery lineage as both extracted Planners, because
newer main only supports masters1–5. Port the small immutable-plan fix from
`1172b7f6f8e2d8a715d59fb8062dcc679ef41623` with its regression; keep source origins explicit. Do not silently
remove master6 or merge the later master5-only browser CSV branch by substitution.
Preserve package formats, acquisition policy, native app identity and dependency
versions. No new player, remote system, experiment semantics or dependencies.

## 2026-11-04: Bounded extraction — implementation choice

Keep coupled native internals and shared contract source at their established
paths. Deliver only the Runner binary and frontend. Preserve scientific and
licensing material, exclude media/results/private installs, and leave installer
packaging inactive. Repository/CI success is not research-release qualification.
