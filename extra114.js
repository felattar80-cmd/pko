// extra11.js: أيقونات السوشيال في الفوتر. غيري الروابط اللي تحت بروابط حساباتك
(function () {
  const SOCIAL = {
    instagram: "https://www.instagram.com/kiss.peta1",
    facebook: "https://www.facebook.com/share/1beuwcWLkY/",
    tiktok: "https://www.tiktok.com/@petal.kiss0"
  };
  const icons = {
    instagram: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.3 6a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M13.5 22v-8h2.7l.5-3.2h-3.2V8.7c0-.9.4-1.7 1.8-1.7h1.5V4.2S15.5 4 14.3 4C11.8 4 10.3 5.5 10.3 8.2v2.6H7.5V14h2.8v8h3.2z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M16.5 3c.3 2.3 1.7 3.8 4 4v3.2c-1.5 0-2.9-.5-4-1.3v6.4a5.8 5.8 0 1 1-5.8-5.8c.3 0 .6 0 .9.1v3.3a2.6 2.6 0 1 0 1.7 2.4V3h3.2z"/></svg>'
  };
  const names = { instagram: "انستجرام", facebook: "فيسبوك", tiktok: "تيك توك" };
  const st = document.createElement("style"); st.textContent = `.pk-social { display: flex; justify-content: center; gap: 14px; margin-bottom: 12px; } .pk-social a { width: 44px; height: 44px; border-radius: 50%; background: #721e2c; color: #fff; display: flex; align-items: center; justify-content: center; transition: .25s; } .pk-social a:hover { background: #b24c5e; transform: translateY(-4px) rotate(8deg); } .pk-social svg { width: 22px; height: 22px; } `; document.head.appendChild(st);
  const foot = document.getElementById("contact");
  if (!foot) return;
  const box = document.createElement("div");
  box.className = "pk-social";
  box.innerHTML = Object.keys(SOCIAL).map(k => `<a href="${SOCIAL[k]}" target="_blank" rel="noopener" aria-label="${names[k]}">${icons[k]}</a>`).join("");
  foot.prepend(box);
})();
