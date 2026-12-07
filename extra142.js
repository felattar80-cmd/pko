/* Petal Kiss - extra14.js
   (1) تكبير صور قسم المناسبات والمعرض عند الضغط عليها
   (2) زرار "اختاري هدية" يودّي لقسم الهدايا مع أنيميشن
   لازم يتحمّل بعد باقي ملفات extra (قبل extra13.js) */
(function () {
  if (window.__pk14) return;
  window.__pk14 = true;

  var CSS = [
    '.pk14-lb{position:fixed;inset:0;z-index:2147483000;display:none;align-items:center;justify-content:center;',
    'background:rgba(28,10,16,.94);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);',
    'opacity:0;transition:opacity .26s ease;direction:rtl;padding:12px;box-sizing:border-box;touch-action:pan-y}',
    '.pk14-lb.on{opacity:1}',
    '.pk14-stage{display:flex;align-items:center;justify-content:center;max-width:94vw;max-height:86vh}',
    '.pk14-img{display:block;max-width:94vw;max-height:86vh;width:auto;height:auto;object-fit:contain;',
    'border-radius:16px;background:#fff;box-shadow:0 30px 80px rgba(0,0,0,.6);',
    'transform:scale(.9);opacity:0;transition:transform .34s cubic-bezier(.22,1,.36,1),opacity .22s ease}',
    '.pk14-lb.on .pk14-img{transform:scale(1);opacity:1}',
    '.pk14-btn{position:absolute;width:46px;height:46px;border-radius:50%;border:0;cursor:pointer;',
    'background:rgba(255,255,255,.16);color:#fff;font-size:24px;line-height:1;display:flex;',
    'align-items:center;justify-content:center;padding:0;transition:background .2s ease,transform .2s ease;',
    '-webkit-tap-highlight-color:transparent}',
    '.pk14-btn:hover{background:rgba(255,255,255,.3);transform:scale(1.06)}',
    '.pk14-x{top:14px;left:14px;font-size:20px}',
    '.pk14-prev{right:12px;top:50%;margin-top:-23px}',
    '.pk14-next{left:12px;top:50%;margin-top:-23px}',
    '.pk14-count{position:absolute;bottom:16px;left:50%;transform:translateX(-50%);color:#fff;',
    'font:600 14px/1.4 system-ui,"Segoe UI",Tahoma,sans-serif;background:rgba(0,0,0,.42);',
    'padding:6px 14px;border-radius:999px;letter-spacing:.5px;direction:ltr;unicode-bidi:isolate}',
    '.pk-cg-item{cursor:zoom-in}.pk-gal-main{cursor:zoom-in}',
    '.pk-occ-body img{cursor:zoom-in}',
    '.pk-cg-item img,.pk-gal-main{transition:transform .3s ease,filter .3s ease}',
    '.pk-cg-item:hover img,.pk-gal-main:hover{transform:scale(1.04)}',
    '@keyframes pk14Up{from{opacity:0;transform:translateY(26px) scale(.97)}to{opacity:1;transform:none}}',
    '@keyframes pk14Glow{0%{box-shadow:inset 0 0 0 0 rgba(178,76,94,0)}35%{box-shadow:inset 0 0 0 3px rgba(178,76,94,.32)}100%{box-shadow:inset 0 0 0 0 rgba(178,76,94,0)}}',
    '.pk14-pop{animation:pk14Glow 1.7s ease}',
    '@media (max-width:520px){.pk14-img{max-width:96vw;max-height:78vh}.pk14-btn{width:42px;height:42px}}',
    '.pk15-bar{position:sticky;top:0;z-index:60;background:rgba(253,244,246,.97);border-bottom:1px solid rgba(178,76,94,.18);',
    'box-shadow:0 6px 18px rgba(112,31,43,.08);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);display:none}',
    '.pk15-bar.on{display:block}',
    '.pk15-scroll{display:flex;gap:8px;overflow-x:auto;padding:9px 12px;scrollbar-width:none;-webkit-overflow-scrolling:touch}',
    '.pk15-scroll::-webkit-scrollbar{display:none}',
    '.pk15-chip{flex:0 0 auto;border:1px solid rgba(178,76,94,.28);background:#fff;color:#701F2B;',
    'font:600 13px/1 system-ui,"Segoe UI",Tahoma,sans-serif;padding:10px 15px;border-radius:999px;cursor:pointer;',
    'white-space:nowrap;transition:background .2s ease,color .2s ease,transform .15s ease;-webkit-tap-highlight-color:transparent}',
    '.pk15-chip.on{background:#B24C5E;color:#fff;border-color:#B24C5E}',
    '.pk15-chip:active{transform:scale(.95)}',
    '.pk15-hit{animation:pk14Glow 1.6s ease}'
  ].join('');

  /* ---------- hide images that fail to load ---------- */
  function hideBroken(img) {
    if (!img || img.tagName !== 'IMG') return;
    if (img.closest('.pk14-lb')) return;
    var cell = img.closest('.pk-cg-item') || img.closest('.pk-gal-thumbs button');
    if (cell) {
      if (cell.classList.contains('pk14-broken')) return;
      cell.classList.add('pk14-broken');
      cell.style.display = 'none';
    } else {
      img.classList.add('pk14-broken');
      img.style.display = 'none';
    }
  }
  function sweepBroken() {
    var imgs = document.querySelectorAll('.pk-cg-item img, .pk-gal img, .pk-occ-body img, .pk-gift-scene img');
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i];
      if (im.complete && im.naturalWidth === 0 && im.getAttribute('src')) hideBroken(im);
    }
  }
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG') hideBroken(t);
  }, true);

  function addCSS() {
    if (document.getElementById('pk14-css')) return;
    var s = document.createElement('style');
    s.id = 'pk14-css';
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }
  addCSS();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addCSS);

  /* ---------- image -> full size helper ---------- */
  var manPromise = null;
  function manifest() {
    if (manPromise) return manPromise;
    manPromise = new Promise(function (resolve) {
      var map = {}, done = false;
      var finish = function () { if (!done) { done = true; resolve(map); } };
      var scan = function (txt, bundleUrl) {
        var re = /new URL\("([A-Za-z0-9_-]+?)-([A-Za-z0-9_-]{8})\.(jpg|jpeg|png|webp)",\s*import\.meta\.url\)/g, m;
        while ((m = re.exec(txt))) {
          var name = m[1], hash = m[2], ext = m[3];
          var thumb = name.indexOf('t-') === 0;
          var base = thumb ? name.slice(2) : name;
          if (!thumb) {
            try { map[base] = new URL(base + '-' + hash + '.' + ext, bundleUrl).href; } catch (e) {}
          }
        }
        var re2 = /\/assets\/(t-)?([A-Za-z0-9_-]+?)-([A-Za-z0-9_-]{8})\.(jpg|jpeg|png|webp)/g, m2;
        while ((m2 = re2.exec(txt))) {
          if (m2[1]) continue;
          if (!map[m2[2]]) { try { map[m2[2]] = new URL('assets/' + m2[2] + '-' + m2[3] + '.' + m2[4], location.href).href; } catch (e) {} }
        }
      };
      try {
        var sc = document.querySelector('script[type="module"][src*="assets/"]') ||
                 document.querySelector('script[src*="assets/"][src$=".js"]');
        if (!sc) return finish();
        var url = new URL(sc.getAttribute('src'), location.href).href;
        fetch(url).then(function (r) { return r.text(); }).then(function (txt) {
          scan(txt, url);
          finish();
        }).catch(finish);
        setTimeout(finish, 6000);
      } catch (e) { finish(); }
    });
    return manPromise;
  }
  function thumbBase(src) {
    var m = String(src || '').match(/\/assets\/(t-)?([A-Za-z0-9_-]+)-([A-Za-z0-9_-]{8})\.(?:jpg|jpeg|png|webp)(?:[?#].*)?$/i);
    if (!m || !m[1]) return null;
    return m[2];
  }
  function fullSrc(src) {
    var base = thumbBase(src);
    if (!base) return Promise.resolve(src);
    return manifest().then(function (map) {
      return map[base] || src;
    });
  }

  /* ---------- lightbox ---------- */
  var lb = null, list = [], idx = 0, opened = false;

  function build() {
    lb = document.createElement('div');
    lb.className = 'pk14-lb';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'معاينة الصورة');
    lb.innerHTML =
      '<button type="button" class="pk14-btn pk14-x" aria-label="إغلاق">✕</button>' +
      '<button type="button" class="pk14-btn pk14-prev" aria-label="الصورة السابقة">›</button>' +
      '<div class="pk14-stage"><img class="pk14-img" alt="" decoding="async"></div>' +
      '<button type="button" class="pk14-btn pk14-next" aria-label="الصورة التالية">‹</button>' +
      '<span class="pk14-count"></span>';
    document.body.appendChild(lb);
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    lb.querySelector('.pk14-x').addEventListener('click', function (e) { e.stopPropagation(); close(); });
    lb.querySelector('.pk14-prev').addEventListener('click', function (e) { e.stopPropagation(); step(-1); });
    lb.querySelector('.pk14-next').addEventListener('click', function (e) { e.stopPropagation(); step(1); });
    lb.querySelector('.pk14-img').addEventListener('click', function (e) { e.stopPropagation(); });
    var x0 = null;
    lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 45) step(dx > 0 ? 1 : -1);
    }, { passive: true });
  }

  function show() {
    var it = list[idx]; if (!it) return;
    var im = lb.querySelector('.pk14-img');
    im.style.opacity = '0';
    im.src = it.src;
    im.alt = it.alt || '';
    im.onload = function () { im.style.opacity = ''; };
    lb.querySelector('.pk14-count').textContent = list.length > 1 ? (idx + 1) + ' / ' + list.length : '';
    lb.querySelector('.pk14-prev').style.display = list.length > 1 ? '' : 'none';
    lb.querySelector('.pk14-next').style.display = list.length > 1 ? '' : 'none';
    var want = it.src;
    fullSrc(want).then(function (u) {
      if (u && u !== want && list[idx] === it && opened) { it.src = u; im.src = u; }
    });
  }

  function open(items, i) {
    if (!items || !items.length) return;
    if (!lb) build();
    list = items; idx = Math.max(0, Math.min(i || 0, items.length - 1));
    lb.style.display = 'flex';
    document.documentElement.style.overflow = 'hidden';
    show();
    requestAnimationFrame(function () { requestAnimationFrame(function () { lb.classList.add('on'); }); });
    opened = true;
  }
  function close() {
    if (!lb) return;
    opened = false;
    lb.classList.remove('on');
    document.documentElement.style.overflow = '';
    setTimeout(function () { if (!opened && lb) lb.style.display = 'none'; }, 270);
  }
  function step(d) {
    if (!list.length) return;
    idx = (idx + d + list.length) % list.length;
    show();
  }
  document.addEventListener('keydown', function (e) {
    if (!opened) return;
    if (e.key === 'Escape') { close(); }
    else if (e.key === 'ArrowLeft') { step(1); }
    else if (e.key === 'ArrowRight') { step(-1); }
  });

  window.__pk14lb = function (items, i) { open(items, i); };
  setTimeout(sweepBroken, 1200);
  setTimeout(sweepBroken, 3500);
  setTimeout(syncBar, 900);
  setTimeout(syncBar, 2500);

  /* ---------- gifts catalog: category bar + jump ---------- */
  function headerOffset() {
    var h = document.querySelector('header');
    if (!h) return 0;
    var pos = getComputedStyle(h).position;
    if (pos === 'fixed' || pos === 'sticky') return Math.round(h.getBoundingClientRect().height);
    return 0;
  }
  var bar = null, barSig = '';
  function barH() { return bar && bar.classList.contains('on') ? Math.round(bar.getBoundingClientRect().height) : 0; }
  function cardsOf() {
    var grid = document.querySelector('.pk-pgrid');
    if (!grid) return [];
    return [].slice.call(grid.querySelectorAll('article')).map(function (a) {
      var h = a.querySelector('h3');
      return { el: a, name: h ? h.textContent.replace(/\s+/g, ' ').trim() : '' };
    }).filter(function (x) { return !!x.name; });
  }
  function jumpTo(el) {
    var want = headerOffset() + barH() + 10;
    var y0 = window.pageYOffset || 0;
    var top = Math.max(0, el.getBoundingClientRect().top + y0 - want);
    var far = Math.abs(top - y0) > 1500;
    try { window.scrollTo({ top: top, behavior: far ? 'auto' : 'smooth' }); }
    catch (e) { window.scrollTo(0, top); }
    var fix = function () {
      var delta = el.getBoundingClientRect().top - (headerOffset() + barH() + 10);
      if (Math.abs(delta) > 6) {
        window.scrollTo(0, Math.max(0, (window.pageYOffset || 0) + delta));
      }
    };
    setTimeout(fix, far ? 120 : 800);
    el.classList.remove('pk15-hit');
    void el.offsetWidth;
    el.classList.add('pk15-hit');
    setTimeout(function () { el.classList.remove('pk15-hit'); }, 1700);
  }
  function buildBar() {
    var cards = cardsOf();
    if (!cards.length) { hideBar(); return; }
    var sig = cards.map(function (c) { return c.name; }).join('|');
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'pk15-bar';
      bar.id = 'pk15-bar';
      bar.innerHTML = '<div class="pk15-scroll"></div>';
      bar.querySelector('.pk15-scroll').addEventListener('click', function (e) {
        var chip = e.target.closest ? e.target.closest('.pk15-chip') : null;
        if (!chip) return;
        var name = chip.getAttribute('data-name');
        var all = cardsOf();
        for (var i = 0; i < all.length; i++) {
          if (all[i].name === name) {
            [].slice.call(bar.querySelectorAll('.pk15-chip')).forEach(function (c) { c.classList.remove('on'); });
            chip.classList.add('on');
            jumpTo(all[i].el);
            return;
          }
        }
      });
    }
    var main = document.querySelector('main');
    if (main && bar.parentElement !== main) main.insertBefore(bar, main.firstChild);
    if (sig !== barSig) {
      barSig = sig;
      var sc = bar.querySelector('.pk15-scroll');
      sc.innerHTML = '';
      cards.forEach(function (c) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'pk15-chip';
        b.setAttribute('data-name', c.name);
        b.textContent = c.name;
        sc.appendChild(b);
      });
    }
    bar.style.top = headerOffset() + 'px';
    bar.classList.add('on');
  }
  function hideBar() {
    if (bar) bar.classList.remove('on');
  }
  function onGiftsPage() {
    return /^#\/?gifts\/?$/.test(location.hash || '');
  }
  function syncBar() {
    if (onGiftsPage()) buildBar(); else hideBar();
  }
  function routeChanged() {
    setTimeout(function () { window.scrollTo(0, 0); }, 0);
    setTimeout(function () { if ((window.pageYOffset || 0) > 0) window.scrollTo(0, 0); }, 140);
    setTimeout(function () { if ((window.pageYOffset || 0) > 0) window.scrollTo(0, 0); }, 420);
    setTimeout(syncBar, 160);
    setTimeout(syncBar, 720);
  }
  window.addEventListener('hashchange', routeChanged);
  window.addEventListener('popstate', routeChanged);
  (function hookHistory() {
    ['pushState', 'replaceState'].forEach(function (m) {
      var orig = history[m];
      if (typeof orig !== 'function') return;
      history[m] = function () {
        var r = orig.apply(this, arguments);
        routeChanged();
        return r;
      };
    });
  })();
  setInterval(syncBar, 1500);

  function goGifts() {
    if (!onGiftsPage()) {
      location.hash = '#/gifts';
      var tries = 0;
      var t = setInterval(function () {
        tries++;
        if (onGiftsPage() && document.querySelector('.pk-pgrid')) {
          clearInterval(t);
          syncBar();
          try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
        } else if (tries > 50) { clearInterval(t); }
      }, 100);
      return;
    }
    syncBar();
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
  }

  /* ---------- click routing ---------- */
  function baseName(src) {
    var m = String(src || '').match(/\/(?:t-)?([A-Za-z0-9_-]+)-([A-Za-z0-9_-]{8})\.(?:jpg|jpeg|png|webp)(?:[?#].*)?$/i);
    return m ? m[1] : null;
  }
  function galleryOf(img) {
    var gal = img.closest('.pk-gal');
    if (gal) {
      var thumbs = [].slice.call(gal.querySelectorAll('.pk-gal-thumbs img'));
      if (thumbs.length) {
        var titems = thumbs.map(function (x) { return { src: x.currentSrc || x.src, alt: x.alt || '' }; });
        var bn = baseName(img.currentSrc || img.src);
        var ti = -1;
        for (var k = 0; k < titems.length; k++) { if (baseName(titems[k].src) === bn) { ti = k; break; } }
        return { items: titems, i: ti < 0 ? 0 : ti };
      }
    }
    var box = img.closest('.pk-cg') || img.closest('.pk-occ-body') ||
              img.closest('.pk-gift-scene') || img.closest('.pk-occ') || img.closest('section') || document.body;
    var imgs = [].slice.call(box.querySelectorAll('img')).filter(function (x) {
      return !x.closest('.pk-occ-head') && !x.closest('.pk14-lb') && !x.closest('.pk14-broken');
    });
    var items = imgs.map(function (x) { return { src: x.currentSrc || x.src, alt: x.alt || '' }; });
    var i = imgs.indexOf(img);
    if (!items.length) items = [{ src: img.currentSrc || img.src, alt: img.alt || '' }];
    return { items: items, i: i < 0 ? 0 : i };
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('.pk14-lb')) return;

    if (t.closest('.pk-occ-head')) {
      setTimeout(sweepBroken, 400);
      setTimeout(sweepBroken, 1200);
      setTimeout(sweepBroken, 2600);
    }

    var btn = t.closest('a,button,[role="button"],.pk-occ-gift');
    if (btn) {
      var txt = (btn.textContent || '').replace(/\s+/g, ' ').trim();
      var isGift = /اختاري\s*هدي|Explore\s*Gifts|Shop\s*Now/i.test(txt) ||
                   (btn.classList && btn.classList.contains('pk-occ-gift'));
      if (isGift) {
        e.preventDefault();
        e.stopPropagation();
        goGifts();
        return;
      }
    }

    var img = t.closest('img');
    if (!img) {
      var holder = t.closest('.pk-cg-item, .pk-cg button');
      if (holder) img = holder.querySelector('img');
    }
    if (img && !img.closest('.pk-occ-head') && !img.closest('.pk-occ-fl')) {
      var trigger = false;
      if (img.classList && img.classList.contains('pk-gal-main')) trigger = true;
      else if (img.closest('.pk-gal-thumbs')) trigger = false;
      else if (img.closest('.pk-cg, .pk-occ-body, .pk-occ')) trigger = true;
      if (trigger) {
        var g = galleryOf(img);
        setTimeout(function () {
          var app = document.querySelector('.pk-lb');
          var ok = false;
          if (app) {
            var cs = getComputedStyle(app);
            var r = app.getBoundingClientRect();
            ok = cs.display !== 'none' && cs.visibility !== 'hidden' && Number(cs.opacity) > 0.4 && r.height > window.innerHeight * 0.5;
          }
          if (ok) return;
          if (app) {
            var ai = app.querySelector('img');
            if (ai && ai.getAttribute('src') && g.items[g.i]) {
              g.items[g.i] = { src: ai.src, alt: ai.alt || g.items[g.i].alt };
            }
          }
          open(g.items, g.i);
        }, 240);
      }
    }
  }, true);
})();
