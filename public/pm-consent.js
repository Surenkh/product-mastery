(function () {
  'use strict';
  if (window.__pmConsentScriptLoaded) return;
  window.__pmConsentScriptLoaded = true;

  var KEY = 'pm_ga_consent_v1';
  var MEASUREMENT_ID = 'G-SRJ6PRJ5EE';

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
  });

  if (typeof window.__pmLoadAnalytics !== 'function') {
    window.__pmLoadAnalytics = function () {
      if (window.__pmAnalyticsLoaded) return;
      window.__pmAnalyticsLoaded = true;
      var script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
      document.head.appendChild(script);
      window.gtag('js', new Date());
      window.gtag('config', MEASUREMENT_ID, { send_page_view: false });
      window.__pmAutoPageViewUrl = window.location.href;
    };
  }

  function readConsent() {
    try {
      return window.localStorage.getItem(KEY);
    } catch (error) {
      return null;
    }
  }

  function saveConsent(value) {
    try {
      window.localStorage.setItem(KEY, value);
    } catch (error) {
      // Consent still applies for this page view if storage is unavailable.
    }
  }

  function setConsent(value) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('consent', 'update', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: value,
    });
    try {
      window.dispatchEvent(
        new CustomEvent('pm-consent-changed', {
          detail: { granted: value === 'granted' },
        })
      );
    } catch (error) {
      // CustomEvent is available in supported browsers.
    }
  }

  function grantAnalytics() {
    setConsent('granted');
    if (typeof window.__pmLoadAnalytics === 'function') window.__pmLoadAnalytics();
  }

  function ensureBanner() {
    var existing = document.getElementById('pm-consent');
    if (existing) return existing;
    var banner = document.createElement('div');
    banner.id = 'pm-consent';
    banner.className = 'pm-consent';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Analytics cookie consent');
    banner.setAttribute('aria-live', 'polite');
    banner.hidden = true;
    banner.innerHTML =
      '<p>Optional analytics cookies help us improve. Nothing non-essential loads unless you accept. ' +
      '<a href="/privacy.html">Privacy Policy</a></p>' +
      '<div class="pm-consent-actions">' +
      '<button type="button" class="pm-consent-decline" id="pm-consent-decline">Decline</button>' +
      '<button type="button" class="pm-consent-accept" id="pm-consent-accept">Accept analytics</button>' +
      '</div>';
    document.body.appendChild(banner);
    var accept = banner.querySelector('#pm-consent-accept');
    if (accept) {
      accept.addEventListener('click', function () {
        saveConsent('granted');
        grantAnalytics();
        banner.hidden = true;
      });
    }
    var decline = banner.querySelector('#pm-consent-decline');
    if (decline) {
      decline.addEventListener('click', function () {
        saveConsent('denied');
        setConsent('denied');
        banner.hidden = true;
      });
    }
    return banner;
  }

  function init() {
    var banner = ensureBanner();
    var stored = readConsent();
    if (stored === 'granted') {
      grantAnalytics();
      banner.hidden = true;
    } else if (stored === 'denied') {
      banner.hidden = true;
    } else {
      banner.hidden = false;
    }
  }

  window.pmOpenConsent = function () {
    var banner = ensureBanner();
    if (banner) banner.hidden = false;
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
