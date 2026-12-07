// extra5.js: اسم الموقع حروف متناثرة زي بتلات وبتتجمع
window.addEventListener("load", function () {
  const h = document.querySelector(".hero-text h1");
  if (!h) return;
  h.setAttribute("dir", "ltr");
  h.innerHTML = [...h.textContent.trim()].map((c, i) => {
    if (c === " ") return '<span class="hsp"></span>';
    const x = Math.round((Math.random() - 0.5) * 700);
    const y = Math.round(-200 - Math.random() * 300);
    const r = Math.round((Math.random() - 0.5) * 720);
    return `<span class="hl" style="--x:${x}px;--y:${y}px;--r:${r}deg;--i:${i}">${c}</span>`;
  }).join("");
});
