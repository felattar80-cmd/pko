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
    '@media (max-width:520px){.pk14-img{max-width:96vw;max-height:78vh}.pk14-btn{width:42px;height:42px}}'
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

  /* ---------- gifts section ---------- */
  function headerH() {
    var h = document.querySelector('header');
    return h ? h.getBoundingClientRect().height : 0;
  }
  function giftSection() {
    var s = document.querySelector('.pk-gift-scene');
    if (s) return s;
    var secs = [].slice.call(document.querySelectorAll('section'));
    for (var i = 0; i < secs.length; i++) {
      if (/عالم\s*الهدايا|Gift Wonderland/.test(secs[i].textContent || '')) return secs[i];
    }
    return null;
  }
  function reveal(sec) {
    if (!sec) return;
    sec.classList.remove('pk14-pop');
    void sec.offsetWidth;
    sec.classList.add('pk14-pop');
    var cards = [].slice.call(sec.querySelectorAll('.pk-box,.pk-gift-info,.pk-card,.pk-cg-item,.pk-cat,.pk-type,article')).slice(0, 30);
    cards.forEach(function (c, i) {
      c.style.animation = 'none';
      void c.offsetWidth;
      c.style.animation = 'pk14Up .6s cubic-bezier(.22,1,.36,1) both';
      c.style.animationDelay = (i * 45) + 'ms';
    });
    setTimeout(function () {
      cards.forEach(function (c) { c.style.animation = ''; c.style.animationDelay = ''; });
      sec.classList.remove('pk14-pop');
    }, 2600);
  }
  function goGifts() {
    var sec = giftSection();
    if (sec) {
      var y = sec.getBoundingClientRect().top + (window.pageYOffset || 0) - headerH() - 8;
      try { window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); }
      catch (e) { window.scrollTo(0, Math.max(0, y)); }
      reveal(sec);
      return;
    }
    if (!/^#?\/?gifts/.test(location.hash || '')) {
      location.hash = '#/gifts';
    }
    var tries = 0;
    var t = setInterval(function () {
      var s = giftSection() || document.querySelector('.pk-pagehead');
      tries++;
      if (s || tries > 45) {
        clearInterval(t);
        if (!s) return;
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
        reveal(s.parentElement && s.parentElement.tagName === 'MAIN' ? s.parentElement : s);
      }
    }, 100);
  }

  /* ---------- click routing ---------- */
  function galleryOf(img) {
    var box = img.closest('.pk-cg') || img.closest('.pk-gal') || img.closest('.pk-occ-body') ||
              img.closest('.pk-gift-scene') || img.closest('.pk-occ') || img.closest('section') || document.body;
    var imgs = [].slice.call(box.querySelectorAll('img')).filter(function (x) {
      return !x.closest('.pk-occ-head') && !x.closest('.pk14-lb') && !x.closest('.pk-prod-art') && !x.closest('.pk14-broken');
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
      var isGift = /اختاري\s*هدي/.test(txt) || (btn.classList && btn.classList.contains('pk-occ-gift'));
      if (isGift && !/^#?\/?gifts\s*$/.test(location.hash || '')) {
        e.preventDefault();
        e.stopPropagation();
        goGifts();
        return;
      }
    }

    var img = t.closest('img');
    if (!img) {
      var holder = t.closest('.pk-cg-item, .pk-cg button, .pk-gal-thumbs button, .pk-gal');
      if (holder) img = holder.tagName === 'IMG' ? holder : holder.querySelector('img');
    }
    if (img && !img.closest('.pk-occ-head') && !img.closest('.pk-occ-fl') && !img.closest('.pk-prod-art')) {
      var inGal = img.closest('.pk-cg, .pk-gal, .pk-occ-body, .pk-gift-scene, .pk-occ');
      if (inGal) {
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
