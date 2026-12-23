# Google Sheets enquiry connection

The homepage and Contact Us forms send the enquiry to the existing Apps Script `/exec` deployment and open WhatsApp with the same details. The spreadsheet remains private. The deployment accepts submissions from anyone, using the owner's existing access.

The endpoint is configured in `sheets-config.js`. The browser uses a cross-origin background request, so it cannot read the response. Verify a clearly labelled test row in the sheet after changes to the deployment or form. A network failure may prevent saving even if WhatsApp opens.

If replacing the deployment, update the `/exec` URL in `sheets-config.js` and publish the website. Keep the spreadsheet ID and customer records out of the public repository. `Code.gs` is a setup template for a new deployment using a private `SPREADSHEET_ID` script property.
