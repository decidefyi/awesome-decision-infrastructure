# Awesome Decision Infrastructure

A curated guide to rules engines, decision APIs, authorization, agent interfaces,
workflows and decision evidence. For ordinary software as well as AI agents.

Maintained by **Decide**. Decide and Krafthaus entries are first-party; other
projects are included for their documented relevance, not sponsorship. This is
an independent guide, not an official MCP registry or an accepted central
Awesome-index listing. Initial documentation review: **2026-10-05**.

## Contents

- [Choose the right layer](#choose-the-right-layer)
- [Decision and rules engines](#decision-and-rules-engines)
- [Authorization and action controls](#authorization-and-action-controls)
- [MCP interfaces and discovery](#mcp-interfaces-and-discovery)
- [Workflow and execution layers](#workflow-and-execution-layers)
- [Evidence, testing and standards](#evidence-testing-and-standards)
- [From an example to a real integration](#from-an-example-to-a-real-integration)
- [Review and contribution](#review-and-contribution)

## Choose the right layer

| Need | Look for | Do not confuse it with |
| --- | --- | --- |
| Evaluate business rules over facts | A decision or rules engine | An LLM inventing the rules |
| Decide who may access or invoke something | An authorization engine | A complete pricing or refund workflow |
| Expose tools to an assistant | An MCP interface to a product | A new product category or automatic global discovery |
| Coordinate review, integrations and execution | A workflow application or durable execution platform | The rule evaluator alone |
| Explain, test or inspect past decisions | Decision evidence and testing tools | Proof that an action was actually executed |

One product can cover multiple layers. Choose based on its real contract,
data ownership and enforcement point, rather than its protocol or branding.

## Decision and rules engines

- [GoRules ZEN](https://github.com/gorules/zen) — Business rules engine with JSON Decision Models and language integrations. Useful when exploring embeddable decision tables and graphs; check the chosen deployment and node types rather than assuming every model has the same execution boundary.
- [Camunda DMN decision engine](https://camunda.com/platform/decision-engine/) — Decision Model and Notation execution integrated with a process-automation platform. Useful for understanding reusable decision models and their relationship to workflow orchestration; not a drop-in implementation of another vendor's record contract.
- [Decide Decision API](https://www.decide.fyi/resources/docs/api-reference) **[first-party]** — Versioned declarative Rulebook v1 evaluation with yes, no or review Decision Records. The application supplies facts and approved rules and owns the action. Production access is on request; the free browser sandbox is a separate bounded trial, not prepaid production credit.
- [decision-cascade](https://github.com/slavabars/decision-cascade) - Self-hosted decision engine for typed Noul/Choice/Score decisions behind `/v1/systemone`, with a cheap→strong cascade and calibration metrics. Use it when decisions need probabilities rather than generated text; boundary: no built-in auth or rate limiting, so deploy it behind a gateway and keep it on a trusted network.

## Authorization and action controls

These address an adjacent question: **who may perform an action?** Business rules
may still need to determine whether its particular amount, price or conditions
are acceptable.

- [Open Policy Agent](https://www.openpolicyagent.org/docs) — General-purpose policy evaluation using Rego and structured data. Useful for studying the separation of decision-making from enforcement; outputs are not restricted to allow/deny.
- [Cedar](https://docs.cedarpolicy.com/) — Authorization policy language for principals, actions, resources and context. Useful for access-control decisions; the calling application enforces the result.
- [Cerbos](https://docs.cerbos.dev/cerbos/latest/index.html) — Authorization decision points and related policy-management components for applications, APIs and agent/MCP access. Useful for fine-grained access control; not itself a source-backed vendor refund lookup.

## MCP interfaces and discovery

MCP connects a host application to a server's tools and context. A directory
listing does not mean every agent can find, connect to or pay for that server.
Check transport, supported protocol versions, authentication, scopes and the
specific host's connection process.

- [MCP architecture](https://modelcontextprotocol.io/docs/learn/architecture) — Official explanation of hosts, clients, servers, protocol and transport. Useful for keeping an interface separate from the product it exposes; consult the version supported by both sides of a connection.
- [Official MCP Registry](https://modelcontextprotocol.io/registry/about) — Standardized server metadata for downstream discovery systems. Useful for publishing an accessible server's identity and installation information; a listing is not a security certification or automatic host adoption.
- [Smithery publishing](https://smithery.ai/docs/build/publish) — MCP distribution and server-configuration guidance. URL publishing currently requires Streamable HTTP and OAuth when authentication is required; do not infer compatibility from a working key-only HTTP endpoint.
- [Decide Policy Notaries](https://www.decide.fyi/resources/policy-notaries) **[first-party]** — Public read-only service with refund, cancellation, return and trial-policy tools. One canonical MCP endpoint exposes all four tools. Supported-vendor evidence is not permission to change a customer account, and policy lookups are not customer-runtime usage.

The [Decide owned-service catalogue](https://www.decide.fyi/mcp) documents the
separate private-preview Runtime MCP. No private runtime endpoint or unpublished
sandbox MCP is advertised by this guide.

## Workflow and execution layers

These coordinate steps and effects. They may call a decision engine, but should
not let a model's suggestion silently bypass the actual execution boundary.

- [Temporal](https://docs.temporal.io/) — Durable execution platform for workflows that must resume across failures. Useful for orchestration and recovery; a workflow still needs its own business rules and authorization.
- [Krafthaus](https://www.krafthaus.app/) **[first-party]** — Workflow applications around Decide, including intake, review, integrations and execution handoff. Application-specific APIs, MCPs and agents belong to the workflow app. Availability, authentication and effects depend on the individual app; direct Decide calls do not require Krafthaus.

## Evidence, testing and standards

- [Decision Model and Notation](https://www.omg.org/spec/DMN/) — OMG's decision-modeling standard. Useful for understanding decision tables and models; implementing DMN is distinct from claiming compatibility with a specific API or receipt format.
- [OPA decision logs](https://www.openpolicyagent.org/docs/management-decision-logs) — Documentation for recording policy queries and their results. Useful for audit and diagnostics; logging alone is not the same as signing or tamper-evident verification.
- [Decide verification documentation](https://www.decide.fyi/resources/docs/verification) **[first-party]** — Record hashes, verification material and SDK/offline verification guidance. Useful for inspecting evidence; verifying a record does not prove that the downstream action occurred or grant new authority.
- [Decide agent action gate reference](https://www.decide.fyi/use-cases/ai-agent-action-gate) **[first-party reference]** — Integration pattern separating an agent proposal, a recorded decision and application-owned execution. Example code is not an already connected production workflow or another live MCP service.

## From an example to a real integration

1. Choose one bounded action and identify who owns it.
2. Get its facts from trusted sources. Do not let an assistant invent balances,
   margins, identity or approvals.
3. Have the appropriate owner approve and version the rules.
4. Start in shadow mode: record verdicts without taking external actions.
5. Bind the decision to the exact proposed action, resource version and rule
   version. Reuse the request identity only for an identical retry.
6. Enforce the result in application code. Review, missing facts and errors must
   not silently become permission to execute.
7. Record attempted execution and observed outcomes separately from the verdict.

Permission to use a tool, permission to spend and authority to change a resource
are separate. None is granted by reading this guide or listing a server.

## Review and contribution

Documentation was reviewed, but third-party projects were not installed,
benchmarked or security-audited for this guide. Inclusion is not a compatibility,
performance, security or commercial endorsement. Project capabilities and terms
can change; follow the linked owner documentation.

See [CONTRIBUTING.md](CONTRIBUTING.md) for selection criteria and
[sources.json](sources.json) for dated primary-source notes.

Run the dependency-free local consistency check with:

```sh
node scripts/check.mjs
```

It checks links against the reviewed source manifest, first-party disclosure,
scope notes and private-endpoint suppression. It does **not** contact services,
prove uptime or trigger GitHub Actions. No scheduled CI is needed for this guide.
