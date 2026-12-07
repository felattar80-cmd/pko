// extra8.js: صفحة طلباتي (محفوظة على جهاز العميلة) + زرار عايم
(function () {
  const KEY = "pk_orders";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const save = o => localStorage.setItem(KEY, JSON.stringify(o));

  const fab = document.createElement("button");
  fab.id = "orders-fab"; fab.textContent = "📦 طلباتي";
  document.body.appendChild(fab);

  const panel = document.createElement("div");
  panel.id = "orders-panel";
  panel.innerHTML = `<div class="op-box"><button class="op-x" id="op-x">✕</button><h2>طلباتي 📦</h2><div id="op-list"></div></div>`;
  document.body.appendChild(panel);

  function draw() {
    const o = load();
    document.getElementById("op-list").innerHTML = o.length ? o.slice().reverse().map(x => `
      <div class="op-item"><b>${x.date}</b><pre>${x.items}</pre>
      <p>${x.total ? "الإجمالي: " + x.total : ""}</p>
      <span class="op-st">تم الإرسال على واتساب ✅</span>
      <button data-id="${x.id}" class="op-del">حذف</button></div>`).join("") : "<p>لسه مفيش طلبات. اطلبي أول بوكيه 🌸</p>";
  }
  fab.onclick = () => { draw(); panel.classList.add("show"); };
  document.getElementById("op-x").onclick = () => panel.classList.remove("show");
  panel.addEventListener("click", e => {
    if (e.target === panel) panel.classList.remove("show");
    const d = e.target.closest(".op-del");
    if (d) { save(load().filter(x => String(x.id) !== d.dataset.id)); draw(); }
  });

  // حفظ الطلب لما تدوس زرار الإرسال
  document.addEventListener("click", e => {
    const s = e.target.closest("#send");
    if (!s) return;
    const list = document.getElementById("cart-list");
    const items = list ? list.innerText.trim() : "";
    if (!items) return;
    const sub = document.getElementById("subtotal");
    const o = load();
    o.push({ id: Date.now(), date: new Date().toLocaleString("ar-EG"), items, total: sub ? sub.innerText.trim() : "" });
    save(o);
    fab.classList.add("pulse"); setTimeout(() => fab.classList.remove("pulse"), 1500);
  }, true);
})();
