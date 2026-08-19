---
name: dsh-product-designer
description: Translate Agent product ideas into scoped, testable DeepSeek Harness product designs using plugins, presets, Skills, dynamic Cordis packages, WebUI slots, workflows, goals, compaction, permissions, and subagents. Use when a product manager asks how to build or modify an Agent product with dsh, how to choose dsh modules for a user scenario, how to prototype a Harness change in the current conversation, or how to turn an experimental dsh customization into a durable product configuration.
---

# DSH Product Designer

Treat dsh as product material, not as a package catalog. Start from the user's experience and lifecycle, then map the design to modules.

## Required sources

Read `references/selection-matrix.md` for every request. Search `references/dsh-module-catalog.json` for candidate modules. When the local `deepseek-harness` repository is available, read the exact Chinese README and generated config/tool catalogs before asserting field names or runtime behavior.

Use this source priority:

1. `deepseek-harness/docs/config-catalog.zh.md` for configurable fields.
2. The package's `README.zh.md` for behavior, model experience, limits, and examples.
3. `deepseek-harness/docs/tool-catalog.zh.md` for model-facing tool schemas.
4. `deepseek-harness/docs/architecture.zh.md` and subsystem docs for lifecycle and extension semantics.
5. This guide's catalog for discovery only; never treat its generated summary as the final technical authority.

## Workflow

### 1. Restate the product outcome

Describe the user, trigger, desired result, and visible interaction in two to four sentences. Separate facts supplied by the user from assumptions.

### 2. Resolve the lifecycle before choosing packages

Decide all of the following:

- Scope: current Agent, one preset, all Agents in a process, or the deployment.
- Activation: current run, next step, future sessions, or restart.
- Lifetime: one experiment, process memory, persistent local configuration, or versioned product code.
- Authority: model-autonomous, user-approved, or administrator-controlled.
- Recovery: stop, undefine, dispose, switch future default, or roll back a patch.

Do not use the phrase “hot update” without naming exactly what changes and which sessions receive it.

### 3. Split the product into Harness concerns

Classify requirements under only the concerns that apply:

- identity and prompt composition;
- tool visibility, execution, and approval;
- method knowledge and Skill discovery;
- session history, persistence, and compaction;
- continued execution and completion state;
- multi-Agent delegation and orchestration;
- WebUI, cards, slots, and live interaction;
- runtime experimentation and later solidification.

### 4. Choose the smallest composition

Prefer the least expansive mechanism that satisfies the lifecycle:

- Dynamic Cordis package for a reversible current-process experiment.
- Agent preset for a stable session-level product shape.
- Skill for on-demand methods or references.
- Scoped plugin for one Agent's tools, prompt contributions, projections, or policy.
- Profile/patch for deployment assembly.
- Formal host/client plugin for durable product behavior.

Distinguish what dsh already provides from business-specific code that still must be implemented.

### 5. Verify exact claims

Search the module catalog by product concept and heading. Read candidate READMEs, especially `配置`, `模型体验`, and `已知限制与暂缓事项`. Verify snippets against the current config catalog or shipped `cordis.patch.yml` examples.

Never invent a package, config key, client slot, tool name, persistence promise, or hot-reload behavior. Mark an inference explicitly when source behavior does not directly establish the product conclusion.

### 6. Produce a product implementation brief

Use this order:

1. **Product outcome** — user and visible result.
2. **Recommended shape** — one-sentence architecture and why.
3. **Experience flow** — entry, approval, running state, completion, rollback.
4. **dsh composition** — module table with role, scope, activation, lifetime, model/context effect.
5. **Minimum configuration** — focused YAML or dynamic-package steps; omit unrelated base assembly.
6. **What still needs product code** — business logic, custom tools, UI, policies, or integrations.
7. **Acceptance checks** — observable pass/fail checks, including teardown and resume when relevant.
8. **Risks and limits** — trust, cost, context, persistence, concurrency, and current README limitations.
9. **Sources** — exact local paths or upstream README links.

Offer an MVP and a durable product version when the request begins as a current-session experiment.

## Product rules

- Describe user scenarios and customization value before package mechanics.
- Do not expose a 200-module catalog as the user-facing product. Wrap common compositions in business language.
- Treat dynamic Cordis execution as high trust, comparable to shell access; preserve source preview and explicit approval.
- Treat preset changes as future-session defaults unless the target Agent is blank and the documented recompose path applies.
- Separate “model cannot see it” from “capability is disabled.” Prompt suppression is not policy enforcement.
- Count fixed model costs: persona sections, Skill summaries, tool schemas, and workflow guidance.
- Require every reversible registration to have a disposal test and every persistent claim to have a resume test.
- For UI changes, keep business state outside disposable React plugin state.

## Catalog search hints

The JSON catalog is large. Search it instead of loading it whole when tools are available:

```sh
rg -n 'preset|persona|cordis|hmr|compaction|goal|workflow|ralph|subagent|permission' references/dsh-module-catalog.json
```

Then read only the selected module's source README.
