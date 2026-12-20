/* Bill Designer Pro website v5 — reads assets/config.js and fills every page.
   Pages already contain sensible default text, so they still read well if JS is off. */
(function () {
  "use strict";
  var c = window.BDP_CONFIG || {};
  var d = document;
  var LS_KEY = "bdp_demo_unlocked_v1";
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  d.documentElement.classList.remove("no-js");

  function money(n) { return (c.currencySymbol || "₹") + Number(n).toLocaleString("en-IN"); }
  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, c);
  }
  function fmt(tpl) { return tpl.replace(/\{([\w.]+)\}/g, function (_, k) { var v = get(k); return v == null ? "" : v; }); }
  function waLink(msg) {
    return "https://wa.me/" + c.whatsappNumber + (msg === false ? "" : "?text=" + encodeURIComponent(msg || c.whatsappMessage || ""));
  }
  function h(tag, attrs) {
    var el = d.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === false || v == null) return;
      if (k === "text") el.textContent = v;
      else if (k === "class") el.className = v;
      else el.setAttribute(k, v === true ? "" : v);
    });
    for (var i = 2; i < arguments.length; i++) {
      var ch = arguments[i];
      if (ch == null || ch === false) continue;
      el.appendChild(typeof ch === "string" ? d.createTextNode(ch) : ch);
    }
    return el;
  }
  function assetUrl(p) { return /^(https?:)?\/\/|^\/|^assets\//.test(p) ? p : "assets/" + p; }

  /* ---- theme ---- */
  if (c.theme) {
    var r = d.documentElement.style;
    if (c.theme.cyan) r.setProperty("--cyan", c.theme.cyan);
    if (c.theme.blue) r.setProperty("--blue", c.theme.blue);
    if (c.theme.violet) r.setProperty("--violet", c.theme.violet);
    var tc = $('meta[name="theme-color"]'); if (tc && c.theme.blue) tc.setAttribute("content", c.theme.blue);
  }

  /* ---- simple bindings ---- */
  var saved = (c.regularStartingPrice || 0) - (c.offerStartingPrice || 0);
  $$("[data-cfg]").forEach(function (el) { var v = get(el.getAttribute("data-cfg")); if (v != null) el.textContent = v; });
  $$("[data-money]").forEach(function (el) {
    var k = el.getAttribute("data-money");
    var v = k === "savings" ? saved : get(k);
    if (v != null) el.textContent = money(v);
  });
  $$("[data-host]").forEach(function (el) {
    var u = get(el.getAttribute("data-host")); if (!u) return;
    el.textContent = String(u).replace(/^https?:\/\//, "").replace(/\/$/, "");
  });
  if (c.showOffer === false) $$('[data-money="offerStartingPrice"]').forEach(function (el) { el.textContent = money(c.regularStartingPrice); });
  $$("[data-href]").forEach(function (el) { el.setAttribute("href", fmt(el.getAttribute("data-href"))); });
  $$("[data-wa]").forEach(function (el) {
    var m = el.getAttribute("data-wa");
    el.setAttribute("href", waLink(m || undefined));
    el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener");
  });
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  if (c.showOffer === false) $$("[data-offer]").forEach(function (el) { el.hidden = true; });
  var vEl = $("[data-site-version]"); if (vEl) vEl.textContent = c.version || "";
  d.documentElement.setAttribute("data-site-version", c.version || "");

  /* ---- mobile menu ---- */
  var mb = $(".menu-btn"), nav = $("nav.main");
  if (mb && nav) {
    var closeMenu = function () { nav.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); };
    mb.addEventListener("click", function () {
      var open = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) closeMenu(); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
  }

  /* ---- floating WhatsApp button ---- */
  if (c.showWhatsappButton !== false && c.whatsappNumber) {
    var wa = h("a", { class: "wa-float", href: waLink(), target: "_blank", rel: "noopener", "aria-label": "Chat on WhatsApp" });
    wa.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.04 3C8.84 3 3 8.84 3 16.03c0 2.3.6 4.54 1.74 6.52L3 29l6.62-1.7a13 13 0 0 0 6.42 1.64h.01C23.23 28.94 29 23.2 29 16.03 29 8.84 23.23 3 16.04 3zm0 23.7h-.01a10.7 10.7 0 0 1-5.45-1.5l-.39-.23-3.93 1.01 1.05-3.83-.26-.4a10.66 10.66 0 0 1-1.64-5.7c0-5.9 4.8-10.7 10.7-10.7 2.86 0 5.54 1.11 7.56 3.13a10.6 10.6 0 0 1 3.13 7.57c0 5.9-4.8 10.65-10.76 10.65zm5.87-8c-.32-.16-1.9-.94-2.2-1.05-.29-.1-.5-.16-.71.16-.21.32-.82 1.05-1.01 1.26-.19.21-.37.24-.7.08-.32-.16-1.35-.5-2.57-1.58-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.64s1.14 3.06 1.3 3.27c.16.21 2.24 3.42 5.42 4.8.76.33 1.35.52 1.81.67.76.24 1.45.2 2 .12.61-.09 1.9-.78 2.16-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37z"/></svg>';
    d.body.appendChild(wa);
  }

  /* ---- demo app section (home page) ---- */
  var demo = c.demoApp || {};
  var root = $("#demo-root");
  if (!demo.enabled) {
    if (root) root.remove();
    $$("[data-demo-link]").forEach(function (el) { el.remove(); });
  } else if (root) { renderDemo(root); }

  function renderDemo(sec) {
    var allow = demo.allowDownload === true && !!demo.apkFile;
    var shots = (demo.screenshots || []).filter(function (s) { return s && s.src; });
    var shop = demo.shopName || "Demo";

    /* left: pitch */
    var pitch = h("div", { class: "reveal" },
      h("span", { class: "eyebrow", text: allow ? "Try it yourself" : "See it in action" }),
      h("h2", { text: allow ? "Download the " + shop + " demo app and test it today" : "Take a tour of the " + shop + " demo app" }),
      h("p", { class: "lead", text: allow
        ? "See exactly what your shop's app will feel like. " + shop + " is a sample shop with sample data, so you can create invoices, share PDFs and explore every screen."
        : "Browse real app screens below to see how invoices, sharing, backup and settings work in a Bill Designer Pro app for a sample shop." }),
      h("ul", { class: "demo-points" },
        point("1", "Create sample invoices", "Add customers, items, GST and EMI details and watch the A4 PDF appear."),
        point("2", "Share and back up", "Try WhatsApp / email sharing and the export and backup options."),
        point("3", "Imagine it with your brand", "Your final app carries your shop name, logo, colours and details.")
      )
    );

    /* right: card */
    var card = h("div", { class: "demo-card reveal" });
    var head = h("div", { class: "shop" },
      h("img", { src: "assets/demopoint-logo.png", alt: shop + " logo", width: 92, height: 61, loading: "lazy" }),
      h("div", {}, h("h3", { text: shop + (demo.shopTagline ? " " + demo.shopTagline : "") }),
        h("span", { class: "muted small", text: allow ? "Sample app for Android" : "Preview mode" }))
    );
    card.appendChild(head);
    if (allow) {
      buildDownloadArea(card);
    } else {
      card.appendChild(h("p", { class: "muted", text: "The demo app download is not open right now. You can still browse the screens below, or message us and we will arrange a live demo for you." }));
      card.appendChild(h("a", { class: "btn btn-wa btn-block", href: waLink("Hi, I would like to see a live demo of the invoice app."), target: "_blank", rel: "noopener", text: "Ask for a live demo on WhatsApp" }));
    }

    sec.appendChild(h("div", { class: "container" }, h("div", { class: "demo-wrap" }, pitch, card)));

    /* gallery */
    if (shots.length) {
      var gal = h("div", { class: "gallery", role: "list", "aria-label": shop + " app screenshots" });
      shots.forEach(function (s, i) {
        var b = h("button", { class: "shot", type: "button", role: "listitem", "data-i": i, "aria-label": "Open screenshot: " + (s.title || "") },
          h("div", { class: "phone" }, h("img", { src: assetUrl(s.src), alt: s.title || ("Screen " + (i + 1)), loading: "lazy", width: 360, height: 740 })),
          h("b", { text: s.title || "" }), h("span", { text: s.caption || "" }));
        gal.appendChild(b);
      });
      sec.firstChild.appendChild(h("div", { class: "gallery-head" },
        h("h3", { text: "Inside the app", style: "color:#fff;font-size:1.5rem" }),
        h("p", { class: "muted", text: "Tap a screen to enlarge. Screens are a preview with sample data." })));
      sec.firstChild.appendChild(gal);
      sec.firstChild.appendChild(h("p", { class: "gallery-hint", text: "Swipe to see more →" }));
      setupLightbox(gal, shots);
    }
  }

  /* ---------- demo download: request form -> e-mail to owner -> unlock ---------- */
  function isUnlocked() {
    var lf = demo.leadForm || {};
    if (lf.enabled === false) return true;
    try { return lf.rememberVisitor !== false && !!localStorage.getItem(LS_KEY); } catch (e) { return false; }
  }
  function rememberUnlock(name) { try { localStorage.setItem(LS_KEY, name || "1"); } catch (e) {} }
  function downloadBlock(name, shopName) {
    var wrapEl = h("div", { class: "unlocked" });
    wrapEl.appendChild(h("div", { class: "tick", text: "✓" }));
    wrapEl.appendChild(h("h3", { text: name ? "Thank you, " + name + "!" : "Your demo is ready" }));
    wrapEl.appendChild(h("p", { class: "muted", text: "Your download is unlocked." }));
    var meta = h("div", { class: "demo-meta", style: "justify-content:center" });
    if (demo.appVersion) meta.appendChild(h("span", { text: "Version " + demo.appVersion }));
    if (demo.apkSize) meta.appendChild(h("span", { text: demo.apkSize }));
    if (demo.minAndroid) meta.appendChild(h("span", { text: demo.minAndroid }));
    wrapEl.appendChild(meta);
    wrapEl.appendChild(h("a", { class: "btn btn-primary btn-block", href: assetUrl(demo.apkFile), download: true, rel: "noopener" },
      "⬇ Download " + shopName + " demo app" + (demo.appVersion ? " v" + demo.appVersion : "")));
    wrapEl.appendChild(h("ol", { class: "demo-steps", style: "margin-top:16px" },
      h("li", {}, h("b", { text: "Open the file " }), "from your phone's Downloads. If Android asks, allow “Install unknown apps” for your browser or Files app."),
      h("li", {}, h("b", { text: "Sign in " }), "with your Google (Gmail) account and start testing.")));
    if (demo.loginNote) wrapEl.appendChild(h("p", { class: "demo-note", text: demo.loginNote }));
    if (demo.apkSha256) wrapEl.appendChild(h("details", { class: "demo-note" },
      h("summary", { text: "Verify the download (SHA-256)" }), h("div", { class: "hash", text: demo.apkSha256 })));
    return wrapEl;
  }
  function buildDownloadArea(card) {
    var shop = demo.shopName || "Demo";
    var holder = h("div");
    card.appendChild(holder);
    function showDownload(name) { holder.innerHTML = ""; holder.appendChild(downloadBlock(name, shop)); }
    if (isUnlocked()) {
      var saved = ""; try { saved = localStorage.getItem(LS_KEY) || ""; } catch (e) {}
      showDownload(saved === "1" ? "" : saved); return;
    }
    holder.appendChild(h("div", { class: "lock-note" }, "🔒 ", "Tell us a little about you to unlock the free demo download."));
    holder.appendChild(buildLeadForm(function (name) { rememberUnlock(name); showDownload(name); }));
  }
  function cleanPhone(v) {
    var d = String(v).replace(/[^\d]/g, "");
    if (d.length === 12 && d.indexOf("91") === 0) d = d.slice(2);
    if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);
    return d;
  }
  function buildLeadForm(onSuccess) {
    var lf = demo.leadForm || {};
    var form = h("form", { class: "lead-form", novalidate: true, autocomplete: "on" });
    var fields = {};
    function row() { var r = h("div", { class: "row" }); for (var i = 0; i < arguments.length; i++) r.appendChild(arguments[i]); return r; }
    function fld(id, label, attrs, hint) {
      var input = h("input", Object.assign({ id: "lf-" + id, name: id }, attrs));
      var err = h("div", { class: "err", id: "lf-" + id + "-e", "aria-live": "polite" });
      input.setAttribute("aria-describedby", "lf-" + id + "-e");
      fields[id] = { input: input, err: err };
      return h("div", {}, h("label", { for: "lf-" + id, text: label }), input, err);
    }
    var hp = h("div", { class: "hp", "aria-hidden": "true" }, h("label", { for: "lf-site", text: "Leave this empty" }), h("input", { id: "lf-site", name: "botcheck", tabindex: "-1", autocomplete: "off" }));
    form.appendChild(row(
      fld("name", "Your name *", { type: "text", autocomplete: "name", maxlength: 80, required: true, placeholder: "e.g. Rahul Sharma" }),
      fld("phone", "Phone number *", { type: "tel", inputmode: "tel", autocomplete: "tel", maxlength: 20, required: true, placeholder: "10-digit mobile number" })));
    form.appendChild(fld("business", "Your business / purpose *", { type: "text", maxlength: 120, required: true, placeholder: "e.g. Mobile shop, electronics showroom, just exploring" }));
    form.appendChild(fld("email", "Email address *", { type: "email", inputmode: "email", autocomplete: "email", maxlength: 120, required: true, placeholder: "you@gmail.com" }));
    form.appendChild(hp);
    var status = h("div", { class: "form-status", hidden: true, role: "status" });
    var submit = h("button", { class: "btn btn-primary btn-block", type: "submit", text: "Unlock the demo download →" });
    form.appendChild(status); form.appendChild(submit);
    form.appendChild(h("p", { class: "consent" }, "We will use these details only to contact you about the demo and your app. See our ", h("a", { href: "privacy-policy.html", text: "Privacy Policy" }), "."));

    function setErr(id, msg) { fields[id].err.textContent = msg || ""; fields[id].input.classList.toggle("bad", !!msg); if (msg) fields[id].input.setAttribute("aria-invalid", "true"); else fields[id].input.removeAttribute("aria-invalid"); }
    function validate() {
      var v = {
        name: fields.name.input.value.trim(), business: fields.business.input.value.trim(),
        phone: cleanPhone(fields.phone.input.value), email: fields.email.input.value.trim()
      };
      var ok = true, first = null;
      function bad(id, m) { setErr(id, m); ok = false; if (!first) first = id; }
      v.name.length >= 2 ? setErr("name") : bad("name", "Please enter your name.");
      /^[6-9]\d{9}$/.test(v.phone) ? setErr("phone") : bad("phone", "Enter a valid 10-digit mobile number.");
      v.business.length >= 2 ? setErr("business") : bad("business", "Tell us your business or why you want to try it.");
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email) ? setErr("email") : bad("email", "Enter a valid email address.");
      if (first) fields[first].input.focus();
      return ok ? v : null;
    }
    Object.keys(fields).forEach(function (k) { fields[k].input.addEventListener("input", function () { if (fields[k].err.textContent) setErr(k); }); });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.querySelector("[name=botcheck]").value) return;      // bots
      var v = validate(); if (!v) return;
      status.hidden = true; submit.disabled = true; submit.textContent = "Sending…";
      sendLead(lf, v).then(function () { onSuccess(v.name.split(/\s+/)[0]); })
        .catch(function () {
          submit.disabled = false; submit.textContent = "Unlock the demo download →";
          status.className = "form-status err-box"; status.hidden = false; status.textContent = "";
          status.appendChild(d.createTextNode("Sorry, we could not send your details just now. Please try again, or "));
          status.appendChild(h("a", { href: waLink("Hi, I would like the demo app. Name: " + v.name + ", Business: " + v.business + ", Phone: " + v.phone + ", Email: " + v.email), target: "_blank", rel: "noopener", text: "message us on WhatsApp" }));
          status.appendChild(d.createTextNode(" and we will send it to you."));
        });
    });
    return form;
  }
  function sendLead(lf, v) {
    var when = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) + " IST";
    var subject = lf.subject || "New demo app request";
    var base = { name: v.name, business_or_purpose: v.business, phone: v.phone, email: v.email, demo_app: (demo.shopName || "") + " v" + (demo.appVersion || ""), page: location.href, requested_at: when };
    var url, body;
    if ((lf.provider || "formsubmit") === "web3forms") {
      if (!lf.web3formsKey) return Promise.reject(new Error("web3forms key missing"));
      url = "https://api.web3forms.com/submit";
      body = Object.assign({ access_key: lf.web3formsKey, subject: subject, from_name: (c.brandName || "Website") + " website" }, base);
    } else {
      var to = lf.notifyEmail || c.contactEmail;
      if (!to) return Promise.reject(new Error("no notify email"));
      url = "https://formsubmit.co/ajax/" + encodeURIComponent(to);
      body = Object.assign({ _subject: subject, _template: "table", _captcha: "false" }, base);
    }
    return fetch(url, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) {
        var okFlag = j.success === true || j.success === "true";
        if (!r.ok || !okFlag) throw new Error("send failed");
      }); });
  }
  function point(n, t, s) {
    return h("li", {}, h("span", { class: "dot", text: n }), h("span", {}, h("b", { text: t }), h("br"), s));
  }

  function setupLightbox(gal, shots) {
    var dlg = h("dialog", { class: "lightbox", "aria-label": "Screenshot viewer" });
    var img = h("img", { alt: "", width: 360, height: 740 });
    var ttl = h("b"), cap = h("span", { class: "small", style: "opacity:.8" });
    var idx = 0;
    function show(i) {
      idx = (i + shots.length) % shots.length;
      var s = shots[idx]; img.src = assetUrl(s.src); img.alt = s.title || "";
      ttl.textContent = s.title || ""; cap.textContent = s.caption || "";
    }
    var close = h("button", { class: "lb-close", type: "button", "aria-label": "Close", text: "×" });
    var prev = h("button", { type: "button", text: "← Previous" }), next = h("button", { type: "button", text: "Next →" });
    dlg.appendChild(h("div", { class: "lb-inner" }, close, h("div", { class: "phone" }, img), ttl, cap, h("div", { class: "lb-nav" }, prev, next)));
    d.body.appendChild(dlg);
    close.onclick = function () { dlg.close ? dlg.close() : dlg.removeAttribute("open"); };
    prev.onclick = function () { show(idx - 1); }; next.onclick = function () { show(idx + 1); };
    dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.classList.contains("lb-inner")) close.onclick(); });
    dlg.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") show(idx - 1); if (e.key === "ArrowRight") show(idx + 1); });
    gal.addEventListener("click", function (e) {
      var b = e.target.closest(".shot"); if (!b) return;
      show(+b.getAttribute("data-i"));
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    });
  }

  /* ---- scroll reveal ---- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else { $$(".reveal").forEach(function (el) { el.classList.add("in"); }); }

})();
