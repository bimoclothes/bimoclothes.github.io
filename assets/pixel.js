/* Meta pixel for every page. This is the ONE place to set the pixel ID; '' loads nothing from Meta.
   No advanced matching: never pass a name, phone or address to fbq. */
var PIXEL_ID = '1666472318853231';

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
window.bimoTrack = function (name, data) { if (window.fbq) window.fbq('track', name, data || {}); };
