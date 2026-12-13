# ProcessEdge POSNext Engineering Instructions

## Mandatory canonical skill

Before performing any engineering operation, load and
follow the current canonical ProcessEdge engineering skill:

https://github.com/olayemigod/processedge-qa/blob/main/skills/processedge-frappe-product-engineering/SKILL.md

## Repository governance

- Prefer supported extension hooks over core modifications.
- Keep fork-specific changes minimal and upgrade-safe.
- Preserve ERPNext accounting, stock and payment integrity.
- Maintain compatibility with RetailEdge and POSNext Extension.
- Require regression tests and applicable CI gates.
- Preserve historical transactions and shift records.
- Require explicit approval before production deployment.
