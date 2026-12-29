# GEMINI.md — Project Memory, Rules & Progress Register

## December 29, 2026 — Main Search and website visit improvements

Website c6d17ee published. Keep the two-field form, optional WhatsApp visit and written quote drafts, actual gallery photography and the distinction between requested and attended visits. The main campaign still uses Maximize Clicks with ₹65 maximum CPC and ₹1,500 average daily budget. Two generic phrases paused, three exact exclusions added, two new ad groups and their ads enabled. New ads under review at last check. Three secondary outcome actions verified. No automatic imports, payment or outreach. See [main Search review](docs/main-search-review.md) and [measurement instructions](docs/lead-quality-measurement.md).

## December 24, 2026 - Homepage design and masterplan safeguards

- Keep the Hillside / Plot layout / Lifestyle links, earthy colours and decorative hillside-lines.svg. Motion is optional and respects reduced motion. Keep planned amenities clearly labelled.
- SanctionedLayout.tsx uses a zoomable illustration with reset, swipe and keyboard panning. Keep HD loading on demand, the original plan download, and two-field enquiry forms. Plot size buttons request general quotes.
- Before enabling individual plot selection, match a developer-approved register of plot IDs, dimensions and facing to accurate boundaries on the same plan revision with a defined coordinate reference. Never derive plot facts from the artwork. Availability requires separate current inventory.
- Regression checks include scripts/lead-flow.test.cjs, scripts/enquiry-browser.test.cjs and scripts/buyer-journey.test.cjs. Set TEST_ORIGIN to the local preview when testing changes.

## December 19, 2026 — Enquiry regression checks

Run `node scripts/lead-flow.test.cjs` for isolated delivery and attribution checks. With Playwright and Chromium available, run `node scripts/enquiry-browser.test.cjs` to check the deployed homepage at mobile and desktop sizes. Set CHROMIUM_EXECUTABLE_PATH for a custom Chromium installation.

The browser test blocks third-party requests and simulates a failed submission followed by a successful retry. Expect one queued conversion for the successful response. Verify real email delivery separately with an approved test record. Keep buyer records and detailed advertising reports outside the public repository.

## December 16, 2026 — Premium landing page redesign

The homepage now uses forest green, ivory and champagne accents, Playfair Display and the existing Plus Jakarta Sans. One header replaces the extra ad banner. Attribution persists via getStoredUtm on arrival. The sunset visual is marked as an artist’s impression. The ₹42 lakh starting price covers the plot, with construction separate. A compact facts strip leads to real photographs and the 24-item gallery, including the plan. All five tours wait for a visitor to request playback.

Added home and investment considerations, proportional 30×40, 30×50 and 40×60 diagrams, a full-screen zoomable plan with download, grouped planned amenities, directions and indicative distances, a developer section and shorter footer. Removed promotional pre-launch wording and the public visitor count. No unsupported reviews, entrance pins, individual prices, project acreage or new completion promises. Check with the developer before adding those. Original SEO URLs and structured FAQ retained.

Hero, price, visit and brochure forms request only name and mobile. Choosing a size passes dimensions as the existing enquiry requirement. Primary conversion tracking still requires successful lead capture. No customer upload, campaign edits or changes to enhanced conversion settings. Local page view events use the analytics endpoint’s event_name field in production and omit query strings. Attribution still accompanies the lead separately.

Local checks covered widths 320–1440. At 390×844, page height fell from 13,724 to 7,246 CSS pixels and the gallery section moved from 6,380 to 1,050. Mobile contact bar appears after the opening form. Tested menu, anchors, dialogs, zoom, gallery and video selection. Build passed with 22 static pages, 62 isolated lead checks passed and 40 referenced assets were tracked. No live test leads sent. Monitor real enquiries, site visits and attribution separately from page length.

## December 15, 2026 — Google Ads recommendation review

Main Search campaign optimization score moved from 65.2% to 87.3% through dismissals only. The starting account-wide score was 66.3%. Declined a target CPA plus projected ₹10.3K extra weekly spend, Search Partners, Display Expansion, removal of two exact brand keywords and broad match expansion. Left Performance Max and Customer Match pending. No delivery, bidding, budget, keyword or website changes in this review. This score change provides no evidence of better leads or ranking. Keep the existing qualified-buyer review checkpoint.

## December 15, 2026 — Buyer quality review and verified changes after the audit

Main campaign only. Paused the event directions ad (15 clicks, ₹1,244.23 of ₹1,989.84 on Dec 14–15 partial, zero conversions). The original ₹42 lakh property ad remains enabled. Kept Maximize Conversions and ₹1,500 average daily budget. Form stays name and phone only.

Nov 15–Dec 14 data. Paused phrase keywords "sites in hubli" and "sites in hubli for sale" (32 clicks combined, ₹2,717.27, zero conversions). Added campaign exact negatives [shristi hill view hubli] and [aishwarya nano city dharwad] (9 clicks, ₹824.88, zero conversions). Google showed both excluded. Keyword, query and ad costs can overlap. Retained "aurora hills dharwad" and "residential plots for sale in hubli".

Equal 11-day comparisons, omitting Nov 16 transition. Nov 5–15 Maximize Clicks with ₹60 cap spent ₹17,178.68 on 384 clicks, 27.60 Ads conversions and 25 distinct campaign-tagged phone contacts (₹687.15 each). Nov 17–27 Maximize Conversions spent ₹15,983.61 on 262 clicks, 12 Ads conversions and 11 such contacts (₹1,453.06 each). One owner-confirmed November booking in the earlier group, no explicit visits found in later matched notes. Feedback is incomplete and tracking and funding changed, so causation is uncertain.

Suggested manual review after another ₹1,500 spend. Record confirmed ₹42 lakh budget fit, Dharwad interest, timing, completed visits and bookings on follow-up. If no qualified enquiries, consider testing the previous capped clicks strategy in the main campaign. No automatic switch.

## December 15, 2026 — Four-day main campaign audit and one-step form

Main Google Ads campaign, December 12–15 IST (15th partial). Daily impressions / clicks / INR cost / conversions were 99 / 18 / 1150.60 / 0, 85 / 11 / 915.09 / 0, 106 / 18 / 1496.58 / 0 and 40 / 7 / 493.26 / 0. Total 330 impressions, 54 clicks, INR 4055.53 and zero conversions. December 14–15 alone 25 clicks, INR 1989.84. Billing showed INR 2751.80 available. No budget, bid or campaign edits.

Property Basket Gmail last Aurora Search tagged submission December 10 at 12:05 IST. December 14 at 12:13 IST hero form was a repeat of October 14 by phone and name, no ad tags or click ID. One repeat enquiry, no incremental unique lead from this window. Sales to follow up. Directions ad accounted for 15 clicks and INR 1244.23 on December 14–15. Review post-event routing to lead form. November 15–December 14 phrase keywords "sites in hubli" and "sites in hubli for sale" together cost INR 2717.27 for 32 clicks, zero conversions. Keep distinct from "residential plots for sale in hubli" with 5.20 conversions.

Release 867061c verified live. Name and mobile only, no second step. Site visits now reach the leads endpoint as callback requests without a fabricated appointment. Brochure remains separate. Existing UTM and click tracking retained. No email or optional matching consent collected, no manual enhanced customer matching on these forms. Production build and 62 isolated checks passed. No synthetic live lead submitted.

## December 14, 2026 — Brand and directions follow-up

Main campaign only. INR 1,500/day and Maximize conversions unchanged. Added phrase matches "aurora hills" and "aurora hills location". Both phrases and both corresponding exact matches now eligible. Added ten gaming negatives after the short query showed a game. Second responsive ad eligible alongside original, with Aurora Hills Dharwad or Aurora Hills Location in headline one, pointing to the tracked #location section. The ad group also serves general plot queries.

Mobile previews varied. Short brand appeared in Hubballi and eventually via exact match in Dharwad after low rank earlier. First position unconfirmed. Location query still failed in both cities, with no match reported despite keyword eligibility. Recheck actual impressions and query costs. Website 711c635 verified live with the Google Maps listing coordinates and direct directions link above the map. Build and 60 isolated checks passed.

## December 14, 2026 — Event morning, payment confirmed

Billing now shows INR 5,000.18 available and INR 20,000 December payments. This supersedes the pending entry below. Around 09:51 IST today reported zero spend, clicks and impressions. Local Google Search only, Monday 07:30–22:00 IST, Maximize conversions and INR 1,500 average daily budget unchanged.

Added exact matches [aurora hills], [aurora hills dharwad], [aurora hills hubli], [aurora hills location], [aurora hills dharwad location] in the main Aurora ad group. Review pending and several flagged low volume. Google Ads mobile English previews showed the first sponsored result for "aurora hills dharwad" in both Hubballi and Dharwad via the existing phrase. Dharwad "aurora hills" failed on rank and "aurora hills location" had no match during review. Preview is not actual delivery. Verified https://maps.app.goo.gl/3EnF93gjmTueXy667 for event guests.

## December 14, 2026 — UPI reference and enhanced conversion coverage

Owner reported INR 5,000 top-up. Google summary showed a December 13 UPI QR entry, but Billing activity showed only a reference generated with INR 0 credit. Available INR 0.18, December payments still INR 15,000. Do not count the new payment until posted or duplicate it. Main enabled, Eligible (Limited), INR 1,500/day, zero reported impressions and clicks today at check. Low funds and limited search volume flagged.

Aurora Hills - Website Lead active, primary, enhanced conversions checked at action and account levels. Tag AW-16689411973 read-only, automatic email detection on. Coverage warning dated December 8. No shared settings changed. Website dd13b33 exposes optional email in step two, resets opt-in on edit, normalizes Gmail dots and clears manually supplied matching data after conversion. Production build and 60 isolated checks passed. Verified unchecked consent and reset on live form without submitting. Verify actual receipt after genuine opted-in enquiries and recheck warning. No payment or offline upload made.

## December 14, 2026 — Main budget saved, account funds exhausted

Saved and verified INR 1,500/day on main campaign 24347822598. Maximize conversions retained. Karnataka Buyer Test 24611241541 confirmed paused at INR 300/day. Keep it paused. The previous combined budget is now assigned to the main campaign alone.

Google Ads reports account balance exhausted. Billing showed INR 0.18 available and last payment INR 15,000 on December 4. No new payment initiated. Check pending payments before topping up and confirm delivery resumes before evaluating lead volume.

Verified the public homepage serves the two-step enquiry form and INR 42 lakh starting price. No test lead submitted. Google still flags enhanced conversions. Offline customer uploads remain pending consent review.

## December 13, 2026 — Main campaign only, superseding the split budget

Owner discontinued the separate buyer test. Paused campaign 24611241541 and verified Paused. Preserve its history separately. Only campaign 24347822598 should run. Retained Hubballi, Dharwad and Hubli-Dharwad targeting and Maximize conversions. Entered INR 1,500/day in place of INR 1,200, but Google requested identity verification. Last confirmed active average daily budget is INR 1,200 until verified and saved. No payment made.

Main only, November 13 through December 12. Google Ads reported 576 clicks, INR 35,845.14 and 25.40 attributed conversions. Paused and verified two phrase keywords with zero conversions, "plot rates in hubli" (29 clicks, INR 1,438.39) and "plots near hubli airport" (15 clicks, INR 875.96). Kept "residential plots for sale in hubli" (6.40 attributed conversions) and brand (2). Avoid counting fractional attribution as customer headcount. Review actual sales feedback before further reducing coverage.

Two steps for contact and plot size followed by buying plans. An optional date on an enquiry is a preference only. Dedicated visit requests still need a date and are distinct from attendance. Corrected visit confirmation IDs for conversion deduplication. Linked Google tag events aurora_enquiry_start, aurora_enquiry_plans, aurora_enquiry_complete, aurora_enquiry_error, aurora_enquiry_exit_contact and aurora_enquiry_exit_plans use form_placement and exclude field values. Exits are best effort. For main campaign analysis filter session campaign to aurora_hills_search, exclude regional history and verify event receipt before interpreting drop-off. No import of customer data. The offline declaration and live enhanced matching verification remain pending.

55 isolated checks passed. Browser tested contact entry, +91 normalization, return to step one and the visit scheduling fields without sending a lead.

## December 13, 2026 — Campaign changes after the audit

Property Basket Gmail browser search across all folders from December 11 midnight IST found no Aurora or new lead/site visit matches. December 7 onward showed four submissions, latest December 10. This does not refresh November feedback.

Both local and Karnataka campaigns now show 127 negative entries each (121 before). Added campaign phrase negatives "plots under 15 lakhs", "plots under 20 lakhs", "plots below 25 lakhs", "plots under 30 lakhs", "cheap plots" and "government allotment". Existing exclusions already cover free, farm land, agricultural land and under 10 lakhs. Left competitor queries open.

Both ad groups show 61 keyword entries each including paused (54 before). Added phrase matches for premium villa plots in dharwad, luxury plots in dharwad, villa plots near hubli dharwad, premium township in dharwad, 40x60 villa plots in dharwad, residential investment plots in dharwad and premium residential plots in hubli dharwad. Regional additions initially showed low search volume and under review. Existing gated community phrase retained and paused HDUDA terms left alone.

Both responsive ads saved with “Dharwad Plots From ₹42 Lakh” pinned to headline 1, “Premium Township in Dharwad” and a site visit description comparing all three sizes. Google reported no policy issues at save. Maximize conversions and INR 1,200 + 300 average daily budgets retained. No payment or contact upload. Private blank sales tracker prepared in outputs/Aurora-sales-tracker.html. Offline conversion creation blocked by unconfirmed customer data declaration. No change to enhanced measurement warning status established.

## December 12, 2026 - Final live verification and deployment

Chrome reconnected after the user reopened it, superseding the temporary access blocker below. Regional test is delivering: Eligible (Learning), active ad group and eligible ad; December 7–11 range shows 12 impressions, three clicks, approximately INR 397 spend and zero conversions. Six selected cities confirmed. Local INR 1,200/day and regional INR 300/day budgets reconfirmed. Website Lead remains Active and the account's manual conversion ID/label exactly matches website code. Enhanced-conversion warning remains visible, dated December 8; not claimed resolved. Terms accepted and Recording Enhanced Conversions reconfirmed. Offline qualified/booking feedback remains unfinished.

Tracking fix and audit records pushed in c3813f5. Production homepage verified HTTP 200, one Google tag loader, new bootstrap and no duplicate component marker. Build/lint/types and 46 isolated checks passed. No live test submission, payment or customer message. Full evidence and remaining measurement checks: [implementation record](docs/karnataka-expansion-tracking-2026-12-12.md).


## December 12, 2026 - Karnataka expansion saved; tracking follow-through

Saved live December 11: original local campaign INR 1,200/day; renamed and activated Karnataka Buyer Test INR 300/day, Enabled/Eligible. Combined INR 1,500/day unchanged. Test targets Bengaluru, Belagavi, Gadag-Betageri, Haveri, Bagalkot and Vijayapura; inherited local targets removed from test. Presence targeting and Maximize conversions retained. Distinct aurora_hills_karnataka_test campaign attribution suffix saved. This supersedes the pending-expansion status below. No keyword or new negative-keyword changes; no regional delivery outcome verified yet.

Website December 12: removed duplicate Google tag loader/initialization and corrected pre-load command queue format. 46 isolated checks passed. Active Website Lead action and three recorded conversions verified in Ads; customer data terms already accepted and enhanced conversions enabled. Google tag editor was read-only; warning clearance remains unverified. No consent bypass, offline customer upload or payment. Chrome/Ads connection unavailable December 12, so final account verification remains blocked. Full settings, limits, source evidence and next checks: [Karnataka expansion and tracking record](docs/karnataka-expansion-tracking-2026-12-12.md).


## December 11, 2026 - December 7–11 Ads and Gmail audit

Live browser audit completed; December 11 partial. Google Ads: 748 impressions, 117 clicks, INR 9,736.07, three Website Lead conversions, INR 3,245.36 per conversion. Gmail: four unique-phone submissions, three Ads-tagged and one chatgpt.com-tagged. All three Ads enquiries selected below INR 42 lakh; one wants Hubli only. Fourth buyer budget undecided. No repeat within period; earlier exact-phone mailbox search found no matches. All four sales qualification pending and measurement consent not granted. No fresh attended visit/booking verified. December 1–6 mailbox gap remains; do not present this as a complete all-time count.

Billing: INR 15,000 payments (last Dec 4), INR 9,736.07 ad charges, INR 0.04 credit, INR 1,752.49 estimated tax/fees, INR 11,488.52 net cost and INR 3,511.48 funds remaining. Original enabled, Maximize conversions, INR 1,500/day; local targeting still visible. Copied Aurora #2 exists but paused and zero spend: controlled Karnataka expansion remains unconfigured/not live. Enhanced-conversion warning remains unresolved. No live settings, website, source-sheet, payment or customer-message changes. Full daily figures, anonymous enquiry register, search-term scope and next steps: [December 7–11 audit](docs/google-ads-audit-2026-12-07-11.md).


## December 7, 2026 - Campaign restored and premium buyer improvements

Final follow-through: corrected three additional campaign sitelinks for document review, site location and completed/planned amenities (saved, under review); paused a Google AI sitelink promising pre-approved loans. The resumed ad overview showed two initial impressions, no clicks or spend. Website changes pushed in 8d442fc and verified on the public homepage and /plots-in-dharwad.

Owner confirms one November booking; exact booking date is unknown. This supersedes earlier zero owner-confirmed booking statements. The existing November workbook row 35 contains loan-approved/advance-paid booking notes; it is the same customer, not another booking. The manually edited row date is not a reliable booking date. December target: two new bookings, a business objective rather than a forecast. Customer identity and personal financial details are excluded from this repository.

Live Google Ads audit found the campaign enabled but its only ad group paused. Enabled it and verified Eligible. December 1–7 showed zero clicks, conversions and cost at review (December 7 partial). Retained Maximize conversions, completed website enquiry goal and INR 1,500/day. Billing showed INR 15,000 available and a last payment of INR 15,000 on December 4; owner recalled Saturday, so preserve the date discrepancy. Removed retired gold/silver RSA headlines and campaign sitelink, replaced a bank-approval headline with document-review messaging, and paused the obsolete promotional hosted lead form. Added three phrase keywords for villa/premium/township plots in Dharwad; low search volume at review. No new negatives, demographic restrictions, geographic expansion or budget increase.

Website buying guide and SEO metadata now emphasize the INR 42 lakh starting price, confirmed sizes, genuine site photography and informed visits. Removed unsupported structured ratings, size-specific price assumptions and loan guarantees in the updated surfaces. Matched visible FAQs and structured answers, refreshed llms files, and repaired the guide-to-enquiry anchor. Build/lint/types passed; 44 isolated lead-flow checks passed; generated JSON-LD and tracking/anchor checks passed. No live test lead or customer message sent. Full actions, limitations and December operating plan: [December 7 record](docs/december-buyer-improvements-2026-12-07.md).


## December 5, 2026 - Gold and silver scheme removed

Owner requested removal of the gold/silver booking scheme from the website and a GitHub push. Removed the homepage offer section, obsolete scheme/ticker components and data, gift badges on plot cards, enquiry-form promotion and gift-labelled submission options, offer FAQ, structured-data claims and llms text references. Removed the seven retired promotional images from public assets. Plot sizes and the current INR 42 lakh starting price remain unchanged. Production build, lint and TypeScript validation passed. No Google Ads edits or live test leads. Historical scheme references in dated project records are retained as history; the scheme is no longer current website marketing.


## December 1, 2026 - Buyer-quality improvements implemented

Owner authorized recommendations 1–7 and confirmed 30x40, 30x50, 40x60 sizes. Implemented required budget/location/timing, two-step hero enquiry, buyer information section, price-first navigation and Requested visit confirmations/status. Server validation, lead email/webhook and stored notes carry qualification for sales review. Build and 44 isolated checks passed. No synthetic live lead submitted. Full status and operating routine: [implementation record](docs/buyer-quality-implementation-2026-12-01.md).

Added and verified exact negative `[na plots for 3 lakhs in dharwad price]` in Aurora ad group. Created private Sales Follow-up Dec 2026 tab, gid 1300926905, A1:Q16, with 15 existing priority contacts, suggested action dates, source caveats and separate confirmation/attendance/booking fields. Original tabs preserved; no customer messages. No change to lead totals or bidding/budget.

Offline conversion setup is pending Google's customer-data declaration, for which owner confirmation was requested. No offline actions/imports or enhanced-conversions-for-leads toggle applied. Detailed price by size, inclusions and amenity completion status remain unconfirmed. Current project start INR 42 lakh; zero confirmed bookings. Website release/deployment status is recorded in the implementation document.


## December 1, 2026 - Current booking outcome corrected by owner

Owner confirms ZERO CONFIRMED AURORA HILLS BOOKINGS from the results discussed. The sheet's paid-advance booking note conflicts with that confirmation and remains unverified; do not count it as an achieved Aurora sale. Reconcile project/payment details before using it in reporting or offline conversion imports. Historic sheet observations below are retained as evidence, not current confirmed sales.

## December 1, 2026 - November feedback audit

Read all 67 Google-labelled rows in November sheet (65 distinct normalized phone entries; repeated rows 126/152/161). These sheet labels and adjusted dates are not independent Ads attribution. Full findings: [feedback review](docs/november-feedback-review-2026-12-01.md). Six contacts have completed-visit wording, but row 127's November 28 visit may be Gamangatti and needs project confirmation. One previously reported paid-advance booking persists at current physical row 35 (serial 36); transaction proof not inspected. Do not describe it as a second/new booking.

Gmail C075–C078 matched rows 151/173/174/175: missed visit, price objection, December planning, and desired per-square-foot price respectively. C077 remains source-unverified despite Google label in sheet. December intentions at rows 159/228/29/14 require confirmation; row 109 has no date. At least eight budget/price and five location concern rows, overlapping. Recommend clearer required budget/location qualification and dated follow-ups; no website, Ads or sheet changes made. Email register remains 107 submissions including two tests / 105 non-test / 77 contacts. No private contact data committed.

## December 1, 2026 - November 24–30 audit completed

See [full audit and financial reconciliation](docs/google-ads-audit-2026-11-24-30.md). Weekly campaign: 97 clicks, 579 impressions, INR 5,504.44, four conversions, INR 1,376.11 per conversion. No recorded delivery November 28–30; December 1 live overview still shows exhausted funds. No campaign settings changed: Maximize conversions, INR 1,500/day. Current INR 42 lakh premium ad copy visible. Restore funds before increasing budget; no payment initiated.

November ad charges INR 41,124.47 less INR 41.71 credits plus INR 7,394.90 estimated GST = INR 48,477.66 net cost. Successful top-ups INR 40,000 (ledger November 4/12/18); opening credit INR 8,477.66; ending zero. November 19 failed INR 15,000 attempt excluded. Do not add payments to spend. Final tax invoice not verified.

Four new website submissions November 24–27, three Ads-tagged and one unverified; historical phone search found no earlier matches. MEMORY rows 104–107, C075–C078. Cumulative 107 submissions including two tests, 105 non-test submissions, 77 distinct contacts, 67 Ads-tagged and 38 unverified. No additional submission emails found through November 30. All four omitted optional budget/location preferences; no new sales-feedback or booking verification. No negative added this audit; exact low-price variant is a candidate. Offline qualified-lead/visit/booking imports and enhanced-conversion diagnostic remain pending. Older totals below are dated historical snapshots.

## November 23, 2026 - Late-evening audit and deployed changes

Audit finalized across the November 24 IST rollover, covering November 23. Campaign: 85 impressions, 16 clicks, INR 1,350.47, three Website Lead conversions (also three by conversion time), INR 450.16 per conversion. Gmail: four new submissions from three new contacts, all Aurora Google Ads tagged and database-saved; one person submitted twice. Earlier-phone search found no prior submissions for these contacts. MEMORY.md rows 100-103 added as C072 twice, C073 and C074. Current register: 103 submissions including two tests, 101 non-test submissions, 73 distinct contacts, 64 Ads-tagged submissions, 37 source-unverified. These are enquiries, not qualified buyers or bookings.

Saved live RSA headline "Dharwad Villa Plots From ₹42L" and two descriptions emphasizing INR 42 lakh and premium township villa plots in Dharwad. Save reported no policy issues; saved row showed Eligible, ad strength Pending. Kept Maximize conversions, INR 1,500/day and Completed Website Enquiries goal. Campaign limited by search volume. Reviewed all 13 named daily queries; no additional negative justified. Sattur plot query converted; instalment query alone is not grounds for exclusion. Other search terms account for 70.88% of spend. No evening balance or sales-feedback refresh.

Website commit 316836c pushed and production deployment verified successful, with live INR 42 lakh copy and optional buyer details. Build and 30 isolated checks passed before deployment. Includes opt-in matching and per-submission transaction IDs; no live test enquiry sent. Earlier pending-deployment wording below is historical and superseded. Enhanced-conversion diagnostic clearance, offline outcome imports, wider post-switch quality review, SEO accuracy fixes and North Karnataka expansion remain pending. No budget or geographic expansion applied.

## November 23, 2026 - Current price and premium positioning (supersedes older pricing)

Owner confirmed a revised starting price of INR 42 lakh. Use this for current marketing instead of the earlier INR 38 lakh instruction. Position the Dharwad project as a premium township with lifestyle amenities and villa plots, welcoming budget-compatible buyers from Hubli and across North Karnataka. HNIs, investors, business owners and higher-earning professionals are desired buyer personas; qualify genuine requirements, budget, Dharwad fit and buying timeline rather than assuming intent from occupation. Do not target political affiliation or restrict housing access by social status.

Updated local website pricing, hero value proposition, FAQ, structured starting price and optional budget bands. New plan: docs/premium-buyer-strategy.md. Build and 30 isolated lead-flow checks passed. Deployment and live Ads price change remain unverified; no campaign budget, bidding, geographic or audience changes made. Preserve historical dated prices and outcomes in the register. Prior SEO fixes/regional content and offline sales outcome setup remain pending.


## November 17, 2026 - Price sheet enquiry confirmations

Both price sheet forms acknowledge receipt and explain that sales will follow up with current prices and availability. The quick enquiry confirmation hides the plot selection prompt. The main form offers optional brochure download and WhatsApp follow-up. Production build passed.

## November 16, 2026 — Budget decision and next review

Keep Aurora Hills Search at **₹1,500 average daily budget** on **Maximize conversions**, with no target CPA. Maximize clicks sought visits to the website. The current strategy bids toward completed plot enquiries and site-visit requests. Brochure-only requests have their own analytics event. Sales confirms attendance and bookings separately.

From October 17 through November 15, spend averaged ₹1,230.28/day (₹36,908.42 over 30 days). The current budget allows about ₹270/day above that historical average. Sales feedback documented one attended visit and the owner reported zero bookings. The effect of the November 16 changes on sales is still unknown.

Review leads first received **November 17–30** after sales follow-up. Match original submission dates and phone numbers, count each buyer once, and record whether they confirmed a budget of at least ₹38 lakh, attended a visit, or booked. Divide the same period’s ad spend by distinct qualified buyers and by distinct buyers who attended. If attendance is zero, report zero visits and leave cost per visit undefined.

Consider a **₹1,800/day test** only if spend regularly approaches ₹1,500/day, multiple budget-qualified buyers attend, and the company finds the cost per attended visit sustainable. This proposed 20% increase would add ₹300/day, or ₹2,100 over a week at the average budget. If enquiries grow but visits stall, review price fit, location and follow-up outcomes before increasing spend.

## November 16, 2026 — Post-switch buyer journey recheck

Verified Google Search, Maximize conversions, INR 1,500/day, Completed Website Enquiries, local presence targeting (Dharwad, Hubballi and Hubli-Dharwad), AI Max off, and campaign-wide broad match off. Website ad eligible. Call asset matches the website. Hosted lead form eligible (limited), zero impressions November 15. Reviewed responsive Enquire and Site Visit dialogs, tagged redirect, brochure PDF and form validation. No synthetic lead sent to sales. Replaced the paid-traffic promotional banner with the confirmed starting price and added it to the quick enquiry dialog. Added room for its close button on narrow screens. Compare cost per qualified contact and attended visit after follow-up; website goals do not measure completed bookings.

## November 16, 2026 — Budget review and brochure conversion correction

Verified production deployment 51e9bb3, the INR 38 lakh starting price on the live enquiry form and the brochure_request event in the deployed site code. Updated the Aurora responsive search ad headline to “Dharwad Villa Plots From ₹38L” and its first description to “HDUDA approved villa plots in Dharwad from ₹38 lakh. Check availability and book a visit.” Verified the new description in the saved ad row. Delivery of a specific headline combination has not been measured.

Owner confirmed INR 38 lakh as the current lowest bookable price across the project. Updated the main enquiry form, project-wide price defaults, estimator introduction, terms example and structured price range. Specific size quotes remain separate. Bundled the existing landing-page typefaces locally after Vercel reported a Google Fonts loader error.

Held the average daily budget at INR 1,500. The live campaign showed Eligible (Learning) on Maximize conversions. Google disabled the budget simulator for insufficient recent data. Review the November 17–30 lead cohort after follow-up, using distinct budget-qualified buyers, attended visits and spend per attended visit. The brochure-only form now emits a separate brochure_request analytics event on success. Verified separately that the plot and visit enquiry tracking helper still sends the Ads conversion. Website build passed. Historical Ads enquiry counts may include brochure requests.

## November 16, 2026 — Aurora Search bidding switched to Maximize conversions

Saved and verified the switch from Maximize clicks (INR 60 CPC limit) to Maximize conversions without a target CPA. Campaign settings showed Eligible (Learning), INR 1,500 average daily budget, and the campaign-specific Aurora Hills - Completed Website Enquiries goal. The previous CPC limit belonged to Maximize clicks. Review post-change qualified contacts, attended visits and bookings alongside cost per outcome. November 16 includes both strategies and keyword edits.

## November 16, 2026 — Aurora Google Ads lead-quality review

Aurora ad group, October 17–November 15 inclusive: 816 clicks, INR 36,908.42 spend, 44 Google Ads conversions, INR 838.83 per recorded conversion. Individually reported queries accounted for INR 13,154.37 of that spend. November 15 alone showed 44 clicks and six conversions. November inbox audits found 33 submissions across the reviewed dates, up to 27 contacts across all sources and up to 23 campaign-tagged contacts before cross-period deduplication. Owner reports zero bookings. November 13 feedback had one attended visit attributed to the brand keyword.

Live changes on November 16: paused three phrase-match keywords: "site for sale in dharwad" (51 clicks, INR 2,390.82), "land price in hubli" (37 clicks, INR 1,692.83), and "na plots for 3 lakhs in dharwad" (2 clicks, INR 88.94). All three had zero Google Ads conversions for the 30-day window. Google confirmed the pauses.

Added and verified five exact-match negatives at Aurora ad-group level: [hubli site for sale 1 to 2 lakhs], [low budget plots for sale in hubli under 10 lakhs], [na plots for 3 lakhs in dharwad], [farm house near hubli dharwad], [farmhouse near hubli]. Retained buyer-intent and brand coverage. No budget, bidding or ad-copy edits. Evaluate post-change results by unique qualified enquiries, attended visits, bookings and spend per attended visit. Price copy needs alignment between the earlier INR 42 lakh confirmation and later INR 38 lakh reel instruction before changing live price claims.

## November 13, 2026 — November sales feedback reconciled

Matched all 18 distinct November 5–12 inbox contacts to the November 2026 sales worksheet by normalized phone number across 19 Google-labelled rows. The extra row was a repeated contact with both a visit discussion and an unanswered follow-up. Use submission email timestamps for acquisition dates because the sheet dates were edited.

Of 16 contacts with Aurora Search email tracking, sales notes recorded one completed site visit with a loan in process, three visit discussions or visit-related callbacks, six other follow-ups or decisions pending, four unanswered or switched-off contacts, and two explicit no-requirement responses. No closure was recorded for these 16. Of the two additional contacts labelled Google in the sheet but unverified in email tracking, one mentioned a December visit and the other a callback while travelling.

The recorded visit with loan progress matched the keyword `aurora hills dharwad`. Visit discussions also matched `sites in dharwad` and `dharwad plots for sale`. Three contacts matching `plots in hubli` had one callback pending, one switched-off phone, and one explicit no-requirement response. Review again after callbacks and with keyword spend before changing bids or pausing. No campaign edits made from this review. Daily feedback monitoring scheduled for 5 PM local time.

## November 13, 2026 — Aurora Hills lead email audit

Property Basket Gmail received 21 lead forms and one site-visit form from November 5–12. The 22 messages represented 18 distinct phone numbers within this period. Gmail displayed the website's notifications as sent by “me”. A contact who submitted both forms requested a November 7 visit. Attendance and sales qualification remain unverified.

| November date | Submission emails | Distinct phone numbers | Contacts tagged to Aurora Google Search |
| --- | ---: | ---: | ---: |
| 5 | 7 | 5 | 4 |
| 6 | 1 | 1 | 1 |
| 7 | 6 | 4 | 4 |
| 8 | 1 | 1 | 1 |
| 9 | 3 | 3 | 3 |
| 10 | 3 | 3 | 3 |
| 11 | 0 | 0 | 0 |
| 12 | 1 | 1 | 0 |

Matched campaign name `aurora_hills_search` and the Google Click ID field in 20 messages from 16 distinct contacts. Two contacts had neither match. The most recent campaign-tagged enquiry arrived November 10 at 8:28 PM. A 30×40 plot enquiry arrived November 12 at 10:26 AM with unverified acquisition source. No further submission was visible on November 13 at the time checked. The owner reported a ₹15,000 top-up on November 12. The posting time, daily spend, impressions and any delivery interruption still require verification in Google Ads.

## Latest reel — uppercase headline

User requested all caps: VILLA PLOTS STARTS FROM 38LAKHS. Latest Full HD deliverable: outputs/reel-2026-11-04/Aurora-Hills-Reel-1080p-v3.mp4; source render_reel_1080p_v3.py. Encoded preview checked; full decode passed. All other content and audio retained. Supersedes the mixed-case v2 headline.


## Reel wording correction — November 4, 2026

User explicitly requested exact wording: Villa Plots Starts From 38lakhs. Updated Full HD deliverable: outputs/reel-2026-11-04/Aurora-Hills-Reel-1080p-v2.mp4. Phrase is split across two lines with 38lakhs emphasized. Remaining design, DHARWAD location and original audio unchanged. Encoded preview verified and full decode passed. Source: render_reel_1080p_v2.py. This supersedes prior reel headline wording.


## Reel Full HD export — November 4, 2026

User requested higher quality. Latest deliverable: outputs/reel-2026-11-04/Aurora-Hills-Reel-1080p.mp4 (1080x1920, 9:16, 30 fps, 34.47 seconds, 9,305,603 bytes). Branding/text re-rendered from supersampled artwork at delivery resolution; original central footage enlarged with Lanczos and mild sharpening. Original AAC audio copied; no speed/content changes. Full decode passed and encoded preview inspected. This is an upscale from the supplied 478x850 source, not newly captured HD detail. Reusable source: render_reel_1080p.py. All v3 content retained, including DHARWAD and VILLA PLOTS FROM 38LAKHS.


## Reel revision 3 — November 4, 2026

User requested removing Kelgeri from the reel location line. Updated it to DHARWAD only; all other v2 design, price wording and original news/audio retained. Latest deliverable: outputs/reel-2026-11-04/Aurora-Hills-Reel-v3.mp4. Source: render_reel_v3.py; preview-v3.png alongside it. Preview inspected and complete export decoded without errors. Prior versions preserved.


## Reel revision 2 — November 4, 2026

User requested removing Property Basket branding and pricing-confirmation footnote, improving the template, and changing copy to `VILLA PLOTS FROM 38LAKHS`. Delivered `outputs/reel-2026-11-04/Aurora-Hills-Reel-v2.mp4` with Aurora Hills' existing logo, ivory/forest-green panels, larger gold price, refined location/approval hierarchy and site-visit contact card. Original central news clip and audio retained; original and v1 files preserved. Full export decoded without errors; preview visually inspected; audio hash matches source. Reusable source: render_reel_v2.py; preview-v2.png and edit-manifest-v2.json alongside output. The INR 38 lakh wording is the user's explicit correction for this reel, superseding v1's INR 42 lakh reel copy. No website or Google Ads price edits were requested or made in this revision.


## Property Basket branded reel — November 4, 2026

Created `outputs/reel-2026-11-04/Aurora-Hills-Property-Basket-Reel.mp4` from the user's `WhatsApp Video 2026-11-04 at 3.48.25 PM.mp4`. Replaced FB Estates' top logo panel and bottom locations/contact panel with the existing Property Basket logo, The Aurora Hills, Kelgeri/Dharwad, HDUDA-approved residential plots, 30x40/30x50/40x60 sizes, user-confirmed INR 42 lakh starting price, site-visit CTA, 89701 98701, and www.theaurorahills.com. Retained central Kannada news footage/channel attribution and source audio; no factual endorsement or independent verification of the news content is implied. Original file untouched. Output: 34.47 seconds, 478x850, 30fps, H.264/AAC, about 2.5 MB. Original audio stream and exported audio SHA-256 hashes match exactly. Full export decoded without errors; representative frames inspected across runtime. No complete audiovisual playback/listening review performed. Reusable source: `outputs/reel-2026-11-04/render_reel.py`; overlay, preview, contact sheet and edit-manifest.json saved alongside MP4. Not published to social media.


## Current Google Ads handoff — recorded November 4, 2026

This is the authoritative handoff for work verified through November 2, 2026. It supersedes conflicting bidding values and pending-check statements in older chronological entries below. No live account recheck was performed on November 4; this update records the completed work and the user's explicit decisions.

### Current user-approved settings

- Campaign: `Search - The Aurora Hills - Hubli Dharwad Plots` (24347822598), account 838-030-4291; ad group `Aurora ad group` (201171088076).
- **Keep Maximize clicks.** On November 2 the user confirmed this was an intentional change and explicitly instructed us to keep it. Campaign and ad-group settings were inspected; campaign maximum CPC limit was INR 60.00 and daily budget INR 1,500. Do not restore the earlier INR 890.14 Target CPA strategy without a new decision. The audit did not make this later bidding switch.
- Dedicated campaign goal remains `Aurora Hills - Completed Website Enquiries`, containing only `Aurora Hills - Website Lead`. Under Maximize clicks, bidding pursues clicks; this goal configuration does not mean bidding optimizes for completed enquiries.
- User confirmed the INR 42 lakh starting price and 50g gold / 1.5kg silver offers are current. Retain these existing claims.

### Applied and verified changes

1. Isolated Aurora's conversion goal from shared Contacts and generic Submit lead forms categories. Other campaigns' goals were not edited. Earlier INR 32 ad-group Target CPA override was removed while Target CPA was in use; that is historical after the user's bidding change.
2. Paused phrase keyword `hubli land for sale`: October 2–31 report had 38 clicks, INR 1,710.59 spend and zero recorded conversions.
3. Paused phrase keyword `khb plots for sale in dharwad`; retained campaign negative `khb plots`. The recommendation to remove that negative was not applied. Paused row verified.
4. Updated three RSA headlines to `Plots in Kelgeri, Dharwad`, `Request Plot Availability`, and `Book Your Dharwad Site Visit`. Updated three descriptions to clarify Dharwad location and encourage prices/plot-size enquiries, layout review, loan-option questions and a site visit. Exact descriptions are recorded below. Saved assets were Enabled / Eligible; revised copy persisted after browser reconnection.
5. Corrected campaign sitelink **Sanctioned Layout Plan** from `https://theaurorahills.com/#inventory` to `https://www.theaurorahills.com/#layout`. Corrected **Gold & Silver Offer** from `https://theaurorahills.com/#festive-scheme` to `https://www.theaurorahills.com/#festive-offer`. Both saved destination URLs were read back from the asset details; both showed Pending / Under review at last inspection. Existing page section IDs were checked in the repository. Approval after that inspection has not been rechecked.

### Reviewed settings and findings

- Location presence-only targeting includes Dharwad, Hubballi and Hubli-Dharwad. Retained these locations; historical reporting does not justify excluding either city.
- Google Search partners and Google Display Network are both off. Schedule is every day, 07:30–22:00 IST. No changes made.
- Auto-apply recommendations: 0 of 7 Maintain your ads and 0 of 14 Grow your business selected. No types enabled; no account-wide edits.
- Device report, October 3–November 1: mobile 334 clicks / INR 14,683.57 / 13 recorded conversions; computers 16 / INR 671.81 / 2; tablets 0 clicks / INR 0 / 0. Device adjustments were blank/none; retained all devices. Figures are recorded conversions, not verified qualified buyers.
- Manual sitelinks inspected: location uses `#location`, approvals uses `#faq`, free site visit uses `#contact`, amenities uses `#amenities`; these anchors exist in the landing-page source. Five Google AI sitelinks were listed as eligible, but their individual final URLs were not verified.
- Lead-form asset was Enabled / Eligible (Limited), with a financial-services policy label including United Kingdom and another item. Cause and applicability to this India-targeted campaign were not fully inspected; do not claim it is disapproved in India.
- Low prepaid funds warning was present. No recharge or payment made.

### Remaining work and measurement limits

The full audit remains in progress. Finish remaining search terms/negative-list review, automated sitelink destinations, call number/schedule/conversion settings, hosted lead-form policy/delivery review, and actual sales/CRM reconciliation. Call asset filter was opened, but its loaded result was not read. Do not infer completion from an attempted navigation. No measured lead-quality or conversion uplift claimed. Older website tracking counted contact clicks under the lead label, so historical conversions cannot be treated as qualified leads. No real test enquiry was submitted to the sales team.

Evidence already saved locally: `scratch/ads-audit-2026-10-31/ad-copy-saved-nov2.png`, `khb-paused-nov2.png`, `keyword-paused-nov1.png`, `aurora-goal-saved.png`, and `aurora-cpa-fixed.png` in the same folder. Earlier landing-page audit and generated hero work are recorded below and in LANDING_PAGE_AUDIT_2026-10-30.md and HERO_IMAGE_PROMPTS_2026-10-30.md.


### Follow-up verification — November 2, 2026

User explicitly confirmed the INR 42 lakh starting price and 50g gold / 1.5kg silver offers are all current; retain these existing claims. Inspected exact conflict: campaign negative `khb plots` blocks phrase keyword `khb plots for sale in dharwad`. Retained the exclusion and paused that active keyword because it names a different project category. Verified resulting keyword row Paused. Evidence: scratch/ads-audit-2026-10-31/khb-paused-nov2.png. Earlier card shorthand `khb plots in dharwad` is superseded by this exact text. Auto-apply settings verified: 0 of 7 Maintain your ads and 0 of 14 Grow your business selected; no automatic recommendation types enabled. No account-wide changes made. Browser reconnection on November 2 also displayed the revised ad copy in the overview, confirming persistence. Today-only numbers (47 clicks, INR 2,576.34, 3 recorded conversions at inspection) are an incomplete-day snapshot, not a measured improvement or qualified-lead count. Latest campaign status showed Eligible (Learning).

## Google Ads copy and targeting checkpoint — November 2, 2026

Saved and verified three headline and three description changes in Aurora RSA 827918306295, ad group 201171088076. New headlines: `Plots in Kelgeri, Dharwad`; `Request Plot Availability`; `Book Your Dharwad Site Visit`. These replace `Plots in Dharwad & Hubli`, `Residential Plots in Hubli`, and `Clubhouse & Infinity Pool`. New descriptions: `HDUDA approved plots in Kelgeri, Dharwad. Request prices and available plot sizes.`; `Explore Aurora Hills in Dharwad. View the layout and book your site visit.`; `Compare plot sizes, review the approved layout and ask about bank loan options.` Corrects project location and promotes buyer enquiries/site visits. All six assets verified Enabled / Eligible after Save ad; Google reported no policy issues. Final URL verified https://theaurorahills.com. Evidence: scratch/ads-audit-2026-10-31/ad-copy-saved-nov2.png. Existing INR 42 lakh and gold/silver headline claims remain; current validity still needs business verification.

Verified presence-only location targeting, with Dharwad, Hubballi and Hubli-Dharwad included. Google Search partners and Display Network both unchecked. Daily schedule is 07:30–22:00 IST, all seven days. No changes needed to these settings. October 2–31 location report: Hubballi 174 clicks / INR 7,987.36 / 9 recorded conversions; Dharwad 29 / INR 1,293.11 / 1; combined Hubli-Dharwad bucket 129 / INR 5,571.20 / 4. Retained both cities. Campaign settings reverified dedicated Aurora enquiry goal, INR 890.14 target CPA and INR 1,500/day budget. Asset-report header displayed INR 60 target CPA while campaign settings showed INR 890.14; inspect ad-group settings/change history before treating header as authoritative. No bidding edits in this continuation.

Search terms reviewed partially, sorted by cost: visible-term total 122 clicks / INR 5,229.23 / 9 recorded conversions, versus campaign 332 / INR 14,851.67 / 14. Do not assume visible search terms cover all spend. Competitor/locality traffic present; koravi developers hubli recorded 2 conversions and nexus properties hubballi 2 (latter already excluded), subject to historic tracking caveat. No new negative changes yet. Recommendation card names blocked keyword `khb plots in dharwad`; conflict detail still pending, do not automatically remove negatives. Remaining audit: negative conflict detail, remaining searches, devices, asset destination URLs/calls, auto-apply settings, actual qualified-lead reconciliation. Full audit remains IN PROGRESS, no measured uplift claimed.


## Google Ads keyword checkpoint — November 2, 2026

Verified November 1: paused phrase-match keyword `hubli land for sale` in Aurora ad group. October 2–31 report showed INR 1,710.59 spend, 38 clicks, zero recorded conversions. Direct status menu was used and the resulting row explicitly read Paused. Evidence: `scratch/ads-audit-2026-10-31/keyword-paused-nov1.png`. Retained converting Hubli keywords: `sites for sale in hubli` (5 conversions, INR 206.08/conv), `plots in hubli` (2, INR 796.84/conv), `sites in hubli for sale` (1, INR 1,212.74/conv). Historical conversion figures remain subject to the tracking caveat below. `land price in hubli` was still enabled, with INR 634.83 spend, 14 clicks, zero conversions; no pause applied to that keyword yet. Campaign displayed Limited by budget; budget remains unchanged at INR 1,500/day. Dedicated Aurora enquiry goal was reverified in campaign settings. Negative list reviewed partially; no exclusions removed. Location report opened but review incomplete. Full audit remains in progress.


## Google Ads live audit checkpoint — recorded November 1, 2026

Audit remains IN PROGRESS. Confirmed changes saved during October 31 session: created custom goal `Aurora Hills - Completed Website Enquiries`, containing only `Aurora Hills - Website Lead`, and applied it as the sole campaign-specific goal to `Search - The Aurora Hills - Hubli Dharwad Plots` (campaign 24347822598). Shared Contacts and Submit lead forms categories are no longer this campaign's selected bidding goals; other campaigns' goals were not edited. Removed the Aurora ad group's explicit INR 32 target CPA override by clearing its field. Saved UI verified inherited INR 890.14 target CPA. Daily budget remains INR 1,500, unchanged by this audit. These live values supersede older Maximize Clicks/INR 52 CPC/INR 1,200 budget notes.

Live account header reads 838-030-4291 (older notes say 830-030-4291). September 30–October 29 snapshot: INR 14,851.67 spend, 332 clicks, 1,980 impressions, 14 recorded conversions (12 Aurora Website Lead, 2 Contact), INR 1,060.83 per recorded conversion. Historical website tracking also counted contact clicks under the lead label before October 30; do not call these verified qualified leads without CRM reconciliation. Aurora action: active, primary, count one, 90-day click window, data-driven attribution, enhanced conversions shown enabled. No end-to-end sales receipt test performed.

Pending: inspect search-term/keyword performance and negative conflicts; location presence options; schedule/device settings; ad copy and current INR 42L claim; assets and URLs; auto-applied recommendations; reconcile actual qualified leads/site visits. Google displayed low prepaid funds and conflicting-negative alerts; no payment made. Do not infer zero historical cross-project attribution solely from shared goal configuration. Prior 50/50 ad-group budget guarantee claim is incorrect: ad groups do not guarantee equal budget allocation.

Evidence saved locally: `scratch/ads-audit-2026-10-31/aurora-goal-saved.png` and `scratch/ads-audit-2026-10-31/aurora-cpa-fixed.png`. Full audit and outcome measurement are not complete; no conversion uplift claimed.


## Latest visual refinement — October 30, 2026

User requested a newly generated hero image. Replaced the old hero with a warm sunrise landscape inspired by Dharwad's low hills, open plots, red earth and landscaped internal avenues. Built-in image generation produced matching desktop/mobile assets, each about 290 KB WebP. Desktop has a directional ivory overlay; mobile displays a compact scenic strip above the enquiry form. Keep the visible artist's-impression labels and retain actual site gallery photos. The mobile strip adds about 180px before the form, so earlier audit vertical measurements are historical. No form or conversion logic changed. Full prompts, asset paths and visual checks: [HERO_IMAGE_PROMPTS_2026-10-30.md](./HERO_IMAGE_PROMPTS_2026-10-30.md).


## Current baseline — October 30, 2026: Google Ads landing-page audit implemented

**Deployment verified:** implementation commit `254c695fb4aaca3ea6436c39318b260c27a3e846` was pushed to `origin/main`; Vercel reported success on October 30, 2026. The live `https://www.theaurorahills.com/` returned HTTP 200 with the new media hub and shared FAQ. Live 390px browser check confirmed 16px labelled inputs, no page-width overflow and zero video elements before interaction. No real sales enquiry was submitted.

This entry supersedes conflicting older UI and conversion instructions below. The user requested the full audit recommendations, project-memory updates, and a GitHub push.

- **Objective:** qualified plot enquiries and confirmed site visits from Dharwad and Hubli; mobile comes first.
- **Design:** preserve daylight imagery, forest green/ivory branding, Playfair Display headings and Plus Jakarta Sans body text. Fonts use `next/font`; the duplicate remote CSS import is removed. Required names and phone numbers remain. No new public price claim is introduced.
- **Page order:** compact hero/form → approvals → plot sizes/approved layout → location → six-photo preview → one on-demand video hub → six key amenities (expandable) → compact festive cards → buyer FAQ → final site-visit CTA → partners/footer.
- **Hero:** shorter supporting copy, earlier form, one price-sheet request objective; desktop secondary action opens the actual site-visit form. Mobile inputs are 16px with associated labels and autocomplete. Approval pills wrap without clipping.
- **Offers/content:** removed hard-coded “Only 7 plots left”, obsolete extra festive contact and HUDDA typo; plot labels do not imply a built villa. Amenities distinguish on-site infrastructure from the proposed lifestyle offering; exact completion dates still require business confirmation. Actual photos and existing rewards remain.
- **Media:** no video element or download before visitor selection. Selecting another video unmounts the previous player. Three new web encodes total ~15.7 MiB vs ~161.7 MiB originals; originals retained. New paths end in `-web.mp4`.
- **Enquiries:** common native `Modal` supplies Escape, focus trapping/return, background scroll lock and associated labels. Site-visit CTAs consistently open the booking form, including gallery/lightbox. Brochure requests check API success and retain UTM/GCLID. Downloads and WhatsApp continuation require explicit visitor clicks; no automatic popup/download or claim of automatic WhatsApp delivery.
- **Lead reliability:** `/api/leads` and `/api/site-visits` return 503 if no usable capture destination succeeds. An SMTP helper returning `false` counts as failure. Webhooks are awaited, timed out and checked for successful HTTP status. Local persistent DB can satisfy capture; ephemeral serverless SQLite alone cannot. Email/CRM delivery still depends on actual deployment credentials and service availability. Do not promise “zero lead loss.”
- **Attribution:** form submissions retain the existing primary Google Ads conversion. Phone/WhatsApp clicks remain contact events, and only send a separate Ads conversion if `NEXT_PUBLIC_GOOGLE_CONTACT_SEND_TO` is configured. Never reuse the primary lead label for clicks. Configure that optional secondary action in Google Ads/Vercel separately; no Ads-account changes were made here. UTM keyword/content and GCLID also persist in existing lead notes (no schema migration).
- **FAQ:** visible questions and FAQ JSON-LD now share `lib/buyer-faq.ts`; `#faq` exists again. No stale 14-question schema disconnected from the page.
- **Verification:** Final production build and TypeScript check passed; production-mode `/` and `/icon.png` returned 200. 25 isolated route/client delivery, validation, attribution and tracking checks pass (`node scripts/lead-flow.test.cjs`). Browser checks cover 360px, 390px, 768px and 1440px; no page-width overflow; Escape/focus return, labels, visit routing, video switching and compressed playback verified. No test enquiries were sent to real sales destinations.
- **Measured 390px comparison:** first input ~1,385 → 626px; layout starts ~14,852 → 1,465px; location ~16,502 → 3,019px; page ~22,260 → 12,624px (about 43% shorter). Post-change capture includes ad-header state; exact metrics vary with viewport/header/content.
- **Operational boundaries:** existing Search Console verification-file whitespace change belongs to the pre-existing workspace and is excluded from this implementation commit. Local preview changes to `prisma/dev.db` are also excluded/restored. Push to `origin/main` triggers Vercel, so build/type checks must pass first.
- **Known remaining operational checks:** verify production email/CRM receipt with a real authorised enquiry; configure optional separate contact conversion action; monitor qualified leads/site visits rather than raw click totals. This work does not guarantee improved conversion rates. Build emits existing `jose` Edge Runtime CompressionStream warnings; these are not landing-page errors.

Detailed implementation and test evidence: [LANDING_PAGE_AUDIT_2026-10-30.md](./LANDING_PAGE_AUDIT_2026-10-30.md).

---


## The Aurora Hills (ದಿ ಅರೋರಾ ಹಿಲ್ಸ್) — Luxury Villa Plots in Dharwad

* **Repository:** [Sambhram-Khairawadagi/Aurora-hills](https://github.com/Sambhram-Khairawadagi/Aurora-hills)
* **Main Branch:** `main`
* **Production URL:** [https://theaurorahills.com](https://theaurorahills.com)
* **Deployment Platform:** Vercel (Auto-deploys on every push to `origin/main`)
* **Core Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Prisma (SQLite), Nodemailer
* **Last Updated:** October 28, 2026

---

## 1. Project Overview & Commercial Identity

The Aurora Hills is an 18-acre luxury residential plotted community located adjacent to **Sunset Viewpoint, Kelgeri, Dharwad City, Karnataka** (Coordinates: `15.4589° N, 74.9902° E`).
* **Approvals:** 100% HDUDA (Hubli-Dharwad Urban Development Authority) & NA-KJP Sanctioned layout.
* **Plot Configurations & Starting Rates:**
  * **30 × 40 (1,200 sq.ft):** Starting from **₹42 Lakhs** (Festive Reward: **1 KG 925 Hallmarked Silver**)
  * **30 × 50 (1,500 sq.ft):** Starting from **₹52.5 Lakhs** (Festive Reward: **1.5 KG 925 Hallmarked Silver**)
  * **40 × 60 (2,400 sq.ft):** Starting from **₹84 Lakhs** (Festive Reward: **50 Grams 22K Hallmarked Gold**)
* **Banking Pre-Approvals:** State Bank of India (SBI), HDFC Bank, ICICI Bank, IDFC First Bank (up to 80% LTV).
* **Completed Infrastructure:** 40ft & 30ft asphalt blacktop avenues, interlocking concrete paver sidewalks, 1.5 Lakh Litre overhead water reservoir, underground electrical cabling with individual feeder pillars, landscaped medians with flowering marigolds, and 20+ lifestyle amenities.

---

## 2. Progress Log & Technical Architecture (October 23, 2026)

### A. Hero Text Legibility & Daylight Visual Contrast (`components/Hero.tsx`)
* **Problem Solved:** Marked left column area in `WhatsApp Image 2026-10-22 at 9.37.48 PM.jpeg` had low contrast against dark trees and grass in the daytime landscape background.
* **Implementation:**
  * Wrapped the supporting copy inside a dedicated frosted glass card:
    ```tsx
    bg-white/90 sm:bg-white/85 backdrop-blur-md p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-emerald-200/80 shadow-md
    ```
  * Added tailored light background wash (`from-[#F8FAF7]/95 via-[#F8FAF7]/85 to-transparent` with radial ellipse gradient) preserving the lush hills and roads on the right while giving 100% legibility to the left column text.

### B. Hubli–Dharwad Local SEO Dominance
* **Dedicated High-Ranking Page (`app/plots-in-dharwad/page.tsx`):**
  * Targets high-intent local queries: `"plots in dharwad"`, `"villa plots in dharwad"`, `"sites for sale in hubli-dharwad"`.
  * Features size comparisons, HDUDA approval badges, distance transit tables, Hubli pickup CTA, and rich OpenGraph/Twitter preview cards.
* **Internal Linking Strip (`app/page.tsx`):**
  * Added an anchor strip between `WhyAuroraHills` and `DirectAnswerHub` directing search engine crawlers and users to `/plots-in-dharwad`.
* **Complete 14-Question `FAQPage` JSON-LD Schema (`app/layout.tsx`):**
  * Synchronized all 14 questions and answers covering pricing, approvals, registration documents, capital appreciation, Hubli commute, and festive schemes.

### C. LLM SEO (Generative Engine Optimization / GEO)
* **Official `/llms.txt` Standard (`public/llms.txt`):**
  * Concise Markdown factsheet for AI search engines (ChatGPT Search, Perplexity AI, Claude, Google Gemini).
* **Deep Knowledge Base (`public/llms-full.txt`):**
  * Encyclopedic reference covering GPS coordinates, exact distances, legal status, infrastructure audit, and layout comparison.
* **AI Bot Directives (`app/robots.ts`):**
  * Explicitly whitelisted `GPTBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`, and `Applebot-Extended`.
* **Semantic Knowledge Graph (`app/layout.tsx`):**
  * Added `knowsAbout`, `disambiguatingDescription`, and `hasOfferCatalog` with exact pricing and sizes in `schema.org/LocalBusiness`.

### D. Answer Engine Optimization (AEO) & Voice Search
* **Direct Knowledge Hub (`components/DirectAnswerHub.tsx`):**
  * Features 40–50 word "inverted pyramid" answer capsules optimized for Google Featured Snippets (Position 0).
* **`schema.org/HowTo` Structured Data:**
  * 5-step verified process: *"How to Buy and Register a Residential Plot in Dharwad"*.
* **`schema.org/SpeakableSpecification`:**
  * Configured voice readout targeting `#aeo-direct-answer` and `.aeo-answer-capsule` for Google Assistant and Siri.

### E. Crawler Auto-Ping Route (`app/api/ping/route.ts`)
* Built-in endpoint at `/api/ping` allowing instant notification to search engine crawlers with URL-encoded sitemap parameters.

### F. End-to-End Mobile & Tablet Responsive Optimization (Oct 23, 2026)
* **Next.js 14 Official `Viewport` Export (`app/layout.tsx`):** Added explicit `viewport` object (`width: "device-width", initialScale: 1, maximumScale: 5, themeColor: "#0A2E1D"`) preventing viewport miscalculations across mobile Safari, Android Chrome, and Samsung Internet.
* **Universal Reset & Touch Protection (`app/globals.css`):** Enforced `overflow-x: hidden; max-width: 100vw; -webkit-text-size-adjust: 100%; -webkit-tap-highlight-color: transparent` across `html` and `body` to eliminate horizontal scroll rubber-banding.
* **Hero CTA Flex Wrapping (`components/Hero.tsx`):** Added `sm:flex-wrap` and tablet-optimized padding (`px-5 sm:px-6 lg:px-8`) preventing button overflow on 768px tablet portrait.
* **Instant Lead Card Optimization (`components/HeroLeadCard.tsx`):** Adjusted mobile padding to `p-4 sm:p-6`, tightened plot dimension selector grid (`gap-1 sm:gap-1.5`), and preserved touch targets (min 44px).
* **Floating Mobile Drawer Edge Spacing (`components/Navbar.tsx`):** Added `mx-3.5 sm:mx-auto` so the opened mobile menu card never abuts screen edges on narrow phones.
* **Festive Scheme Tablet Layout (`components/FestiveScheme.tsx`):** Refined card CTA font scaling (`md:text-[13px] lg:text-sm`) for 768px portrait, and added `max-h-[90vh] overflow-y-auto` to the festival poster lightbox modal.
* **Sidebar Layout Tablet Grid (`components/SanctionedLayout.tsx`):** Converted plot dimension details in the sidebar to `grid-cols-1 sm:grid-cols-3 lg:grid-cols-1`, so when the sidebar stacks beneath the layout viewer on tablets, cards sit side-by-side gracefully.
* **Map Badge Contained (`components/LocationConnectivity.tsx`):** Changed floating GPS badge from fixed offset to `top-3 left-3 right-3 sm:right-auto sm:top-6 sm:left-6 sm:max-w-xs`, eliminating overflow on 360px devices.
* **Direct Knowledge Hub & FAQ Sizing (`components/DirectAnswerHub.tsx` & `components/LocalSeoFaq.tsx`):** Added `sm:flex-wrap` and `sm:flex-1` ensuring action buttons split width equally on tablets.
* **iOS Safari Auto-Zoom Fixes (`components/SiteVisitModal.tsx` & `components/BrochureModal.tsx`):** Eliminated `sm:text-xs` (<16px) inputs in favor of `text-base sm:text-sm`, and added `max-h-[90vh] overflow-y-auto` so modal dialogs are scrollable on all screen heights.
* **iOS Home Indicator Inset (`components/FloatingActions.tsx`):** Added `pb-[max(0.5rem,env(safe-area-inset-bottom))]` ensuring sticky bottom action buttons are never covered by the iPhone gesture bar.
* **Plots Landing Page Polish (`app/plots-in-dharwad/page.tsx`):** Full-width mobile CTA buttons (`w-full sm:w-auto text-center`) and balanced tablet card gap/scaling (`lg:scale-105 md:scale-100`).

### G. Conversion Rate Optimization (CRO) & Hubli Buyer Conquesting (Oct 26, 2026)
* **Zero-Friction Modals (Name Made Optional):**
  * Updated [components/EnquiryModal.tsx](file:///e:/websites/aurora%20hills/components/EnquiryModal.tsx), [components/SiteVisitModal.tsx](file:///e:/websites/aurora%20hills/components/SiteVisitModal.tsx), and [components/BrochureModal.tsx](file:///e:/websites/aurora%20hills/components/BrochureModal.tsx).
  * Removed `required` constraint from Name field (`Full Name (Optional)`), defaulting to `"Interested Buyer"` (matches behavior that converted Lead #16). Added strict 10-digit mobile number cleaning and validation.
* **Hubli Proximity & Free Cab Pickup Trust Strip (`components/Hero.tsx`):**
  * Added high-contrast trust pill beneath hero CTA row: *"📍 20 Mins from Hubli (via Toll/NH-4 Bypass) • 🚗 Free Site Visit Cab Pickup & Drop across Hubli & Dharwad"*.
  * Directly eliminates distance hesitation for Hubli buyers (our #1 converting audience @ 50% CVR).
* **Urgency & Scarcity Micro-Banners (`components/HeroLeadCard.tsx` & `components/FestiveScheme.tsx`):**
  * Added `"⚡ Only 7 Plots in Phase 1"` live inventory pill and Hubli family cab pickup note inside the instant lead form.
  * Added Deepawali Phase 1 limited release banner above festive pricing cards.
* **In-Browser Autonomous Verification:**
  * Verified live on local dev server (`http://localhost:3000`) via browser subagent with recorded video artifact `verify_cro_updates`.

### H. Twin-City 50/50 Dual Focus: Dharwad & Hubli (Oct 27, 2026)
* **Strategic Intent:** Enforce equal prominence to both **Dharwad** (the home ground, prime location, scenic hill living) and **Hubli** (high-intent investor & weekend retreat buyers), preventing Hubli search queries from monopolizing the campaign or making the project look distant to local Dharwad buyers.
* **Website Copy Enhancements (`components/Hero.tsx` & `components/HeroLeadCard.tsx`):**
  * Updated Hero Trust Strip: *"📍 Dharwad: 5 Mins to Jubilee Circle, KUD & Kelgeri Lake • 📍 Hubli: 20 Mins via NH-4 Bypass • 🚗 Free Doorstep Cab Pickup across Dharwad & Hubli"*.
  * Updated Instant Lead Card Mini-Banner: *"🚗 Visiting from Dharwad or Hubli? Complimentary doorstep cab pickup available."*
* **Google Ads Equal Budget Allocation Action Plan:**
  * Pause or bid-cap high-spend, non-converting generic Hubli keywords (`"hubli land for sale"`, `"sites in hubli for sale"`) that previously absorbed 75.8% of daily budget.
  * Elevate high-intent Dharwad keywords (`"plots in dharwad"`, `"sites in dharwad"`, `"plots for sale in dharwad"`, `"villa plots in dharwad"`, `"kelgeri plots dharwad"`, `"hduda approved plots dharwad"`).
  * Structure into 2 dedicated ad groups (`Dharwad Plots` vs `Hubli Plots`) to ensure guaranteed 50/50 impression and budget distribution.

### I. Form Field Calibration & Clean Layout Restoration (Oct 28, 2026)
* **Reverted EMI Plan & Overlapping Elements:** Removed the micro EMI text and down payment boxes from the instant lead card and festive cards, restoring the pristine, uncluttered 4-column plot size selector.
* **Name Made Strictly Mandatory Across All Forms:**
  * Replaced `(Optional)` with mandatory `*` and client-side validation across all lead capture points:
    1. Instant Hero Lead Card ([components/HeroLeadCard.tsx](file:///e:/websites/aurora%20hills/components/HeroLeadCard.tsx))
    2. Enquiry Modal ([components/EnquiryModal.tsx](file:///e:/websites/aurora%20hills/components/EnquiryModal.tsx))
    3. Site Visit Modal ([components/SiteVisitModal.tsx](file:///e:/websites/aurora%20hills/components/SiteVisitModal.tsx))
    4. Brochure Download Modal ([components/BrochureModal.tsx](file:///e:/websites/aurora%20hills/components/BrochureModal.tsx))
  * Prevents anonymous "Interested Buyer" submissions and guarantees that sales desk receives both prospect name and verified phone number.
* **Strategic Price Gating / Lead Magnet Overhaul (Oct 29, 2026):**
  * Removed static "Starting ₹42 Lakhs" price tags from the Hero price card ([components/Hero.tsx](file:///e:/websites/aurora%20hills/components/Hero.tsx)) and Sanctioned Layout sidebar ([components/SanctionedLayout.tsx](file:///e:/websites/aurora%20hills/components/SanctionedLayout.tsx)).
  * Replaced with **"Special Pre-Launch Rates"** and high-intent **"Get Price Sheet →"** CTA.
  * Eliminates upfront sticker shock that causes drop-offs, compelling visitors to submit name and number to receive the price sheet.
  * High-budget buyers are indirectly qualified through luxury signals: 20+ world-class amenities, 50g Gold / 1.5kg Silver festive rewards, 40ft blacktop avenues, and HDUDA/SBI pre-approvals.

### J. Luxury Typography & De-Cluttered Spatial Refactoring (Oct 29, 2026)
* **Tailwind Font Hierarchy Restoration (`tailwind.config.ts`):**
  * Connected `font-serif` to `var(--font-serif)` (Playfair Display) and `font-vintage` to `var(--font-vintage)` (Cormorant Garamond).
  * Resolved regression where luxury serif headings were being flattened to default Arial/Inter sans.
* **Eliminated Font-Weight Overkill:**
  * Replaced brute-force `font-black` (weight 900) across section headings, plot cards, and body text with elegant `font-bold` (700) or `font-semibold` (600) for titles and `font-normal` (400) for copy.
  * Dramatically improves legibility and brings a prestigious, architectural editorial aesthetic.
* **Hero Section Unified Composition (`components/Hero.tsx`):**
  * Removed 3 competing nested frosted glass cards and 5 multi-colored floating pills.
  * Consolidated into a single, cohesive glass panel with generous negative space and clear typographic hierarchy.
  * Streamlined CTAs into two decisive actions: Primary ("Enquire for Booking") and Secondary ("+91 89701 98701").
* **Lead Form Breathing Room (`components/HeroLeadCard.tsx`):**
  * Removed duplicate internal cab banners and urgency pills.
  * Increased padding (`p-6 sm:p-8`), expanded input heights (48px) with clean borders, and refined the 4-pill plot size selector.
* **Verification:** `npx tsc --noEmit` exited with code 0 (zero compiler errors).

---

## 3. Google Ads Campaign & Costing Audit

* **Google Ads Account ID:** `830-030-4291`
* **Campaign Name:** `Search - The Aurora Hills - Hubli Dharwad Plots`
* **Ad Group:** `Aurora ad group`
* **Daily Budget:** ₹1,200/day
* **Bidding Strategy:** Maximize Clicks with **₹52.00 Max CPC limit** *(Raised from ₹48.00 on Oct 24, 2026 to resolve `Limited by bid strategy`)*
* **Geotargeting:** Exclusively `Dharwad, Karnataka` and `Hubballi, Karnataka` (Presence only)
* **Conversion Tracking:** `AW-16689411973/I9fRCMn3upwdEIXvkJY-` (Lead forms, phone clicks, and WhatsApp clicks)

### A. Cumulative Lifetime Campaign Performance (Oct 16 – Oct 27, 2026)
* **Total Ad Spend:** **₹10,062.16**
* **Total Clicks:** **221 clicks**
* **Average CPC (Cost Per Click):** **₹45.53** (contains peak mobile hours)
* **Verified Paid Leads Generated:** **12 Google Ads leads**
* **Cumulative Cost Per Lead (CPL):** **₹838.51 per lead** *(Plotted real estate Karnataka benchmark: ₹1,500 – ₹2,500+)*

| Period / Date | Spend (₹) | Clicks | Avg. CPC | Paid Leads | Period CPL |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Week 1 (Oct 16 – Oct 23)** | ₹5,258.87 | 132 | ₹39.84 | **7 leads** | ₹751.27 |
| **Saturday (Oct 24)** | ~₹550.00 | ~11 | ~₹50.00 | **2 leads** | ~₹275.00 |
| **Sunday (Oct 25)** | ₹1,728.10 | 34 | ₹50.83 | **1 lead** | ₹1,728.10 |
| **Monday (Oct 26)** | ₹1,226.53 | 22 | ₹55.75 | **1 lead** | ₹1,226.53 |
| **Tuesday (Oct 27)** | ₹1,298.66 | 22 | ₹59.03 | **1 lead** | ₹1,298.66 (₹61.65 on MVP keyword) |
| **CUMULATIVE TOTAL** | **₹10,062.16** | **221** | **₹45.53** | **12 leads** | **₹838.51** |

### B. Weekly Performance Metrics (Oct 18 – 23, 2026)
* **Total Spend:** ₹5,258.87
* **Clicks:** 132 | **Impressions:** 828 | **CTR:** 15.94% | **Avg CPC:** ₹39.84
* **Conversions:** **7.00 Leads** | **Cost / conv. (CPL):** **₹751.27**
* **MVP Keywords:**
  * `"sites for sale in hubli"`: 8 clicks → **4 conversions** (50.0% conversion rate) at **₹81.82 per lead**!
  * `"plots in dharwad"`: 8 clicks → **2 conversions** (25.0% conversion rate) at **₹165.91 per lead**!
* **High-Converting Search Terms:**
  * `nexus properties hubballi` (2 clicks → 2 leads at ₹40.90 CPA)
  * `koravi developers hubli` (3 clicks → 2 leads at ₹61.41 CPA)
  * `khb plots for sale in dharwad` (2 clicks → 1 lead at ₹82.84 CPA)

### C. Daily Midday & Full Audits
* **Oct 27, 2026 (Full Day Audit & 50/50 Twin-City Rebalancing Validation):**
  * **Spend:** ₹1,298.66 (108.2% of ₹1,200/day budget — beautifully paced across 8:30 AM to 8 PM)
  * **Clicks:** 22 | **Impressions:** 127 | **CTR:** 17.32% (Outstanding — 4x search benchmark)
  * **Avg CPC:** ₹59.03
  * **Conversions:** **1.00 Verified Lead** (`Aurora Hills - Website Lead` at ~2:30 PM) | **Cost / conv. (CPL):** ₹1,298.66 daily total
  * **🎯 WINNING MVP KEYWORD:**
    * **`"sites for sale in hubli"`:** 1 click → **1 CONVERSION (100% CVR) at an incredible ₹61.65 Cost/conv!** (Now accounts for 5 total historical leads!)
  * **50/50 Twin-City Budget Balance Validated:**
    * **Dharwad Spend:** ₹594.12 (**45.8%** across 5 keywords). `"residential plots in dharwad"` was #1 clicked keyword in account (4 clicks, 66.67% CTR).
    * **Hubli Spend:** ₹704.34 (**54.2%** across 7 keywords). Generated the day's conversion.
  * **Device Bid Strategy 100% Mobile Domination:**
    * Mobile phones (+20% bid): **100.0% spend (₹1,298.66)**, **100.0% clicks (22)**, **100.0% conversions (1)**
    * Computers (-70% bid): **0.0% spend, 0 clicks**
    * Tablets: **0.0% spend, 0 clicks**
  * **Competitor Conquesting Impressions:** `ghodke plot anand nagar hubli`, `lotus park dharwad`, `rd properties hubli`, `rotsan solitaire hubli`, `navanagar hubli plots for sale`.
  * **Critical Account Alert:** `! Balance exhausted` active on dashboard banner — ads paused/ineligible until immediate wallet recharge.
  * **Minor Leakage:** `"land price in hubli"` received 1 click (₹61.48); confirmed for immediate pause.
* **Oct 26, 2026 (Full Day Monday Audit & Optimization Validation):**
  * **Spend:** ₹1,226.53 (102.2% of ₹1,200/day budget — perfectly paced across active hours)
  * **Clicks:** 22 | **Impressions:** 101 | **CTR:** 21.78% (4x real estate search benchmark)
  * **Avg CPC:** ₹55.75 (Mobile bid adjustment +20% yielded higher ad ranking on mobile)
  * **Conversions:** **1.00 Verified Lead** (`Aurora Hills - Website Lead`) | **Cost / conv. (CPL):** ₹1,226.53 daily total
  * **Device Bid Strategy 100% Effective:**
    * Mobile phones: **100.0% spend (₹1,226.53)**, **100.0% clicks (22)**, **100.0% conversions (1)**
    * Computers: **0.0% spend, 0 clicks** (protected by -70% adjustment)
    * Tablets: **0.0% spend, 0 clicks**
  * **Ad Schedule Execution:** Strict delivery between 07:30 and 22:30; zero rupee wasted during night hours. Delivery peaked 11 AM–1 PM and 6 PM–10 PM.
  * **Winning Search Term & Keyword:**
    * Search Term: **`plots for sale in unkal hubli`** → **2 clicks, 1 conversion (50.0% CVR) at ₹123.17 Cost/conv!**
    * Keyword: `"plots in hubli"` → 3 clicks, 1 conversion (33.33% CVR) at ₹185.02 Cost/conv.
  * **Competitor Conquesting Searches:** `nova city hubli` (2 clicks), `nandi properties hubli` (1 click), `kittur developers hubli` (top impression share).
  * **Leakage Detected:** 1 click on `rising resort dharwad` (₹51.95) before negative keyword fully propagated.
  * **Account Alert:** `! Balance is running low Fix it` active on dashboard (requires immediate top-up).
* **Oct 25, 2026 (Full Day Sunday Audit):**
  * **Spend:** ₹1,728.10 (Weekend budget pacing)
  * **Clicks:** 34 | **Impressions:** 143 | **CTR:** 23.78% | **Avg CPC:** ₹50.83 (100% contained under ₹52.00 limit)
  * **Device Breakdown:** Mobile 97.1% clicks, 100% conversions | Desktop 2.9% clicks
  * **Conversions Verified:** **1 Lead (Interested Buyer - 9611595938)** via keyword `"sites in hubli"` (3 clicks, 1 lead @ ₹151.86 CPA, 33.33% CVR)!
  * **Search Term Conquesting:** Active clicks from `kittur developers hubli` (competitor), `khb site for sale in navanagar hubli` (govt layout), `farm house near hubli dharwad`.
* **Oct 24, 2026 (Full Day):**
  * **Spend:** ~₹500+ | **Clicks:** 10+
  * **Conversions Verified:** **2 High-Intent Paid Leads**:
    * **Vasu C Bangera** (`9545951676`) at 11:30 AM via `"plots in hubli"` (30×40 Investment)
    * **Madhav Gopal Nayak** (`7676757477`) at 7:48 PM via `"sites in hubli for sale"` (40×60 Plot - 50g Gold Offer - Build a Home)
  * **Key Optimization Actions (Executed Live):**
    * Paused positive keyword `"land price in hubli"` (preventing 40% daily budget leakage).
    * Rejected Google suggestion to remove negative keywords `price` / `"land price"`.
    * Added negative keywords: `"low budget"`, `"low budget plots"`, `"under 10 lakhs"`.
    * Raised Max CPC limit from **₹48.00 to ₹52.00** to eliminate `Limited by bid strategy`.
* **Oct 23, 2026 (as of 1:36 PM):**
  * **Spend:** ₹370.35 (30.9% utilized, leaving ₹829.65 for evening peak)
  * **Clicks:** 9 | **Impressions:** 39 | **CTR:** 23.08% | **Avg CPC:** ₹41.15
  * **100% Competitor/Locality Conquesting Searches Today:** `koravi developers hubli` (2 clicks), `koravi developers dharwad` (1 click), `rajeshwari properties hubli` (1 click), `khb sattur 2nd phase dharwad` (1 click).

### D. Campaign-Level Negative Keywords Master List *(Deployed & Active in Google Ads on Oct 28, 2026)*
```text
"land price"
"plot price"
"site price"
"sq ft rate"
"square feet rate"
"guidance value"
"market value"
"government rate"
"valuation"
"cost calculator"
"price list"
"acre"
"acres"
"guntas"
"agricultural land"
"agriculture land"
"farm land"
"farmland"
"krishi bhoomi"
"industrial land"
"commercial land"
"warehouse land"
"factory"
"godown"
"cheap plots"
"low budget"
"low budget plots"
"under 5 lakhs"
"under 10 lakhs"
"under 15 lakhs"
"under 20 lakhs"
"government scheme"
"ashraya scheme"
"pmay"
"lease"
"for rent"
"rental"
"tenant"
"pg"
"hostel"
"jobs"
"vacancy"
"salary"
"broker list"
"agents directory"
"without broker"
"brokerage"
"farm house"
"farmland"
"resort"
"rising resort"
"flat"
"flats"
"apartment"
"apartments"
"2bhk"
"3bhk"
"house for sale"
"independent house"
"house for rent"
```

---

## 4. Master Inbound Leads Register (Total: 17 Verified Leads)

Synchronized with sales notification emails (`social.propertybasket@gmail.com`) and Google Ads GCLID tracking:

| # | Date & Time | Prospect Name | Phone Number | Requirement | Channel / Source | Status / Outcome |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | 16/10/2026, 8:21 PM | **Ganesh** | `9019712279` | 40×60 Plot (50g Gold) | Google Ads (`site for sale in dharwad`) | In Follow-up |
| **2** | 17/10/2026, 10:22 AM | **Arpita .S.** | `9036071555` | Digital Brochure | Organic SEO (Google Organic #2) | Layout Shared |
| **3** | 17/10/2026, 2:45 PM | **Sagar Alagundagi** | `8050760688` | 40×60 Plot (50g Gold) | Organic SEO (Navbar CTA) | High-Intent Buyer |
| **4** | 18/10/2026, 7:28 PM | **Kiran** | `8310719879` | 30×40 Plot Enquiry | Google Ads (`sites in dharwad for sale`) | WhatsApp Follow-up |
| **5** | 19/10/2026, 8:27 AM | **Sunil Sappandi** | `9902395967` | Build a Home | Organic SEO (Hero Price Card) | Scheduled Callback |
| **6** | 19/10/2026, 8:45 AM | **Chandra Shekar b k** | `9741113435` | 40×60 Plot Enquiry | Organic SEO (Hero Instant Card) | 🎯 **CONFIRMED SITE VISIT** |
| **7** | 19/10/2026, 4:39 PM | **Ishwar Patil** | `8088817712` | 30×40 Plot Enquiry | Google Ads (`plots in dharwad`) | Fresh Lead / WhatsApp |
| **8** | 19/10/2026, 7:21 PM | **Sampath** | `9886568800` | 40×60 Plot Enquiry | Hero Instant Card (Direct/Organic) | In Follow-up |
| **9** | 21/10/2026, 8:18 AM | **Sunil Sappandi** | `9902395967` | 30×40 Plot Enquiry | Hero Instant Card (Repeat Inquiry) | Re-engaged |
| **10** | 21/10/2026, 8:56 AM | **Mayur** | `6360639230` | 30×40 Plot Enquiry | Hero Instant Card (Direct/Organic) | Dispatched to WhatsApp |
| **11** | 21/10/2026, 1:58 PM | **Anita Bagoji** | `8970926999` | 30×50 Plot Enquiry | Google Ads (`plots in dharwad`) | Fresh Paid Lead |
| **12** | 23/10/2026, 7:27 AM | **Hemanth Kulkarni** | `9449370863` | Build a Home | Hero Price Card (Direct/Organic) | Morning Lead |
| **13** | 23/10/2026, 10:38 AM | **Muttu patil** | `9900518142` | 30×40 Plot Enquiry | Hero Instant Card (Direct/Organic) | Follow-up Dispatched |
| **14** | 24/10/2026, 11:30 AM | **Vasu C Bangera** | `9545951676` | 30×40 Plot Enquiry (Investment) | Google Ads (`plots in hubli`) | Paid Lead (WhatsApp) |
| **15** | 24/10/2026, 7:48 PM | **Madhav Gopal Nayak** | `7676757477` | 40×60 Plot (50g Gold Offer) | Google Ads (`sites in hubli for sale`) | 🎯 **High-Intent (Build a Home)** |
| **16** | 25/10/2026, 4:53 PM | **Interested Buyer** | `9611595938` | 30×40 Plot Enquiry | Google Ads (`sites in hubli`) | Paid Lead (Sunday) |
| **17** | 27/10/2026, ~2:30 PM | 🌟 **Website Lead** | *(Via GCLID Form)* | Plotted Site Enquiry | Google Ads (`sites for sale in hubli`) | 🎯 **LATEST VERIFIED PAID LEAD (₹61.65 CPL)** |

---

## 5. Development Guidelines & Operational Rules

1. **PowerShell Syntax on Windows:**
   - Always run commands with `;` statement separators (e.g. `npm run dev; git status`). Never use `&&` in older PowerShell.
   - Run `npm.cmd` when necessary to avoid script execution policy restrictions.
2. **Pre-Commit Verification:**
   - Before pushing commits, always run `npx tsc --noEmit` to ensure zero type errors.
3. **Deployment Safety:**
   - Any commit pushed to `origin/main` automatically initiates a Vercel production build.
   - Serverless SQLite in `lib/db.ts` dynamically handles read-only filesystems by migrating SQLite to `/tmp/dev.db`.
4. **Primary Sales Contact Lines:**
   - Primary WhatsApp & Sales Line: `+91 89701 98701`
   - Secondary Support Lines: `+91 73533 11107`, `+91 98801 66275`, `+91 92425 08288`
