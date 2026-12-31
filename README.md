# YOUR INDIAN AGENT — International Travel Insurance Enquiry Website

A luxury, responsive international travel medical insurance enquiry website for Indian passport holders travelling abroad.

## Configuring Your WhatsApp Number

1. Open `app.js`.
2. Locate `CONFIG.WHATSAPP_NUMBER` at the top of the file:
   ```js
   const CONFIG = {
     WHATSAPP_NUMBER: "91YOURWHATSAPPNUMBER",
   };
   ```
3. Replace `"91YOURWHATSAPPNUMBER"` with your actual WhatsApp number using the international country code **without `+` or spaces** (e.g., `"919876543210"`).

## Updating Contact Placeholders

In `index.html`, update the placeholder phone number and email in the `#contact` section:
- `#contactPhone`: `+91 [YOUR CONTACT NUMBER]`
- `#contactEmail`: `consult@yourindianagent.example`

## Running Locally

Serve the directory with any static web server, for example:
```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080` in your browser.
