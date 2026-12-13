# Neotex closing reconciliation correction (2026-12-14)

## Scope and evidence

QA-02: POSNext derives its original tender split from grand total less original net paid amount. This cannot represent current receivables after payments, credit allocations or write-offs. Preserve the existing collected/outstanding fields used for the original split and posted records. The open closing preview projects current positive Sales Invoice outstanding separately (company currency; returns excluded; unknown currency shown unavailable). It is not a posting amount or an inferred subsequent cash receipt. New preview fields are not persisted. Invoice details use the current balance rather than the original split.

QA-03: payment-mode shortages and overages may offset. Keep signed net variance and show gross shortages, gross overages, absolute variance and an exception indicator. A green balanced state requires explicit, valid counts for all methods and zero individual differences at configured currency precision. Fresh previews start with blank counts, including zero-expected methods; this is an explicit-count usability change, not a new server-side close policy. Blind mode does not reveal reconciliation before submission.

The current outstanding projection checks native opening-shift read permission, actual shift identity, open/submitted state, company, and own-shift or native manager write authority. The existing ERPNext Sales Invoice and POSNext payment reconciliation are reused; no accounting entry, stock, expense or deposit logic is replaced. Existing posted closing documents are not rewritten.

## Deployment boundary

Neotex recovery runs POSNext 1858667d10e2374210348fa7fb25b54f0cbbe7c1, RetailEdge cc55f48d3fcf4679832881c67d2b7b056449f027, and POSNext Extension 34b3a762089371b0077167d5f7216a7e45069275. Fork develop at 289c18170eec426b5f6a82b536732a4730e6194c has identical closing controller/dialog/test blobs but 204 differing file paths compared with the installed upstream tree. Do not install fork develop wholesale. Port the reviewed bounded changes onto an exact installed-baseline recovery candidate and verify the extension/RetailEdge hook combination, production build and cashier/manager personas. No production deployment or merge authorized.

CI targets the RetailEdge-supported Frappe v16.52.0 / ERPNext v16.51.1 baseline, not a claim that these are the exact recovery framework SHAs. Existing upstream v15 CI is supplementary and does not run the new closing regression by default. Frontend dependencies are not lockfile-pinned in this fork; verify the candidate build against the actual recovery environment. Manual cases: 173000 invoiced, 163000 original tender, 10000 original untendered, 5000 current due; plus 500 cash overage/minus 500 bank shortage gives net 0 and absolute variance 1000. Confirm actual expected amounts unchanged; blind/nonblind modes, explicit zero, stale/unknown amounts, returns, permission denial and light/dark appearance.
