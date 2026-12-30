# Aurora Hills public tour

The landing page opens /explore-3d from the hero and layout. The amenities link includes ?view=clubhouse. A plot share link adds ?plot=22 and a shortlist can use ?compare=22,23. The homepage does not load the 3D bundle.

The Next.js page hosts a same-origin viewer. It accepts only visit, alternative callback and quote messages from that frame, validates the plot number and opens the normal /api/leads forms. Campaign attribution stays in the parent page. Opening the viewer is not a lead. No 3D enquiry goes to a private computer.

The public drawing is illustrative. It contains model positions, zones, geometry, eligibility for an example model and only the 24 dimension entries marked PDF-derived in the original import. Verify locations, dimensions, current prices, construction and availability separately. Never copy the private register, source sales spreadsheet, full seed, credentials or buyer records to this folder. The local staff tool is maintained separately.

Public plot facts come from the status feed documented in [the plot register](../docs/plot-register.md). The tour uses the same facts for pointer hover, tap selection and comparison. Do not embed price lists or private staff fields in the static viewer.

## Build and verify

From the website root run these commands after changing the tour. Commit the generated static viewer alongside its source. Website hosting only needs the usual Next.js build.

    npm ci --prefix tour-viewer
    npm run build --prefix tour-viewer
    npm run build
    npm run start -- -H 127.0.0.1 -p 3185

In a second terminal run the following test with Playwright and Chromium available. Set BROWSER_PATH for a custom browser executable. The test blocks external requests and simulates lead submissions.

    node scripts/tour-browser.test.cjs

The public/township gallery and logo are project assets. The HDR skies and surface textures use the project viewer's local CC0 environment and material assets. Keep texture URLs under /township. The fallback links to the main site's illustrated layout.

## Tour and pricing updates · December 2026

- Guided Tour follows NH 48, entrance, boulevard, residential plots, proposed clubhouse, garden, hillside and open plots. Use Next, Previous, Pause or Exit. Reduced-motion users advance manually. The last stop offers an availability filter and a visit. Architecture, roads, vegetation and amenity placements remain illustrations. The initial sky loads early. Automatic graphics mode steps down under sustained low frame rates. Manual quality selection is retained.
- Filter on land budget in lakh, minimum measured area, availability, zone, direction, plan-confirmed facing and staff-confirmed features. Matching numbers open the same inspector. Pricing area × list rate gives an estimate for available plots only. Plot 166 illustrates the distinction with 2,325 measured sq ft and 2,400 pricing sq ft at ₹3,520, giving ₹84,48,000 at the reference rate. Confirm total costs and availability with sales.
- The shortlist and single plot link prepare a WhatsApp message. Only the visitor can send it. No buyer data is included. Existing name and phone forms are unchanged.
- The host checks message origin and iframe identity and forwards only fixed township interaction events to the existing Google tag. Events cover tour starts, plots, comparisons, saves, budget applications, WhatsApp clicks and visit, quote or callback opens. These are intent signals, never confirmed leads or bookings. No conversion goal or ad budget was changed. No staff signals go to the public host.
- Run scripts/tour-browser.test.cjs against a local build with Playwright. scripts/plot-tour.test.cjs and scripts/plot-desk.test.cjs use an isolated fixture on 127.0.0.1 port 3205 with a booked test record at 21 and 166 available. Supply TEST_STAFF_PASSWORD only for local tests. Never run mutation tests against production.


### Plot showcase

The portrait overview frames the site in daylight. Tap a coloured count to highlight plots or tap it again to clear the highlight. The status colours are green for Available, violet for Booked, red for Sold and grey for Check availability. Select a plot to see the raised boundary, identification tag, and measured and pricing areas if supplied. The reveal and lift respect reduced motion. The tree groups, surface treatments and plot lift are illustrative and do not represent surveyed boundaries or actual ground levels.

Run scripts/share-tour.test.cjs only on the isolated post-import fixture. It checks mobile filtering, separation of public and staff details, and exclusion of allocations from the customer booking count.

## 31 December 2026 · 3D visitor experience

The map keeps the original plot and road coordinates. Buildings, views, landscaping, lighting and moving traffic are illustrations. Use the approved plan and private register for sales information. No new amenity, dimension, confirmed orientation, price or status was inferred.

1. Ground surfaces use more variation in soil and grass shading, including the park turf.
2. Reproportioned tree canopies and added instanced understory and flower beds with space around residential plots, the entrance and the approach.
3. Refined daylight shadow settings and exposure. The lightest quality mode still prioritises performance over dynamic shadows.
4. Updated stone, timber, bronze and reflective glazing materials.
5. Changed the pool surface to transparent rippled water with a distance and quality dependent reflection.
6. Added gate pier joints, warm accents and improved portrait entrance framing.
7. Added gazebo roof ribs, timber finishes, low edging and garden beds. Existing paths remain in their original locations.
8. Adjusted road surface grain, wheel wear and shoulder contrast.
9. Refined vehicle paint, grilles, rims and contact shadows. Retained two-way illustrated highway access.
10. Added gradual distant hill relief beyond the township.
11. Adjusted atmospheric depth by lighting mode. The overhead plan omits haze and landmark pins.
12. Tuned golden-hour sunlight, exposure and reflected tones.
13. Added warm architectural highlights and window glow at dusk and night.
14. Added subtle vegetation movement with reduced-motion and lite-mode exceptions.
15. Longer camera transitions follow gentle arcs with eased starts and stops. Portrait presets account for narrow screens.
16. Reduced plot lift and replay amplitude, adjusted the gold frame, and distinguished plan-confirmed directions from indicative ones. Only supplied plan dimensions are shown.
17. On phones, use View to change modes, Places for destinations, Overview to return and Tour for the guided path. The plot card has a swipe handle and button fallback. Status counts remain visible at 360px.
18. Masterplan uses a fitted overhead camera and flat status colours. Zoom to see plot numbers or use search. The original 2D plan remains accessible.
19. Instanced planting, quality-dependent density and earlier automatic quality reduction on slow phone frames limit graphics load. Manual display quality remains available.
20. Kept site visit prominent, clarified estimated land price and pricing area, and pinned filter actions. The existing enquiry form still requests name and phone only.

### Verification

Build from the repository root with `npm run build --prefix tour-viewer`. Include the regenerated public/township/viewer assets. Recheck browser screenshots at 360×740, 390×844 and desktop, including lighting changes, masterplan, filters and selection. Use isolated data for admin edits and intercept lead submissions during browser tests. Browser emulation does not certify sustained frame rates on physical devices.
