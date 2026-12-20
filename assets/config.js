/*
  Bill Designer Pro website settings (v5)
  ----------------------------------------------------------------
  Edit ONLY this file to change contact details, prices, theme colours
  and the demo-app section. Every page reads its values from here.
*/
window.BDP_CONFIG = {
  version: "v6",
  brandName: "Bill Designer Pro",
  websiteUrl: "https://billdesigner.in",

  /* ---- Contact (used on every page, incl. the Gmail App Password guide) ---- */
  contactEmail: "billdesignerpro@gmail.com",
  phoneDisplay: "+91 9477715945",
  whatsappNumber: "919477715945",          // country code + number, digits only
  whatsappMessage: "Hi, I am interested in a custom invoice app for my business.",
  showWhatsappButton: true,                // floating WhatsApp button on every page

  /* ---- Pricing / offer ---- */
  currencySymbol: "₹",
  regularStartingPrice: 2099,
  offerStartingPrice: 1299,                // "You save" is calculated automatically
  showOffer: true,                         // false = hides the offer card/badge everywhere
  offerBadge: "LIMITED-TIME INTRODUCTORY OFFER",
  offerAvailabilityText: "Available for a limited number of customers for a limited time. Final pricing depends on the agreed requirements, customization and any additional features.",

  /* ---- Legal pages ---- */
  legalLastUpdated: "17 October 2026",

  /* ---- Theme (applied to the whole site) ---- */
  theme: { cyan: "#12d9f5", blue: "#1769ff", violet: "#7c18f5" },

  /* ---- Try-the-demo section (home page) ----
     enabled        true  = show the section, false = hide it completely
     allowDownload  true  = visitors can download the demo APK (after the request form below)
                    false = visitors can only browse the screenshots (no download, no form)
     apkFile        path of the APK, relative to the assets/ folder
     When you release a new demo APK: copy it into assets/downloads/, then update
     apkFile, appVersion, apkSize (and apkSha256 or leave it "" to hide it).

     leadForm: the "tell us about you" form that unlocks the download. Each request is
     e-mailed to you (name, business/purpose, phone, email).
       enabled          false = no form, the download button shows straight away
       provider         "formsubmit" (default, free, no key needed - see README, one-time activation)
                        or "web3forms" (free, needs web3formsKey from web3forms.com)
       notifyEmail      where requests are sent ("" = contactEmail above)
       rememberVisitor  true = a visitor who already filled the form is not asked again on that phone
  */
  demoApp: {
    enabled: true,
    allowDownload: true,
    shopName: "DemoPoint",
    shopTagline: "Test Shop",
    appVersion: "1.1.1",
    apkFile: "downloads/DemoPoint-v1.1.1.apk",
    apkSize: "2.6 MB",
    minAndroid: "Android 7.0 or newer",
    apkSha256: "57cc9b1145f69cfa1aa3f29c6e80591904cf71f9250e7c08280a57a7609af122",
    loginNote: "Sign in with your own Google (Gmail) account to start testing the demo shop.",

    leadForm: {
      enabled: true,
      provider: "formsubmit",
      notifyEmail: "",
      web3formsKey: "",
      subject: "New demo app request - Bill Designer Pro website",
      rememberVisitor: true
    },

    /* Screenshots shown in the gallery. Replace "src" with your real PNG/JPG/WebP
       screenshots (put them in assets/screens/) whenever you like. */
    screenshots: [
      { src: "screens/login.svg", title: "Sign in once", caption: "Login with your shop's Google account. After that it works offline too." },
      { src: "screens/dashboard.svg", title: "Invoice Dashboard", caption: "Search by invoice number, name or phone. Send on WhatsApp in one tap." },
      { src: "screens/new-invoice.svg", title: "Create GST Invoice", caption: "Buyer, items, payment mode and GST totals in one clear form." },
      { src: "screens/invoice-pdf.svg", title: "Print-ready A4 PDF", caption: "Your logo, GST split, amount in words, bank details and UPI QR." },
      { src: "screens/export.svg", title: "Export to Excel", caption: "One month, a full year, or every invoice, ready for your accountant." },
      { src: "screens/backup.svg", title: "Backup and Restore", caption: "Keep a copy of every invoice, and restore it any time." },
      { src: "screens/settings.svg", title: "GST settings", caption: "Set your GST rate, price mode and IGST for inter-state sales." },
      { src: "screens/email.svg", title: "Email and auto-backup", caption: "Send invoices from your own Gmail and back up automatically." }
    ]
  }
};
