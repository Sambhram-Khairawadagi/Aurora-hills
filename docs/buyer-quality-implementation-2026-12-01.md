# Buyer-quality implementation — December 1, 2026

Owner authorized recommendations 1–7. Current starting price is INR 42 lakh; owner confirmed sizes 30x40, 30x50 and 40x60. Zero confirmed Aurora bookings remains the current outcome. This change does not promise bookings or a ranking position.

## Implementation status

1. Buyer qualification: implemented required budget, Dharwad suitability and purchase timing in shared enquiry/visit fields; honest undecided options remain available. Hero uses two steps. Below-budget and Hubli-only enquiries are accepted with a sales follow-up prompt, not rejected or automatically qualified. Versioned server validation protects the new flow while allowing old open forms and brochure requests.
2. Buyer information: added a visible section with confirmed plot dimensions/areas, project starting price, written quotation guidance and links to real project photos, site videos, layout and location. Individual plot prices, itemised inclusions/exclusions, live inventory and completed/planned amenity status still require owner/sales confirmation. This is not a completed inventory/price pack.
3. Calls to action: hero/navigation emphasize available plots/prices and guided visits. Replaced the top festive ticker with price/location; festive offers remain lower on the page. Visit success now says request received and requires sales confirmation. New visit records have Requested status, not Scheduled.
4. Outcome measurement: emails/webhooks and stored notes carry purchase timing, budget/location, pending sales verification and recommended follow-up. Existing website conversion signal remains unchanged. Offline action creation was attempted in Google Ads but is blocked by the customer-data compliance declaration; owner confirmation requested and still pending. No offline actions created, no contact uploads, no bidding goal replacement, no enhanced-conversions-for-leads toggle enabled. Google setup permits deferring the data source but still requires the declaration.
5. Google Ads exclusion: added and verified exact negative [na plots for 3 lakhs in dharwad price] in Aurora ad group 201171088076, campaign 24347822598, account 838-030-4291. Original [na plots for 3 lakhs in dharwad] and the phrase ending phase 2 already existed. No blanket Hubli, price, competitor or regional exclusion added. Current price/premium ad copy was already updated previously.
6. Sales follow-up: created and saved Sales Follow-up Dec 2026 in the existing private workbook, gid 1300926905, A1:Q16. Fifteen priority contacts from the reviewed November feedback; original tabs untouched. Filter, wrapped text, bold header, frozen first row/two columns and 180px widths applied. Records separate suggested action dates, proposed visits, confirmed visits, attendance and verified bookings. Owners remain Unassigned. Suggested action dates are internal recommendations, not customer agreements. Historic source labels remain explicitly unverified where email evidence is missing. No customer messages sent.
7. Spend control: no bidding/budget/geography change. Last verified strategy Maximize conversions at INR 1,500/day. Last audit showed exhausted balance and no delivery November 28–30; funding must be restored by the account owner before expecting traffic. No top-up initiated. Assess qualified contacts and attended visits before scaling.

## Sales operating routine

- Assign an owner to each active record; verify against the original contact identity because source rows can move.
- Review the queue at opening and before closing each working day. For new enquiries, attempt contact promptly within staffed hours and record the actual attempt timestamp.
- Ask for genuine plot requirement, budget compatible with an actual written quotation, willingness to consider Dharwad and purchase timing. Record uncertainty instead of assigning a positive result from form choices alone.
- For no answer, try a different suitable time and agree a callback when reached. Stop if the person asks not to be contacted. No-answer alone is not an invalid lead.
- Before a visit, confirm date/time, decision-makers attending, map location and any pickup arrangement. After a missed visit, agree a fresh date; do not mark attended.
- After a completed visit, record date, plot shortlisted, objection and dated next action. Ask sales to verify loan/payment questions rather than promising eligibility or returns.
- A booking needs the correct project, plot reference, booking date and payment evidence. Owner reports zero confirmed Aurora bookings; the conflicting sheet note must be reconciled.

## Review and measurement

Keep distinct contacts separate from submissions. Use original acquisition timestamps, not edited sheet dates. Keep Google-tagged and source-unverified submissions separate. Do not add this queue to lead totals: these are existing contacts. Existing verified register remains 107 submissions including two tests / 105 non-test / 77 contacts; no new inbox audit performed during implementation.

Compare the new-form acquisition cohort with the previous cohort only after similar follow-up time. Track contacted, sales-qualified, confirmed visits, attended visits and verified bookings separately. Cost per qualified buyer = the matching cohort's ad spend / distinct sales-qualified buyers; cost per attendee uses distinct verified attendees. If the denominator is zero, report no outcome and an undefined cost, not INR 0. A lower raw enquiry count can accompany better qualification; neither guarantees bookings.

Planned secondary actions after declaration approval: Aurora Hills - Qualified Lead; Aurora Hills - Attended Visit; Aurora Hills - Verified Booking. Use one conversion per lead/action and reviewed attribution/timezone/duplicate controls. Keep them out of the campaign's custom bidding goal until imports are validated and sufficient outcome evidence exists. See [Google's offline setup guidance](https://support.google.com/google-ads/answer/16563287?hl=en) and [offline conversion FAQs](https://support.google.com/google-ads/answer/10029210?hl=en).

## Validation and release

- Production build passed with all 22 routes after removing obsolete festive-navigation styling references.
- 44 isolated delivery, validation, attribution and conversion checks passed, including required qualification and Requested visit status.
- Local browser checked two-step navigation, preservation of answers, mismatch guidance and a 390px mobile viewport without horizontal overflow.
- No synthetic production enquiry submitted; actual sales response/booking lift remains unmeasured.
- Website release commit `2648fdc` pushed to origin/main. Vercel reported successful deployment (FTpujDayebj1wgPkiz2VxTK8inF8). Reloaded the production website and verified the required three qualification selections, two-step enquiry, Get Plot Prices navigation and buyer information section with all three sizes. No live form submission sent.
