/* BIMO store: language, menu, order form, WhatsApp and Messenger buttons, photo viewer, structured data.
   Personal data leaves the page only when the visitor confirms or sends an order: "Confirm order" saves it to the
   shop's Google Form and writes it into a WhatsApp message. Nothing personal is kept on the device;
   localStorage holds the language choice only. */
(function () {
  'use strict';
  var C = window.BIMO_CONFIG;
  var root = document.documentElement;
  var lang = root.lang === 'en' ? 'en' : 'ar';
  var track = window.bimoTrack || function () {};

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var icon = function (id) { return '<svg aria-hidden="true" focusable="false"><use href="#i-' + id + '"></use></svg>'; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- data ---------- */
  /* catalog:start (written by build_store_pages.py from store_catalog.py; edit it there) */
  var TYPES = {"hoodie": {"ar": "هودي", "en": "Hoodie"}, "round": {"ar": "بيمو راوند", "en": "BIMO Round"}};
  var TFULL = {"hoodie": {"ar": "طقم هودي", "en": "Hoodie set"}, "round": {"ar": "طقم بيمو راوند", "en": "BIMO Round Set"}};
  var ORDER = {"hoodie": ["maroon", "beige", "grey"], "round": ["round-black", "round-navy", "round-grey", "round-burgundy"]};
  var COLORS = {
    "maroon": {"type": "hoodie", "ar": "نبيتي × إسود", "en": "Burgundy × Black", "a": "#7E1B30", "b": "#141414", "cover": "m1", "sku": "bimo-set-maroon", "photos": ["m1", "m17", "m2", "m3", "m19", "m18", "m12", "m13", "m4", "m14", "m15", "m5", "m11", "m6", "m7", "m8", "m9", "m16", "m20", "m10"]},
    "beige": {"type": "hoodie", "ar": "بيج × بني", "en": "Beige × Brown", "a": "#D6BC92", "b": "#4E362B", "cover": "b2", "sku": "bimo-set-beige", "photos": ["b1", "b2", "b3", "b6", "b4", "b5", "b7", "b8", "b9"]},
    "grey": {"type": "hoodie", "ar": "رمادي × كحلي", "en": "Grey × Navy", "a": "#C9CCD1", "b": "#1D2845", "cover": "g1", "sku": "bimo-set-grey", "photos": ["g1", "g12", "g2", "g13", "g3", "g5", "g11", "g14", "g4", "g10", "g6", "g7", "g8", "g9"]},
    "round-black": {"type": "round", "ar": "أسود", "en": "Black", "a": "#262626", "b": "#0F0F0F", "cover": "k1", "sku": "bimo-round-black", "photos": ["k1", "k2", "k3", "k4", "k5", "k6", "k7"]},
    "round-navy": {"type": "round", "ar": "كحلي", "en": "Indigo blue", "a": "#3E5C8E", "b": "#141414", "cover": "n1", "sku": "bimo-round-navy", "photos": ["n1", "n2", "n3", "n4", "n5", "n6"]},
    "round-grey": {"type": "round", "ar": "رمادي فاتح", "en": "Light grey", "a": "#CDD0D3", "b": "#141414", "cover": "l2", "sku": "bimo-round-grey", "photos": ["l2", "l1", "l3", "l4", "l5", "l6", "l7", "l8"]},
    "round-burgundy": {"type": "round", "ar": "نبيتي", "en": "Burgundy", "a": "#6E1829", "b": "#141414", "cover": "u1", "sku": "bimo-round-burgundy", "photos": ["u1", "u2"]}
  };
  /* catalog:end */
  var SIZES = [['L', '55-70'], ['XL', '70-85'], ['2XL', '85-100'], ['3XL', '100-125'], ['125+', '']];
  var GOVS = [['القاهرة', 'Cairo'], ['الجيزة', 'Giza'], ['الإسكندرية', 'Alexandria'], ['القليوبية', 'Qalyubia'], ['الدقهلية', 'Dakahlia'], ['الشرقية', 'Sharqia'], ['الغربية', 'Gharbia'], ['المنوفية', 'Monufia'], ['البحيرة', 'Beheira'], ['كفر الشيخ', 'Kafr El Sheikh'], ['دمياط', 'Damietta'], ['بورسعيد', 'Port Said'], ['الإسماعيلية', 'Ismailia'], ['السويس', 'Suez'], ['الفيوم', 'Faiyum'], ['بني سويف', 'Beni Suef'], ['المنيا', 'Minya'], ['أسيوط', 'Assiut'], ['سوهاج', 'Sohag'], ['قنا', 'Qena'], ['الأقصر', 'Luxor'], ['أسوان', 'Aswan'], ['البحر الأحمر', 'Red Sea'], ['الوادي الجديد', 'New Valley'], ['مطروح', 'Matrouh'], ['شمال سيناء', 'North Sinai'], ['جنوب سيناء', 'South Sinai']];

  var T = {
    ar: {
      ask: 'السعر على واتساب', egp: ' جنيه', save: 'توفر ', total: 'الإجمالي', free: 'التوصيل', freeVal: 'مجاني', days: 'مدة التوصيل', daysVal: 'من يوم لـ 3 أيام', pay: 'الدفع', payVal: 'كاش عند الاستلام',
      photoOf: function (c, i) { return 'BIMO ' + c + '، صورة ' + i; }, photoN: function (i) { return 'صورة ' + i; }, photos: 'صور اللون المختار', prev: 'الصورة اللي قبلها', next: 'الصورة اللي بعدها',
      s1: 'اختار العرض', s2: 'النوع واللون والمقاس', type: 'نوع الطقم', hoodieHint: 'بكابيشون', roundHint: 'من غير كابيشون', s3: 'بيانات التوصيل', one: 'طقم واحد', two: 'طقمين', three: '3 أطقم', set: 'طقم ', color: 'اللون', size: 'المقاس (حسب الوزن)', over: 'فوق 125', kg: 'كيلو', noSize: 'محتاج مساعدة في المقاس', sizeWord: 'مقاس ', overMsg: 'وزن فوق 125 كيلو',
      weight: 'مش عارف مقاسك؟ اكتب وزنك بالكيلو', weightPh: 'مثلاً 80', low: 'المقاسات بتبدأ من 55 كيلو. ابعت وزنك على واتساب ونقولك.', high: 'بنلبّسك. ابعت الطلب ونأكد معاك المقاس.', yours: 'مقاسك ',
      name: 'الاسم بالكامل', phone: 'رقم الموبايل', phone2: 'موبايل تاني (اختياري)', gov: 'المحافظة', govPick: 'اختار المحافظة', address: 'العنوان بالتفصيل', addressPh: 'المنطقة، الشارع، رقم العمارة والدور، وأي علامة مميزة', phonePh: '01xxxxxxxxx',
      confirm: 'أكد الطلب', confirmNote: 'هيفتح واتساب وطلبك مكتوب جاهز. دوس إرسال هناك علشان يوصلنا.', or: 'أو اطلب بالطريقة اللي تريحك', wa: 'اطلب على واتساب', mn: 'ماسنجر', call: 'اتصل بينا',
      eName: 'اكتب اسمك.', ePhone: 'اكتب رقم موبايل مصري صحيح: 11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015.', eGov: 'اختار المحافظة.', eAddress: 'اكتب العنوان بالتفصيل.', eSize: 'اختار المقاس.', eForm: 'راجع الخانات اللي عليها ملاحظة.',
      sentTitle: 'لسه خطوة واحدة', sentText: 'دوس إرسال في واتساب علشان نأكد طلبك.', again: 'افتح واتساب تاني', copyMn: 'انسخ الطلب وابعته ماسنجر', noOpen: 'واتساب ما فتحش؟ انسخ الطلب لماسنجر أو اتصل على ',
      privacy: 'لما تدوس «أكد الطلب» بياناتك بتتحفظ في حساب Google الخاص بالمتجر علشان الأوردر بس.', privacyLink: 'الخصوصية',
      bulk: 'عايز 4 أطقم أو أكتر، أو لمحل أو مجموعة؟', bulkBtn: 'سعر الجملة على واتساب', was: 'بدل ',
      intro: 'السلام عليكم، عايز أطلب من BIMO:', introForm: 'السلام عليكم، ده طلبي من موقع BIMO:', setLine: function (n, ty, c, s) { return '• طقم ' + (n ? n + ': ' : '') + ty + '، ' + c + '، ' + s; },
      mQty: 'العدد: ', mTotal: 'الإجمالي: ', mFree: ' (التوصيل مجاني)', mPay: 'الدفع: كاش عند الاستلام', mName: 'الاسم: ', mPhone: 'الموبايل: ', mPhone2: 'موبايل تاني: ', mGov: 'المحافظة: ', mAddress: 'العنوان: ', mWeight: 'وزني: ',
      dTitle: 'ابعت طلبك على ماسنجر', dText: 'ماسنجر مش بيكتب الرسالة لوحده: انسخها من هنا، والصقها في المحادثة، ودوس إرسال.', dCopyOpen: 'انسخ وافتح ماسنجر', dCopy: 'انسخ بس', dDone: 'الرسالة اتنسخت. الصقها في ماسنجر وابعت.', dFail: 'المتصفح منع النسخ. دوس مطوّل على النص وحدد الكل وانسخه.', dMsg: 'نص رسالتك', close: 'اقفل',
      addSet: 'ضيف طقم كمان', removeSet: 'شيل الطقم ده', forSet: 'بتختار للطقم رقم', picked: function (n, w) { return 'طقم ' + n + ': ' + w; }, seeOrder: 'شوف الطلب', pickColor: 'اختار اللون ده',
      menu: 'القائمة', zoom: 'صورة مكبرة', order: 'اطلب ', choose: 'اختار المقاس واطلب', lbMsg: function (c) { return 'السلام عليكم، عجبتني صورة ' + c + ' من BIMO وعايز أطلبه.'; },
      pName: 'طقم هودي وبنطلون رجالي BIMO', pDesc: 'طقم رجالي هودي بكابيشون وبنطلون، قطن 100%، متعالج ضد الوبر والانكماش.', material: 'قطن 100%',
      pNameR: 'طقم بيمو راوند رجالي: سويت شيرت راوند + بنطلون', pDescR: 'طقم بيمو راوند رجالي: سويت شيرت راوند بياقة مستديرة من غير كابيشون وبنطلون أسود، قطن 100%، متعالج ضد الوبر والانكماش.'
    },
    en: {
      ask: 'Price on WhatsApp', egp: ' EGP', save: 'Save ', total: 'Total', free: 'Delivery', freeVal: 'Free', days: 'Delivery time', daysVal: '1 to 3 days', pay: 'Payment', payVal: 'Cash on delivery',
      photoOf: function (c, i) { return 'BIMO ' + c + ', photo ' + i; }, photoN: function (i) { return 'Photo ' + i; }, photos: 'Photos of the chosen colour', prev: 'Previous photo', next: 'Next photo',
      s1: 'Choose your offer', s2: 'Type, colour and size', type: 'Type of set', hoodieHint: 'with a hood', roundHint: 'no hood', s3: 'Delivery details', one: '1 set', two: '2 sets', three: '3 sets', set: 'Set ', color: 'Colour', size: 'Size (by body weight)', over: 'Over 125', kg: 'kg', noSize: 'I need help with the size', sizeWord: 'size ', overMsg: 'weight over 125 kg',
      weight: 'Not sure of your size? Type your weight in kg', weightPh: 'e.g. 80', low: 'Sizes start at 55 kg. Send us your weight on WhatsApp and we will tell you.', high: 'We have a size for you. Send the order and we will confirm it.', yours: 'Your size is ',
      name: 'Full name', phone: 'Mobile number', phone2: 'Second mobile (optional)', gov: 'Governorate', govPick: 'Choose a governorate', address: 'Full address', addressPh: 'Area, street, building and floor, and a nearby landmark', phonePh: '01xxxxxxxxx',
      confirm: 'Confirm order', confirmNote: 'WhatsApp opens with your order already written. Press send there so it reaches us.', or: 'Or order whichever way suits you', wa: 'Order on WhatsApp', mn: 'Messenger', call: 'Call us',
      eName: 'Please type your name.', ePhone: 'Enter a valid Egyptian mobile: 11 digits starting with 010, 011, 012 or 015.', eGov: 'Please choose a governorate.', eAddress: 'Please type your full address.', eSize: 'Please choose a size.', eForm: 'Please check the highlighted fields.',
      sentTitle: 'One more step', sentText: 'Press send in WhatsApp so we can confirm your order.', again: 'Open WhatsApp again', copyMn: 'Copy the order for Messenger', noOpen: 'WhatsApp did not open? Copy the order to Messenger or call ',
      privacy: 'When you press Confirm order your details are saved in the shop\'s Google account, for this order only.', privacyLink: 'Privacy',
      bulk: 'Need 4 sets or more, for a shop or a group?', bulkBtn: 'Wholesale price on WhatsApp', was: 'instead of ',
      intro: 'Hello, I would like to order from BIMO:', introForm: 'Hello, here is my order from the BIMO website:', setLine: function (n, ty, c, s) { return '• Set ' + (n ? n + ': ' : '') + ty + ', ' + c + ', ' + s; },
      mQty: 'Quantity: ', mTotal: 'Total: ', mFree: ' (free delivery)', mPay: 'Payment: cash on delivery', mName: 'Name: ', mPhone: 'Mobile: ', mPhone2: 'Second mobile: ', mGov: 'Governorate: ', mAddress: 'Address: ', mWeight: 'My weight: ',
      dTitle: 'Send your order on Messenger', dText: 'Messenger does not fill in the message for you: copy it here, paste it into the chat and press send.', dCopyOpen: 'Copy and open Messenger', dCopy: 'Copy only', dDone: 'Copied. Paste it in Messenger and send.', dFail: 'Your browser blocked copying. Press and hold the text, select all and copy it.', dMsg: 'Your message', close: 'Close',
      addSet: 'Add another set', removeSet: 'Remove this set', forSet: 'Choosing for set', picked: function (n, w) { return 'Set ' + n + ': ' + w; }, seeOrder: 'See the order', pickColor: 'Choose this colour',
      menu: 'Menu', zoom: 'Enlarged photo', order: 'Order ', choose: 'Choose size and order', lbMsg: function (c) { return 'Hello, I like the photo of the ' + c + ' from BIMO and I would like to order it.'; },
      pName: 'BIMO men\'s hoodie and trousers set', pDesc: 'Men\'s hooded sweatshirt and trousers set, 100% cotton, treated against pilling and shrinking.', material: '100% cotton',
      pNameR: 'BIMO Round Set for men: crew-neck sweatshirt + trousers', pDescR: 'BIMO Round Set for men: a crew-neck sweatshirt without a hood and black trousers, 100% cotton, treated against pilling and shrinking.'
    }
  };
  var BULK = {
    ar: 'السلام عليكم، عايز أعرف سعر الجملة من BIMO.\nالكمية: \nالنوع (هودي أو بيمو راوند): \nالألوان: \nالمقاسات: \nالمحافظة: ',
    en: 'Hello, I would like the BIMO wholesale price.\nQuantity: \nType (hoodie or BIMO Round): \nColours: \nSizes: \nGovernorate: '
  };
  var t = function () { return T[lang]; };
  var cname = function (k) { return COLORS[k][lang]; };
  var tname = function (k) { return TYPES[COLORS[k].type][lang]; };
  /* a colour on its own is ambiguous (the burgundy BIMO Round vs the burgundy hoodie): name the type for BIMO Round sets */
  var lname = function (k) { return COLORS[k].type === 'round' ? TYPES.round[lang] + ' ' + cname(k) : cname(k); };
  var firstOf = function (ty) { return ORDER[ty][0]; };
  var money = function (n) { return n + t().egp; };
  var oldOf = function (n) { return C.OLD && C.OLD[n] > C.PRICES[n] ? C.OLD[n] : 0; };
  var priceText = function (n) { return C.SHOW_PRICES ? money(C.PRICES[n]) + (oldOf(n) ? ' ' + t().was + money(oldOf(n)) : '') : t().ask; };
  var sizeText = function (s) { return !s ? t().noSize : s === '125+' ? t().overMsg : t().sizeWord + s; };
  var dot = function (k) { return '<span class="dot" style="--a:' + COLORS[k].a + ';--b:' + COLORS[k].b + '"></span>'; };

  /* ---------- order state (no personal data here) ---------- */
  var params = {};
  location.search.slice(1).split('&').forEach(function (p) { var kv = p.split('='); params[kv[0]] = kv[1]; });
  var state = { active: 0, qty: 1, sets: [{ type: 'hoodie', color: 'maroon', size: '' }, { type: 'hoodie', color: 'beige', size: '' }, { type: 'hoodie', color: 'grey', size: '' }], touched: false, picked: false };
  if (COLORS[params.color]) { state.sets[0].color = params.color; state.sets[0].type = COLORS[params.color].type; state.touched = state.picked = true; }
  else if (ORDER[params.type]) { state.sets[0].type = params.type; state.sets[0].color = firstOf(params.type); state.touched = true; }
  if (/^[123]$/.test(params.qty)) { state.qty = +params.qty; state.touched = true; }

  var form = null;
  function fieldValue(n) { var f = form && form.elements[n]; return f ? f.value.trim() : ''; }

  function digits(s) {
    return String(s).replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 0x660; })
      .replace(/[۰-۹]/g, function (d) { return d.charCodeAt(0) - 0x6F0; });
  }
  function phoneNorm(s) {
    var p = digits(s).replace(/[^0-9+]/g, '');
    p = p.replace(/^(\+20|0020)0?/, '0').replace(/^20(?=1[0125]\d{8}$)/, '0');
    return p;
  }
  var phoneOk = function (s) { return /^01[0125]\d{8}$/.test(phoneNorm(s)); };

  function orderMessage(intro, personal) {
    var s = t(), lines = [intro || s.intro];
    for (var i = 0; i < state.qty; i++) lines.push(s.setLine(state.qty > 1 ? i + 1 : 0, tname(state.sets[i].color), cname(state.sets[i].color), sizeText(state.sets[i].size)));
    lines.push(s.mQty + state.qty);
    if (C.SHOW_PRICES) lines.push(s.mTotal + priceText(state.qty) + s.mFree);
    lines.push(s.mPay);
    if (fieldValue('weight')) lines.push(s.mWeight + digits(fieldValue('weight')) + ' ' + s.kg);
    var gov = fieldValue('gov');
    if (gov !== '') gov = GOVS[+gov][lang === 'en' ? 1 : 0];
    if (personal) {
      if (fieldValue('cname')) lines.push(s.mName + fieldValue('cname'));
      if (fieldValue('phone')) lines.push(s.mPhone + phoneNorm(fieldValue('phone')));
      if (fieldValue('phone2')) lines.push(s.mPhone2 + phoneNorm(fieldValue('phone2')));
    }
    if (gov) lines.push(s.mGov + gov);
    if (personal && fieldValue('address')) lines.push(s.mAddress + fieldValue('address'));
    return lines.join('\n');
  }
  var waLink = function (msg) { return C.WHATSAPP + '?text=' + encodeURIComponent(msg); };

  /* ---------- the message behind every order button ---------- */
  var GENERIC = { header: 1, hero: 1, 'sticky-bar': 1, 'float': 1, footer: 1, final: 1 };
  function ownMessage(a) { return a.getAttribute(lang === 'en' ? 'data-msg-en' : 'data-msg') || (lang === 'en' ? 'Hello, I would like to order a BIMO set.' : 'السلام عليكم، عايز أطلب طقم BIMO.'); }
  function withPrice(msg, qty) {
    if (!qty || !C.SHOW_PRICES) return msg;
    return msg + (lang === 'en' ? ' Price: ' : ' السعر: ') + priceText(qty);
  }
  function messageFor(a) {
    var src = a.getAttribute('data-src');
    if (src === 'builder') return orderMessage('', true);
    if (state.touched && GENERIC[src]) return orderMessage();
    return withPrice(ownMessage(a), +a.getAttribute('data-offer'));
  }
  function refreshLinks() {
    $$('a[data-wa]').forEach(function (a) {
      a.href = waLink(a.getAttribute('data-src') === 'builder' ? orderMessage() : messageFor(a));   // typed details are added on click only
    });
  }

  /* ---------- pixel data ---------- */
  function eventData(a, channel) {
    var src = a.getAttribute('data-src') || 'link';
    var fromOrder = src === 'builder' || (state.touched && GENERIC[src]);
    var color = a.getAttribute('data-color') || (fromOrder ? state.sets[state.active].color : '');
    var size = a.getAttribute('data-size') || (fromOrder ? state.sets[state.active].size : '');
    var qty = +a.getAttribute('data-offer') || (fromOrder ? state.qty : 0);
    var d = { content_name: src, content_category: color ? COLORS[color].type + ' set' : 'hoodie or round set', method: channel };
    if (color) { d.color = COLORS[color].en; d.set_type = COLORS[color].type; }
    if (size) d.size = size;
    if (qty) d.quantity = qty;
    return d;
  }
  function orderData() {
    var ids = [];
    var kinds = {};
    for (var i = 0; i < state.qty; i++) { ids.push(COLORS[state.sets[i].color].sku); kinds[COLORS[state.sets[i].color].type] = 1; }
    return { content_type: 'product', content_ids: ids, content_category: Object.keys(kinds).sort().join(' and ') + ' set', num_items: state.qty, value: C.PRICES[state.qty], currency: 'EGP' };
  }
  function viewColor(k) {
    var d = { content_type: 'product', content_ids: [COLORS[k].sku], content_name: COLORS[k].type === 'round' ? 'BIMO Round ' + COLORS[k].en : COLORS[k].en, content_category: COLORS[k].type + ' set' };
    if (C.SHOW_PRICES) { d.value = C.PRICES[1]; d.currency = 'EGP'; }
    track('ViewContent', d);
  }

  /* ---------- dialogs ---------- */
  function openDialog(d) {
    if (d.showModal) d.showModal(); else { d.setAttribute('open', ''); d.classList.add('no-modal'); }
  }
  function closeDialog(d) { if (d.close) d.close(); else d.removeAttribute('open'); }

  function copyText(text, box) {
    var old = function () {
      var ok = false;
      try { box.focus(); box.select(); box.setSelectionRange(0, text.length); ok = document.execCommand('copy'); } catch (e) { ok = false; }
      return ok ? Promise.resolve() : Promise.reject(new Error('blocked'));
    };
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).catch(old);
    return old();
  }

  var copyDlg = null, copySource = null;
  function messengerDialog(msg, source) {
    var s = t();
    if (copyDlg) copyDlg.parentNode.removeChild(copyDlg);
    copyDlg = document.createElement('dialog');
    copyDlg.className = 'sheet';
    copyDlg.setAttribute('aria-labelledby', 'mnTitle');
    copyDlg.innerHTML = '<h2 id="mnTitle">' + s.dTitle + '</h2><p>' + s.dText + '</p>' +
      '<label class="sr" for="mnText">' + s.dMsg + '</label><textarea class="field" id="mnText" readonly rows="7" dir="auto"></textarea>' +
      '<p class="hint" role="status" id="mnStatus"></p>' +
      '<a class="btn btn-mn btn-block" id="mnGo" target="_blank" rel="noopener" href="' + C.MESSENGER + '">' + icon('mn') + s.dCopyOpen + '</a>' +
      '<div class="row"><button type="button" class="btn btn-line" id="mnCopy">' + s.dCopy + '</button><button type="button" class="btn btn-line" id="mnClose">' + s.close + '</button></div>';
    document.body.appendChild(copyDlg);
    var box = $('#mnText', copyDlg), status = $('#mnStatus', copyDlg);
    box.value = msg;
    copySource = source;
    var copy = function () { copyText(msg, box).then(function () { status.textContent = t().dDone; }, function () { status.textContent = t().dFail; box.focus(); box.select(); }); };
    $('#mnGo', copyDlg).addEventListener('click', function () { track('Contact', eventData(copySource, 'messenger')); copy(); });
    $('#mnCopy', copyDlg).addEventListener('click', copy);
    $('#mnClose', copyDlg).addEventListener('click', function () { closeDialog(copyDlg); });
    openDialog(copyDlg);
  }

  /* ---------- order form ---------- */
  var mount = $('[data-order]');
  var checkoutStarted = false, leadSent = '', lastSubmit = 0, slide = 0;

  function initCheckout() {
    if (checkoutStarted) return;
    checkoutStarted = true;
    track('InitiateCheckout', orderData());
  }

  function renderOrder() {
    if (!mount) return;
    var s = t(), keep = {};
    if (form) ['cname', 'phone', 'phone2', 'gov', 'address', 'weight'].forEach(function (n) { keep[n] = form.elements[n].value; });
    var field = function (n, label, attrs, tag) {
      var control = tag === 'select'
        ? '<select class="field" id="f-' + n + '" name="' + n + '" ' + attrs + '><option value="">' + s.govPick + '</option>' + GOVS.map(function (g, i) { return '<option value="' + i + '">' + g[lang === 'en' ? 1 : 0] + '</option>'; }).join('') + '</select>'
        : tag === 'textarea' ? '<textarea class="field" id="f-' + n + '" name="' + n + '" rows="3" ' + attrs + '></textarea>'
          : '<input class="field" id="f-' + n + '" name="' + n + '" ' + attrs + '>';
      return '<div class="f"><label for="f-' + n + '">' + label + '</label>' + control + '<p class="err" id="e-' + n + '"></p></div>';
    };
    var pick = function (n, label) {
      var save = oldOf(n) ? oldOf(n) - C.PRICES[n] : 0;
      return '<label class="pick"><input type="radio" name="qty" value="' + n + '"><span class="box"><span class="pick-name">' + label + '</span>' +
        (C.SHOW_PRICES ? '<span class="pick-price">' + money(C.PRICES[n]) + (oldOf(n) ? ' <s style="opacity:.6;font-weight:600">' + money(oldOf(n)) + '</s>' : '') + '</span>' + (save ? '<span class="pick-save">' + s.save + money(save) + '</span>' : '') : '') + '</span></label>';
    };
    mount.innerHTML =
      '<div class="builder"><div class="gallery"><div class="viewer"><div class="track" id="track" tabindex="0" role="group" aria-label="' + s.photos + '"></div>' +
      '<button type="button" class="arrow prev" id="prev" aria-label="' + s.prev + '">' + icon('chev') + '</button>' +
      '<button type="button" class="arrow next" id="next" aria-label="' + s.next + '">' + icon('chev') + '</button>' +
      '<span class="count" id="count"></span></div><div class="thumbs" id="thumbs"></div>' +
      '<div class="gcolors" role="group" aria-label="' + s.color + '">' + Object.keys(ORDER).map(function (ty) { return '<div class="gtype"><b>' + TYPES[ty][lang] + '</b>' + ORDER[ty].map(function (k) { return '<button type="button" data-pick-color="' + k + '">' + dot(k) + '<span>' + cname(k) + '</span></button>'; }).join('') + '</div>'; }).join('') + '</div></div>' +
      '<form id="orderForm" class="panel" novalidate>' +
      '<fieldset class="step"><legend><span class="num">1</span>' + s.s1 + '</legend><div class="picks">' + pick(1, s.one) + pick(2, s.two) + pick(3, s.three) + '</div>' +
      '<div class="bulk"><p>' + s.bulk + '</p><a class="btn btn-wa btn-sm btn-block" href="' + C.WHATSAPP + '" data-wa data-src="wholesale" data-msg="' + esc(BULK.ar) + '" data-msg-en="' + esc(BULK.en) + '">' + icon('wa') + s.bulkBtn + '</a></div></fieldset>' +
      '<fieldset class="step"><legend><span class="num">2</span>' + s.s2 + '</legend>' +
      field('weight', s.weight, 'inputmode="numeric" maxlength="3" autocomplete="off" placeholder="' + s.weightPh + '"') +
      '<p class="hint" id="weightHint" aria-live="polite"></p><div id="sets"></div></fieldset>' +
      '<fieldset class="step"><legend><span class="num">3</span>' + s.s3 + '</legend>' +
      field('cname', s.name, 'autocomplete="name" maxlength="80" aria-required="true"') +
      field('phone', s.phone, 'type="tel" inputmode="tel" autocomplete="tel-national" maxlength="16" dir="ltr" aria-required="true" placeholder="' + s.phonePh + '"') +
      field('phone2', s.phone2, 'type="tel" inputmode="tel" autocomplete="off" maxlength="16" dir="ltr" placeholder="' + s.phonePh + '"') +
      field('gov', s.gov, 'aria-required="true"', 'select') +
      field('address', s.address, 'autocomplete="street-address" maxlength="300" aria-required="true" placeholder="' + s.addressPh + '"', 'textarea') +
      '</fieldset>' +
      '<div class="summary" aria-live="polite"><ul id="sumList"></ul><dl>' +
      '<div><dt>' + s.free + '</dt><dd>' + s.freeVal + '</dd></div><div><dt>' + s.days + '</dt><dd>' + s.daysVal + '</dd></div><div><dt>' + s.pay + '</dt><dd>' + s.payVal + '</dd></div>' +
      '<div class="total"><dt>' + s.total + '</dt><dd id="sumTotal"></dd></div></dl></div>' +
      '<button type="submit" class="btn btn-order btn-block" id="confirmBtn">' + s.confirm + '</button>' +
      '<p class="small">' + s.confirmNote + '</p>' +
      '<p class="err" id="formErr" role="alert"></p>' +
      '<div class="sent" id="sent" hidden tabindex="-1"><h3>' + s.sentTitle + '</h3><p>' + s.sentText + '</p>' +
      '<a class="btn btn-wa btn-block" id="sentWa" href="' + C.WHATSAPP + '">' + icon('wa') + s.again + '</a>' +
      '<button type="button" class="btn btn-line btn-block" id="sentMn">' + icon('mn') + s.copyMn + '</button>' +
      '<p class="small">' + s.noOpen + '<a class="ltr" href="tel:+20' + C.PHONE.slice(1) + '" data-src="builder">' + C.PHONE + '</a></p></div>' +
      '<p class="or">' + s.or + '</p>' +
      '<div class="alt"><a class="btn btn-wa" href="' + C.WHATSAPP + '" data-wa data-src="builder">' + icon('wa') + s.wa + '</a>' +
      '<a class="btn btn-mn" href="' + C.MESSENGER + '" data-mn data-src="builder">' + icon('mn') + s.mn + '</a>' +
      '<a class="btn btn-line" href="tel:+20' + C.PHONE.slice(1) + '" data-src="builder">' + icon('tel') + s.call + '</a></div>' +
      '<p class="small">' + s.privacy + ' <a href="privacy.html">' + s.privacyLink + '</a></p>' +
      '</form></div>';
    form = $('#orderForm');
    for (var n in keep) form.elements[n].value = keep[n];
    bindOrder();
    renderSets();
    buildGallery(state.sets[0].color);
    paintWeight();
    paintSummary();
  }

  function renderSets() {
    var s = t(), html = '';
    for (var i = 0; i < state.qty; i++) {
      var cur = state.sets[i];
      html += '<fieldset class="set" data-i="' + i + '"><legend>' + s.set + (i + 1) + '</legend>' +
        '<fieldset class="types-pick"><legend class="sr">' + s.type + '</legend>' + Object.keys(ORDER).map(function (ty) {
          return '<label class="pick"><input type="radio" name="type' + i + '" value="' + ty + '"' + (cur.type === ty ? ' checked' : '') + '><span class="box"><span class="pick-name">' + TYPES[ty][lang] + '</span><span class="pick-save">' + (ty === 'hoodie' ? s.hoodieHint : s.roundHint) + '</span></span></label>';
        }).join('') + '</fieldset>' +
        '<fieldset class="swatches n' + ORDER[cur.type].length + '"><legend class="sr">' + s.color + '</legend>' + ORDER[cur.type].map(function (k) {
          return '<label class="swatch"><input type="radio" name="color' + i + '" value="' + k + '"' + (cur.color === k ? ' checked' : '') + '><span class="box"><img src="assets/img/' + COLORS[k].cover + '-s.webp" width="420" height="525" alt="" loading="lazy">' + dot(k) + '<span>' + cname(k) + '</span></span></label>';
        }).join('') + '</fieldset>' +
        '<fieldset class="chips" aria-describedby="e-size' + i + '"><legend>' + s.size + '</legend>' + SIZES.map(function (z) {
          var big = z[0] === '125+';
          return '<label class="chip"><input type="radio" name="size' + i + '" value="' + z[0] + '"' + (cur.size === z[0] ? ' checked' : '') + '><span>' + (big ? s.over : '<bdi>' + z[0] + '</bdi>') + ' <small>' + (big ? s.kg : '<bdi dir="ltr">' + z[1] + '</bdi> ' + s.kg) + '</small></span></label>';
        }).join('') + '</fieldset><p class="err" id="e-size' + i + '"></p>' +
        (state.qty > 1 ? '<button type="button" class="link-btn" data-remove="' + i + '">' + icon('x') + s.removeSet + '</button>' : '') + '</fieldset>';
    }
    if (state.qty < 3) html += '<button type="button" class="btn btn-line btn-block btn-sm add-set" data-add>+ ' + s.addSet + '</button>';
    $('#sets').innerHTML = html;
    if (state.active >= state.qty) state.active = state.qty - 1;
  }

  function paintSummary() {
    var s = t(), list = '';
    for (var i = 0; i < state.qty; i++) list += '<li>' + dot(state.sets[i].color) + esc(s.set + (i + 1) + ': ' + tname(state.sets[i].color) + (lang === 'en' ? ', ' : '، ') + cname(state.sets[i].color) + (lang === 'en' ? ', ' : '، ') + sizeText(state.sets[i].size)) + '</li>';
    $('#sumList').innerHTML = list;
    $('#sumTotal').textContent = priceText(state.qty);
    $$('input[name=qty]', form).forEach(function (r) { r.checked = +r.value === state.qty; });
    paintSelection();
    refreshLinks();
  }

  /* ---------- one selection, many places to change it ---------- */
  function paintSelection() {
    var s = t(), cur = state.sets[state.active];
    $$('.set').forEach(function (f) { f.classList.toggle('active', state.qty > 1 && +f.getAttribute('data-i') === state.active); });
    $$('[data-pick-color]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-pick-color') === cur.color)); });
    $$('[data-pick-size]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-pick-size') === cur.size)); });
    $$('[data-target]').forEach(function (box) {
      box.hidden = state.qty < 2;
      var html = '<span>' + s.forSet + '</span>';
      for (var i = 0; i < state.qty; i++) html += '<button type="button" data-set="' + i + '" aria-pressed="' + (i === state.active) + '">' + (i + 1) + '</button>';
      box.innerHTML = html;
    });
  }
  var toastTimer;
  function toast(text) {
    var el = $('#toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.innerHTML = '<span>' + esc(text) + '</span><a href="#order">' + t().seeOrder + '</a>';
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 3600);
  }
  function setColor(i, k, quiet) {
    var typeChanged = state.sets[i].type !== COLORS[k].type;
    state.active = i;
    state.sets[i].type = COLORS[k].type;
    state.sets[i].color = k;
    state.touched = state.picked = true;
    if (typeChanged && form) renderSets();
    var radio = form && form.querySelector('input[name=color' + i + '][value=' + k + ']');
    if (radio) radio.checked = true;
    var tr = form && form.querySelector('input[name=type' + i + '][value=' + COLORS[k].type + ']');
    if (tr) tr.checked = true;
    buildGallery(k);
    paintSummary();
    viewColor(k);
    if (!quiet) toast(t().picked(i + 1, tname(k) + (lang === 'en' ? ', ' : '، ') + cname(k)));
  }
  function setType(i, ty) {
    var cur = state.sets[i];
    cur.mem = cur.mem || {};
    cur.mem[cur.type] = cur.color;                           // remember the colour of the type being left
    cur.type = ty;
    cur.color = cur.mem[ty] || firstOf(ty);
    state.active = i;
    state.touched = state.picked = true;
    renderSets();
    buildGallery(cur.color);
    paintSummary();
    viewColor(cur.color);
  }
  function setSize(i, z) {
    state.active = i;
    state.sets[i].size = z;
    state.sets[i].manual = true;
    state.touched = true;
    var radio = form && form.querySelector('input[name=size' + i + '][value="' + z + '"]');
    if (radio) radio.checked = true;
    setError('size' + i, '');
    paintSummary();
    toast(t().picked(i + 1, sizeText(z)));
  }
  function setQty(n) {
    state.qty = n;
    state.touched = true;
    renderSets();
    paintSummary();
  }

  /* gallery */
  var galleryColor = '';
  function buildGallery(k) {
    var track_ = $('#track'); if (!track_) return;
    var c = COLORS[k], s = t();
    if (galleryColor && galleryColor !== k && !calm() && track_.children[slide]) {      // fade the old picture out over the new one
      var ghost = track_.children[slide].cloneNode();
      ghost.className = 'ghost';
      ghost.alt = '';
      track_.parentNode.appendChild(ghost);
      setTimeout(function () { if (ghost.parentNode) ghost.parentNode.removeChild(ghost); }, 700);
    }
    galleryColor = k;
    track_.innerHTML = c.photos.map(function (p, i) { return '<img src="assets/img/' + p + '.webp" width="900" height="1125" loading="lazy" decoding="async" alt="' + s.photoOf(cname(k), i + 1) + '">'; }).join('');
    $('#thumbs').innerHTML = c.photos.map(function (p, i) { return '<button type="button" data-i="' + i + '" aria-label="' + s.photoN(i + 1) + '"><img src="assets/img/' + p + '-s.webp" width="420" height="525" loading="lazy" alt=""></button>'; }).join('');
    track_.scrollLeft = 0;
    mark(0);
  }
  function mark(i) {
    var n = COLORS[galleryColor].photos.length;
    slide = Math.max(0, Math.min(i, n - 1));
    $('#count').textContent = (slide + 1) + ' / ' + n;
    $$('#thumbs button').forEach(function (b, x) { if (x === slide) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  }
  function go(i) {
    var track_ = $('#track'), n = COLORS[galleryColor].photos.length;
    i = (i + n) % n;
    var el = track_.children[i];
    var by = el.getBoundingClientRect().left - track_.getBoundingClientRect().left;
    if (track_.scrollBy) track_.scrollBy({ left: by, behavior: 'smooth' }); else track_.scrollLeft += by;
    mark(i);
  }

  function paintWeight() {
    var hint = $('#weightHint'); if (!hint) return 0;
    var w = parseInt(digits(fieldValue('weight')), 10), s = t();
    if (!(w >= 30 && w <= 250)) { hint.textContent = ''; return 0; }
    hint.textContent = w < 55 ? s.low : w > 125 ? s.high : s.yours + (w <= 70 ? 'L' : w <= 85 ? 'XL' : w <= 100 ? '2XL' : '3XL');
    return w;
  }

  function setError(n, msg) {
    var e = $('#e-' + n, form), c = form.elements[n];
    if (e) e.textContent = msg;
    if (c && c.setAttribute) { if (msg) c.setAttribute('aria-invalid', 'true'); else c.removeAttribute('aria-invalid'); if (e) { if (msg) c.setAttribute('aria-describedby', 'e-' + n); else c.removeAttribute('aria-describedby'); } }
  }
  function validate() {
    var s = t(), first = null;
    var fail = function (n, msg, focus) { setError(n, msg); if (msg && !first) first = focus; };
    for (var i = 0; i < state.qty; i++) fail('size' + i, state.sets[i].size ? '' : s.eSize, form.querySelector('input[name=size' + i + ']'));
    fail('cname', fieldValue('cname').length >= 3 ? '' : s.eName, form.elements.cname);
    fail('phone', phoneOk(fieldValue('phone')) ? '' : s.ePhone, form.elements.phone);
    fail('phone2', !fieldValue('phone2') || phoneOk(fieldValue('phone2')) ? '' : s.ePhone, form.elements.phone2);
    fail('gov', fieldValue('gov') !== '' ? '' : s.eGov, form.elements.gov);
    fail('address', fieldValue('address').length >= 8 ? '' : s.eAddress, form.elements.address);
    $('#formErr').textContent = first ? s.eForm : '';
    if (first) first.focus();
    return !first;
  }

  /* Save a copy in the shop's Google Form. Fire and forget: the reply cannot be read from another site,
     so the page never says the order was saved, and WhatsApp opens whatever happens here. */
  function saveOrder() {
    if (!C.SHEET_URL) return;
    var f = C.SHEET_FIELDS, body = new URLSearchParams(), sets = [], gov = fieldValue('gov');
    for (var i = 0; i < state.qty; i++) sets.push((i + 1) + ') ' + TYPES[COLORS[state.sets[i].color].type].ar + ' - ' + COLORS[state.sets[i].color].ar + ' - ' + (state.sets[i].size === '125+' ? 'فوق 125 كيلو' : state.sets[i].size));
    body.append(f.name, fieldValue('cname'));
    body.append(f.phone, phoneNorm(fieldValue('phone')));
    body.append(f.phone2, fieldValue('phone2') ? phoneNorm(fieldValue('phone2')) : '');
    body.append(f.gov, gov === '' ? '' : GOVS[+gov][0]);
    body.append(f.address, fieldValue('address'));
    body.append(f.sets, sets.join('\n'));
    body.append(f.count, String(state.qty));
    body.append(f.total, C.SHOW_PRICES ? String(C.PRICES[state.qty]) : '');
    body.append(f.lang, lang);
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(C.SHEET_URL, body)) return;
      fetch(C.SHEET_URL, { method: 'POST', mode: 'no-cors', keepalive: true, body: body }).catch(function () {});
    } catch (x) { /* never block the WhatsApp order */ }
  }

  function submitOrder(e) {
    e.preventDefault();
    initCheckout();
    if (Date.now() - lastSubmit < 2500) return;              // double tap
    $('#sent').hidden = true;
    if (!validate()) return;
    lastSubmit = Date.now();
    var msg = orderMessage(t().introForm, true), url = waLink(msg);
    var signature = msg;
    if (signature !== leadSent) { leadSent = signature; saveOrder(); track('Lead', orderData()); }
    var btn = $('#confirmBtn');
    btn.disabled = true;
    setTimeout(function () { btn.disabled = false; }, 2500);
    var sent = $('#sent');
    $('#sentWa').href = url;
    sent.hidden = false;
    var w = window.open(url, '_blank');                     // same tap, so popup blockers allow it
    if (w) { try { w.opener = null; } catch (x) { /* cross-origin already */ } } else location.href = url;
    sent.focus();
  }

  function bindOrder() {
    form.addEventListener('submit', submitOrder);
    form.addEventListener('focusin', function (e) { if (e.target.matches('input, select, textarea')) initCheckout(); });
    form.addEventListener('change', function (e) {
      var el = e.target, m;
      initCheckout();
      $('#sent').hidden = true;
      if (el.name === 'qty') { setQty(+el.value); return; }
      if ((m = /^type(\d)$/.exec(el.name))) { setType(+m[1], el.value); return; }
      if ((m = /^color(\d)$/.exec(el.name))) { setColor(+m[1], el.value, true); return; }
      if ((m = /^size(\d)$/.exec(el.name))) {
        state.active = +m[1];
        state.sets[+m[1]].size = el.value; state.sets[+m[1]].manual = true; state.touched = true;
        setError('size' + m[1], ''); paintSummary(); return;
      }
      paintSummary();
    });
    form.addEventListener('input', function (e) {
      var el = e.target;
      if (el.getAttribute('aria-invalid')) { setError(el.name, ''); $('#formErr').textContent = ''; }
      if (el.name !== 'weight') return;
      var w = paintWeight();
      if (w) {
        var z = w < 55 ? '' : w > 125 ? '125+' : w <= 70 ? 'L' : w <= 85 ? 'XL' : w <= 100 ? '2XL' : '3XL';
        state.sets.forEach(function (x) { if (!x.manual) x.size = z; });    // never override a size picked by hand
        state.touched = true;
        renderSets();
        paintSummary();
      }
    });
    $('#next').addEventListener('click', function () { go(slide + 1); });
    $('#prev').addEventListener('click', function () { go(slide - 1); });
    $('#thumbs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) go(+b.getAttribute('data-i')); });
    var timer, track_ = $('#track');
    track_.addEventListener('scroll', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { mark(Math.round(Math.abs(track_.scrollLeft) / track_.clientWidth)); }, 90);
    }, { passive: true });
    $('#sentMn').addEventListener('click', function () {
      var src = $('[data-mn][data-src=builder]', form);
      messengerDialog(orderMessage(t().introForm, true), src);
    });
    $('#sentWa').addEventListener('click', function () { track('Contact', eventData($('[data-wa][data-src=builder]', form), 'whatsapp')); });
  }

  function chooseInForm(color, qty, type) {
    if (qty) setQty(qty);
    if (type && !color) setType(state.active, type);
    if (color) setColor(state.active, color, true);
    state.touched = true;
    $('#order').scrollIntoView();
  }

  /* ---------- photo viewer (products page) ---------- */
  var shots = $$('[data-full]'), lb = null, current = 0;
  function showShot(n) {
    current = n;
    var b = shots[n], k = b.getAttribute('data-color'), img = $('img', b), s = t();
    var big = $('#lbImg', lb);
    big.src = b.getAttribute('data-full');
    big.alt = img.alt;
    var wa = $('#lbWa', lb), mn = $('#lbMn', lb);
    [wa, mn].forEach(function (a) {
      a.setAttribute('data-color', k);
      a.setAttribute('data-msg', T.ar.lbMsg(COLORS[k].type === 'round' ? TFULL.round.ar + ' ' + COLORS[k].ar : 'الطقم ' + COLORS[k].ar));
      a.setAttribute('data-msg-en', T.en.lbMsg(COLORS[k].type === 'round' ? TFULL.round.en + ' ' + COLORS[k].en : COLORS[k].en + ' set'));
    });
    $('span', wa).textContent = s.order + lname(k);
    wa.href = waLink(messageFor(wa));
  }
  function openShot(n) {
    var s = t();
    if (lb) lb.parentNode.removeChild(lb);
    lb = document.createElement('dialog');
    lb.className = 'sheet lightbox';
    lb.setAttribute('aria-label', s.zoom);
    lb.innerHTML = '<img id="lbImg" width="900" height="1125" src="' + shots[n].getAttribute('data-full') + '" alt="">' +
      '<div class="row"><a class="btn btn-wa" id="lbWa" data-wa data-src="photo" href="' + C.WHATSAPP + '">' + icon('wa') + '<span></span></a>' +
      '<a class="btn btn-mn" id="lbMn" data-mn data-src="photo" href="' + C.MESSENGER + '">' + icon('mn') + s.mn + '</a></div>' +
      (mount ? '<div class="row"><button type="button" class="btn btn-order" id="lbPick">' + s.pickColor + '</button></div>' : '') +
      '<div class="row"><button type="button" class="icon-btn mirror" id="lbPrev" aria-label="' + s.prev + '">' + icon('chev') + '</button>' +
      '<button type="button" class="icon-btn mirror flip" id="lbNext" aria-label="' + s.next + '">' + icon('chev') + '</button>' +
      '<button type="button" class="icon-btn" id="lbClose" aria-label="' + s.close + '">' + icon('x') + '</button></div>';
    document.body.appendChild(lb);
    var step = function (d) {
      var group = shots.filter(function (b) { return b.getAttribute('data-color') === shots[current].getAttribute('data-color'); });
      var at = group.indexOf(shots[current]);
      showShot(shots.indexOf(group[(at + d + group.length) % group.length]));
    };
    var pickBtn = $('#lbPick', lb);
    if (pickBtn) pickBtn.addEventListener('click', function () { closeDialog(lb); setColor(state.active, shots[current].getAttribute('data-color')); });
    $('#lbPrev', lb).addEventListener('click', function () { step(-1); });
    $('#lbNext', lb).addEventListener('click', function () { step(1); });
    $('#lbClose', lb).addEventListener('click', function () { closeDialog(lb); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeDialog(lb); });
    lb.addEventListener('keydown', function (e) {
      var rtl = root.dir === 'rtl';
      if (e.key === 'ArrowLeft') step(rtl ? 1 : -1);
      if (e.key === 'ArrowRight') step(rtl ? -1 : 1);
    });
    openDialog(lb);
    showShot(n);
  }

  /* ---------- menu ---------- */
  var menuBtn = $('#menuBtn'), nav = $('#nav');
  function menu(open) {
    if (!menuBtn) return;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    root.classList.toggle('menu-open', open);
  }

  /* ---------- clicks ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('a, button');
    if (!el) { menu(false); return; }
    if (el === menuBtn) { menu(el.getAttribute('aria-expanded') !== 'true'); return; }
    if (nav && !nav.contains(el)) menu(false);
    if (el.hasAttribute('data-lang')) { e.preventDefault(); setLang(lang === 'en' ? 'ar' : 'en'); return; }
    if (el.hasAttribute('data-full')) { openShot(shots.indexOf(el)); return; }
    if (el.hasAttribute('data-pick-color')) { setColor(state.active, el.getAttribute('data-pick-color'), !!el.closest('.gallery')); return; }
    if (el.hasAttribute('data-pick-size')) { setSize(state.active, el.getAttribute('data-pick-size')); return; }
    if (el.hasAttribute('data-set')) { state.active = +el.getAttribute('data-set'); buildGallery(state.sets[state.active].color); paintSelection(); return; }
    if (el.hasAttribute('data-add')) { initCheckout(); state.active = state.qty; setQty(state.qty + 1); return; }
    if (el.hasAttribute('data-remove')) {
      initCheckout();
      var gone = +el.getAttribute('data-remove');
      state.sets.splice(gone, 1);
      state.sets.push({ type: 'hoodie', color: ORDER.hoodie[gone % 3], size: '' });
      state.active = 0;
      setQty(state.qty - 1);
      buildGallery(state.sets[0].color);
      return;
    }
    if (el.hasAttribute('data-wa')) {
      var clean = el.href;
      el.href = waLink(messageFor(el));
      if (el.getAttribute('data-src') === 'builder') { initCheckout(); setTimeout(function () { el.href = clean; }, 0); }
      track('Contact', eventData(el, 'whatsapp'));
      return;
    }
    if (el.hasAttribute('data-mn')) {
      if (el.hasAttribute('data-direct')) { track('Contact', eventData(el, 'messenger')); return; }
      e.preventDefault();
      if (el.getAttribute('data-src') === 'builder') initCheckout();
      var msg = el.getAttribute('data-src') === 'builder' ? orderMessage('', true) : messageFor(el);
      if (el.closest('dialog')) closeDialog(el.closest('dialog'));
      messengerDialog(msg, el);
      return;
    }
    if (el.tagName === 'A' && el.protocol === 'tel:') { track('Contact', eventData(el, 'call')); return; }
    if (mount && el.tagName === 'A' && (el.hasAttribute('data-choose-color') || el.hasAttribute('data-choose-qty') || el.hasAttribute('data-choose-type'))) {
      e.preventDefault();
      chooseInForm(el.getAttribute('data-choose-color'), +el.getAttribute('data-choose-qty') || 0, el.getAttribute('data-choose-type'));
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && root.classList.contains('menu-open')) { menu(false); menuBtn.focus(); }
  });
  document.addEventListener('play', function (e) {
    $$('video').forEach(function (v) { if (v !== e.target) v.pause(); });
  }, true);

  /* ---------- prices ---------- */
  function paintPrices() {
    var bar = document.getElementById('special');
    if (C.SHOW_PRICES && C.SPECIAL) {
      if (!bar) {
        bar = document.createElement('a'); bar.id = 'special'; bar.href = 'offers.html';
        bar.style.cssText = 'display:block;text-align:center;padding:10px 12px;background:#b3261e;color:#fff;font-weight:800;font-size:1rem;line-height:1.5;text-decoration:none';
        document.body.insertBefore(bar, document.body.firstChild);
      }
      bar.textContent = C.SPECIAL[lang === 'en' ? 'en' : 'ar'];
    }
    $$('[data-price]').forEach(function (e) {
      var n = e.getAttribute('data-price'), prefix = e.getAttribute(lang === 'en' ? 'data-prefix-en' : 'data-prefix') || '';
      e.textContent = C.SHOW_PRICES ? prefix + money(C.PRICES[n]) : t().ask;
      if (C.SHOW_PRICES && oldOf(n) && !(e.parentElement && e.parentElement.querySelector('[data-was="' + n + '"]'))) {
        var o = document.createElement('small'); o.style.cssText = 'display:inline-block;margin-inline-start:8px;font-size:.78em;font-weight:600;opacity:.75';
        o.innerHTML = t().was + '<s>' + money(oldOf(n)) + '</s>'; e.appendChild(o);
      }
    });
    $$('[data-save]').forEach(function (e) {
      var n = +e.getAttribute('data-save');
      var off = oldOf(n) ? oldOf(n) - C.PRICES[n] : 0;
      e.hidden = !C.SHOW_PRICES || off <= 0;
      e.textContent = t().save + money(off);
    });
    $$('[data-was]').forEach(function (e) {
      var k = +e.getAttribute('data-was'), was = oldOf(k);
      e.hidden = !C.SHOW_PRICES || !was;
      e.innerHTML = t().was + '<s>' + money(was) + '</s>';
    });
  }

  /* ---------- structured data that must match what is on screen ---------- */
  function ld(id, data) {
    var s = document.getElementById(id);
    if (!s) { s = document.createElement('script'); s.type = 'application/ld+json'; s.id = id; document.head.appendChild(s); }
    s.textContent = JSON.stringify(data);
  }
  function pageUrl() {
    var file = location.pathname.split('/').pop();
    return C.SITE + (file === 'index.html' ? '' : file) + (lang === 'en' ? '?lang=en' : '');
  }
  function structured() {
    var faq = $$('[data-faq]');
    if (faq.length) ld('ld-faq', {
      '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: lang,
      mainEntity: faq.map(function (d) { return { '@type': 'Question', name: $('summary', d).textContent.trim(), acceptedAnswer: { '@type': 'Answer', text: $('.answer', d).textContent.trim().replace(/\s+/g, ' ') } }; })
    });
    if (!$('[data-product]')) return;
    var offer = !C.SHOW_PRICES ? null : {
      '@type': 'Offer', price: C.PRICES[1], priceCurrency: 'EGP', itemCondition: 'https://schema.org/NewCondition', url: pageUrl(), availability: 'https://schema.org/InStock',
      shippingDetails: {
        '@type': 'OfferShippingDetails', shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: 'EGP' },
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'EG' },
        deliveryTime: { '@type': 'ShippingDeliveryTime', transitTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 3, unitCode: 'DAY' } }
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy', applicableCountry: 'EG', returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 14, itemCondition: 'https://schema.org/NewCondition',
        returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility', itemDefectReturnFees: 'https://schema.org/FreeReturn'
      }
    };
    Object.keys(ORDER).forEach(function (ty) {
      var round = ty === 'round';
      var p = {
        '@context': 'https://schema.org', '@type': 'Product', name: round ? t().pNameR : t().pName, description: round ? t().pDescR : t().pDesc,
        sku: round ? 'bimo-round-set' : 'bimo-hoodie-set', brand: { '@type': 'Brand', name: 'BIMO' }, material: t().material,
        color: ORDER[ty].map(cname), size: ['L', 'XL', '2XL', '3XL'],
        image: ORDER[ty].slice(0, 3).map(function (k) { return C.SITE + 'assets/img/' + COLORS[k].cover + '.webp'; })
      };
      if (offer) p.offers = offer;
      ld(round ? 'ld-product-round' : 'ld-product', p);
    });
  }

  /* ---------- language ---------- */
  var ATTRS = ['alt', 'aria-label', 'content'];
  var arText = { title: document.title, desc: ($('meta[name=description]') || {}).content };
  function translate() {
    $$('[data-en]').forEach(function (e) {
      if (e.arHtml === undefined) e.arHtml = e.innerHTML;
      e.innerHTML = lang === 'en' ? e.getAttribute('data-en') : e.arHtml;
    });
    ATTRS.forEach(function (a) {
      $$('[data-en-' + a + ']').forEach(function (e) {
        var key = 'ar_' + a;
        if (e[key] === undefined) e[key] = e.getAttribute(a);
        e.setAttribute(a, lang === 'en' ? e.getAttribute('data-en-' + a) : e[key]);
      });
    });
    document.title = lang === 'en' ? root.getAttribute('data-title-en') : arText.title;
    var d = $('meta[name=description]');
    if (d) d.content = lang === 'en' ? root.getAttribute('data-desc-en') : arText.desc;
    var canon = $('link[rel=canonical]');
    if (canon) canon.href = pageUrl();
    var sw = $('[data-lang]');
    if (sw) sw.setAttribute('href', lang === 'en' ? '?lang=ar' : '?lang=en');
  }
  function keepLang() {
    $$('a[href]').forEach(function (a) {          // keep the choice from page to page even without storage
      var h = a.getAttribute('href');
      var m = /^([\w-]+\.html)(\?[^#]*)?(#.*)?$/.exec(h);
      if (!m || a.hasAttribute('data-lang')) return;
      var q = (m[2] || '').slice(1).split('&').filter(function (x) { return x && x.indexOf('lang=') !== 0; });
      if (lang === 'en') q.push('lang=en');
      a.setAttribute('href', m[1] + (q.length ? '?' + q.join('&') : '') + (m[3] || ''));
    });
  }
  function setLang(next) {
    lang = next;
    try { localStorage.setItem('bimo-lang', next); } catch (e) { /* private mode */ }
    root.lang = next === 'en' ? 'en' : 'ar-EG';
    root.dir = next === 'en' ? 'ltr' : 'rtl';
    try {
      var q = location.search.slice(1).split('&').filter(function (x) { return x && x.indexOf('lang=') !== 0; });
      if (next === 'en') q.push('lang=en');
      history.replaceState(null, '', location.pathname + (q.length ? '?' + q.join('&') : '') + location.hash);
    } catch (e) { /* file: preview */ }
    if (copyDlg) closeDialog(copyDlg);
    translate();
    paintPrices();
    renderOrder();
    keepLang();
    refreshLinks();
    structured();
  }

  /* ---------- posters of the clip rows load when they come near the screen ---------- */
  function posters() {
    var list = $$('video[data-poster]');
    var set = function (v) { v.setAttribute('poster', v.getAttribute('data-poster')); v.removeAttribute('data-poster'); };
    if (!('IntersectionObserver' in window)) { list.forEach(set); return; }
    var po = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { set(e.target); po.unobserve(e.target); } });
    }, { rootMargin: '400px 200px' });
    list.forEach(function (v) { po.observe(v); });
  }

  /* ---------- motion (decoration only: everything is visible without it) ---------- */
  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function calm() { return !!(reduceQuery && reduceQuery.matches); }
  function motion() {
    if (calm() || !('IntersectionObserver' in window)) return;
    root.classList.add('anim');
    var hero = $('.hero-art');
    if (hero) {
      var start = function () {
        $$('img[data-src]', hero).forEach(function (i) { i.src = i.getAttribute('data-src'); i.removeAttribute('data-src'); });
        hero.classList.add('play');
      };
      if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
      new IntersectionObserver(function (es) { hero.classList.toggle('paused', !es[0].isIntersecting); }).observe(hero);
    }
    /* reveal only what is still below the fold, so nothing on screen ever blinks */
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -4% 0px' });
    $$('.head, .trust li, .card, .offer, .reel, .split>img, .facts li, .steps li, .faq details, table, .social li, .shots li, .note, .final .wrap>*').forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      var i = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty('--d', (Math.min(i, 5) * 70) + 'ms');
      el.classList.add('rv');
      io.observe(el);
    });
    /* soft parallax on framed pictures */
    var layers = $$('.split>img'), ticking = false;
    var move = function () {
      ticking = false;
      var h = window.innerHeight;
      layers.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > h) return;
        var p = (r.top + r.height / 2 - h / 2) / h;          // -1 .. 1 across the screen
        el.style.setProperty('--shift', (Math.max(-1, Math.min(1, p)) * 18).toFixed(1) + 'px');
      });
    };
    if (layers.length) window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(move); } }, { passive: true });
    window.addEventListener('beforeprint', function () { $$('.rv').forEach(function (el) { el.classList.add('in'); }); });
  }

  /* ---------- start ---------- */
  root.classList.add('js');
  if (lang === 'en') translate();
  paintPrices();
  renderOrder();
  if (lang === 'en') keepLang();
  refreshLinks();
  structured();
  posters();
  root.classList.remove('i18n');
  if (location.hash && document.getElementById(location.hash.slice(1))) document.getElementById(location.hash.slice(1)).scrollIntoView();
  if (state.picked) viewColor(state.sets[0].color);
  motion();
})();
