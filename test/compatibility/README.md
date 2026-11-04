# Authoring-consumer compatibility tests

The inherited Planner composition here is test-only, extracted from the source
commit in docs/extraction.json with relative imports rebased to the shared owners.
It preserves existing browser-boundary/form-lifecycle regression tests without
delivering a Planner app, executable or HTML entrypoint. Shared authoring owners
and UI markup referenced by these tests are source dependencies, never imported
by the Runner production bundle (the build boundary checks that separation).
Do not turn these fixtures into a second authoring application or change them
to hide a Runner/Planner contract mismatch.
