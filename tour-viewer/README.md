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
