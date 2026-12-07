// 1) المنتجات: غيري الاسم والسعر براحتك (السعر بالجنيه)
const products = [
{ name: "ورد بلدي أحمر", price: 700, image: "images/baladi-red-large-4w4nDO7H.jpg" },
{ name: "ورد بلدي أبيض", price: 700, image: "images/baladi-white-large-CfKhQZRj.jpg" },
{ name: "ورد بلدي وردي", price: 700, image: "images/baladi-pink-large-BFQhOkba.jpg" },
{ name: "توليب وردي", price: 700, image: "images/tulip-pink-large-DN03F6rK.jpg" },
{ name: "توليب أحمر", price: 700, image: "images/tulip-red-large-DVzJ3LJ9.jpg" },
{ name: "توليب أبيض", price: 700, image: "images/tulip-white-large-D68QZvvY.jpg" },
{ name: "بيبي فلاور أبيض", price: 700, image: "images/baby-white-large-67SfKDsa.jpg" },
{ name: "بيبي فلاور وردي", price: 700, image: "images/baby-pink-large-5njsJv-q.jpg" },
{ name: "بيبي فلاور أحمر", price: 700, image: "images/baby-red-large-aaIcO9Nz.jpg" },
{ name: "عباد الشمس", price: 700, image: "images/sunflower-large-BO_RQWQj.jpg" },
{ name: "لافندر", price: 700, image: "images/lavender-large-DIQf2mAC.jpg" },
{ name: "عصفور الجنة", price: 700, image: "images/bird-single-Bl1O2q1F.jpg" },
{ name: "أقحوان أبيض بقلب أصفر", price: 700, image: "images/daisy-whiteyellow-large-BRxI1mwL.jpg" },
{ name: "أقحوان أبيض بقلب أخضر", price: 700, image: "images/daisy-whitegreen-large-ClCMNbR3.jpg" },
{ name: "أقحوان بنفسجي", price: 700, image: "images/daisy-purple-large-B5Lon6Nx.jpg" },
{ name: "قرنفل وردي", price: 700, image: "images/carnation-pink-large-C93BeRdw.jpg" },
{ name: "قرنفل أحمر", price: 700, image: "images/carnation-red-large-DOBQJ42H.jpg" },
{ name: "قرنفل أبيض", price: 700, image: "images/carnation-white-small-b5hqESqO.jpg" },
{ name: "زنبق وردي", price: 700, image: "images/lily-pink-large-B-LzXTGS.jpg" },
{ name: "زنبق أحمر", price: 700, image: "images/lily-red-large-CWydBCkl.jpg" },
{ name: "زنبق أبيض", price: 700, image: "images/lily-white-large-BRsdseYa.jpg" },
];
  

// 2) رسوم التوصيل لكل محافظة (ضيفي الباقي بنفس الشكل)
 
const fees = { "الغربية": 104, "القاهرة": 116, "القليوبية": 129 };
const whatsapp = "201041931802";

const sizes = [
  { n: "وردة فردية", p: 50 },
  { n: "بوكيه صغير", p: 400 },
  { n: "بوكيه كبير", p: 700 }
];

const flowers = [
  { name: "ورد بلدي أحمر", image: "images/baladi-red-large-4w4nDO7H.jpg" },
  { name: "ورد بلدي أبيض", image: "images/baladi-white-large-CfKhQZRj.jpg" },
  { name: "ورد بلدي وردي", image: "images/baladi-pink-large-BFQhOkba.jpg" },
  { name: "توليب وردي", image: "images/tulip-pink-large-DN03F6rK.jpg" },
  { name: "توليب أحمر", image: "images/tulip-red-large-DVzJ3LJ9.jpg" },
  { name: "توليب أبيض", image: "images/tulip-white-large-D68QZvvY.jpg" },
  { name: "بيبي فلاور أبيض", image: "images/baby-white-large-67SfKDsa.jpg" },
  { name: "بيبي فلاور وردي", image: "images/baby-pink-large-5njsJv-q.jpg" },
  { name: "بيبي فلاور أحمر", image: "images/baby-red-large-aaIcO9Nz.jpg" },
  { name: "عباد الشمس", image: "images/sunflower-large-BO_RQWQj.jpg" },
  { name: "لافندر", image: "images/lavender-large-DIQf2mAC.jpg" },
  { name: "عصفور الجنة", image: "images/bird-single-Bl1O2q1F.jpg" },
  { name: "أقحوان أبيض بقلب أصفر", image: "images/daisy-whiteyellow-large-BRxI1mwL.jpg" },
  { name: "أقحوان أبيض بقلب أخضر", image: "images/daisy-whitegreen-large-ClCMNbR3.jpg" },
  { name: "أقحوان بنفسجي", image: "images/daisy-purple-large-B5Lon6Nx.jpg" },
  { name: "قرنفل وردي", image: "images/carnation-pink-large-C93BeRdw.jpg" },
  { name: "قرنفل أحمر", image: "images/carnation-red-large-DOBQJ42H.jpg" },
  { name: "قرنفل أبيض", image: "images/carnation-white-small-b5hqESqO.jpg" },
  { name: "زنبق وردي", image: "images/lily-pink-large-B-LzXTGS.jpg" },
  { name: "زنبق أحمر", image: "images/lily-red-large-CWydBCkl.jpg" },
  { name: "زنبق أبيض", image: "images/lily-white-large-BRsdseYa.jpg" }
];
 
const dollsImgs = ["images/dolls-1-_r1rbm5x.jpg","images/dolls-2-ZrV2Hl-V.jpg","images/dolls-3-aiToOSIC.jpg","images/dolls-4-OGqceyhR.jpg","images/dolls-5-CBwPna9Y.jpg","images/dolls-6-Ri8uKojg.jpg","images/dolls-7-Bc-8C7kx.jpg","images/dolls-8-BUbqG0IV.jpg","images/dolls-9-IvpK1Zip.jpg","images/dolls-10-BPwartPu.jpg","images/dolls-11-DjBFDAmx.jpg","images/dolls-12-7B-xlxBN.jpg","images/dolls-13-m-6xy0uT.jpg","images/dolls-15-DWy6siKD.jpg"];
const bridesImgs = ["images/brides-1-CIYNJf9t.jpg","images/brides-2-DMk2LjZT.jpg","images/brides-3-DL08f9mo.jpg","images/brides-4-BILaCTWl.jpg","images/brides-5-ByoW5dg-.jpg","images/brides-6-ClNEnlfr.jpg","images/brides-7-BM6g-cir.jpg","images/brides-8-DEtYeNDB.jpg","images/brides-9-By35Xh9s.jpg","images/brides-10-D_Y7SLRP.jpg","images/brides-11-BUEf7JXe.jpg","images/brides-12-CZEnCQVH.jpg","images/brides-13-FhHX0Q_j.jpg","images/brides-14-BN2tFvXe.jpg","images/brides-15-BT1pHpQA.jpg","images/brides-16-gOhYDdo4.jpg","images/brides-17-D1uBGTLI.jpg","images/brides-18-8obaw0be.jpg","images/brides-19-xxjlsoRd.jpg","images/brides-20-C5j8EyiC.jpg","images/brides-21-DufS1lsZ.jpg","images/brides-22-nVma4c2t.jpg","images/brides-23-CjqCVB_l.jpg","images/brides-24-Bl5gVoms.jpg"];
const bearsImgs = ["images/bears-1-C4FmVHai.jpg","images/bears-2-DHBw2KAB.jpg","images/bears-3-cs8qaATu.jpg","images/bears-4-FmwIxSRO.jpg","images/bears-5-C-AlATn-.jpg","images/bears-6-aKcNGC-B.jpg","images/bears-7-C2eWif68.jpg","images/bears-8-DBbSjsOn.jpg","images/bears-9-BW1ojzl2.jpg","images/bears-10-DOshxevz.jpg","images/bears-11-BrAXtM4J.jpg","images/bears-12-DdBxhywl.jpg","images/bears-13-BHzLF9SS.jpg","images/bears-14-DMvdladK.jpg","images/bears-15-CpWNigmT.jpg","images/bears-16-YcyLUHFM.jpg","images/bears-17-BWur8cBG.jpg","images/bears-18-BXqf-tlk.jpg","images/bears-19-BabLrfR6.jpg","images/bears-20-Dqqp3-qN.jpg","images/bears-21-D1Nk-CP_.jpg","images/bears-22-BB8LkWeW.jpg","images/bears-23-CX2ax7Xz.jpg","images/bears-24-DlRmrsa-.jpg","images/bears-25-CM-y_5aW.jpg","images/bears-26-DOjn6Bvs.jpg","images/bears-27-od9VUAGq.jpg","images/bears-28-C8D8EtjO.jpg","images/bears-29-DA3p_G4H.jpg","images/bears-30-Bc9bo7CF.jpg","images/bears-31-CbfXGV5W.jpg","images/bears-32-BSjs-KcR.jpg","images/bears-33-Bonrd0uy.jpg","images/bears-34-DPTeIgYK.jpg","images/bears-35-BEtrUM9O.jpg"];

const others = {
   
"هدايا": [
    { name: "عرايس", range: "180–2,000 ج", image: "images/brides-1-CIYNJf9t.jpg" },
    { name: "دباديب", range: "180–2,000 ج", image: "images/bears-1-C4FmVHai.jpg" },
    { name: "دمي", range: "180–2,000 ج", image: "images/dolls-1-_r1rbm5x.jpg" },
    { name: "عطور حريمي", range: "500–950 ج", image: "images/perf-1-Kk0z84-H.jpg" },
    { name: "عطور رجالي", range: "700–2,300 ج", image: "images/mperf-1-BW3_Bi4z.jpg" },
    { name: "سلاسل", range: "60–400 ج", image: "images/neck-17-D3ub_J3p.jpg" },
    { name: "أساور", range: "50–300 ج", image: "images/brace-1-Cx7VFb68.jpg" },
    { name: "خواتم", range: "40–250 ج", image: "images/ring-1-BZOwa8X7.jpg" },
    { name: "شموع معطرة", range: "90–650 ج", image: "images/candle-14-Ce9RWoTU.jpg" },
    { name: "مجات", range: "130–550 ج", image: "images/mug-3-BtnDmkIy.jpg" },
    { name: "تابلوهات واطارات", range: "200–900 ج", image: "images/frame-10-BXFpIe86.jpg" },
    { name: "شوكولاتة فاخرة", range: "360–4,590 ج", image: "images/choc-8-Cjd35ZuP.jpg" }
  ],
  "بوكسات": [{ name: "بوكسات هدايا", range: "700–3,000 ج", image: "images/box-3-B3APRytU.jpg" }],
  "تورت": [{ name: "تورت", range: "400–2,280 ج", image: "images/cake-12-CMHTMoph.jpg" }]
};

const dollTiers = [
  { n: "عروسة صغيرة (8–12 سم)", p: "180–280 ج" },
  { n: "عروسة Mini BJD (12–15 سم)", p: "250–400 ج" },
  { n: "عروسة BJD (15–20 سم)", p: "400–650 ج" },
  { n: "عروسة كاملة بالملابس والإكسسوارات (20–27 سم)", p: "650–1,100 ج" },
  { n: "عروسة فاخرة بتفاصيل مميزة", p: "1,200–2,000 ج" },
  { n: "عروسة Plush قماش", p: "200–450 ج" }
];
others["هدايا"][0].gallery = bridesImgs;
others["هدايا"][1].gallery = bearsImgs;
others["هدايا"][2].gallery = dollsImgs;
[0, 1, 2].forEach(i => { others["هدايا"][i].tiers = dollTiers; });

function openGallery(i) {
  const o = others[tab][i];
  const msg = encodeURIComponent("عايزة أسأل عن: " + o.name);
  const tiers = (o.tiers || []).map(t => `<li>${t.n}: <bdi>${t.p}</bdi></li>`).join("");
  const imgs = (o.gallery || []).map(src => `<img src="${src}" alt="${o.name}">`).join("");
  document.getElementById("modal-box").innerHTML = `
    <h2>${o.name}</h2>
    <ul class="tiers">${tiers}</ul>
    <div class="gallery">${imgs}</div>
    <a class="btn" href="https://wa.me/${whatsapp}?text=${msg}" target="_blank">اطلبي على واتساب</a>
    <button class="modal-close" onclick="closeGallery()">إغلاق</button>`;
  document.getElementById("modal").classList.add("open");
}
function closeGallery() {
  document.getElementById("modal").classList.remove("open");
}


// 3) رقم الواتساب اللي هيوصله الطلب (بدون صفر في الأول، مع كود مصر)
let cart = [];
let tab = "ورد";

const tabsBox = document.getElementById("tabs");
const productsBox = document.getElementById("products");
const gov = document.getElementById("gov");

function showTabs() {
  tabsBox.innerHTML = "";
  ["ورد", "هدايا", "بوكسات", "تورت"].forEach(t => {
    const button = document.createElement("button");
    button.textContent = t;
    if (t === tab) button.className = "active";
    button.onclick = () => {
      tab = t;
      showTabs();
      showProducts();
    };
    tabsBox.appendChild(button);
  });
}

 function showProducts() {
  productsBox.innerHTML = "";
  if (tab === "ورد") {
    flowers.forEach((f, i) => {
      const opts = sizes.map((s, j) => `<option value="${j}">${s.n} - ${s.p} ج</option>`).join("");
      productsBox.innerHTML += `
        <div class="card">
          <img src="${f.image}" alt="${f.name}">
          <h3>${f.name}</h3>
          <select id="size-${i}">${opts}</select>
          <button onclick="addFlower(${i})">أضيفي للسلة</button>
        </div>`;
    });
  } else {
  others[tab].forEach((o, i) => { 
      const msg = encodeURIComponent("عايزة أسأل عن: " + o.name);
      productsBox.innerHTML += `
        <div class="card">
          <img src="${o.image}" alt="${o.name}">
          <h3>${o.name}</h3>
          <p class="price"><bdi>${o.range}</bdi></p>
           ${o.gallery ? `<button onclick="openGallery(${i})">شوفي الموديلات</button>` : `<a class="btn" href="https://wa.me/${whatsapp}?text=${msg}" target="_blank">اسألي على واتساب</a>`}

         </div>`;
    });
  }
}
function addToCart(i) {
  cart.push(products[i]);
  render();
}

function addFlower(i) {
  const f = flowers[i];
  const j = document.getElementById("size-" + i).value;
  const s = sizes[j];
  cart.push({ name: f.name + " (" + s.n + ")", price: s.p });
  render();
}

function removeItem(i) {
  cart.splice(i, 1);
  render();
}

Object.keys(fees).forEach(g => {
  gov.innerHTML += `<option>${g}</option>`;
});

function render() {
  const list = document.getElementById("cart-list");
  list.innerHTML = "";
  cart.forEach((item, i) => {
    list.innerHTML += `<li>${item.name} - ${item.price} ج <button onclick="removeItem(${i})">حذف</button></li>`;
  });
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const fee = cart.length ? (fees[gov.value] || 0) : 0;
  document.getElementById("subtotal").textContent = subtotal;
  document.getElementById("fee").textContent = fee;
  document.getElementById("total").textContent = subtotal + fee;
  document.getElementById("cart-count").textContent = "السلة: " + cart.length;
}

gov.addEventListener("change", render);

document.getElementById("send").addEventListener("click", () => {
  if (cart.length === 0) { alert("السلة فاضية"); return; }
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const address = document.getElementById("address").value;
  if (!name || !phone || !address) { alert("كملي البيانات"); return; }
  const items = cart.map(item => "- " + item.name + " (" + item.price + " ج)").join("\n");
  const message = "طلب جديد من Petal Kiss\n" + items +
    "\nالتوصيل: " + document.getElementById("fee").textContent + " ج" +
    "\nالإجمالي: " + document.getElementById("total").textContent + " ج" +
    "\nالاسم: " + name + "\nالموبايل: " + phone +
    "\nالمحافظة: " + gov.value + "\nالعنوان: " + address +
    "\nالدفع: " + document.getElementById("pay").value;
  window.open("https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(message));
});

showTabs();
showProducts();
render();
 
for (let i = 0; i < 14; i++) {
  const p = document.createElement("div");
  p.className = "petal";
  p.style.left = Math.random() * 100 + "vw";
  p.style.animationDuration = 8 + Math.random() * 8 + "s";
  p.style.animationDelay = Math.random() * 8 + "s";
  p.style.opacity = 0.7;
  document.body.appendChild(p);
}
const cartBtn = document.getElementById("cart-count");
cartBtn.style.cursor = "pointer";
cartBtn.onclick = () => document.getElementById("order").scrollIntoView({ behavior: "smooth" });