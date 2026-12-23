# Aurora Hills website review · 23 December 2026

The builder asked for a shorter story, less repetition and a simpler mobile experience.

- Keep the hillside hero, site photos and films. Describe planned amenities as planned. The illustrated park, static HD layout, original downloadable plan, scaled plot drawings and landmark map with driving times remain in place.
- Use ₹42 lakh as the project starting price for land only. Give a separate quote for each plot. Carry the selected size into the request and WhatsApp message.
- Keep only name and mobile number on callback, price, visit and brochure forms. Count successful sales enquiries separately from brochure activity. Keep campaign attribution on the requests.
- Give the buying guide a shorter introduction, plot comparison, inspection checklist and pickup instructions. Share the header and typography across the guides and policy pages.
- Reduce repeated contact actions. On mobile, show call, WhatsApp and site visit after the hero, hiding the duplicate visit button near the location action.
- Improve small-screen spacing, footer touch targets and input sizing. Limit hero zoom to desktop with motion enabled. Use small web icons and preserve the source in assets/brand-icon.png.

## Local verification

The production build and 67 isolated checks passed. Browser tests covered the seven public pages at 320, 390 and 1440 px, plus the home form at 360 px in two heights. Checked form validation, retry, attribution, quote size, visit and brochure flows, page headings, canonical links, structured data parsing, gallery, layout and films. Test submissions were intercepted. No real customer messages or ad conversions were sent.

Run scripts/lead-flow.test.cjs, scripts/enquiry-browser.test.cjs and scripts/buyer-journey.test.cjs with Node. For the two browser suites, install Playwright with Chromium and set TEST_ORIGIN to the site origin without a trailing slash.
