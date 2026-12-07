// extra9.js: قائمة تنقل بكل الأقسام (سلسة، وعلى الموبايل زرار قائمة)
(function () {
  const items = [["الرئيسية", "top"], ["باقات الزهور", "flowers"], ["الباقات الطبيعية", "natural"], ["المناسبات", "occasions"], ["صمم هديتك", "studio"], ["قصتنا", "story"], ["التقييمات", "reviews"], ["اطلبي", "order"], ["تواصل معنا", "contact"]];
  document.body.id = document.body.id || "top";
  const nav = document.querySelector("nav");
  if (!nav) return;
  const cart = document.getElementById("cart-count");
  nav.classList.add("pk-nav");
  const links = document.createElement("div");
  links.className = "pk-links";
  links.innerHTML = items.filter(i => document.getElementById(i[1])).map(i => `<a href="#${i[1]}">${i[0]}</a>`).join("");
  const burger = document.createElement("button");
  burger.className = "pk-burger"; burger.textContent = "☰";
  burger.onclick = () => links.classList.toggle("open");
  links.addEventListener("click", () => links.classList.remove("open"));
  nav.innerHTML = "";
  nav.append(burger, links);
  if (cart) nav.appendChild(cart);
  document.documentElement.style.scrollBehavior = "smooth";
})();
