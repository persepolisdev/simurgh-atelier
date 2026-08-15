const PRODUCTS = [
  {
    id: "047",
    name: "آویز سیمرغ",
    era: "اسطوره",
    category: "گردنبند",
    price: 87500000,
    karat: "۱۸ عیار",
    weight: "۱۲٫۴ گرم",
    stone: "یاقوت سیلان روی طلای زرد",
    edition: [7, 21],
    story: "سیمرغ در شاهنامه پرنده‌ای‌ست که زال را می‌پرورد و در لحظهٔ درمان، پر می‌بخشد. این آویز همان بال را به گردن می‌آورد: فرمی باز، سنگی سرخ در سینه، برای روزهایی که باید شفا یا تصمیم بیاید.",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "112",
    name: "گردنبند آناهیتا",
    era: "اسطوره",
    category: "گردنبند",
    price: 124000000,
    karat: "۱۸ عیار",
    weight: "۱۸٫۲ گرم",
    stone: "مروارید خلیج و الماس تراش رز",
    edition: [3, 12],
    story: "آناهیتا ایزدبانوی آب‌هاست. دانه‌های مروارید این قطعه مثل قطره‌هایی‌اند که از تاج او می‌چکد؛ مناسب شب‌هایی که باید آرام، اما درخشان وارد شد.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "008",
    name: "انگشتر فروهر",
    era: "دربار",
    category: "انگشتر",
    price: 54200000,
    karat: "۱۸ عیار",
    weight: "۶٫۸ گرم",
    stone: "اونیکس سیاه و طلای مات",
    edition: [14, 40],
    story: "فروهر در این انگشتر به یک نشان مُهر تبدیل شده؛ حلقه‌ای برای کسانی که امضا و میراث برایشان یکی است. سطح مات طلا، نور را مثل سنگ قبرهای هخامنشی فرومی‌نشاند.",
    image: "https://images.unsplash.com/photo-1605100804763-247f83b82cad?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "221",
    name: "گوشواره ماه‌گرفتگی",
    era: "آسمان",
    category: "گوشواره",
    price: 38900000,
    karat: "۱۸ عیار",
    weight: "۴٫۱ گرم جفت",
    stone: "ماهسنگ خاکستری و برلیان",
    edition: [9, 30],
    story: "دو قرص که یکی کامل است و یکی نیم‌سایه. الهام از گرفتگی‌هایی که در تقویم کهن ایران جشن و ترس با هم بودند. سبک، برای استفادهٔ روزانهٔ شبانه.",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "056",
    name: "دستبند شاه‌ماران",
    era: "اسطوره",
    category: "دستبند",
    price: 67200000,
    karat: "۱۸ عیار",
    weight: "۱۵٫۶ گرم",
    stone: "زمرد پنجشیر در چشم مار",
    edition: [2, 15],
    story: "شاه‌ماران، ملکهٔ مارها، دانایی را با زهر در یک بدن نگه می‌دارد. این دستبند به‌جای تکرار کلیشهٔ مار، یک پیچش واحد دارد و یک زمرد به‌جای چشم.",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "019",
    name: "حلقهٔ فیروزهٔ نیشابور",
    era: "طبیعت",
    category: "انگشتر",
    price: 45800000,
    karat: "۱۸ عیار",
    weight: "۵٫۹ گرم",
    stone: "فیروزهٔ معدن نیشابور، شناسنامه‌دار",
    edition: [11, 25],
    story: "فیروزه در فرهنگ ایرانی چشم‌زخم را پس می‌زند و در نور عصر کمی به سبز می‌زند. نگین این حلقه نتراشیدهٔ کامل نیست؛ رگه‌های مات معدن عمداً مانده‌اند.",
    image: "https://images.unsplash.com/photo-1603561591411-497187ecb8d1?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "304",
    name: "نشان شیر و خورشید",
    era: "دربار",
    category: "گردنبند",
    price: 98000000,
    karat: "۱۸ عیار",
    weight: "۱۱٫۰ گرم",
    stone: "یاقوت کبود و مینای داغ",
    edition: [5, 18],
    story: "بازخوانی نشان کهن، نه کپی پرچم. شیر اینجا نشسته است نه ایستاده؛ خورشید به‌جای چهره، یک یاقوت کبود است. قطعه‌ای برای کسانی که تاریخ را روی لباس نمی‌خواهند، روی پوست می‌خواهند.",
    image: "https://images.unsplash.com/photo-1573408301185-91486d7efe7d?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "178",
    name: "گوشواره گل انار",
    era: "طبیعت",
    category: "گوشواره",
    price: 29600000,
    karat: "۱۸ عیار",
    weight: "۳٫۴ گرم جفت",
    stone: "گارنت و طلای رز",
    edition: [18, 50],
    story: "انار در ایران هم میوهٔ یلداست هم نماد زایش. این گوشواره‌ها دانه‌دانه‌اند، نه گل‌های تخت. سبک‌ترین قطعهٔ خزانه برای هدیهٔ اول.",
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1200&q=80"
  }
];

const faDigits = "۰۱۲۳۴۵۶۷۸۹";
const toFa = (n) => String(n).replace(/\d/g, (d) => faDigits[d]);
const money = (n) => `${toFa(n.toLocaleString("en-US"))} تومان`;

const state = {
  filter: "all",
  sort: "featured",
  cart: JSON.parse(localStorage.getItem("simurgh-cart") || "[]"),
  wish: JSON.parse(localStorage.getItem("simurgh-wish") || "[]"),
  modalId: null
};

const $ = (id) => document.getElementById(id);

function save() {
  localStorage.setItem("simurgh-cart", JSON.stringify(state.cart));
  localStorage.setItem("simurgh-wish", JSON.stringify(state.wish));
}

function toast(msg) {
  const el = $("toast");
  el.hidden = false;
  el.textContent = msg;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { el.hidden = true; }, 2200);
}

function productById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function rarity(p) {
  return p.edition[1] - p.edition[0];
}

function sortedProducts() {
  let list = PRODUCTS.filter((p) => state.filter === "all" || p.era === state.filter);
  if (state.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
  if (state.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
  if (state.sort === "rare") list = [...list].sort((a, b) => a.edition[1] - b.edition[1]);
  return list;
}

function renderGrid() {
  const grid = $("productGrid");
  const items = sortedProducts();
  grid.innerHTML = items.map((p, i) => `
    <article class="card" style="animation-delay:${i * 60}ms">
      <div class="visual">
        <span class="tag">${p.era}</span>
        <button class="wish ${state.wish.includes(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="نشان">♥</button>
        <img src="${p.image}" alt="${p.name}" data-open="${p.id}" />
      </div>
      <div class="meta">
        <span class="sku">قطعهٔ ${toFa(p.id)} · ${toFa(p.edition[0])} از ${toFa(p.edition[1])}</span>
        <h3 data-open="${p.id}">${p.name}</h3>
        <div class="price">${money(p.price)}</div>
        <div class="row">
          <button class="btn ghost" data-open="${p.id}">قصه و مشخصات</button>
          <button class="btn gold" data-add="${p.id}">افزودن</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  $("cartCount").textContent = toFa(state.cart.reduce((s, i) => s + i.qty, 0));
  $("wishCount").textContent = toFa(state.wish.length);
  const body = $("cartBody");
  if (!state.cart.length) {
    body.innerHTML = `<p class="empty">خزانه‌تان خالی است. قطعه‌ای از مجموعه انتخاب کنید.</p>`;
    $("cartTotal").textContent = money(0);
    return;
  }
  const total = state.cart.reduce((s, i) => s + productById(i.id).price * i.qty, 0);
  $("cartTotal").textContent = money(total);
  body.innerHTML = state.cart.map((i) => {
    const p = productById(i.id);
    return `
      <div class="line">
        <img src="${p.image}" alt="" />
        <div>
          <strong>${p.name}</strong>
          <div class="qty">
            <button data-qty="${p.id}" data-d="-1">−</button>
            <span>${toFa(i.qty)}</span>
            <button data-qty="${p.id}" data-d="1">+</button>
          </div>
        </div>
        <span>${money(p.price * i.qty)}</span>
      </div>`;
  }).join("");
}

function renderWish() {
  const body = $("wishBody");
  if (!state.wish.length) {
    body.innerHTML = `<p class="empty">هنوز قطعه‌ای نشان نشده.</p>`;
    return;
  }
  body.innerHTML = state.wish.map((id) => {
    const p = productById(id);
    return `
      <div class="line">
        <img src="${p.image}" alt="" />
        <div>
          <strong>${p.name}</strong>
          <button class="btn gold" data-add="${p.id}" style="margin-top:.5rem;padding:.35rem .8rem;font-size:.75rem">افزودن</button>
        </div>
        <button class="icon-btn" data-wish="${p.id}">×</button>
      </div>`;
  }).join("");
}

function addToCart(id) {
  const row = state.cart.find((i) => i.id === id);
  if (row) row.qty += 1;
  else state.cart.push({ id, qty: 1 });
  save();
  renderCart();
  toast(`${productById(id).name} به خزانه اضافه شد`);
}

function changeQty(id, d) {
  const row = state.cart.find((i) => i.id === id);
  if (!row) return;
  row.qty += d;
  if (row.qty < 1) state.cart = state.cart.filter((i) => i.id !== id);
  save();
  renderCart();
}

function toggleWish(id) {
  state.wish = state.wish.includes(id)
    ? state.wish.filter((x) => x !== id)
    : [...state.wish, id];
  save();
  renderGrid();
  renderCart();
  renderWish();
}

function openModal(id) {
  const p = productById(id);
  state.modalId = id;
  $("modalImg").src = p.image;
  $("modalImg").alt = p.name;
  $("modalEra").textContent = `${p.era} · ${p.category}`;
  $("modalName").textContent = p.name;
  $("modalPrice").textContent = money(p.price);
  $("modalStory").textContent = p.story;
  $("modalSpecs").innerHTML = `
    <div><dt>شماره قطعه</dt><dd>${toFa(p.id)}</dd></div>
    <div><dt>نسخه</dt><dd>${toFa(p.edition[0])} از ${toFa(p.edition[1])}</dd></div>
    <div><dt>عیار</dt><dd>${p.karat}</dd></div>
    <div><dt>وزن</dt><dd>${p.weight}</dd></div>
    <div><dt>نگین</dt><dd>${p.stone}</dd></div>
    <div><dt>ساخت</dt><dd>آتلیه تهران</dd></div>`;
  $("productModal").hidden = false;
  $("scrim").hidden = false;
}

function closeOverlays() {
  $("productModal").hidden = true;
  $("searchLayer").hidden = true;
  $("scrim").hidden = true;
  $("cartDrawer").classList.remove("open");
  $("wishDrawer").classList.remove("open");
  $("cartDrawer").hidden = true;
  $("wishDrawer").hidden = true;
  $("cartDrawer").setAttribute("aria-hidden", "true");
  $("wishDrawer").setAttribute("aria-hidden", "true");
}

function openDrawer(which) {
  closeOverlays();
  $("scrim").hidden = false;
  const el = $(which === "cart" ? "cartDrawer" : "wishDrawer");
  el.hidden = false;
  el.classList.add("open");
  el.setAttribute("aria-hidden", "false");
  if (which === "wish") renderWish();
}

document.addEventListener("click", (e) => {
  const open = e.target.closest("[data-open]");
  const add = e.target.closest("[data-add]");
  const wish = e.target.closest("[data-wish]");
  const qty = e.target.closest("[data-qty]");
  if (open) {
    $("searchLayer").hidden = true;
    openModal(open.dataset.open);
  }
  if (add) addToCart(add.dataset.add);
  if (wish) toggleWish(wish.dataset.wish);
  if (qty) changeQty(qty.dataset.qty, Number(qty.dataset.d));
});

$("filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  state.filter = btn.dataset.filter;
  [...$("filters").children].forEach((c) => c.classList.toggle("on", c === btn));
  renderGrid();
});

$("sortSelect").addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderGrid();
});

$("cartBtn").onclick = () => openDrawer("cart");
$("wishBtn").onclick = () => openDrawer("wish");
$("closeCart").onclick = closeOverlays;
$("closeWish").onclick = closeOverlays;
$("closeModal").onclick = closeOverlays;
$("scrim").onclick = closeOverlays;
$("searchBtn").onclick = () => {
  $("searchLayer").hidden = false;
  $("searchInput").focus();
};
$("searchLayer").addEventListener("click", (e) => {
  if (e.target.id === "searchLayer") $("searchLayer").hidden = true;
});
$("modalAdd").onclick = () => state.modalId && addToCart(state.modalId);
$("modalWish").onclick = () => state.modalId && toggleWish(state.modalId);
$("checkoutBtn").onclick = () => {
  if (!state.cart.length) return toast("خزانه خالی است");
  toast("سفارش نمونه ثبت شد — این یک پیش‌نمایش است");
  state.cart = [];
  save();
  renderCart();
  closeOverlays();
};

$("searchInput").addEventListener("input", (e) => {
  const q = e.target.value.trim();
  const hits = PRODUCTS.filter((p) => `${p.name} ${p.stone} ${p.era} ${p.category}`.includes(q));
  $("searchResults").innerHTML = q
    ? hits.map((p) => `
        <button class="search-hit" data-open="${p.id}">
          <img src="${p.image}" alt="" />
          <span>${p.name}<br /><small>${p.era} · ${money(p.price)}</small></span>
        </button>`).join("") || `<p class="empty">چیزی یافت نشد.</p>`
    : "";
});

$("navToggle").onclick = () => $("navLinks").classList.toggle("open");

$("visitPiece").innerHTML = PRODUCTS.map((p) => `<option>${p.name}</option>`).join("");
$("visitForm").addEventListener("submit", (e) => {
  e.preventDefault();
  toast("درخواست بازدید ثبت شد. به‌زودی تماس می‌گیریم.");
  e.target.reset();
});

const look = $("lookGlass");
const lens = $("lens");
look.addEventListener("mousemove", (e) => {
  const img = $("modalImg");
  const r = look.getBoundingClientRect();
  const x = e.clientX - r.left;
  const y = e.clientY - r.top;
  lens.style.display = "block";
  lens.style.left = `${x - 75}px`;
  lens.style.top = `${y - 75}px`;
  lens.style.backgroundImage = `url(${img.src})`;
  lens.style.backgroundSize = `${r.width * 2}px ${r.height * 2}px`;
  lens.style.backgroundPosition = `-${x}px -${y}px`;
});
look.addEventListener("mouseleave", () => { lens.style.display = "none"; });

const cur = document.querySelector(".cursor");
const dot = document.querySelector(".cursor-dot");
let mx = 0, my = 0, cx = 0, cy = 0;
document.addEventListener("mousemove", (e) => {
  mx = e.clientX; my = e.clientY;
  dot.style.left = mx + "px";
  dot.style.top = my + "px";
  const hot = e.target.closest("a, button, .card, input, select");
  cur.classList.toggle("hot", Boolean(hot));
});
(function loop() {
  cx += (mx - cx) * 0.18;
  cy += (my - cy) * 0.18;
  cur.style.left = cx + "px";
  cur.style.top = cy + "px";
  requestAnimationFrame(loop);
})();

const canvas = $("goldDust");
const ctx = canvas.getContext("2d");
const dust = [];
function sizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
function spawnDust() {
  dust.length = 0;
  const n = Math.min(70, Math.floor(canvas.width / 18));
  for (let i = 0; i < n; i++) {
    dust.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.3,
      v: Math.random() * 0.35 + 0.08,
      a: Math.random() * 0.45 + 0.15
    });
  }
}
function drawDust() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dust.forEach((p) => {
    p.y -= p.v;
    if (p.y < -4) { p.y = canvas.height + 4; p.x = Math.random() * canvas.width; }
    ctx.beginPath();
    ctx.fillStyle = `rgba(240, 220, 155, ${p.a})`;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(drawDust);
}
sizeCanvas();
spawnDust();
drawDust();
window.addEventListener("resize", () => { sizeCanvas(); spawnDust(); });

renderGrid();
renderCart();
renderWish();
