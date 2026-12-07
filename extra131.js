// extra13.js: saves each order in the Petal Kiss database (Supabase) and loads all governorates.
// Add it LAST, after extra12.js / extra11.js:  <script src="extra13.js"></script>
(function () {
  var URL = 'https://teybdbucrpypduizbnrw.supabase.co';
  var KEY = 'sb_publishable_t2p2_Oz5JL8K65qatPVfZA_KdjtDQ52'; // public (publishable) key, safe to keep in the site
  var NORTH_SINAI = 'شمال سيناء';
  var PAY = { 'كاش عند الاستلام': 'cash_on_delivery', 'إنستا باي': 'instapay', 'فودافون كاش': 'wallet' };
  var QUEUE = 'pk-pending-orders';

  function api(path, opts) {
    opts = opts || {};
    opts.headers = Object.assign({ apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, opts.headers || {});
    return fetch(URL + path, opts).then(function (r) {
      return r.text().then(function (t) {
        var b = t ? JSON.parse(t) : null;
        if (!r.ok) throw new Error((b && b.message) || r.status);
        return b;
      });
    });
  }

  // ---- 1) governorates + fees from the database (the site's own 3-item list stays if this fails)
  function loadFees() {
    api('/rest/v1/delivery_fees?select=governorate,fee,sort_order&active=eq.true&order=sort_order').then(function (rows) {
      var g = document.getElementById('gov');
      if (!g || !rows || !rows.length || typeof fees === 'undefined') return;
      var keep = g.value;
      g.innerHTML = '';
      rows.forEach(function (r) {
        if (r.fee != null) fees[r.governorate] = Number(r.fee);
        else if (r.governorate !== NORTH_SINAI) return;
        var o = document.createElement('option');
        o.value = r.governorate;
        o.textContent = r.fee == null ? r.governorate + ' (التوصيل بيتأكد بالتليفون)' : r.governorate;
        g.appendChild(o);
      });
      if (keep) g.value = keep;
      if (typeof render === 'function') render();
    }).catch(function () {});
  }

  // ---- 2) save the order
  function flowerSlugName(n) { return n.replace(/ \(([^)]*)\)\s*$/, ' - $1'); }

  var slugByName = {};
  function loadSlugs() {
    return api('/rest/v1/products?select=slug,name&active=eq.true&limit=200').then(function (rows) {
      (rows || []).forEach(function (p) { slugByName[p.name] = p.slug; });
    }).catch(function () {});
  }

  function buildOrder() {
    var $ = function (id) { var e = document.getElementById(id); return e ? e.value.trim() : ''; };
    var lines = {};
    (typeof cart !== 'undefined' ? cart : []).forEach(function (it) {
      var key = it.name;
      lines[key] = (lines[key] || 0) + 1;
    });
    var items = Object.keys(lines).map(function (n) {
      var slug = slugByName[flowerSlugName(n)];
      return slug ? { slug: slug, qty: lines[n], detail: n } : { name: n, qty: lines[n], detail: 'من الموقع' };
    });
    return {
      name: $('name'), phone: $('phone'), governorate: $('gov'), city: '-', street: $('address'),
      payment_method: PAY[$('pay')] || 'cash_on_delivery', items: items
    };
  }

  function toast(msg) {
    var d = document.createElement('div');
    d.textContent = msg;
    d.style.cssText = 'position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:#7b1530;color:#fff;padding:10px 18px;border-radius:999px;z-index:99999;font:inherit;box-shadow:0 4px 14px rgba(0,0,0,.25)';
    document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 5000);
  }

  function send(order) {
    return api('/rest/v1/rpc/place_order_v2', { method: 'POST', body: JSON.stringify({ p_order: order }), keepalive: true }).then(function (r) {
      toast('اتسجل طلبك رقم #' + r.order_id);
      return r;
    });
  }
  function queue(order) {
    try { var q = JSON.parse(localStorage.getItem(QUEUE) || '[]'); q.push(order); localStorage.setItem(QUEUE, JSON.stringify(q)); } catch (e) {}
  }
  function flush() {
    var q; try { q = JSON.parse(localStorage.getItem(QUEUE) || '[]'); } catch (e) { q = []; }
    if (!q.length) return;
    localStorage.removeItem(QUEUE);
    q.forEach(function (o) { send(o).catch(function () { queue(o); }); });
  }

  var last = { sig: '', t: 0 };
  function onSend() {
    // same checks as script.js, so we only save orders that really go to WhatsApp
    if (typeof cart === 'undefined' || !cart.length) return;
    var o = buildOrder();
    if (!o.name || !o.phone || !o.street) return;
    var sig = JSON.stringify(o), now = Date.now();
    if (sig === last.sig && now - last.t < 4000) return; // double tap
    last = { sig: sig, t: now };
    send(o).catch(function () { queue(o); });
  }

  var btn = document.getElementById('send');
  if (btn) btn.addEventListener('click', onSend, true); // capture: runs before the WhatsApp handler, never blocks it
  loadFees();
  loadSlugs().then(flush);
})();
