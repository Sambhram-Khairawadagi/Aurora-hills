# Karnataka buyer test and tracking follow-through — December 11–12, 2026

## Saved in Google Ads on December 11

User authorized recommended improvements, a controlled Karnataka expansion within the existing budget, and tracking repairs. This implementation supersedes the pending-expansion status in the earlier December 7–11 audit; that audit remains a historical snapshot.

| Campaign | ID | Average daily budget | Last verified status |
|---|---|---:|---|
| Search - The Aurora Hills - Hubli Dharwad Plots | 24347822598 | INR 1,200 | Enabled |
| Search - Aurora Hills - Karnataka Buyer Test | 24611241541 | INR 300 | Enabled, Eligible |
| Combined | | INR 1,500 | No combined budget increase |

Reduced the original campaign budget before activating the regional test. Renamed and configured the previously paused copied campaign. Original local targets remain Hubballi, Dharwad and Hubli-Dharwad. Removed inherited local targets from the regional test and saved Bengaluru, Belagavi, Gadag-Betageri, Haveri, Bagalkot and Vijayapura city targets. This is a selected-city test, not statewide coverage. Presence targeting was already selected and preserved. Maximize conversions retained.

Regional campaign final URL suffix saved as `utm_source=google&utm_medium=cpc&utm_campaign=aurora_hills_karnataka_test&utm_term={keyword}&utm_content={creative}` to distinguish enquiries. Its responsive search ad was enabled, strength Good; before campaign activation its eligibility message was campaign paused. After activation the campaign header showed Enabled/Eligible. Ad-group and ad eligibility still need a fresh post-activation check because the browser connection was lost. No new delivery or regional leads verified yet.

Regional keyword table showed 36 enabled phrase keywords, including existing premium/villa/township Dharwad terms. No keyword mutations made in this follow-through. The negative-keyword view retained a `3 lakhs` filter, so the four visible inherited negatives are not a complete negative-list audit. No new blanket competitor or Hubli exclusions. AI Max, global broad-match setting, automatically created assets, text customization and final URL expansion remained off.

Budgets are average daily budgets, not guaranteed daily spending ceilings. Google can spend above the average on a given day; changing budgets during the day also affects limits. No payment initiated.

## Conversion investigation

`Aurora Hills - Website Lead` was Active, with three conversions in the reviewed period; primary Submit lead forms, Count One, 90-day click window, data-driven attribution, INR 1 placeholder value. Conversion action identifier shown was 7844314057; do not confuse this with the website tag's conversion label. Account customer-data terms were already Accepted; enhanced conversions enabled and marked Recording Enhanced Conversions, managed through Google Tag. These observations supersede older pending-terms notes; no terms accepted by the assistant.

Google tag AW-16689411973 was linked to Analytics G-80R8V0P3RH. Tag-detail editing showed Read-only mode. Enhanced conversions for leads was not configured. The account's enhanced-conversion warning has NOT been verified cleared. A separate Suraksha misconfiguration belongs to another project and was not changed. The four audited enquiries lacked measurement consent; no customer information uploaded for matching.

## Website corrections on December 12

Found two Google tag loaders and initializers: a script in the root layout plus the GoogleTag component. Consolidated to one root-layout bootstrap and one loader, using the same configured Google tag ID as conversion events. The queue is initialized before the asynchronous library loads. Removed the redundant component. Fixed the fallback command queue to use Google's Arguments-object format instead of arrays.

Kept the successful-enquiry-only conversion trigger, transaction IDs, optional consent gating for customer matching, and separation of phone/WhatsApp clicks from completed enquiry conversions. These changes correct verified implementation defects; they do not prove the cause of every Ads diagnostic warning or guarantee more conversions. No fabricated lead or customer message sent.

Validation: 46 isolated lead delivery, validation, attribution and conversion checks passed, including queued conversions, transaction IDs, consent absent/declined and duplicate-loader regression checks. Production build passed, including lint and TypeScript checks (22 pages generated).

## Outstanding verification and operating plan

- December 12 browser inventory had no connected Chrome/Google Ads session. Reopen/reconnect signed-in Google Ads to confirm ad-group/ad delivery, final URL suffix and conversion diagnostics. Tag settings may also require an account with Google tag edit access.
- Inspect real consented conversion requests and confirm the conversion ID/label against the account snippet before declaring enhanced tracking repaired. Do not bypass an enquiry's declined permission to clear a warning.
- Review regional spend, enquiries and sales qualification separately after sufficient traffic; compare cost per sales-qualified enquiry and attended visit, not clicks alone. No performance result for the new test yet.
- Offline qualified-enquiry, attended-visit and booking feedback remains unfinished; do not imply that Maximize conversions is already optimizing for verified bookings.
- Preserve INR 42 lakh starting price, Dharwad property location and confirmed 30x40, 30x50, 40x60 sizes. Do not invent size-specific prices, completed amenities or returns. No income/profession exclusion or inferred wealth labels added.
- Latest audited billing remains December 11: INR 3,511.48 available. This is not a refreshed December 12 balance. Owner must fund the account if required; no top-up made here.

Sources: [Google tag enhanced conversions setup](https://support.google.com/google-ads/answer/13258081?hl=en), [daily spending limits](https://support.google.com/google-ads/answer/10486637?hl=en). Prior results: [December 7–11 audit](google-ads-audit-2026-12-07-11.md).

## December 12 final verification after browser reconnection

User reopened Chrome and the signed-in Ads session became available. This supersedes the temporary browser blocker above. Regional overview: Eligible (Learning), INR 300/day, ad group active, ad Enabled/Eligible; first impressions December 11. The December 7–11 range showed 12 impressions, 3 clicks, 0 conversions and approximately INR 397 cost (visible keyword costs INR 303.54 + INR 93.81 = INR 397.35). These are the regional test results, separate from the earlier original-campaign audit. All six target cities were visible. Original campaign budget reconfirmed INR 1,200/day, Maximize conversions, Eligible (Limited), existing three local targets.

Aurora Hills - Website Lead reconfirmed Active. Opened its manual event snippet: `AW-16689411973/I9fRCMn3upwdEIXvkJY-` exactly matches the website conversion destination. Customer data terms Accepted and Recording Enhanced Conversions reconfirmed. Original campaign diagnostic still shows enhanced-conversion coverage/setup warning, last updated December 8 at 3:44 PM; do not claim it cleared. No extra setting change needed merely to match the snippet. Read-only tag-detail access from the earlier check remains an unresolved limitation if further tag configuration is needed.

Code and audit records pushed to GitHub main in c3813f5. Production homepage returned HTTP 200 after deployment, with one Google tag script loader, the new window.gtag bootstrap, and no old google-tag-init component marker. Build and 46 checks passed. This verifies deployment of the correction, not a live consented conversion round-trip. No test submission sent. Subsequent genuine consented conversions and refreshed Google diagnostics are still required to assess enhanced measurement coverage.
