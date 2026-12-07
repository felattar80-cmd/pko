// extra3.js: المقدمة، الهيرو، الباقات الطبيعية والمختلطة، الإضافات، قصتنا، التقييمات
(function () {
  const STORY = [
  { id: 1, ar: 'البداية', en: 'The Beginning', paras: [
    'كل حكاية جميلة بتبدأ بفكرة صغيرة، وحكايتنا بدأت بحب كبير للتفاصيل، والألوان، واللحظات اللي بتخلّي القلب يبتسم.',
    'كنا بنؤمن إن الورود مش مجرد أزهار جميلة، لكنها لغة كاملة من غير كلام؛ وردة ممكن تقول بحبك، وباقة ممكن تعتذر، وزهرة صغيرة ممكن ترسم ابتسامة في يوم عادي.',
    'ومن هنا اتولدت فكرة Petal Kiss، مكان يجمع جمال الورد بسحر المشاعر، ويخلّي لكل لحظة حكاية تستحق تتحكي.',
  ] },
  { id: 2, ar: 'أول باقة', en: 'The First Bouquet', paras: [
    'كانت أول باقة أكتر من مجرد مجموعة ورود؛ كانت أول خطوة في حلم كبير.',
    'اخترنا كل وردة بحب، واهتمينا بكل لون وتفصيلة، ولفّينا أول باقة وكأننا بنجهّز هدية لشخص غالي علينا.',
    'يمكن كانت باقة بسيطة، لكنها كانت مليانة أحلام، وطموح، وشغف إننا نوصل جمالنا لكل قلب يستحقه.',
    'ومن أول باقة بدأت حكايتنا تكبر، وبدأنا نفهم إن أجمل حاجة مش إننا بنقدّم ورد، لكن إننا بنكون جزء من لحظات ناس تانية.',
  ] },
  { id: 3, ar: 'النهارده', en: 'Today', paras: [
    'النهارده Petal Kiss بقت أكتر من الفكرة اللي بدأنا بيها.',
    'بقينا بنشارككم أعياد ميلادكم، ومناسباتكم، واعتذاراتكم، ومفاجآتكم الصغيرة، وحتى الأيام العادية اللي محتاجة لمسة جمال.',
    'كل باقة بنجهزها ليها حكاية، وكل طلب بنعتبره رسالة حب لازم توصل بأجمل صورة.',
    'وحلمنا إن Petal Kiss تفضل دايمًا المكان اللي تفتكروه لما تحبوا تقولوا حاجة جميلة من غير كلام.',
  ] },
];
  const REVIEWS = [
  { id: 1, name: 'سارة محمد', text: 'البوكيه كان أجمل بكتير من الصور! الألوان متناسقة والتغليف تحفة، بجد خليتوا يومي مميز جدًا.', stars: 5 },
  { id: 2, name: 'نور أحمد', text: 'طلبت بوكيه لصاحبتي في عيد ميلادها، وكانت مبسوطة جدًا! كل تفصيلة كانت معمولة بحب.', stars: 5 },
  { id: 3, name: 'مريم علي', text: 'أول مرة أطلب من Petal Kiss ومش هتكون الأخيرة! الورد فريش والريحة جميلة والتعامل راقي جدًا.', stars: 5 },
  { id: 4, name: 'ياسمين خالد', text: 'كنت محتاجة هدية مختلفة ومميزة، ولقيت عندكم بالظبط اللي بدور عليه. الباقة كانت تحفة!', stars: 5 },
  { id: 5, name: 'آية محمود', text: 'التوصيل كان ممتاز والبوكيه وصل بنفس جمال الصور، وكارت الرسالة كان لمسة جميلة جدًا.', stars: 5 },
  { id: 6, name: 'ملك حسن', text: 'التفاصيل الصغيرة هي اللي فرقت معايا، من اختيار الورود لحد طريقة التغليف. واضح إن فيه حب في كل حاجة.', stars: 5 },
  { id: 7, name: 'جنى إبراهيم', text: 'طلبت ورد لماما من غير مناسبة، وكانت أحلى مفاجأة ليها. شكرًا إنكم ساعدتوني أرسم ابتسامة على وشها.', stars: 5 },
  { id: 8, name: 'ريم مصطفى', text: 'كنت محتارة أختار أنهي باقة، وساعدوني أختار حاجة تناسب ذوقي وميزانيتي. النتيجة كانت أجمل مما تخيلت.', stars: 5 },
  { id: 9, name: 'ليلى عمر', text: 'الباقة كانت رقيقة وشيك جدًا، وكل وردة في مكانها. أكيد Petal Kiss هيكون اختياري في كل مناسباتي.', stars: 5 },
  { id: 10, name: 'هنا أحمد', text: 'مش مجرد ورد، دي تجربة كاملة! من أول الطلب لحد ما الهدية وصلت، كل حاجة كانت جميلة ومبهجة.', stars: 5 },
];
  const NATURAL = [
    { en: "Budget Natural", n: "3–5 وردات", d: "ورد بلدي مع خضرة بسيطة. تغليف كرافت أو شفاف.", p: "350–500 ج", img: "images/natural-budget-DHnFWPPe.jpg" },
    { en: "Signature Natural", n: "7–12 وردة", d: "ورد جوري وبيبي روز وخضرة. تغليف متعدد الطبقات.", p: "650–1,100 ج", img: "images/natural-signature-DjbwyzIc.jpg" },
    { en: "Luxury Natural", n: "15–30 وردة", d: "ورد مميز أو مستورد. تغليف فاخر وتنسيق احترافي.", p: "1,300–2,500 ج", img: "images/natural-luxury-CNeNUheX.jpg" }
  ];
  const MIXED = [
    { en: "Cute Mix", p: "400–600 ج", img: "images/mixed-cute-Baeg-JkR.jpg" },
    { en: "Dreamy Mix", p: "750–1,300 ج", img: "images/mixed-dreamy-C7hpL8Oe.jpg" },
    { en: "Royal Dream", p: "1,500–2,500 ج", img: "images/mixed-royal-hcG1COtp.jpg" }
  ];
  const ADDONS = [
    ["💌", "كارت إهداء", "15–25 ج"], ["🎀", "شريطة ساتان", "20–35 ج"], ["🎁", "تغليف فاخر", "40–80 ج"],
    ["🍫", "شوكولاتة", "50–200 ج"], ["🧸", "دبدوب صغير", "100–180 ج"], ["📦", "بوكس هدايا", "100–250 ج"], ["💡", "إضاءة LED", "50–100 ج"]
  ];
  const storyImgs = ["images/white-rose-CzLfwTVu.jpg", "images/white-bouquet-1Xm91gah.png", "images/white-garden-kLtt0g6r.jpg"];
  const wa = typeof whatsapp !== "undefined" ? whatsapp : "201041931802";

  // الهيرو
  const hero = document.querySelector(".hero");
  if (hero) {
    hero.innerHTML = `
      <div class="hero-wrap">
        <div class="hero-text">
          <h1>Petal Kiss</h1>
          <h2 class="hero-ar">لمسة حب في كل هدية</h2>
          <p>A little kiss of happiness. زهور وهدايا متصممة بحب، وانتي بتشاركي في كل تفصيلة.</p>
          <a class="btn" href="#flowers">اطلبي دلوقتي</a>
          <a class="btn ghost" href="#natural">باقاتنا</a>
        </div>
        <div class="hero-art"><img src="images/hero-roses-DBRu74MA.jpg" alt="ورد بلدي"></div>
      </div>`;
  }

  const natural = `
  <section id="natural">
    <h2>بوكيهات الورد الطبيعي 🌹</h2>
    <div class="grid">${NATURAL.map(t => `
      <div class="card"><img src="${t.img}" alt="${t.en}"><h3>${t.en}</h3><b>${t.n}</b><p>${t.d}</p><p class="price"><bdi>${t.p}</bdi></p>
      <a class="btn" target="_blank" href="https://wa.me/${wa}?text=${encodeURIComponent("عايزة: " + t.en)}">اطلبي</a></div>`).join("")}</div>
    <h2 style="margin-top:40px">بوكيهات الورد المختلط 💐</h2>
    <p>بتجمع بين جمال الطبيعي ودوام الصناعي.</p>
    <div class="grid">${MIXED.map(t => `
      <div class="card"><img src="${t.img}" alt="${t.en}"><h3>${t.en}</h3><p class="price"><bdi>${t.p}</bdi></p>
      <a class="btn" target="_blank" href="https://wa.me/${wa}?text=${encodeURIComponent("عايزة: " + t.en)}">اطلبي</a></div>`).join("")}</div>
    <h2 style="margin-top:40px">الإضافات</h2>
    <ul class="addons">${ADDONS.map(a => `<li><span>${a[0]}</span><span>${a[1]}</span><b><bdi>${a[2]}</bdi></b></li>`).join("")}</ul>
  </section>`;
  const flowersSec = document.getElementById("flowers");
  if (flowersSec) flowersSec.insertAdjacentHTML("afterend", natural);

  const story = `
  <section id="story">
    <h2>قصتنا</h2>
    ${STORY.map((s, i) => `
      <article class="chapter">
        <img src="${storyImgs[i]}" alt="">
        <h3>${s.ar} <small dir="ltr">${s.en}</small></h3>
        ${s.paras.map(p => `<p>${p}</p>`).join("")}
      </article>`).join("")}
    <blockquote dir="ltr">Because every feeling deserves to bloom. 🌸</blockquote>
  </section>
  <section id="reviews">
    <h2>رسائل حب من عملائنا</h2>
    <div class="letters" id="letters">${REVIEWS.map(r => `
      <article class="letter"><div class="stars">★★★★★</div><p>${r.text}</p><footer><span class="avatar">${r.name.slice(0, 1)}</span> ${r.name}</footer></article>`).join("")}</div>
    <p dir="ltr" class="made">Petal Kiss – Made with Love, Delivered with Flowers. 🌸</p>
  </section>`;
  const newsSec = document.getElementById("news") || document.getElementById("contact");
  newsSec.insertAdjacentHTML("beforebegin", story);

  // تقييمات تتحرك لوحدها
  const L = document.getElementById("letters");
  let hold = false;
  L.addEventListener("mouseenter", () => hold = true);
  L.addEventListener("mouseleave", () => hold = false);
  L.addEventListener("touchstart", () => hold = true);
  setInterval(() => {
    if (hold) return;
    const max = L.scrollWidth - L.clientWidth;
    const pos = Math.abs(L.scrollLeft);
    const next = pos + L.clientWidth * 0.8 > max - 4 ? 0 : pos + L.clientWidth * 0.8;
    L.scrollTo({ left: getComputedStyle(L).direction === "rtl" ? -next : next, behavior: "smooth" });
  }, 4200);

  // ظهور تدريجي أثناء السكرول
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
  document.querySelectorAll("section h2, .chapter, .letter, .addons li").forEach(el => { el.classList.add("rv"); io.observe(el); });

  // المقدمة
  const intro = document.createElement("div");
  intro.className = "intro";
  intro.innerHTML = `<div class="curtain a"></div><div class="curtain b"></div>
    <div class="intro-core"><div class="intro-word">Petal Kiss</div><p>A little kiss of happiness</p></div>
    <button class="skip" id="skip">تخطي</button>`;
  document.body.appendChild(intro);
  const done = () => { intro.classList.add("out"); setTimeout(() => intro.remove(), 1000); };
  document.getElementById("skip").onclick = done;
  setTimeout(done, 2800);
})();
