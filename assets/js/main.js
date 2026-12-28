(() => {
  const S = window.SHOP;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const money = (n) => "₴" + n.toLocaleString("uk-UA");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const stars = (n) => `<span class="stars" role="img" aria-label="${n} з 5">${"★".repeat(Math.round(n))}<i>${"★".repeat(5 - Math.round(n))}</i></span>`;
  const colorOf = (id) => S.colors.find((c) => c.id === id);
  const bundleOf = (id) => S.bundles.find((b) => b.id === id);

  /* Назва й тексти з config.js */
  $$("[data-brand]").forEach((el) => (el.textContent = S.brand));
  $$("[data-shipping]").forEach((el) => (el.textContent = S.shippingText));
  document.title = `${S.brand} | Лижні штани з принтом`;

  /* Таймер акції */
  const end = new Date(S.saleEndsAt).getTime();
  const bar = $("#countdown");
  let barClosed = false;
  const saleActive = () => end > Date.now();
  const tick = () => {
    const left = Math.max(0, Math.floor((end - Date.now()) / 1000));
    const v = { days: Math.floor(left / 86400), hours: Math.floor(left / 3600) % 24, mins: Math.floor(left / 60) % 60, secs: left % 60 };
    Object.entries(v).forEach(([k, n]) => ($(`[data-unit=${k}] b`, bar).textContent = String(n).padStart(2, "0")));
    $("[data-unit=days]", bar).hidden = v.days === 0;
    bar.hidden = barClosed || !left;
    if (!left && timer) { clearInterval(timer); renderMarquee(); }
  };
  $(".countdown__close").addEventListener("click", () => { barClosed = true; bar.hidden = true; });

  function renderMarquee() {
    const items = [S.shippingLabel, saleActive() && S.saleEndsLabel].filter(Boolean);
    const half = Array.from({ length: 12 }, (_, i) => `<span>${esc(items[i % items.length])}</span>`).join("");
    $(".marquee__track").innerHTML = `<div>${half}</div><div aria-hidden="true">${half}</div>`;
  }
  let timer = null;
  renderMarquee();
  tick();
  if (saleActive()) timer = setInterval(tick, 1000);

  /* Галерея */
  let shot = 0;
  const main = $("#gallery-main");
  const thumbs = $("#gallery-thumbs");
  thumbs.innerHTML = S.gallery.map((g, i) => `<button type="button" data-shot="${i}" aria-label="Фото ${i + 1}"><img src="${g.src}" alt="" loading="lazy"></button>`).join("");
  function show(i) {
    shot = (i + S.gallery.length) % S.gallery.length;
    main.src = S.gallery[shot].src;
    main.alt = S.gallery[shot].alt;
    $("#gallery-counter").textContent = `${shot + 1}/${S.gallery.length}`;
    $$("button", thumbs).forEach((b, n) => b.setAttribute("aria-current", n === shot));
    const t = thumbs.children[shot];
    thumbs.scrollTo({ left: t.offsetLeft - thumbs.clientWidth / 2 + t.clientWidth / 2, behavior: "smooth" });
  }
  $("#gallery").addEventListener("click", (e) => {
    const step = e.target.closest("[data-step]");
    const thumb = e.target.closest("[data-shot]");
    if (step) show(shot + Number(step.dataset.step));
    if (thumb) show(Number(thumb.dataset.shot));
  });
  let touchX = null;
  main.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
  main.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) show(shot + (dx < 0 ? 1 : -1));
  });
  $("#show-sizes").addEventListener("click", () => {
    show(S.gallery.findIndex((g) => g.id === "sizes"));
    $("#gallery").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  show(0);

  /* Рейтинг, залишок, відгуки */
  const reviews = S.reviews;
  const avg = reviews.length ? reviews.reduce((a, r) => a + r.rating, 0) / reviews.length : 0;
  const summary = reviews.length ? `${stars(avg)} ${avg.toFixed(1).replace(".", ",")} · відгуків: ${reviews.length}` : "";
  const note = reviews.length && S.reviewsNote ? ` · ${esc(S.reviewsNote)}` : "";
  $("#rating").innerHTML = summary || (S.demo ? `<span class="todo">Рейтинг з'явиться з першим відгуком</span>` : "");

  const { total, sold } = S.stock;
  if (total > 0) {
    const pct = Math.min(100, Math.round((sold / total) * 100));
    $("#stock").innerHTML = `<p><span>Наявність поточної партії</span><b>Продано ${pct}%</b></p><div class="stock__bar" role="progressbar" aria-label="Продано з партії" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div><small>Залишилося пар: ${Math.max(0, total - sold)}</small>`;
  } else if (S.demo) {
    $("#stock").classList.add("is-todo");
    $("#stock").innerHTML = `<p><span>Наявність поточної партії</span><b>Заготовка</b></p><div class="stock__bar"><i style="width:0"></i></div><small>Вкажіть реальний залишок у config.js</small>`;
  } else $("#stock").hidden = true;

  const card = (r) => `<article class="review"><header><span class="review__ava">${esc(r.name[0])}</span><b>${esc(r.name)}</b></header>${stars(r.rating)}<h3>${esc(r.title)}</h3><p>${esc(r.text)}</p>${r.image ? `<img src="${esc(r.image)}" alt="Фото від покупця" loading="lazy">` : ""}</article>`;
  const blank = (img) => `<article class="review is-todo"><header><span class="review__ava">?</span><b>Ваш покупець</b></header><h3>Місце для відгуку</h3><p>Додайте справжній відгук у reviews.js, і він з'явиться тут.</p>${img ? `<img src="${img}" alt="" loading="lazy">` : ""}</article>`;
  const track = $("#reviews-track");
  if (reviews.length || S.demo) {
    const cards = reviews.length ? reviews.map(card) : ["", "IMG_9020", "IMG_9016", "", "", "IMG_9017", "IMG_9014", ""].map((n) => blank(n && `assets/images/${n}.JPG`));
    track.innerHTML = cards.reduce((h, c, i) => h + (i % 2 ? c + "</div>" : `<div class="reviews__col">${c}`), "") + (cards.length % 2 ? "</div>" : "");
    $("#reviews-summary").innerHTML = summary + note || `<span class="todo">Заготовка: поки що без відгуків</span>`;
  } else $("#reviews").hidden = true;
  $("#reviews").addEventListener("click", (e) => {
    const b = e.target.closest("[data-review-step]");
    if (b) track.scrollBy({ left: b.dataset.reviewStep * track.firstElementChild.offsetWidth, behavior: "smooth" });
  });
  const first = S.quote || reviews[0];
  if (first) $("#quote").innerHTML = `<p>${esc(first.text)}</p><footer>${esc(first.name)} ${stars(first.rating)}</footer>`;
  else $("#quote").hidden = true;

  /* Набори */
  let current = S.defaultBundle;
  const picks = Object.fromEntries(S.bundles.map((b) => [b.id, Array.from({ length: b.pairs }, () => ({ color: S.colors[0].id, size: "M" }))]));
  const opts = (list, val) => list.map(([v, t]) => `<option value="${v}"${v === val ? " selected" : ""}>${t}</option>`).join("");
  function renderBundles() {
    $("#bundles").innerHTML = S.bundles.map((b) => {
      const on = b.id === current;
      const save = b.oldPrice - b.price;
      const tag = b.pairs > 1 ? `<span class="bundle__tag">${b.tag ? b.tag + " · " : ""}Економія ${money(save)}</span>` : "";
      const rows = on ? `<div class="bundle__rows"><span>Колір, розмір</span>${picks[b.id].map((p, i) => `<div class="bundle__row"><img src="${colorOf(p.color).image}" alt=""><select data-pick="color" data-i="${i}" aria-label="Колір, пара ${i + 1}">${opts(S.colors.map((c) => [c.id, c.name]), p.color)}</select><select data-pick="size" data-i="${i}" aria-label="Розмір, пара ${i + 1}">${opts(S.sizes.map((s) => [s, s]), p.size)}</select></div>`).join("")}</div>` : "";
      return `<div class="bundle${on ? " is-on" : ""}">${b.ribbon ? `<span class="bundle__ribbon">${b.ribbon}</span>` : ""}<label class="bundle__main"><input type="radio" name="bundle" value="${b.id}"${on ? " checked" : ""}><span class="bundle__body"><b>${b.name}</b>${tag}<small>${b.text}</small></span><span class="bundle__price"><b>${money(b.price)}</b><s>${money(b.oldPrice)}</s></span></label>${rows}</div>`;
    }).join("");
    const b = bundleOf(current);
    $("#sticky-price").innerHTML = `<b>${money(b.price)}</b> <s>${money(b.oldPrice)}</s> <span>−${Math.round((1 - b.price / b.oldPrice) * 100)}%</span>`;
  }
  $("#bundles").addEventListener("change", (e) => {
    const t = e.target;
    if (t.name === "bundle") {
      current = t.value;
      renderBundles();
      $(`[name=bundle][value=${current}]`).focus({ preventScroll: true });
    } else {
      picks[current][t.dataset.i][t.dataset.pick] = t.value;
      if (t.dataset.pick === "color") {
        const image = colorOf(t.value).image;
        $("img", t.parentElement).src = image;
        show(S.gallery.findIndex((g) => g.src === image));
      }
    }
  });
  renderBundles();

  /* Кошик. Зберігає лише вибір, ціни завжди беруться з config.js. */
  const KEY = "shop-cart";
  let cart = [];
  try { cart = (JSON.parse(localStorage.getItem(KEY)) || []).filter((i) => bundleOf(i.bundle)); } catch { cart = []; }
  const dialog = $("#cart");
  function renderCart() {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* приватний режим */ }
    const count = cart.reduce((a, i) => a + i.qty, 0);
    $("#cart-count").textContent = count;
    $("#cart-count").hidden = !count;
    $("#cart-total").textContent = money(cart.reduce((a, i) => a + i.qty * bundleOf(i.bundle).price, 0));
    $("#checkout").disabled = !count;
    $("#cart-items").innerHTML = count ? cart.map((i, n) => {
      const b = bundleOf(i.bundle);
      return `<div class="line"><img src="${colorOf(i.pairs[0].color).image}" alt=""><div><b>${b.name}</b><small>${i.pairs.map((p) => `${colorOf(p.color).name}, ${p.size}`).join("<br>")}</small><div class="line__qty"><button type="button" data-qty="-1" data-n="${n}" aria-label="Менше">−</button><span>${i.qty}</span><button type="button" data-qty="1" data-n="${n}" aria-label="Більше">+</button></div></div><strong>${money(b.price * i.qty)}</strong></div>`;
    }).join("") : `<p class="cart__empty">У кошику поки порожньо.</p>`;
  }
  function add() {
    const pairs = picks[current].map((p) => ({ ...p }));
    const same = cart.find((i) => i.bundle === current && JSON.stringify(i.pairs) === JSON.stringify(pairs));
    if (same) same.qty += 1;
    else cart.push({ bundle: current, pairs, qty: 1 });
    renderCart();
    dialog.showModal();
  }
  $("#buy").addEventListener("submit", (e) => { e.preventDefault(); add(); });
  $("#sticky-add").addEventListener("click", add);
  $("[data-open-cart]").addEventListener("click", () => dialog.showModal());
  $("[data-close-cart]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
    const q = e.target.closest("[data-qty]");
    if (!q) return;
    const n = Number(q.dataset.n);
    cart[n].qty += Number(q.dataset.qty);
    if (cart[n].qty < 1) cart.splice(n, 1);
    renderCart();
  });

  /* Форма замовлення. Тестовий режим: перевіряє поля й закривається.
     Введене не надсилається, не зберігається і стирається після закриття. */
  const order = $("#order");
  const form = $("#order-form");
  const error = $("#order-error");
  $("#checkout").addEventListener("click", () => {
    dialog.close();
    $("#order-total").textContent = $("#cart-total").textContent;
    order.showModal();
    form.elements.name.focus();
  });
  const wipe = () => {
    form.reset();
    error.textContent = "";
    $$("[aria-invalid]", form).forEach((f) => f.removeAttribute("aria-invalid"));
  };
  const closeOrder = () => { wipe(); order.close(); };
  $("[data-close-order]").addEventListener("click", closeOrder);
  order.addEventListener("close", wipe);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const phoneOk = /^(\+?38)?0\d{9}$/.test(form.elements.phone.value.replace(/[\s()-]/g, ""));
    const bad = [...form.elements].filter((f) => f.required && (f.type === "checkbox" ? !f.checked : !f.value.trim() || (f.name === "phone" && !phoneOk)));
    [...form.elements].forEach((f) => f.name && f.setAttribute("aria-invalid", bad.includes(f)));
    if (!bad.length) return closeOrder();
    error.textContent = bad[0].type === "checkbox" ? "Потрібна згода на обробку персональних даних." : bad[0].name === "phone" ? "Перевірте номер телефону, наприклад +380 67 123 45 67." : "Заповніть виділені поля.";
    bad[0].focus();
  });
  renderCart();

  /* Нижня панель з'являється, коли основна кнопка лишилася вгорі */
  const sticky = $("#sticky");
  new IntersectionObserver(([e]) => {
    const on = !e.isIntersecting && e.boundingClientRect.top < 0;
    sticky.classList.toggle("is-on", on);
    sticky.inert = !on;
    sticky.setAttribute("aria-hidden", !on);
  }).observe($("#buy .btn"));

  /* Підвал */
  const c = S.contacts;
  const links = [c.phone && [`tel:${c.phone.replace(/[^+\d]/g, "")}`, c.phone], c.email && [`mailto:${c.email}`, c.email], c.instagram && [c.instagram, "Instagram"]].filter(Boolean);
  $("[data-seller]").textContent = [S.seller.name, S.seller.code, S.seller.address].filter(Boolean).join(", ");
  $("#contacts-list").innerHTML = links.map(([h, t]) => `<li><a href="${esc(h)}">${esc(t)}</a></li>`).join("") || (S.demo ? `<li>Контакти: додайте телефон і пошту в config.js</li>` : "");
  $("#payments").innerHTML = S.payments.map((p) => `<li>${esc(p)}</li>`).join("");
})();
