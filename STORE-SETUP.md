# Store setup

## Store dashboard and wishlist

Open Admin Login from the homepage. Sign in with a GitHub fine-grained personal access token restricted to this repository with Contents read/write permission. The token is held in memory for this page session and sent to GitHub's API. Sign out or close the tab when finished. Inventory drafts stay on this device. Use Publish inventory to website to commit the saved draft to the main branch, or download `inventory.js` for manual publishing. GitHub Pages deploys the commit afterward.

The dashboard is a public static page with a GitHub permission check for publishing. The sign-in screen does not provide server-side protection for browser-local drafts. Customer CSV files remain in browser memory and must never be committed to the repository. Use a trusted device and only enter tokens on the verified website URL.

For enquiry tracking, save the private Sheet URL in the dashboard on your device. Export a CSV from that Sheet, import it into the dashboard, and update follow-up and order statuses. Download the updated CSV and transfer the edited status columns back to the private Sheet. CSV changes do not sync automatically. The existing live Apps Script needs the separate-column update described below.

Customers can save products from the catalogue or product page and open `wishlist.html`. Wishlists are local to the browser and device.

## Inventory

Edit the `inventory` object in `products.js`. Keys use the category and product slug, for example `women/daily-wear-silver-chain`. Each entry may contain `code`, `weight`, `purity`, `stock` and `photos` (additional filenames in `assets/`). Use measured, shop-confirmed values. Blank values display a request to confirm with the store. Generated codes are website references until the shop supplies its own.

## Enquiry tracking

Forms include source, follow-up and order status in the requirement text sent to the existing deployment. The updated `google-sheets/Code.gs` also writes these as separate columns F–H. The live Apps Script deployment must be updated to this code and redeployed for separate columns to work. Keep the existing spreadsheet ID private and configure `SPREADSHEET_ID` in script properties. Add the F–H headers to the existing destination sheet, and ensure the script writes to that same sheet. Test with a labelled enquiry after deployment. WhatsApp-only clicks do not supply a customer's name or phone to the sheet.

## Analytics and links

In `site-enhancements.js`, set the store's GA4 measurement ID, verified Google Maps share URL and Google review URL. Analytics stays off until an ID is set. Configure applicable consent settings before enabling it. The site records enquiry clicks and product-link clicks without sending form names or phone numbers to Analytics. Share links from the store's verified Google Business Profile. The current map and review links are searches until those URLs are supplied.

## Reviews and photos

Use genuine, permission-approved testimonials and original product photos when available. The site links to Google feedback and avoids displaying unverified testimonials.
