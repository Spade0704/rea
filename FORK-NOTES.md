# Fork notes

This fork of [morluto/rea](https://github.com/morluto/rea) keeps GitHub Actions from running automatically.

Every workflow in `.github/workflows` triggers on `workflow_dispatch`. Reusable jobs also keep `workflow_call` so a manual dispatch can compose them.

These workflow contract tests are fork-adjusted. They assert that dispatch-only policy instead of upstream `push`, `pull_request`, `schedule`, and `repository_dispatch` triggers:

- `tests/conformance/providers/ghidra/realGhidraWindowsWorkflow.test.ts`
- `tests/boundary/filesystem/releaseWorkflow.test.ts`
- `tests/boundary/filesystem/nixWorkflow.test.ts`
- `tests/boundary/filesystem/realJvmArchivesWorkflow.test.ts`
- `tests/boundary/filesystem/mutationWorkflow.test.ts`
- `tests/boundary/filesystem/ciRequiredLanes.test.ts`
- `tests/boundary/filesystem/ciPrEvents.test.ts`

On each upstream sync, re-apply the dispatch-only workflow triggers and these test adjustments.
