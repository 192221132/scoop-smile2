const PHONE_NUMBER = "916369656715";
const EMAIL_ADDRESS = "leonexintern504@gmail.com";
const FALLBACK_IMG = "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=700&q=80";

const FLAVOURS = [
  {
    id: "belgian-choco",
    name: "Belgian Dark Chocolate",
    category: "classic",
    price: 150,
    description: "Rich 70% dark cocoa churned into a velvety scoop.",
    image_url: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=700&q=80",
    is_featured: 1
  },
  {
    id: "madagascar-vanilla",
    name: "Madagascar Vanilla Bean",
    category: "classic",
    price: 120,
    description: "Pure vanilla pods steeped in slow-simmered cream.",
    image_url: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=700&q=80",
    is_featured: 1
  },
  {
    id: "alphonso-mango",
    name: "Alphonso Mango Sorbet",
    category: "fruity",
    price: 140,
    description: "Sun-ripened Ratnagiri mangoes blended fresh.",
    image_url: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=700&q=80",
    is_featured: 1
  },
  {
    id: "berry-swirl",
    name: "Strawberry Cheesecake",
    category: "fruity",
    price: 160,
    description: "Sweet Mahabaleshwar berries with biscuit crumble.",
    image_url: "https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=700&q=80",
    is_featured: 1
  },
  {
    id: "kesar-pista",
    name: "Royal Kesar Pista",
    category: "indian",
    price: 170,
    description: "Kashmiri saffron milk loaded with roasted pistachios.",
    image_url: "https://images.unsplash.com/photo-1557142046-c704a3adf364?auto=format&fit=crop&w=700&q=80",
    is_featured: 0
  },
  {
    id: "filter-coffee",
    name: "Madras Filter Kaapi",
    category: "indian",
    price: 155,
    description: "Aromatic South Indian decoction in creamy milk.",
    image_url: "https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=700&q=80",
    is_featured: 0
  },
  {
    id: "salted-caramel",
    name: "Salted Butter Caramel",
    category: "classic",
    price: 165,
    description: "Slow-cooked amber caramel with flaky sea salt.",
    image_url: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=700&q=80",
    is_featured: 0
  },
  {
    id: "tender-coconut",
    name: "Pollachi Tender Coconut",
    category: "indian",
    price: 145,
    description: "Fresh coconut malai folded into chilled cream.",
    image_url: "https://images.unsplash.com/photo-1516559828984-fb3b99548b21?auto=format&fit=crop&w=700&q=80",
    is_featured: 0
  }
];

const PARTY_SNACKS = [
  {
    id: "snack-waffle-cones",
    name: "Crispy Waffle Cones (Pack of 6)",
    category: "party snack",
    price: 110,
    description: "Freshly baked golden vanilla waffle cones for home scoop parties.",
    image_url: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "snack-brownie-bites",
    name: "Warm Fudge Brownie Bites (8 pcs)",
    category: "party snack",
    price: 180,
    description: "Gooey dark chocolate brownie squares made to pair with vanilla or coffee scoops.",
    image_url: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "snack-choco-tacos",
    name: "Choco-Dipped Waffle Nachos",
    category: "party snack",
    price: 160,
    description: "Crunchy waffle triangles drizzled with Belgian chocolate & roasted almonds.",
    image_url: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "snack-toppings-jar",
    name: "Party Toppings & Hot Fudge Kit",
    category: "party snack",
    price: 140,
    description: "Hot fudge jar, rainbow sprinkles, choco chips & roasted cashew crunch.",
    image_url: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=700&q=80"
  }
];

const DB_SEED_ORDERS = [
  {
    "order_code": "VS892358",
    "customer_name": "AKASH",
    "customer_phone": "9876543210",
    "items_display": "Custom Sundae: Belgian Waffle + Belgian Chocolate + Hot Fudge + Roasted Almonds (x1)",
    "total_amount": 235,
    "payment_method": "UPI",
    "channel": "Website",
    "created_at": "2026-12-07 05:18:44"
  },
  {
    "order_code": "VS950228",
    "customer_name": "AKASH",
    "customer_phone": "9876543210",
    "items_display": "Custom Sundae: Belgian Waffle + Belgian Chocolate + Hot Fudge + Roasted Almonds (x1)",
    "total_amount": 235,
    "payment_method": "UPI",
    "channel": "Website",
    "created_at": "2026-12-07 05:18:43"
  },
  {
    "order_code": "VS947313",
    "customer_name": "AKASH",
    "customer_phone": "9876543210",
    "items_display": "Custom Sundae: Belgian Waffle + Belgian Chocolate + Hot Fudge + Roasted Almonds (x1)",
    "total_amount": 235,
    "payment_method": "UPI",
    "channel": "Website",
    "created_at": "2026-12-07 05:18:41"
  },
  {
    "order_code": "VS495403",
    "customer_name": "AKASH",
    "customer_phone": "9876543210",
    "items_display": "Custom Sundae: Belgian Waffle + Belgian Chocolate + Hot Fudge + Roasted Almonds (x1)",
    "total_amount": 235,
    "payment_method": "UPI",
    "channel": "Website",
    "created_at": "2026-12-07 05:18:38"
  },
  {
    "order_code": "VS621524",
    "customer_name": "AKASH",
    "customer_phone": "9876543210",
    "items_display": "Custom Sundae: Belgian Waffle + Belgian Chocolate + Hot Fudge + Roasted Almonds (x1)",
    "total_amount": 235,
    "payment_method": "UPI",
    "channel": "Website",
    "created_at": "2026-12-07 05:18:26"
  },
  {
    "order_code": "VS322377",
    "customer_name": "AKASH",
    "customer_phone": "9876543210",
    "items_display": "Custom Sundae: Belgian Waffle + Madras Filter Kaapi + Salted Caramel + Lotus Biscoff Crumb (x1)",
    "total_amount": 245,
    "payment_method": "UPI",
    "channel": "Website",
    "created_at": "2026-12-07 04:59:46"
  },
  {
    "order_code": "VS832971",
    "customer_name": "AAKASH",
    "customer_phone": "Not provided",
    "items_display": "4-Scoop Party Box (Belgian Dark Chocolate, Madagascar Vanilla Bean, Alphonso Mango Sorbet, Royal Kesar Pista) (x1)",
    "total_amount": 549,
    "payment_method": "UPI",
    "channel": "Website",
    "created_at": "2026-12-07 04:56:15"
  }
];
const DB_SEED_CATERING = [
  {
    "name": "AKASH",
    "phone": "976543210",
    "event_type": "Birthday Party",
    "event_date": "2026-12-07",
    "guest_count": 150,
    "package_name": "Royal Wedding Counter",
    "notes": "",
    "channel": "Website",
    "created_at": "2026-12-07 05:20:46"
  }
];
const DB_SEED_ENQUIRIES = [
  {
    "id": 2,
    "name": "Akash R",
    "phone": "6369656715",
    "message": "i need velvet",
    "channel": "Website",
    "created_at": "2026-12-07 04:32:43"
  },
  {
    "id": 1,
    "name": "AKASH R",
    "phone": "948173717319",
    "message": "i need velvet",
    "channel": "Website",
    "created_at": "2026-12-05 12:54:23"
  }
];

function ensureSeedAdminData(forceReset = false) {
  if (forceReset || !localStorage.getItem("velvet_db_migrated_final")) {
    localStorage.setItem("velvet_orders", JSON.stringify(DB_SEED_ORDERS));
    localStorage.setItem("velvet_catering", JSON.stringify(DB_SEED_CATERING));
    localStorage.setItem("velvet_enquiries", JSON.stringify(DB_SEED_ENQUIRIES));
    localStorage.setItem("velvet_db_migrated_final", "1");
  }
}

ensureSeedAdminData(false);

let cart = JSON.parse(localStorage.getItem("velvet_scoop_cart") || "[]");
let partyBox = [];
let allFlavoursCache = [...FLAVOURS];
let lastPlacedOrder = null;

function escapeHTML(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isMobileDevice() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || "");
}

function buildWhatsAppUrl(text) {
  const encoded = encodeURIComponent(text);
  return isMobileDevice()
    ? `https://wa.me/${PHONE_NUMBER}?text=${encoded}`
    : `https://web.whatsapp.com/send?phone=${PHONE_NUMBER}&text=${encoded}`;
}

function buildGmailUrl(subject, body) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL_ADDRESS)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function openWhatsAppChat(text) {
  const url = buildWhatsAppUrl(text);
  const win = window.open(url, "_blank");
  if (!win) window.location.href = url;
}

function openGmailCompose(subject, body) {
  const url = buildGmailUrl(subject, body);
  const win = window.open(url, "_blank");
  if (!win) window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function sendEmailBackground(subject, fields) {
  fetch(`https://formsubmit.co/ajax/${EMAIL_ADDRESS}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify({
      _subject: subject,
      _template: "table",
      ...fields
    })
  }).catch(() => {});
}

document.addEventListener("click", function (e) {
  const anchor = e.target.closest("a[href*='wa.me/916369656715']");
  if (anchor && !isMobileDevice()) {
    e.preventDefault();
    const rawHref = anchor.getAttribute("href") || "";
    const match = rawHref.match(/[?&]text=([^&]+)/);
    const decodedText = match ? decodeURIComponent(match[1]) : "Hi Velvet Scoop! I have a query.";
    openWhatsAppChat(decodedText);
  }
});

function saveCart() {
  localStorage.setItem("velvet_scoop_cart", JSON.stringify(cart));
  renderCart();
}

function toggleMobileMenu() {
  const nav = document.getElementById("navLinks");
  if (nav) nav.classList.toggle("open");
}

function toggleCart() {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");
  if (drawer) drawer.classList.toggle("open");
  if (overlay) overlay.classList.toggle("open");
}

function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2600);
}

function askFlavourOnWhatsApp(name, price) {
  const text = `Hi Velvet Scoop! I have a query about *${name}* (₹${price}). Is it available fresh today at Poonamallee?`;
  saveContactEnquiry("Website Visitor", "Via WhatsApp", `Flavour Query: ${name} (₹${price})`, "WhatsApp");
  openWhatsAppChat(text);
}

function cardHTML(item) {
  const safeName = item.name.replace(/'/g, "\\'");
  const safeImg = (item.image_url || FALLBACK_IMG).replace(/'/g, "\\'");
  return `
    <article class="card">
      <img src="${item.image_url}" alt="${escapeHTML(item.name)}" onerror="this.src='${FALLBACK_IMG}'" />
      <div class="card-body">
        <span class="card-tag">${escapeHTML(item.category)}</span>
        <h3>${escapeHTML(item.name)}</h3>
        <p>${escapeHTML(item.description)}</p>
        <div class="card-footer">
          <span class="price">₹${item.price}</span>
          <div class="card-actions">
            <button type="button" class="wa-mini-btn" title="Query on WhatsApp" onclick="askFlavourOnWhatsApp('${safeName}', ${item.price})">💬</button>
            <button type="button" class="btn btn-primary btn-sm" onclick="addToCart('${item.id}', '${safeName}', ${item.price}, '${safeImg}')">+ Add</button>
          </div>
        </div>
      </div>
    </article>`;
}

function loadHomeFeatured() {
  const el = document.getElementById("homeFeaturedGrid");
  if (!el) return;
  const data = FLAVOURS.filter((f) => f.is_featured === 1);
  el.innerHTML = data.map(cardHTML).join("");
}

function loadFlavours(category = "all", btn = null) {
  const el = document.getElementById("flavourMenuGrid");
  if (!el) return;
  if (btn) {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  }
  const data = category === "all" ? FLAVOURS : FLAVOURS.filter((f) => f.category === category);
  el.innerHTML = data.map(cardHTML).join("");
}

function loadPartySnacks() {
  const el = document.getElementById("partySnacksGrid");
  if (!el) return;
  el.innerHTML = PARTY_SNACKS.map(cardHTML).join("");
}

function loadPartyPicker() {
  const el = document.getElementById("partyPickerGrid");
  if (!el) return;
  el.innerHTML = allFlavoursCache
    .map((f) => {
      const selectedCount = partyBox.filter((b) => b.id === f.id).length;
      return `
      <div class="picker-card ${selectedCount > 0 ? "in-box" : ""}">
        <img src="${f.image_url}" alt="${escapeHTML(f.name)}" onerror="this.src='${FALLBACK_IMG}'" />
        <div>
          <h4>${escapeHTML(f.name)}</h4>
          <div class="picker-meta">250ml Tub ${selectedCount > 0 ? `• <strong>${selectedCount} in box</strong>` : ""}</div>
        </div>
        <button type="button" class="picker-btn" onclick="addFlavourToBox('${f.id}')">+ Add Scoop</button>
      </div>`;
    })
    .join("");
}

function addFlavourToBox(id) {
  if (partyBox.length >= 4) return showToast("Box is already full (4/4)!");
  const item = allFlavoursCache.find((f) => f.id === id);
  if (item) {
    partyBox.push(item);
    renderPartyBox();
    loadPartyPicker();
    showToast(`${item.name} added to Party Box (${partyBox.length}/4)`);
  }
}

function quickFillPartyBox() {
  partyBox = allFlavoursCache.slice(0, 4);
  renderPartyBox();
  loadPartyPicker();
  showToast("4 bestselling flavours added to your Party Box!");
}

function clearPartyBox() {
  partyBox = [];
  renderPartyBox();
  loadPartyPicker();
}

function removeFlavourFromBox(idx) {
  partyBox.splice(idx, 1);
  renderPartyBox();
  loadPartyPicker();
}

function renderPartyBox() {
  const countEl = document.getElementById("boxCount");
  const slotsEl = document.getElementById("boxSlots");
  const btn = document.getElementById("addBoxBtn");
  const waBtn = document.getElementById("waBoxBtn");
  if (!countEl) return;
  countEl.textContent = partyBox.length;
  slotsEl.innerHTML =
    partyBox.length === 0
      ? `<li>Select 4 flavours to fill your box</li>`
      : partyBox
          .map(
            (f, i) => `<li>
              <span class="slot-info"><img src="${f.image_url}" alt="" class="slot-thumb" onerror="this.src='${FALLBACK_IMG}'" /> ${i + 1}. ${escapeHTML(f.name)}</span>
              <button type="button" onclick="removeFlavourFromBox(${i})">✕</button>
            </li>`
          )
          .join("");
  btn.disabled = partyBox.length < 4;
  if (waBtn) waBtn.disabled = partyBox.length < 4;
}

function addPartyBoxToCart() {
  if (partyBox.length < 4) return;
  const names = partyBox.map((f) => f.name).join(", ");
  const boxImg = partyBox[0]?.image_url || FALLBACK_IMG;
  addToCart(`box-${Date.now()}`, `4-Scoop Party Box (${names})`, 549, boxImg);
  partyBox = [];
  renderPartyBox();
  loadPartyPicker();
}

function orderPartyBoxViaWhatsApp() {
  if (partyBox.length < 4) return showToast("Pick 4 flavours first!");
  const names = partyBox.map((f, i) => `${i + 1}. ${f.name}`).join("\n");
  const text = `Hi Velvet Scoop! I would like to order a *4-Scoop Party Box (₹549)* with:\n\n${names}`;
  openWhatsAppChat(text);
}

function selectSundaeOption(btn) {
  const group = btn.parentElement;
  group.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  updateSundaePreview();
}

function getSundaeSelection() {
  const chosen = Array.from(document.querySelectorAll(".option-chips .chip.active"));
  const total = chosen.reduce((sum, el) => sum + Number(el.dataset.price), 0);
  const labels = chosen
    .map((el) => {
      const titleEl = el.querySelector(".chip-title");
      return titleEl ? titleEl.textContent.trim() : el.textContent.trim().split(" (")[0];
    })
    .join(" + ");
  const activeWithImg = chosen.find((el) => el.dataset.img);
  const previewImg = activeWithImg ? activeWithImg.dataset.img : FALLBACK_IMG;
  return { total, labels, previewImg };
}

function updateSundaePreview() {
  const preview = document.getElementById("sundaePreviewText");
  const priceEl = document.getElementById("sundaePrice");
  const imgEl = document.getElementById("sundaePreviewImg");
  if (!preview || !priceEl) return;
  const { total, labels, previewImg } = getSundaeSelection();
  preview.textContent = labels;
  priceEl.textContent = `₹${total}`;
  if (imgEl && previewImg) imgEl.src = previewImg;
}

function addCustomSundaeToCart() {
  const { total, labels, previewImg } = getSundaeSelection();
  addToCart(`sundae-${Date.now()}`, `Custom Sundae: ${labels}`, total, previewImg);
}

function orderSundaeViaWhatsApp() {
  const { total, labels } = getSundaeSelection();
  const text = `Hi Velvet Scoop! I would like to order a *Custom Sundae (₹${total})*:\n${labels}`;
  openWhatsAppChat(text);
}

function addToCart(id, name, price, image_url = FALLBACK_IMG) {
  lastPlacedOrder = null;
  const existing = cart.find((c) => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id, name, price, qty: 1, image_url });
  saveCart();
  showToast(`${name} added to cart`);
}

function updateQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
}

function renderCart() {
  const countEl = document.getElementById("cartCount");
  const totalEl = document.getElementById("cartTotal");
  const container = document.getElementById("cartItems");
  if (!countEl || !totalEl || !container) return;

  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  countEl.textContent = count;
  totalEl.textContent = `₹${total}`;

  if (cart.length === 0 && lastPlacedOrder) {
    container.innerHTML = `
      <div class="order-confirm-box">
        <h4>✅ Order #${escapeHTML(lastPlacedOrder.order_code)} Saved to Admin!</h4>
        <p>Customer: <strong>${escapeHTML(lastPlacedOrder.customer_name)}</strong> (${escapeHTML(lastPlacedOrder.customer_phone)})<br/>Total: <strong>₹${lastPlacedOrder.total_amount}</strong></p>
        <div style="display:flex; flex-direction:column; gap:8px;">
          <button type="button" class="btn btn-whatsapp btn-sm full-width" onclick="sendLastOrderWhatsApp()">💬 Send Order on WhatsApp</button>
          <button type="button" class="btn btn-gmail btn-sm full-width" onclick="sendLastOrderGmail()">✉️ Send Order via Gmail</button>
        </div>
      </div>`;
    return;
  }

  if (cart.length === 0) {
    container.innerHTML = `<p style="color:var(--muted)">Your cart is empty.</p>`;
    return;
  }
  container.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-row">
        <div class="cart-item-info">
          <img src="${item.image_url || FALLBACK_IMG}" alt="" class="cart-thumb" onerror="this.src='${FALLBACK_IMG}'" />
          <div><strong>${escapeHTML(item.name)}</strong><div><small>₹${item.price} × ${item.qty}</small></div></div>
        </div>
        <div class="qty-controls">
          <button type="button" onclick="updateQty(${idx}, -1)">-</button>
          <span>${item.qty}</span>
          <button type="button" onclick="updateQty(${idx}, 1)">+</button>
        </div>
      </div>`
    )
    .join("");
}

function recordOrderToAdmin(channel = "Website") {
  const customer_name = document.getElementById("checkoutName")?.value.trim() || "Online Customer";
  const customer_phone = document.getElementById("checkoutPhone")?.value.trim() || "Not provided";
  const total_amount = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const order_code = "VS" + Math.floor(100000 + Math.random() * 900000);
  const items_display = cart.map((i) => `${i.name} (x${i.qty})`).join(", ");
  const lines_wa = cart.map((i) => `• ${i.name} x${i.qty} = ₹${i.price * i.qty}`).join("\n");
  const lines_gm = cart.map((i) => `- ${i.name} x${i.qty} = ₹${i.price * i.qty}`).join("\n");

  const orders = JSON.parse(localStorage.getItem("velvet_orders") || "[]");
  orders.unshift({
    order_code,
    customer_name,
    customer_phone,
    items_display,
    total_amount,
    payment_method: "UPI",
    channel,
    created_at: new Date().toLocaleString()
  });
  localStorage.setItem("velvet_orders", JSON.stringify(orders));

  sendEmailBackground(`New Velvet Scoop Order #${order_code} (${channel})`, {
    Order_Code: order_code,
    Channel: channel,
    Customer_Name: customer_name,
    Customer_Phone: customer_phone,
    Items: items_display,
    Total_Amount: `₹${total_amount}`
  });

  lastPlacedOrder = {
    order_code,
    customer_name,
    customer_phone,
    items_display,
    lines_wa,
    lines_gm,
    total_amount
  };
  return lastPlacedOrder;
}

function sendLastOrderWhatsApp() {
  if (!lastPlacedOrder) return;
  const o = lastPlacedOrder;
  const text = `Hi Velvet Scoop! I placed order *#${o.order_code}*:\n\nName: ${o.customer_name}\nPhone: ${o.customer_phone}\n\n${o.lines_wa}\n\n*Total: ₹${o.total_amount}*`;
  openWhatsAppChat(text);
}

function sendLastOrderGmail() {
  if (!lastPlacedOrder) return;
  const o = lastPlacedOrder;
  const subject = `Velvet Scoop Order #${o.order_code} - ${o.customer_name}`;
  const body = `Hi Velvet Scoop,\n\nI placed the following order (#${o.order_code}):\n\nName: ${o.customer_name}\nPhone: ${o.customer_phone}\n\nItems:\n${o.lines_gm}\n\nTotal Amount: ₹${o.total_amount}\n\nThank you!`;
  openGmailCompose(subject, body);
}

function orderViaWhatsApp() {
  if (cart.length === 0) return showToast("Cart is empty!");
  const o = recordOrderToAdmin("WhatsApp");
  cart = [];
  saveCart();
  showToast(`Order #${o.order_code} saved & opening WhatsApp...`);
  sendLastOrderWhatsApp();
}

function orderViaGmail() {
  if (cart.length === 0) return showToast("Cart is empty!");
  const o = recordOrderToAdmin("Gmail");
  cart = [];
  saveCart();
  showToast(`Order #${o.order_code} saved & opening Gmail...`);
  sendLastOrderGmail();
}

function placeOrderToDB() {
  if (cart.length === 0) return showToast("Cart is empty!");
  const o = recordOrderToAdmin("Website");
  cart = [];
  saveCart();
  showToast(`Order #${o.order_code} placed successfully!`);
}

function getCateringFormValues(requireContact = false) {
  const nameEl = document.getElementById("catName");
  const phoneEl = document.getElementById("catPhone");
  const name = nameEl?.value.trim() || "";
  const phone = phoneEl?.value.trim() || "";

  if (requireContact && !name) {
    nameEl?.focus();
    showToast("Please enter your Name first.");
    return null;
  }
  if (requireContact && !phone) {
    phoneEl?.focus();
    showToast("Please enter your Phone / WhatsApp number.");
    return null;
  }

  return {
    name: name || "Event Guest",
    phone: phone || "Not provided",
    event_type: document.getElementById("catType")?.value || "Birthday Party",
    event_date: document.getElementById("catDate")?.value || "Flexible Date",
    guest_count: document.getElementById("catGuests")?.value || "100",
    package_name: document.getElementById("catPackage")?.value || "Classic Counter",
    notes: document.getElementById("catNotes")?.value.trim() || "None"
  };
}

function saveCateringRecord(payload, channel) {
  const bookings = JSON.parse(localStorage.getItem("velvet_catering") || "[]");
  bookings.unshift({
    ...payload,
    channel,
    created_at: new Date().toLocaleString()
  });
  localStorage.setItem("velvet_catering", JSON.stringify(bookings));

  sendEmailBackground(`New Catering Booking (${channel}) - ${payload.name}`, {
    Channel: channel,
    Name: payload.name,
    Phone: payload.phone,
    Event_Type: payload.event_type,
    Event_Date: payload.event_date,
    Guest_Count: payload.guest_count,
    Package: payload.package_name,
    Notes: payload.notes
  });

  const statusBox = document.getElementById("cateringStatusBox");
  if (statusBox) {
    const waText = `Hi Velvet Scoop! I booked *${payload.package_name}* for *${payload.event_type}*:\n\nName: ${payload.name}\nPhone: ${payload.phone}\nDate: ${payload.event_date}\nGuests: ${payload.guest_count}\nNotes: ${payload.notes}`;
    const gmSub = `Catering Booking: ${payload.event_type} (${payload.package_name}) - ${payload.name}`;
    const gmBody = `Hi Velvet Scoop,\n\nCatering Booking Details:\nName: ${payload.name}\nPhone: ${payload.phone}\nEvent: ${payload.event_type}\nDate: ${payload.event_date}\nGuests: ${payload.guest_count}\nPackage: ${payload.package_name}\nNotes: ${payload.notes}`;

    statusBox.style.display = "block";
    statusBox.innerHTML = `
      <strong>✅ Catering booking saved to Admin for ${escapeHTML(payload.name)}!</strong><br/>
      Package: ${escapeHTML(payload.package_name)} (${escapeHTML(payload.guest_count)} guests on ${escapeHTML(payload.event_date)})
      <div class="status-banner-actions">
        <a class="btn btn-whatsapp btn-sm" target="_blank" rel="noopener" href="${buildWhatsAppUrl(waText)}">💬 Send on WhatsApp</a>
        <a class="btn btn-gmail btn-sm" target="_blank" rel="noopener" href="${buildGmailUrl(gmSub, gmBody)}">✉️ Send on Gmail</a>
      </div>
    `;
  }
}

function submitCateringForm(e) {
  e.preventDefault();
  const payload = getCateringFormValues(true);
  if (!payload) return;
  saveCateringRecord(payload, "WhatsApp + Gmail");
  e.target.reset();
  showToast("Catering booking saved! Opening WhatsApp & Gmail...");
  const waText = `Hi Velvet Scoop! I booked *${payload.package_name}* for *${payload.event_type}*:\n\nName: ${payload.name}\nPhone: ${payload.phone}\nDate: ${payload.event_date}\nGuests: ${payload.guest_count}\nNotes: ${payload.notes}`;
  const gmSub = `Catering Booking: ${payload.event_type} (${payload.package_name}) - ${payload.name}`;
  const gmBody = `Hi Velvet Scoop,\n\nCatering Booking Details:\nName: ${payload.name}\nPhone: ${payload.phone}\nEvent: ${payload.event_type}\nDate: ${payload.event_date}\nGuests: ${payload.guest_count}\nPackage: ${payload.package_name}\nNotes: ${payload.notes}`;

  window.open(buildWhatsAppUrl(waText), "_blank");
  setTimeout(() => {
    window.open(buildGmailUrl(gmSub, gmBody), "_blank");
  }, 300);
}

function sendWhatsAppCatering() {
  const payload = getCateringFormValues(false);
  saveCateringRecord(payload, "WhatsApp");
  const text = `Hi Velvet Scoop! I would like to book/enquire about *Live Event Catering*:\n\nName: ${payload.name}\nPhone: ${payload.phone}\nEvent: ${payload.event_type}\nDate: ${payload.event_date}\nGuests: ${payload.guest_count}\nPackage: ${payload.package_name}\nNotes: ${payload.notes}`;
  showToast("Saved & opening WhatsApp...");
  openWhatsAppChat(text);
}

function sendGmailCatering() {
  const payload = getCateringFormValues(false);
  saveCateringRecord(payload, "Gmail");
  const subject = `Catering Booking: ${payload.event_type} (${payload.package_name}) - ${payload.name}`;
  const body = `Hi Velvet Scoop,\n\nI would like to book/enquire about a Live Ice Cream Counter:\n\nName: ${payload.name}\nPhone: ${payload.phone}\nEvent Type: ${payload.event_type}\nEvent Date: ${payload.event_date}\nEstimated Guests: ${payload.guest_count}\nPackage: ${payload.package_name}\nNotes: ${payload.notes}\n\nPlease call back with availability and quote.`;
  showToast("Saved & opening Gmail...");
  openGmailCompose(subject, body);
}

function selectCateringPackage(pkgName) {
  const pkgSelect = document.getElementById("catPackage");
  if (pkgSelect) {
    pkgSelect.value = pkgName;
    pkgSelect.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  const text = `Hi Velvet Scoop! I want to enquire about the *${pkgName}* for an upcoming event. Please share availability and details.`;
  saveContactEnquiry("Event Visitor", "Via WhatsApp", `Catering Package Query: ${pkgName}`, "WhatsApp");
  openWhatsAppChat(text);
}

function fillContactTopic(topicText) {
  const msgEl = document.getElementById("cMsg");
  if (!msgEl) return;
  msgEl.value = topicText;
  msgEl.focus();
}

function saveContactEnquiry(name, phone, message, channel) {
  const enquiries = JSON.parse(localStorage.getItem("velvet_enquiries") || "[]");
  const nextId = enquiries.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
  enquiries.unshift({
    id: nextId,
    name,
    phone,
    message,
    channel,
    created_at: new Date().toLocaleString()
  });
  localStorage.setItem("velvet_enquiries", JSON.stringify(enquiries));

  sendEmailBackground(`Velvet Scoop Enquiry (${channel}) from ${name}`, {
    Channel: channel,
    Name: name,
    Phone: phone,
    Message: message
  });

  const statusBox = document.getElementById("contactStatusBox");
  if (statusBox) {
    const waText = `Hi Velvet Scoop!\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
    const gmSub = `Velvet Scoop Enquiry from ${name}`;
    const gmBody = `Hi Velvet Scoop,\n\nName: ${name}\nPhone: ${phone}\n\nMessage:\n${message}`;

    statusBox.style.display = "block";
    statusBox.innerHTML = `
      <strong>✅ Enquiry saved to Admin for ${escapeHTML(name)}!</strong><br/>
      Send directly to our team on WhatsApp &amp; Gmail:
      <div class="status-banner-actions">
        <a class="btn btn-whatsapp btn-sm" target="_blank" rel="noopener" href="${buildWhatsAppUrl(waText)}">💬 Open WhatsApp</a>
        <a class="btn btn-gmail btn-sm" target="_blank" rel="noopener" href="${buildGmailUrl(gmSub, gmBody)}">✉️ Open Gmail</a>
      </div>
    `;
  }
}

function submitContactForm(e) {
  e.preventDefault();
  const name = document.getElementById("cName").value.trim();
  const phone = document.getElementById("cPhone").value.trim();
  const message = document.getElementById("cMsg").value.trim();

  saveContactEnquiry(name, phone, message, "WhatsApp + Gmail");
  e.target.reset();
  showToast("Enquiry saved! Opening WhatsApp & Gmail...");

  const waText = `Hi Velvet Scoop!\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
  const gmSub = `Velvet Scoop Enquiry from ${name}`;
  const gmBody = `Hi Velvet Scoop,\n\nName: ${name}\nPhone: ${phone}\n\nMessage:\n${message}`;

  window.open(buildWhatsAppUrl(waText), "_blank");
  setTimeout(() => {
    window.open(buildGmailUrl(gmSub, gmBody), "_blank");
  }, 300);
}

function sendGmailEnquiry() {
  const name = document.getElementById("cName")?.value.trim() || "Customer";
  const phone = document.getElementById("cPhone")?.value.trim() || "Not provided";
  const msg = document.getElementById("cMsg")?.value.trim() || "I have an enquiry.";
  saveContactEnquiry(name, phone, msg, "Gmail");
  showToast("Enquiry saved! Opening Gmail...");
  openGmailCompose(
    `Velvet Scoop Enquiry from ${name}`,
    `Name: ${name}\nPhone: ${phone}\n\nMessage:\n${msg}`
  );
}

function sendWhatsAppEnquiry() {
  const name = document.getElementById("cName")?.value.trim() || "Customer";
  const phone = document.getElementById("cPhone")?.value.trim() || "Not provided";
  const msg = document.getElementById("cMsg")?.value.trim() || "I have an enquiry.";
  saveContactEnquiry(name, phone, msg, "WhatsApp");
  const text = `Hi Velvet Scoop!\nName: ${name}\nPhone: ${phone}\nMessage: ${msg}`;
  showToast("Enquiry saved! Opening WhatsApp...");
  openWhatsAppChat(text);
}

renderCart();
loadHomeFeatured();
loadFlavours();
loadPartyPicker();
loadPartySnacks();
updateSundaePreview();
