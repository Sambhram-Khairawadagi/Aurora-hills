# Aurora Hills plot register

Use [the staff register](https://www.theaurorahills.com/admin/plots) for all live changes. The local desktop demo is separate. Use the official sales ledger to confirm the number before saving. The 3D plan is illustrative.

1. Sign in with the staff password. Select the plot number.
2. Choose Unconfirmed, Available, Booked or Sold. For a booking or sale, enter only the necessary buyer and sales details. Dates and price are optional. Avoid government IDs, bank details and documents.
3. Save and check the confirmation prompt. A change to Available or Unconfirmed clears buyer fields from the current entry. Prior versions remain in private storage.
4. The tour refreshes every 20 seconds while visible. A status-only response may be cached for 8 seconds. Confirm the public label on the selected plot. Failed reads fall back to Check availability.
5. If a save conflicts, reload the plot and compare it with the register before editing again. Sign out when finished.

## Operations

- Only production has the sensitive BLOB_READ_WRITE_TOKEN. Keep the store private. A new deployment must reuse the same store. The admin password is a generated random 256-bit value with only its SHA-256 verification digest in lib/staff-verifier.ts. Rotate by generating a new random 32-byte base64url secret locally, replacing the digest and redeploying. Do not use human passwords. Rotation invalidates sessions. A shared staff login cannot identify individual editors.
- The token also supplies key material for a context-specific session key. Staff access lasts up to four hours. The sales executive field is self-reported.
- On first setup only, authenticated PUT /api/admin/plots with the same site Origin and x-aurora-setup set to initialize-empty creates the index if missing. Never run setup to repair a missing or corrupt existing register. Check the store connection and restore data first.
- The private index points to immutable detail revisions. Before publication the server checks the plot revision and writes the index conditionally using its ETag. A failed write can leave an unreferenced private revision. Retain the index and records together for recovery. Plan backups, access reviews and retention with the business owner. Removing an entry from the current sales view does not erase its previous versions.
- GET /api/plot-status returns only id, status, plot area, pricing area, facing, its source flag, any approved location feature labels and an optional indicative rate on available plots. This endpoint never reads a customer record. Disable Next's internal fetch cache for both routes. Exclude 99 and 100 from sales. Unknown plots start unconfirmed.
- Never commit credentials, contact exports, or active SQLite files. The unrelated legacy lead forms use a schema-only template and their existing delivery workflow.


## Reference inventory and private bookings

- The staff map snapshot was checked by plot number. Its 389 residential entries have 223 measured areas and 166 unknown areas. Two amenity IDs are excluded. Model facings are illustrative. The 24 plan entries use the supplied frontage information.
- The one-time authenticated catalog import accepts only the reviewed snapshot digest and never replaces staff revisions. This is a starting point. New bookings must be entered in the production register. There is no ongoing sync with the separate staff map.
- Enter the public indicative rate per square foot only in Public plot details. Measured area and pricing area may differ. Zero or blank is unknown. The visitor view hides the rate unless the plot is available. The public land estimate uses only a positive list rate and pricing area for an available plot. Agreed amounts always remain private.
- For booked and sold plots, choose Booking through in Private sales details. Record the sales source separately. The agreement price, channel, notes, contacts and sales dates must never be included in public responses.
- The highway connection is a schematic approach for visual context. It does not provide driving directions.

## 30 December 2026 · 3D map and register

The viewer header describes indicative land rates without asserting a minimum. The updated paths are /explore-3d and /admin/plots. The homepage and advertising configuration are outside this release. Individual accounts and permissions (13) and holds and follow-ups (14) were excluded by request.

### Staff workflow

- Sign in, choose 3D map and click a residential plot or use search. Selection passes a validated plot ID from the embedded public viewer to the staff screen. Staff records never enter that viewer. Review the number and source plan before publishing. The register list remains available on small screens.
- Review groups unknown measurements, unconfirmed directions, missing list rates, differences between plot and pricing area, land estimates below ₹42 lakh and incomplete sale records. This is a review queue, not a finding that listed prices are incorrect. The initial register showed 166 unknown measured areas, 24 plan-based directions, 14 estimates below the marketing figure and conflicting source measurements for 313. Confirm plot 1 with the builder. The later share schedule resolves the difference for plot 313. No data was inferred from map geometry or a price multiplier.
- Check only builder-confirmed location features. Corner, main road, near park and near clubhouse are the complete set. A filter appears when confirmed information is present. Unchecked is unknown. A model direction remains marked as illustrative.
- Sales summarises current available, unconfirmed, booked and sold stock. Available value uses list estimates. Actual values use positive agreed amounts only and display coverage. Month groups current bookings by booking date and sold plots by sale date. Missing dates remain unspecified. These are current records grouped by date, not historical monthly transactions or revenue recognition. Channel, source and executive breakdowns remain staff-only.
- Excel exports the staff inventory, including list rates for closed plots. It excludes buyer information, transaction prices, contacts, sources and notes. Protect this workbook. Edit columns D through H only, using plain numbers, allowed directions and Yes or No. Use a fresh export and keep plot IDs with their revisions. Delete entire unwanted rows to submit a subset. Never sort one column on its own. Review each change, then confirm to publish. The preview runs locally. The server accepts only plot ID, revision, area, pricing area, list rate, facing and its confirmation flag. Existing values cannot be cleared in bulk. The entire batch is conditional on the register version. Status, private records and location features survive price updates. Correct a mistake from a fresh export or use the single record editor.
- The private index retains revision links. Each single save and batch saves an immutable pre-edit index checkpoint in register/v1/checkpoints. To investigate an error, compare the relevant checkpoint and its linked private records to the current index. Restore affected fields through staff review. Never overwrite a newer register blindly.
- In a trusted Windows staff profile run node scripts/backup-plot-register.cjs for a separate encrypted current-state snapshot. It reads the existing staff credential under LocalAppData/AuroraHills, checks revisions again before writing, encrypts locally with AES-256-GCM and verifies the result. Archives are under RegisterBackups in that private folder. Recheck with node scripts/backup-plot-register.cjs --verify FILE. Keep the original high-entropy credential securely accessible for recovery after rotation. Protect the profile, keep an independent copy on approved private storage and never commit archives or keys. The archive covers current records, not prior history. It does not install a background task. A browser idle lock signs out after 15 minutes, and existing four-hour session expiry still applies.


### Share allocations and customer bookings

- Use the private share filter to distinguish developer and landowner records. An allocation is independent of the public plot status. It never appears in the public feed, visitor tour, shared link or pricing workbook.
- Choose Booked and tick Share allocation only for a plot held without a buyer. This requires a share and blank sales fields. A visitor sees Booked. Staff sales and booking totals exclude the allocation. To convert it to a customer booking, clear the checkbox, add buyer details and confirm the change. Save Sold when the sale is complete.
- The reviewed one-time import accepts only the authenticated, digest-checked schedule. Preview first. It preserves list rates, staff records and unlisted plots. The saved register is the ongoing source of truth. An applied schedule cannot be replayed over later edits. Keep source documents and snapshots outside the repository.
- After a change, verify the private record and the public status separately. The public response can be cached for eight seconds. Check that rates appear only for available plots with a positive rate.

## Trusted browser sign-in

Open the admin page on a private browser, enter the existing full staff password and tick **Trust this browser for 30 days**. After signing out, use the staff PIN on that browser. A new profile, cleared cookies, expiry or five consecutive incorrect PINs requires the full password again. Sign out, then choose **Forget this browser** to revoke the browser's credential early.

Trust is optional and local to one browser profile. Ordinary sign-out ends the session and retains trust. Full-password access and backup encryption are unchanged. The private store holds a keyed PIN verifier and expiring device records. Never put passwords, PINs, cookies or private storage records in project notes or source control. Test with an isolated store using scripts/trusted-browser.test.cjs.
