// extra10.js: صفحات منفصلة (راوتر بسيط). حطيه آخر سكربت بعد extra9
(function () {
  const pages = {
    home: ["هنا"],
    flowers: ["flowers", "natural"],
    occasions: ["occasions", "giftbox"],
    studio: ["studio"],
    story: ["story", "reviews"],
    order: ["order"]
  };
  const titles = [["الرئيسية", "home"], ["باقات الزهور", "flowers"], ["المناسبات", "occasions"], ["صمم هديتك", "studio"], ["قصتنا", "story"], ["اطلبي", "order"]];
  const owner = {};
  Object.keys(pages).forEach(p => pages[p].forEach(id => owner[id] = p));

  const blocks = [...document.querySelectorAll("body > header, body > section")];
  blocks.forEach(b => { b.dataset.page = owner[b.id] || "home"; });

  // القائمة
  const links = document.querySelector(".pk-links");
  if (links) links.innerHTML = titles.map(t => `<a href="#/${t[1]}" data-p="${t[1]}">${t[0]}</a>`).join("") + '<a href="#contact">تواصل معنا</a>';

  function show() {
    const p = (location.hash.match(/^#\/(\w+)/) || [, "home"])[1];
    const page = pages[p] ? p : "home";
    blocks.forEach(b => { b.style.display = b.dataset.page === page ? "" : "none"; });
    document.querySelectorAll(".pk-links a[data-p]").forEach(a => a.classList.toggle("on", a.dataset.p === page));
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", show);

  // أي رابط داخلي بيودي لقسم بيفتح صفحته الأول
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute("href").startsWith("#/")) return;
    const id = a.getAttribute("href").slice(1);
    if (!id || id === "contact") return;
    const t = document.getElementById(id);
    if (t && t.dataset.page) {
      e.preventDefault();
      location.hash = "#/" + t.dataset.page;
      setTimeout(() => t.scrollIntoView({ behavior: "smooth" }), 80);
    }
  });
  const cart = document.getElementById("cart-count");
  if (cart) cart.onclick = () => { location.hash = "#/order"; };
  show();
})();
