# Google Sheets enquiry setup

The website currently opens WhatsApp and attempts a background Sheets request. A browser's opaque cross-origin response cannot confirm that a row was saved. The existing Googleusercontent URL is a redirect URL and is not a durable deployment address.

To configure a durable connection, create or open the intended spreadsheet and copy its ID from the URL. Open **Extensions → Apps Script**, paste `Code.gs`, and add a script property named `SPREADSHEET_ID` with that ID.

Deploy the script as a web app, running as the spreadsheet owner, with access that permits public website submissions. Copy the deployment URL ending in `/exec` into `sheets-config.js` and publish the change. Review your organization's access and privacy requirements before enabling public submissions.

Submit a clearly marked test enquiry and check the **Enquiries** tab. The website opens WhatsApp separately. The browser cannot verify a successful save from the opaque response, so check the sheet after deployment. Restrict access to the spreadsheet and monitor unwanted submissions.
