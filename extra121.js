// extra12.js: صور صمم هديتك زي القديم (حطيه بعد extra6)
(function () {
  const sec = document.getElementById("studio");
  if (!sec) return;
  const fig = document.createElement("figure");
  fig.className = "st-photo";
  fig.innerHTML = '<img src="images/custom-boxes-hcb6Rbm9.jpg" alt="بوكسات هدايا وردي وعنابي">';
  sec.querySelector("p").insertAdjacentElement("afterend", fig);
  const pv = sec.querySelector(".st-preview");
  if (pv) pv.insertAdjacentHTML("afterbegin", '<img class="st-boxpic" src="images/design-box-BG8296w9.jpg" alt="صندوق هدية">');
  const st = document.createElement("style");
  st.textContent = ".st-bq{display:none!important}.st-photo{margin:16px auto;max-width:520px}.st-photo img{width:100%;border-radius:22px;box-shadow:0 12px 30px rgba(114,30,44,.18)}.st-boxpic{width:100%;max-width:240px;border-radius:18px;margin-bottom:10px}";
  document.head.appendChild(st);
})();
