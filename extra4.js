// extra4.js: انيميشن اسم الموقع + انيميشن قصتنا + المناسبات (تورتة وهدية)
window.addEventListener("load", function () {
  // 1) اسم الموقع حرف حرف
  const h = document.querySelector(".hero-text h1");
  if (h) {
    h.setAttribute("dir", "ltr");
    h.innerHTML = [...h.textContent].map((c, i) =>
      c === " " ? '<span class="hsp"></span>' : `<span class="hl" style="--i:${i}">${c}</span>`).join("");
  }

  // 2) قصتنا
  const ch = document.querySelectorAll("#story .chapter");
  ch.forEach((c, i) => {
    const img = c.querySelector("img");
    if (!img) return;
    const wrap = document.createElement("div");
    wrap.className = "sart sart" + i;
    img.replaceWith(wrap); wrap.appendChild(img);
    if (i === 1) {
      let p = "";
      for (let k = 0; k < 10; k++) p += `<i style="--a:${k * 36}deg;--d:${150 + (k % 3) * 30}px;--dl:${k * 0.08}s"></i>`;
      wrap.insertAdjacentHTML("afterbegin", `<span class="gp">${p}</span>`);
    }
  });
  const sio = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("play"); sio.unobserve(e.target); }
  }), { threshold: 0.3 });
  document.querySelectorAll("#story .sart").forEach(el => sio.observe(el));

  // 3) المناسبات: تورتة وهدية
  const ranges = { "عيد ميلاد": [[0, 18], [36, 36]], "ذكرى سنوية": [[19, 32]], "عيد الحب": [[45, 55]], "عيد الأم": [[56, 72]], "تخرج": [[73, 98]], "تخرّج": [[73, 98]] };
  const cakes = (typeof others !== "undefined" && others["تورت"] && others["تورت"][0].gallery) || [];
  const sec = document.getElementById("occasions");
  if (!sec) return;
  const box = document.createElement("div");
  box.id = "occ-body"; box.className = "occ-body";
  sec.appendChild(box);
  sec.querySelectorAll(".card").forEach(card => {
    card.style.cursor = "pointer";
    const title = card.querySelector("h3").textContent.trim();
    const a = card.querySelector("a.btn"); if (a) a.remove();
    card.addEventListener("click", () => {
      sec.querySelectorAll(".card").forEach(c => c.classList.remove("open"));
      card.classList.add("open");
      let idx = [];
      (ranges[title] || []).forEach(r => { for (let k = r[0]; k <= r[1]; k++) idx.push(k); });
      const pics = idx.map(k => cakes[k]).filter(Boolean);
      box.innerHTML = `<h3>تورتة ${title}</h3>` +
        (pics.length ? `<div class="occ-cakes">${pics.map(s => `<img loading="lazy" src="${s}" alt="">`).join("")}</div>` :
          `<p>منتجات المناسبة دي قريباً</p>`) +
        `<p class="occ-plus">+ هدية 🎁</p>
         <a class="btn" href="#gifts">اختاري هدية</a>
         <a class="btn" target="_blank" href="https://wa.me/201041931802?text=${encodeURIComponent("عايزة تورتة وهدية لمناسبة: " + title)}">اطلبي دلوقتي</a>`;
      box.querySelectorAll(".occ-cakes img").forEach(im => im.onclick = () => { if (typeof openGallery === "function") try { openGallery(pics, pics.indexOf(im.getAttribute("src"))); } catch (e) {} });
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });
});
