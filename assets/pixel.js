/* Ad pixels for every page. This is the ONE place to set the pixel IDs; '' loads nothing from that network.
   No advanced matching: never pass a name, phone or address to fbq or ttq. */
var PIXEL_ID = '1666472318853231';   // Meta pixel, dataset "BIMO store"
var TT_PIXEL_ID = 'DCI0C9RC77UDOF5656LG';   // TikTok pixel "BIMO store" (TikTok Ads Manager > Events)

if (PIXEL_ID) {
  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  fbq('set', 'autoConfig', false, PIXEL_ID);   // no automatic reading of buttons, links or page text
  fbq('init', PIXEL_ID);
  fbq('track', 'PageView');
}

if (TT_PIXEL_ID) {
  !function (w, d, t) {
    w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || [];
    ttq.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie', 'holdConsent', 'revokeConsent', 'grantConsent'];
    ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); }; };
    for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
    ttq.instance = function (t) { for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]); return e; };
    ttq.load = function (e, n) {
      var r = 'https://analytics.tiktok.com/i18n/pixel/events.js', o = n && n.partner;
      ttq._i = ttq._i || {}; ttq._i[e] = []; ttq._i[e]._u = r; ttq._t = ttq._t || {}; ttq._t[e] = +new Date; ttq._o = ttq._o || {}; ttq._o[e] = n || {};
      n = document.createElement('script'); n.type = 'text/javascript'; n.async = !0; n.src = r + '?sdkid=' + e + '&lib=' + t;
      e = document.getElementsByTagName('script')[0]; e.parentNode.insertBefore(n, e);
    };
    ttq.load(TT_PIXEL_ID);
    ttq.page();   // page view
  }(window, document, 'ttq');
}

/* Meta event name -> TikTok standard event name. 'Lead' (order confirmed) is TikTok's SubmitForm. */
var TT_EVENTS = { ViewContent: 'ViewContent', Contact: 'Contact', InitiateCheckout: 'InitiateCheckout', Lead: 'SubmitForm' };

function ttParams(data) {
  var p = {}, i;
  if (data.content_ids && data.content_ids.length) {
    p.contents = [];
    for (i = 0; i < data.content_ids.length; i++) p.contents.push({ content_id: String(data.content_ids[i]), content_type: 'product', content_name: data.content_name || data.content_category || '' });
  }
  if (data.content_name) p.content_name = data.content_name;
  if (data.content_category) p.content_category = data.content_category;
  if (data.content_type) p.content_type = data.content_type;
  if (typeof data.value === 'number') { p.value = data.value; p.currency = data.currency || 'EGP'; }
  if (data.quantity || data.num_items) p.quantity = data.quantity || data.num_items;
  return p;
}

window.bimoTrack = function (name, data) {
  data = data || {};
  if (window.fbq) window.fbq('track', name, data);
  if (window.ttq && TT_EVENTS[name]) window.ttq.track(TT_EVENTS[name], ttParams(data));
};
