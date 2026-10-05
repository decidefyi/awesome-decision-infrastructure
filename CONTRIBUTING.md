# Contributing

This guide is maintained by Decide and openly includes alternatives. Placement
is based on documented relevance, not payment, backlinks or a vendor's request.

## Selection criteria

- Fit a defined layer: rule evaluation, authorization, MCP interfaces,
  workflow execution, decision evidence, testing or standards.
- Link to the project owner's documentation, repository or normative specification.
- Explain the concrete developer use and an important boundary. A directory of
  names or unsupported claims of superiority is not enough.
- Prefer maintained resources with usable documentation. Review archival and
  deprecated projects separately; do not present them as current choices.
- Mark first-party entries. Disclose affiliations in a proposed contribution.
- Distinguish production products, previews, examples and reference material.
- Do not equate rule evaluation, authorization, model judgment and execution.

## Proposing or updating an entry

1. Choose the appropriate category; do not duplicate a project in multiple
   categories merely to increase visibility.
2. Read a primary source and add a short original description and scope note.
3. Update its `sources.json` entry with the source URL, review date, factual
   observation and limits of the review.
4. Run `node scripts/check.mjs` locally. No dependencies or paid calls are needed.
5. Include the reason for the change and disclose any connection to the project.

Do not include private endpoints, credentials, authentication-return URLs,
tenant examples, private customer records or unconsented quotes. Do not publish
a preview's private connection details because its public docs mention it.

## Review depth

The initial review is documentation-only. Record hands-on verification or a
security audit separately with its actual method and date; never infer it from
documentation, stars or an available endpoint.

Before publication and when an entry changes, check the relevant owner source.
Use manual, batched maintenance rather than frequent scheduled Actions jobs.
This guide is independent; central Awesome-index inclusion is not promised.

