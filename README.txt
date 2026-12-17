FINPAY WHATSAPP DESK PRO - NETLIFY DEPLOYMENT

Files:
- index.html
- netlify.toml
- netlify/functions/send-whatsapp.js

Deploy:
1. Extract this ZIP.
2. Upload all extracted files and folders to a GitHub repository (not the ZIP itself).
3. In Netlify choose Add new project > Import an existing project > GitHub.
4. Select the repository and branch main.
5. Build command: leave blank.
6. Publish directory: .
7. Functions directory: netlify/functions
8. Deploy.

Use:
- Open the deployed site.
- Enter your FinPay Verification Portal API key.
- Enter your own connected WhatsApp sender number with country code.
- Send a test message only to a recipient who has consented.
- Bulk CSV must have a 'number' column (or first column) and at most 50 valid numbers.

FinPay API documentation supplied by the user:
POST https://api.finpayultra.com/wp/api.php
JSON required: api_key, sender, number, message; optional: footer, msgid, full.
An active WhatsApp plan and connected sender device are required.

Privacy:
- API key is kept in sessionStorage for the current browser session only.
- Message history is stored locally in this browser only.
- This is a single-user dashboard; it does not provide team login or cloud-shared records.
- Only message recipients who have opted in. Respect opt-outs and applicable rules.
