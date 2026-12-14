/* Store switches, shared by every page. */
window.BIMO_CONFIG = {
  SHOW_PRICES: true,                       // false = every price on every page becomes "السعر على واتساب"
  PRICES: { 1: 900, 2: 1700, 3: 2550 },    // EGP for 1, 2 and 3 sets
  PHONE: '01026829906',
  WHATSAPP: 'https://wa.me/201026829906',
  MESSENGER: 'https://m.me/bimoclothes.official',
  SITE: 'https://bimoclothes.github.io/',
  // Orders confirmed in the form are also saved to the shop's Google Form "BIMO طلبات المتجر" (store Gmail).
  // Set SHEET_URL to '' to stop saving; WhatsApp ordering keeps working.
  SHEET_URL: 'https://docs.google.com/forms/d/e/1FAIpQLSdSrbyGUEIpj46XL--Ce96WZC1j4ftFtlBLb7J8o5OT-IsucQ/formResponse',
  SHEET_FIELDS: {
    name: 'entry.1570805532', phone: 'entry.521826675', phone2: 'entry.356047653', gov: 'entry.1166021495', address: 'entry.891593874',
    sets: 'entry.432388094', count: 'entry.152697513', total: 'entry.191605350', lang: 'entry.157208656'
  }
};
