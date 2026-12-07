// extra7.js: زرار اختاري هدية في المناسبات يفتح قسم الهدايا
document.addEventListener("click", function (e) {
  const a = e.target.closest('#occasions a[href="#gifts"]');
  if (!a) return;
  e.preventDefault();
  const tabs = document.getElementById("tabs") || document.body;
  const btn = [...document.querySelectorAll("#tabs button, #tabs a, #tabs div, button")]
    .find(b => b.textContent.trim().includes("هدايا") && b.children.length < 3);
  if (btn) btn.click();
  setTimeout(() => (document.getElementById("products") || tabs).scrollIntoView({ behavior: "smooth", block: "start" }), 250);
});
