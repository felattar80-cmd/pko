// extra5.js (نسخة أقوى): بتدور على أي عنوان مكتوب فيه Petal Kiss
(function () {
  function go() {
    const all = [...document.querySelectorAll("h1,h2,.logo,.brand,header a,header div,header span")];
    const h = all.find(e => e.children.length === 0 && /petal\s*kiss/i.test(e.textContent) && e.textContent.trim().length < 20)
           || document.querySelector(".hero-text h1") || document.querySelector("h1");
    if (!h || h.dataset.petals) return;
    h.dataset.petals = "1";
    h.classList.add("pk-name");
    h.setAttribute("dir", "ltr");
    h.innerHTML = [...h.textContent.trim()].map((c, i) => {
      if (c === " ") return '<span class="hsp"></span>';
      const x = Math.round((Math.random() - 0.5) * 700);
      const y = Math.round(-200 - Math.random() * 300);
      const r = Math.round((Math.random() - 0.5) * 720);
      return `<span class="hl" style="--x:${x}px;--y:${y}px;--r:${r}deg;--i:${i}">${c}</span>`;
    }).join("");
    console.log("petal name ok", h);
  }
  window.addEventListener("load", () => setTimeout(go, 300));
})();
