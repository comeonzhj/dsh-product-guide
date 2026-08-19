# DSH product selection matrix

## Choose by lifecycle

| Product need | First choice | Activation | Lifetime | Primary rollback |
|---|---|---|---|---|
| Try a new tool, policy, prompt contribution, or browser UI immediately | Dynamic Cordis package | After user approves `cordis_run` | Current DSH process | `cordis_stop` / `cordis_undefine` |
| Give new sessions a named identity and capability set | Agent preset | Session creation | Session stays on mounted generation | Change future default; delete user preset |
| Make a long method available on demand | Skill | Discovery/load time | Filesystem/provider lifecycle | Remove or disable invocation |
| Change deployment assembly | Profile + `cordis.patch.yml` | Startup/reload | Stored config | Revert overlay |
| Develop durable WebUI behavior with fast feedback | Client plugin + HMR | Bundle rebuild | Source-controlled | Revert source and rebuild |
| Add durable business behavior | Formal Cordis plugin | Mount | Plugin fiber | Dispose/unmount |

## Choose by product concern

| Concern | Candidate modules |
|---|---|
| Identity and prompt | `core/system-prompt`, `preset/persona`, `context/*` |
| Session-level product shapes | `preset/agent-presets`, `client/ui-agent-preset` |
| Runtime self-modification | `extensions/tool-cordis`, `extensions/cordis-host-runner`, `extensions/ui-cordis` |
| Web interaction | `client/ui-slots`, `client/modules`, `client/hmr`, specific `client/ui-*` packages |
| Tool execution | `core/tools`, `code-runtime/*`, tool Consumer packages |
| Safety | `interaction/permission-presets`, `sandbox/*`, `approval/*`, capability-specific policies |
| Methods and references | `skill/skill`, `skill/skill-filesystem`, `skill/tool-skill` |
| Long conversation | `compaction/*`, `token-meter/*`, `session/*` |
| Same-session continued work | `goal/goal`, `goal/tool-goal`, `goal/goal-round-driver` |
| Multi-stage orchestration | `workflow/workflow`, `workflow/workflow-worker-thread`, `workflow/tool-workflow` |
| Fresh-agent iteration | `workflow/tool-ralph` |
| Delegation and teams | `subagent/*`, `acp/*`, external provider packages |

## Non-equivalences to preserve

- Dynamic Cordis package is not client HMR and is not persistent plugin installation.
- Preset default hot reload affects later sessions, not sessions already running on a generation.
- Prompt hiding is not runtime denial.
- Goal Round limit is not a token, time, or money budget.
- Worker completion reports are not independent evaluation.
- Continuable subagent interruption is not subagent disposal.
- Browser plugin state is not durable business state.
- Compaction summary is not a substitute for authoritative structured state.

## Minimum acceptance dimensions

Check all that apply: first activation, affected scope, model-visible prompt/schema change, user-visible UI, approval denial, success, failure, stop/dispose, page refresh, session resume, process restart, concurrent sibling work, context/cost ceiling, and migration from experiment to formal plugin.
