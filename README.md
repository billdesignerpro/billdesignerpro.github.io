# Bill Designer Pro Website (v6)

Static website for Bill Designer Pro, deployed with GitHub Pages on `billdesigner.in` (keep the `CNAME` file).

## Edit everything from one file: `assets/config.js`
- Contact: `contactEmail`, `phoneDisplay`, `whatsappNumber`, `whatsappMessage`, `showWhatsappButton`
- Pricing: `regularStartingPrice`, `offerStartingPrice`, `showOffer` (the "You save" amount is calculated)
- Look: `theme` colours, `legalLastUpdated` (privacy and terms pages)
- Demo app section (home page): see below

## Demo request form (e-mail to you)
The demo download unlocks after a visitor fills in name, business/purpose, phone and email. The details are e-mailed to you.
- Default provider is FormSubmit (free, no account). **One-time activation:** after publishing, open the site, fill the form once with your own details, then open the activation e-mail FormSubmit sends to `contactEmail` (check Spam) and click the link. After that every request arrives in your inbox.
- Alternative: set `provider: "web3forms"`, get a free access key at web3forms.com (sent to your email) and put it in `web3formsKey`.
- `notifyEmail` sends requests to a different address; `leadForm.enabled: false` removes the form.
- The form is a soft gate: the APK is a public file on GitHub Pages, so anyone who knows its exact web address can still download it. The site never shows that address until the form is submitted.

## Demo app section
In `assets/config.js` -> `demoApp`:
- `enabled: false` hides the whole section and its menu links.
- `allowDownload: true` shows the request form and then the APK download button. `false` shows only the screenshots and a "ask for a live demo" button.
- To release a new demo APK: copy it into `assets/downloads/`, then update `apkFile`, `appVersion`, `apkSize` and `apkSha256` (or set `apkSha256: ""` to hide it). Delete the old APK.
- Screenshots: edit the `screenshots` list. The bundled screens in `assets/screens/` are illustrations; replace the `src` values with real phone screenshots (PNG/JPG/WebP, about 360x740 ratio) when you have them.

## Pages
`index.html`, `features.html`, `about.html`, `contact.html`, `gmail-app-password.html`, `privacy-policy.html`, `terms.html`, `404.html`

## Folders
- `assets/` site.css, site.js, config.js, images, `screens/`, `downloads/`
- `control/shops.json` shop on/off switch read by the apps (unchanged)

## Before public launch
Review the privacy policy and terms against the production app, test on real phones after deployment, and confirm the demo sign-in works for visitors (Google sign-in must be open to them).
