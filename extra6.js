// extra6.js: صمم هديتك (الاستوديو)
(function () {
  const wa = typeof whatsapp !== "undefined" ? whatsapp : "201041931802";
  const sizes = [["صغير", "3 وردات"], ["وسط", "5 وردات"], ["كبير", "7 وردات"]];
  const wraps = [["وردي فاتح", "#F8E8EA"], ["وردي", "#E1B4BC"], ["وردي غامق", "#B24C5E"], ["عنابي", "#701F2B"]];
  const ribbons = wraps;
  const extras = ["شوكولاتة", "عطر", "إكسسوارات"];
  let flowerNames = ["ورد بلدي", "جوري", "توليب", "دايزي", "عباد الشمس", "لافندر"];
  try { if (typeof flowers !== "undefined" && flowers.length) flowerNames = flowers.map(f => f.name || f.ar || f.title).filter(Boolean); } catch (e) {}
  const S = { size: null, wrap: null, flower: null, ribbon: null, extras: [], card: "" };

  const sec = document.createElement("section");
  sec.id = "studio";
  sec.innerHTML = `
    <h2>صمم هديتك 🎀</h2>
    <p>اختاري كل تفصيلة وهنجهزها زي ما تحبي.</p>
    <div class="st-grid">
      <div class="st-steps">
        <h3>1) الحجم</h3><div class="st-opts" data-k="size">${sizes.map(s => `<button data-v="${s[0]}">${s[0]}<small>${s[1]}</small></button>`).join("")}</div>
        <h3>2) لون التغليف</h3><div class="st-opts" data-k="wrap">${wraps.map(s => `<button data-v="${s[0]}"><i style="background:${s[1]}"></i>${s[0]}</button>`).join("")}</div>
        <h3>3) نوع الورد</h3><div class="st-opts" data-k="flower">${flowerNames.map(s => `<button data-v="${s}">${s}</button>`).join("")}</div>
        <h3>4) لون الشريطة</h3><div class="st-opts" data-k="ribbon">${ribbons.map(s => `<button data-v="${s[0]}"><i style="background:${s[1]}"></i>${s[0]}</button>`).join("")}</div>
        <h3>5) إضافات</h3><div class="st-opts" data-k="extras" data-multi="1">${extras.map(s => `<button data-v="${s}">${s}</button>`).join("")}</div>
        <h3>6) كارت الإهداء</h3><textarea id="st-card" placeholder="اكتبي رسالتك هنا..." rows="3"></textarea>
      </div>
      <div class="st-preview">
        <div class="st-bq" id="st-bq"><div class="st-flowers" id="st-fl"></div><div class="st-wrap" id="st-wr"></div><div class="st-rb" id="st-rb"></div></div>
        <ul id="st-sum"></ul>
        <p class="st-price">السعر قريباً (هنأكده معاكي على واتساب)</p>
        <a class="btn" id="st-send" target="_blank">ابعتي التصميم على واتساب</a>
      </div>
    </div>`;
  const anchor = document.getElementById("story") || document.getElementById("contact");
  anchor.insertAdjacentElement("beforebegin", sec);

  const colorOf = (arr, name) => (arr.find(a => a[0] === name) || [])[1];
  function render() {
    const n = { "صغير": 3, "وسط": 5, "كبير": 7 }[S.size] || 0;
    document.getElementById("st-fl").innerHTML = Array.from({ length: n }).map((_, i) =>
      `<span style="--a:${(i - (n - 1) / 2) * 18}deg;--d:${i * .08}s">🌸</span>`).join("");
    const w = document.getElementById("st-wr"); w.style.background = colorOf(wraps, S.wrap) || "#eee";
    const r = document.getElementById("st-rb"); r.style.background = colorOf(ribbons, S.ribbon) || "transparent";
    const rows = [["الحجم", S.size], ["التغليف", S.wrap], ["الورد", S.flower], ["الشريطة", S.ribbon], ["إضافات", S.extras.join("، ")], ["الكارت", S.card]].filter(x => x[1]);
    document.getElementById("st-sum").innerHTML = rows.map(x => `<li><b>${x[0]}:</b> ${x[1]}</li>`).join("");
    const msg = "عايزة أصمم هدية:\n" + rows.map(x => x[0] + ": " + x[1]).join("\n");
    document.getElementById("st-send").href = "https://wa.me/" + wa + "?text=" + encodeURIComponent(msg);
  }
  sec.querySelectorAll(".st-opts").forEach(g => g.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const k = g.dataset.k, v = b.dataset.v;
    if (g.dataset.multi) { b.classList.toggle("on"); S[k] = [...g.querySelectorAll(".on")].map(x => x.dataset.v); }
    else { g.querySelectorAll("button").forEach(x => x.classList.remove("on")); b.classList.add("on"); S[k] = v; }
    render();
  }));
  document.getElementById("st-card").addEventListener("input", e => { S.card = e.target.value; render(); });
  render();
})();
