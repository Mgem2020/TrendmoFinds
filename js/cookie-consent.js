/* Trendmo Finds: cookie consent (no dependencies) */
(function () {
  "use strict";

  var KEY = "cookieConsent";
  var defaults = { status: "custom", necessary: true, analytics: false, marketing: false };
  var state = null;
  var lastFocused = null;

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var p = JSON.parse(raw);
      if (p && typeof p === "object") {
        return {
          status: p.status || (p.analytics && p.marketing ? "accepted" : (p.analytics || p.marketing ? "custom" : "rejected")),
          necessary: true,
          analytics: p.analytics === true,
          marketing: p.marketing === true
        };
      }
    } catch (e) {}
    return null;
  }

  function save(pref) {
    var s = {
      status: pref.analytics && pref.marketing ? "accepted" : (pref.analytics || pref.marketing ? "custom" : "rejected"),
      necessary: true,
      analytics: !!pref.analytics,
      marketing: !!pref.marketing
    };
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
    state = s;
    return s;
  }

  function apply(s) {
    var c = s || state || defaults;
    window.__cookieConsentState = c;
    window.__cookieConsentEnabled = !!c.analytics;
    window.__cookieConsentStatus = c.status;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "update", {
      ad_storage: c.marketing ? "granted" : "denied",
      analytics_storage: c.analytics ? "granted" : "denied",
      ad_user_data: c.marketing ? "granted" : "denied",
      ad_personalization: c.marketing ? "granted" : "denied"
    });
    window.dataLayer.push({ event: c.analytics ? "cookie_consent_granted" : "cookie_consent_denied", analytics: c.analytics, marketing: c.marketing });
  }

  function build() {
    if (document.getElementById("cookieConsentBanner")) return;

    var banner = document.createElement("div");
    banner.id = "cookieConsentBanner";
    banner.className = "cookie-consent-banner";
    banner.hidden = true;
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Cookie consent");
    banner.innerHTML =
      '<div class="cookie-consent-content">' +
        '<div class="cookie-consent-text">' +
          "<h2>Cookies on Trendmo Finds</h2>" +
          "<p>We use cookies for site analytics and to measure affiliate clicks. Nothing that identifies you is set until you accept. Read our <a href=\"/privacy-policy\" class=\"cookie-policy-link\">privacy policy</a>.</p>" +
        "</div>" +
        '<div class="cookie-consent-actions">' +
          '<button type="button" class="cookie-btn reject" data-action="reject">Reject non-essential</button>' +
          '<button type="button" class="cookie-btn secondary" data-action="settings">Settings</button>' +
          '<button type="button" class="cookie-btn primary" data-action="accept">Accept all</button>' +
        "</div>" +
      "</div>";
    document.body.appendChild(banner);

    var modal = document.createElement("div");
    modal.id = "cookieConsentModal";
    modal.className = "cookie-consent-modal";
    modal.hidden = true;
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "cookieConsentTitle");
    modal.innerHTML =
      '<div class="cookie-consent-modal-backdrop" data-action="close"></div>' +
      '<div class="cookie-consent-modal-dialog" tabindex="-1">' +
        '<button type="button" class="cookie-modal-close" aria-label="Close cookie settings" data-action="close">&times;</button>' +
        '<h2 id="cookieConsentTitle">Cookie settings</h2>' +
        '<p>Choose what this site may use. You can change this at any time from the footer. See our <a href="/privacy-policy" class="cookie-policy-link">privacy policy</a>.</p>' +
        '<div class="cookie-option-card"><div class="cookie-option-card-header"><div>' +
          "<h3>Necessary cookies</h3><p>Required for the site to work. These cannot be turned off.</p>" +
          '</div><span class="cookie-option-badge">Always on</span></div></div>' +
        '<div class="cookie-option-card"><div class="cookie-option-card-header"><div>' +
          "<h3>Analytics</h3><p>Google Analytics, so we can see which guides are read.</p>" +
          '</div><label class="cookie-switch" for="analyticsToggle"><input id="analyticsToggle" type="checkbox" role="switch" aria-label="Enable analytics cookies">' +
          '<span class="cookie-switch-track" aria-hidden="true"></span></label></div></div>' +
        '<div class="cookie-option-card"><div class="cookie-option-card-header"><div>' +
          "<h3>Marketing</h3><p>Affiliate click tracking and, if we add advertising later, ad personalisation.</p>" +
          '</div><label class="cookie-switch" for="marketingToggle"><input id="marketingToggle" type="checkbox" role="switch" aria-label="Enable marketing cookies">' +
          '<span class="cookie-switch-track" aria-hidden="true"></span></label></div></div>' +
        '<div class="cookie-modal-actions">' +
          '<button type="button" class="cookie-btn secondary" data-action="cancel">Cancel</button>' +
          '<button type="button" class="cookie-btn primary" data-action="save">Save preferences</button>' +
        "</div>" +
      "</div>";
    document.body.appendChild(modal);
  }

  function openModal() {
    var modal = document.getElementById("cookieConsentModal");
    if (!modal) return;
    lastFocused = document.activeElement;
    var a = modal.querySelector("#analyticsToggle");
    var m = modal.querySelector("#marketingToggle");
    if (a) a.checked = !!(state && state.analytics);
    if (m) m.checked = !!(state && state.marketing);
    modal.hidden = false;
    document.body.classList.add("cookie-modal-open");
    var btn = modal.querySelector(".cookie-modal-close");
    if (btn) btn.focus();
  }

  function closeModal() {
    var modal = document.getElementById("cookieConsentModal");
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("cookie-modal-open");
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  function hideBanner() {
    var b = document.getElementById("cookieConsentBanner");
    if (!b) return;
    b.classList.remove("is-visible");
    b.hidden = true;
  }

  function bind() {
    var banner = document.getElementById("cookieConsentBanner");
    var modal = document.getElementById("cookieConsentModal");
    if (banner) {
      banner.addEventListener("click", function (e) {
        var b = e.target.closest("button[data-action]");
        if (!b) return;
        var action = b.getAttribute("data-action");
        if (action === "accept") { apply(save({ analytics: true, marketing: true })); hideBanner(); }
        else if (action === "reject") { apply(save({ analytics: false, marketing: false })); hideBanner(); }
        else if (action === "settings") { openModal(); }
      });
    }
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target.matches('[data-action="close"]')) { closeModal(); return; }
        if (e.target.closest("a.cookie-policy-link")) return;
        var b = e.target.closest("button[data-action]");
        if (!b) return;
        var action = b.getAttribute("data-action");
        if (action === "cancel") { closeModal(); }
        else if (action === "save") {
          var a = modal.querySelector("#analyticsToggle");
          var m = modal.querySelector("#marketingToggle");
          apply(save({ analytics: !!(a && a.checked), marketing: !!(m && m.checked) }));
          closeModal();
          hideBanner();
        }
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !modal.hidden) { e.preventDefault(); closeModal(); }
      });
    }
    var link = document.querySelector("a[data-cookie-preferences]");
    if (link) {
      link.addEventListener("click", function (e) { e.preventDefault(); openModal(); });
    }
  }

  function init() {
    build();
    bind();
    state = read() || defaults;
    apply(state);
    var banner = document.getElementById("cookieConsentBanner");
    if (banner && !read()) {
      banner.hidden = false;
      setTimeout(function () { banner.classList.add("is-visible"); }, 120);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
