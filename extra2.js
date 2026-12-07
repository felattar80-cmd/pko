// extra2.js: المناسبات + صندوق الهدايا + النشرة البريدية
(function () {
  const wa = typeof whatsapp !== "undefined" ? whatsapp : "201041931802";
  const occ = [
    { ar: "عيد ميلاد", img: "images/occ-birthday-BVrTN3Uf.jpg" },
    { ar: "ذكرى سنوية", img: "images/occ-anniversary-C9y7GFju.jpg" },
    { ar: "عيد الحب", img: "images/occ-valentine-lJGy-k3s.jpg" },
    { ar: "تخرّج", img: "images/occ-graduation-CV3ugpIA.jpg" },
    { ar: "عيد الأم", img: "images/occ-mothers-CbXC1V0S.jpg" }
  ];
  const lines = [
    "الهدية الحلوة مش بتتقاس بتمنها، بتتقاس بالحب اللي جواها.",
    "في قلب كل هدية ابتسامة مستنية تتفتح.",
    "كلمة حلوة وهدية بسيطة، وتفضل الذكرى عايشة سنين.",
    "اللي بتحبيه يستاهل مفاجأة تخليه يقول: يا سلام عليكي!",
    "الحب بيكبر لما نشاركه، وأحلى طريقة نقوله بهدية مليانة ورد."
  ];
  const html = `
  <section id="occasions">
    <h2>المناسبات</h2>
    <div class="grid">
      ${occ.map(o => `
        <div class="card">
          <img src="${o.img}" alt="${o.ar}">
          <h3>${o.ar}</h3>
          <a class="btn" target="_blank" href="https://wa.me/${wa}?text=${encodeURIComponent("عايزة هدية لمناسبة: " + o.ar)}">اطلبي دلوقتي</a>
        </div>`).join("")}
    </div>
  </section>
  <section id="giftbox">
    <h2>عالم الهدايا</h2>
    <p>اضغطي على الصندوق وشوفي إيه اللي جواه.</p>
    <button class="giftbox-btn" id="giftbox-btn"><img src="images/giftbox-B-QOyN1h.png" alt="صندوق"></button>
    <p class="gift-line" id="gift-line"></p>
  </section>
  <section id="news">
    <h2>النشرة البريدية 💌</h2>
    <div class="env" id="env">
      <div class="env-flap"></div>
      <div class="env-body">
        <form id="news-form">
          <h3>اشتركي في لمسة حب</h3>
          <input type="email" id="news-mail" dir="ltr" placeholder="you@example.com">
          <button class="btn" type="submit">اشتراك</button>
        </form>
      </div>
    </div>
    <div class="box" style="margin-top:24px">
      <h3>ابعتيلنا رسالة</h3>
      <label>الاسم</label><input id="m-name" placeholder="اسمك">
      <label>رسالتك</label><textarea id="m-text" rows="4" style="width:100%;padding:10px;border:1px solid #e3b5bb;border-radius:12px;box-sizing:border-box;font-family:inherit"></textarea>
      <button class="btn" id="m-send" style="margin-top:12px">إرسال على واتساب</button>
    </div>
  </section>`;
  document.getElementById("contact").insertAdjacentHTML("beforebegin", html);

  let n = 0;
  document.getElementById("giftbox-btn").onclick = function () {
    this.classList.toggle("open");
    const l = document.getElementById("gift-line");
    if (this.classList.contains("open")) { l.textContent = lines[n % lines.length]; n++; burst(); }
    else l.textContent = "";
  };
  function burst() {
    for (let i = 0; i < 24; i++) {
      const p = document.createElement("div");
      p.className = "burst";
      p.style.left = 45 + Math.random() * 10 + "vw";
      p.style.setProperty("--x", (Math.random() * 300 - 150) + "px");
      p.style.setProperty("--y", (-100 - Math.random() * 250) + "px");
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 1500);
    }
  }
  const env = document.getElementById("env");
  env.querySelector(".env-flap").onclick = () => env.classList.toggle("open");
  document.getElementById("news-form").onsubmit = function (e) {
    e.preventDefault();
    const m = document.getElementById("news-mail").value;
    if (!m.includes("@")) { alert("اكتبي الإيميل صح"); return; }
    window.open("https://wa.me/" + wa + "?text=" + encodeURIComponent("اشتراك في النشرة: " + m));
  };
  document.getElementById("m-send").onclick = function () {
    const nm = document.getElementById("m-name").value;
    const tx = document.getElementById("m-text").value;
    if (!tx) { alert("اكتبي رسالتك"); return; }
    window.open("https://wa.me/" + wa + "?text=" + encodeURIComponent("رسالة من " + nm + ":\n" + tx));
  };
})();
