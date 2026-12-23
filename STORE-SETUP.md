# Store setup

## Inventory

Edit the `inventory` object in `products.js`. Keys use the category and product slug, for example `women/daily-wear-silver-chain`. Each entry may contain `code`, `weight`, `purity`, `stock` and `photos` (additional filenames in `assets/`). Use measured, shop-confirmed values. Blank values display a request to confirm with the store. Generated codes are website references until the shop supplies its own.

## Enquiry tracking

Forms include source, follow-up and order status in the requirement text sent to the existing deployment. The updated `google-sheets/Code.gs` also writes these as separate columns F–H. The live Apps Script deployment must be updated to this code and redeployed for separate columns to work. Keep the existing spreadsheet ID private and configure `SPREADSHEET_ID` in script properties. Add the F–H headers to the existing destination sheet, and ensure the script writes to that same sheet. Test with a labelled enquiry after deployment. WhatsApp-only clicks do not supply a customer's name or phone to the sheet.

## Analytics and links

In `site-enhancements.js`, set the store's GA4 measurement ID, verified Google Maps share URL and Google review URL. Analytics stays off until an ID is set. Configure applicable consent settings before enabling it. The site records enquiry clicks and product-link clicks without sending form names or phone numbers to Analytics. Share links from the store's verified Google Business Profile. The current map and review links are searches until those URLs are supplied.

## Reviews and photos

Use genuine, permission-approved testimonials and original product photos when available. The site links to Google feedback and avoids displaying unverified testimonials.
