---
title: Why the Enterprise AI Data Layer Is Moving Back On-Premises
dek: A blueprint for an open-source AI data layer, from the systems of record to the feature store.
type: deep-dive
topic: ai-platforms
date: 2026-01-24
readFrom: reports/data_arch_report.md
covers:
  - title: Why on-premises, and why now
    text: The three forces behind the move, which are fixed costs, data residency rules, and freedom from a single vendor's storage format.
  - title: Five architectural pillars
    text: The principles that keep the platform modular, starting with storage and compute that scale separately.
  - title: The analytical layer on Apache Iceberg
    text: Why open table metadata replaced the bundled data warehouse, and what that buys a GPU cluster.
  - title: Query engines and the feature store
    text: When to federate queries with Trino, and how Feast moves features from research into production.
  - title: Governance, lineage and the daily workflow
    text: The layer that keeps the platform compliant under GDPR, HIPAA and PIPA, and how notebooks, orchestration and reporting fit on top.
document:
  title: The On-Premises Enterprise AI Data Layer
  href: /reports/data_arch_report.pdf
  format: PDF
  cta: Download the deep dive (PDF)
  download: true
  alternates:
    - label: Markdown
      href: /reports/data_arch_report.md
    - label: Word
      href: /reports/data_arch_report.docx
---
Most enterprise AI work started in the cloud, because the cloud made experiments cheap. Production is a different bill. Egress fees and consumption pricing make the cost of a busy data layer hard to forecast, and regulated data often can't leave the building in the first place.

This deep dive argues that the data layer under an enterprise AI platform belongs on-premises, built from open-source parts, and lays out the stack that does it. Each layer is named with the tool that fills it: Apache Iceberg for analytical tables, Trino for queries across sources, Feast for features, and a governance layer that tracks lineage from the source system to the model.

It's written for the people who have to choose that stack: platform engineers, data architects, and the leaders who sign off on the hardware.
