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
- GET /api/plot-status returns only id, status, plot area, pricing area, facing, its source flag and an optional indicative rate on available plots. This endpoint never reads a customer record. Disable Next's internal fetch cache for both routes. Exclude 99 and 100 from sales. Unknown plots start unconfirmed.
- Never commit credentials, contact exports, or active SQLite files. The unrelated legacy lead forms use a schema-only template and their existing delivery workflow.


## Reference inventory and private bookings

- The staff map snapshot was checked by plot number. Its 389 residential entries have 223 measured areas and 166 unknown areas. Two amenity IDs are excluded. Model facings are illustrative. The 24 plan entries use the supplied frontage information.
- The one-time authenticated catalog import accepts only the reviewed snapshot digest and never replaces staff revisions. This is a starting point. New bookings must be entered in the production register. There is no ongoing sync with the separate staff map.
- Enter the public indicative rate per square foot only in Public plot details. Measured area and pricing area may differ. Zero or blank is unknown. The visitor view hides the rate unless the plot is available. No total or agreed amount is calculated for the public.
- For booked and sold plots, choose Booking through in Private sales details. Record the sales source separately. The agreement price, channel, notes, contacts and sales dates must never be included in public responses.
- The highway connection is a schematic approach for visual context. It does not provide driving directions.
