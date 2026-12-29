# Main Search and site visits · 29 December 2026

## Campaign

Keep Maximize Clicks, ₹1,500 average daily budget and ₹65 maximum CPC. No new campaign or budget. The separate Karnataka test was left alone. Funding is a manual billing decision. Check balance each morning and request replenishment before two days of expected spend remain. Do not treat a zero-delivery day as a funded test day.

- Residential traffic stays in Aurora ad group. Retain “plots for sale in dharwad” and “dharwad plots for sale”. Pause the phrase matches “plots in hubli” and “navanagar hubli plots for sale” for a seven-funded-day test. Geographic coverage is unchanged.
- Exclude only [khb dharwad], [yaligar layout dharwad] and [shankar ratna heights dharwad]. Avoid wider KHB exclusions. Historical costs are not guaranteed savings.
- Premium Villa Plots adds phrase matches for plots near Kelgeri Dharwad, villa plots near Karnatak University and plots near Dharwad University. Aurora Hills Brand adds the Aurora Hills Dharwad, Aurora Hills site visit and Aurora Hills plot prices. Both groups and their new ads are enabled. Ads lead with Dharwad plots from ₹42 lakh. Confirm approval and delivery before evaluating results.
- Preserve productive terms while the new groups gather data. Compare search terms, enquiries and visits by group. Some brand phrases may overlap. Check which search actually triggered each ad before pausing any more terms.

## Buyer journey

The first screen links to plot sizes and a visit request. Site films remain in the photo gallery. Compare sizes and request an itemised quote. Only name and mobile are required. Successful submissions offer optional WhatsApp drafts for a weekday visit, weekend visit or written quote. A visitor must send the draft and sales must confirm availability. The site uses existing project photography. The layout is illustrated, amenities are planned, and prices by size require written developer confirmation.

## Sales desk

1. Assign one owner per unique contact. Check duplicates, opt-outs and callback preferences before any outreach. Aim for a first response within five minutes in business hours. For unanswered calls, use an agreed channel and retry at a different time if appropriate. Stop when requested.
2. Confirm land budget from ₹42 lakh, Kelgeri in Dharwad, preferred size and purchase timing. Provide a written breakdown of the plot, applicable fees and taxes. Check interest before treating brochure requests as sales opportunities.
3. Offer two real appointment options and agree pickup. Record requested, confirmed and attended dates separately. After attendance record shortlist, decision blocker and next agreed step. Verify payment and booking before reporting a sale. Review outstanding work daily and revisit unresolved cases after seven days.

## Private reporting

Use the private file `scratch/sales.json`, excluded by Git. Keep a private backup outside the project. For a new reporting period start with `{"spend":0,"contacts":[]}`. Enter pre-tax spend for the same acquisition period and one record per distinct contact, with a unique stable ref, owner, next action and due date. Set test or stop to true where appropriate. Never infer the campaign from a sheet label. Use the main campaign ID as a string only after checking source evidence.

Run `node scripts/visit-report.cjs` to see open actions and cost per contact, qualified buyer, actual visit and booking. Missing evidence stays unknown. A zero outcome count yields no cost per outcome. Compare the first seven funded days with the previous funded period on qualified contacts, actual visits and spend. A cheaper raw enquiry alone is insufficient reason to expand. If the pauses reduce qualified visits, reassess one phrase at a time.

For each outcome use a verified IST time in YYYY-MM-DD HH:mm:ss format in qualified, attended or booked and a corresponding evidence reference in the evidence object. Qualification requires budgetFit and dharwadFit true and timing recorded. A booking requires advanceVerified true. Never infer attendance from a request.

Only when there is a verified gclid, consent true and a consentRef, use `node scripts/visit-report.cjs --export` for a private CSV preview. It never sends data. Check the source and time against the original click, consent scope, conversion window and prior imports. Map click ID, action and time in the advertiser's approved import workflow. Preview before importing. Mark each successful stage in the contact's exported array to prevent resubmission. Store no personal information in Git.
