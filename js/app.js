/* Page behaviour. Content is in data.js. */
{
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const rupees = n => "₹" + n.toLocaleString("en-IN");
  const duration = m => [m >= 60 && `${Math.floor(m / 60)} h`, m % 60 && `${m % 60} min`].filter(Boolean).join(" ");
  const LENGTHS = ["Short", "Medium", "Long"];
  const byId = id => SERVICES.find(s => s.id === id);
  const pick = v => Array.isArray(v) ? v[length] : v;

  /* Remember an unfinished booking in this browser tab */
  let saved = {};
  try { saved = JSON.parse(sessionStorage.getItem("kesh-draft")) || {}; } catch {}
  let length = [0, 1, 2].includes(saved.length) ? saved.length : 1;
  let cart = (saved.cart || ["cut"]).filter(byId);
  let category = "Hair", lookFilter = "All", shown = LOOKS, current = 0;
  const FIELDS = ["f-date", "f-time", "f-stylist", "f-name", "f-phone", "f-notes"];
  const save = () => {
    const fields = Object.fromEntries(FIELDS.map(f => [f, $(f).value]));
    try { sessionStorage.setItem("kesh-draft", JSON.stringify({ length, cart, fields })); } catch {}
  };

  const buttons = (names, active) => names.map(n =>
    `<button type="button" data-v="${esc(n)}" aria-pressed="${n === active}">${esc(n)}</button>`).join("");
  const onPick = (box, fn) => box.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    for (const x of box.children) x.setAttribute("aria-pressed", x === b);
    fn(b.dataset.v);
  });

  /* Mobile menu */
  const setMenu = open => { $("nav").classList.toggle("open", open); $("menu-btn").setAttribute("aria-expanded", open); };
  $("menu-btn").addEventListener("click", () => setMenu(!$("nav").classList.contains("open")));
  $("nav").addEventListener("click", e => e.target.closest("a") && setMenu(false));
  addEventListener("keydown", e => e.key === "Escape" && setMenu(false));

  /* Looks and viewer */
  const drawLooks = () => {
    shown = LOOKS.filter(l => lookFilter === "All" || l.cat === lookFilter);
    $("looks").innerHTML = shown.map((l, i) =>
      `<button type="button" data-i="${i}" class="${lookFilter === "All" && !i ? "big" : ""}">
        <img src="images/${l.img}" width="800" height="1000" loading="lazy" alt=""><span>${esc(l.title)}</span></button>`).join("");
  };
  const showLook = i => {
    current = (i + shown.length) % shown.length;
    const l = shown[current];
    $("box-img").src = "images/" + l.img;
    $("box-img").alt = l.title;
    $("box-title").textContent = l.title;
    $("box-info").textContent = `By ${l.by}. About ${l.time} in the chair.`;
  };
  $("look-tabs").innerHTML = buttons(["All", ...new Set(LOOKS.map(l => l.cat))], "All");
  onPick($("look-tabs"), v => { lookFilter = v; drawLooks(); });
  $("looks").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b) { showLook(+b.dataset.i); $("box").showModal(); }
  });
  $("box-prev").addEventListener("click", () => showLook(current - 1));
  $("box-next").addEventListener("click", () => showLook(current + 1));
  $("box-close").addEventListener("click", () => $("box").close());
  $("box").addEventListener("click", e => e.target === $("box") && $("box").close());
  $("box").addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") showLook(current - 1);
    if (e.key === "ArrowRight") showLook(current + 1);
  });
  $("box-book").addEventListener("click", () => {
    const l = shown[current], line = `Look: ${l.title}`;
    $("box").close();
    resetForm();
    if (!$("f-notes").value.includes(line)) $("f-notes").value = [$("f-notes").value, line].filter(Boolean).join("\n");
    const stylist = TEAM.find(t => t.name.startsWith(l.by));
    if (stylist) $("f-stylist").value = stylist.name;
    save();
    $("book").scrollIntoView();
  });

  /* Service menu */
  const drawMenu = () => {
    const [img, alt] = CATEGORY_PHOTOS[category];
    $("cat-photo").src = "images/" + img;
    $("cat-photo").alt = alt;
    $("menu-list").innerHTML = SERVICES.filter(s => s.cat === category).map(s => {
      const on = cart.includes(s.id);
      return `<div class="item"><div><h3>${esc(s.name)}</h3><p>${esc(s.note)}</p></div>
        <b>${rupees(pick(s.price))}<small>${duration(pick(s.mins))}</small></b>
        <button type="button" data-id="${s.id}" aria-pressed="${on}" aria-label="${on ? "Remove" : "Add"} ${esc(s.name)}">${on ? "Added" : "Add"}</button></div>`;
    }).join("");
  };
  $("cat-tabs").innerHTML = buttons(Object.keys(CATEGORY_PHOTOS), category);
  onPick($("cat-tabs"), v => { category = v; drawMenu(); });
  $("length").innerHTML = buttons(LENGTHS, LENGTHS[length]);
  onPick($("length"), v => { length = LENGTHS.indexOf(v); refresh(); });
  $("menu-list").addEventListener("click", e => {
    const id = e.target.closest("button")?.dataset.id;
    if (!id) return;
    cart = cart.includes(id) ? cart.filter(x => x !== id) : [...cart, id];
    refresh();
    $("menu-list").querySelector(`[data-id="${id}"]`).focus();
  });

  /* Cart. A package price applies when all of its services are in the visit at medium length. */
  const minutes = () => cart.reduce((n, id) => n + pick(byId(id).mins), 0);
  const full = ids => ids.reduce((n, id) => n + pick(byId(id).price), 0);
  const matchedPackage = () => length === 1 && PACKAGES
    .filter(p => p.items.every(i => cart.includes(i)))
    .sort((a, b) => (full(b.items) - b.price) - (full(a.items) - a.price))[0];
  const total = () => {
    const p = matchedPackage();
    return full(cart) - (p ? full(p.items) - p.price : 0);
  };
  const drawCart = () => {
    const p = matchedPackage();
    $("cart").innerHTML = cart.map(id => {
      const s = byId(id);
      const name = s.name + (Array.isArray(s.price) ? `, ${LENGTHS[length].toLowerCase()} hair` : "");
      return `<li><span>${esc(name)}</span>${rupees(pick(s.price))}
        <button type="button" data-id="${id}" aria-label="Remove ${esc(s.name)}">Remove</button></li>`;
    }).join("") + (p ? `<li><span>${esc(p.name)} saving</span>−${rupees(full(p.items) - p.price)}</li>` : "")
      || "<li>Nothing added yet. Pick a service to start.</li>";
    $("cart-time").textContent = cart.length ? "About " + duration(minutes()) : "";
    $("cart-total").textContent = cart.length ? rupees(total()) : "";
    $("f-service").innerHTML = `<option value="">Choose a service</option>` + Object.keys(CATEGORY_PHOTOS).map(c => {
      const left = SERVICES.filter(s => s.cat === c && !cart.includes(s.id));
      return left.length ? `<optgroup label="${esc(c)}">${left.map(s =>
        `<option value="${s.id}">${esc(s.name)}, ${rupees(pick(s.price))}</option>`).join("")}</optgroup>` : "";
    }).join("");
  };
  $("cart").addEventListener("click", e => {
    const id = e.target.closest("button")?.dataset.id;
    if (id) { cart = cart.filter(x => x !== id); refresh(); }
  });
  $("f-service").addEventListener("change", e => {
    if (e.target.value) { cart.push(e.target.value); refresh(); }
  });

  /* Dates and times */
  const iso = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, "0")).join("-");
  const toDate = v => { const [y, m, d] = v.split("-").map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const clock = m => `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, "0")} ${m < 720 ? "am" : "pm"}`;
  const slots = value => {
    if (!value) return [];
    const now = new Date(), today = iso(now);
    if (toDate(value).getDay() === SALON.closedDay || value < today) return [];
    const from = value === today ? now.getHours() * 60 + now.getMinutes() + 30 : 0;
    const out = [];
    for (let m = SALON.open * 60; m + Math.max(minutes(), 30) <= SALON.close * 60; m += 30) if (m >= from) out.push(clock(m));
    return out;
  };
  const drawTimes = (keep = $("f-time").value) => {
    const list = slots($("f-date").value);
    const closed = $("f-date").value && toDate($("f-date").value).getDay() === SALON.closedDay;
    const tooLong = minutes() > (SALON.close - SALON.open) * 60;
    $("f-time").innerHTML = list.length
      ? list.map(t => `<option>${t}</option>`).join("")
      : `<option value="">${closed ? "Closed on Tuesdays" : tooLong ? "Too long for one day" : "No times left"}</option>`;
    if (list.includes(keep)) $("f-time").value = keep;
  };
  $("f-date").addEventListener("change", () => drawTimes());

  const refresh = () => { resetForm(); drawMenu(); drawCart(); drawTimes(); save(); };

  /* Packages, team, reviews, FAQ */
  $("package-list").innerHTML = PACKAGES.map((p, i) => {
    const usual = p.items.reduce((n, id) => { const v = byId(id).price; return n + (Array.isArray(v) ? v[1] : v); }, 0);
    return `<article class="pack"><h3>${esc(p.name)}</h3><p>${esc(p.text)}</p>
      <ul>${p.items.map(id => `<li>${esc(byId(id).name)}</li>`).join("")}</ul>
      <div><strong>${rupees(p.price)}</strong><s aria-label="Usually ${rupees(usual)}">${rupees(usual)}</s></div>
      <button class="btn ghost" type="button" data-i="${i}">Book ${esc(p.name)}</button></article>`;
  }).join("");
  $("package-list").addEventListener("click", e => {
    const i = e.target.closest("button")?.dataset.i;
    if (i === undefined) return;
    cart = [...PACKAGES[i].items];
    length = 1;
    $("length").innerHTML = buttons(LENGTHS, LENGTHS[1]);
    resetForm();
    refresh();
    $("book").scrollIntoView();
  });
  $("team-list").innerHTML = TEAM.map(t =>
    `<article><img src="images/${t.img}" width="700" height="840" loading="lazy" alt="Portrait of ${esc(t.name)}">
      <h3>${esc(t.name)}</h3><p>${esc(t.role)}</p><p>${esc(t.days)}</p></article>`).join("");
  $("review-list").innerHTML = REVIEWS.map(r =>
    `<blockquote><p>${esc(r.text)}</p><footer>${esc(r.name)}, ${esc(r.service.toLowerCase())}</footer></blockquote>`).join("");
  $("faq-list").innerHTML = FAQS.map(([q, a], i) =>
    `<details ${i ? "" : "open"}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");

  /* Booking form */
  $("f-stylist").innerHTML = `<option>Anyone free</option>` + TEAM.map(t => `<option>${esc(t.name)}</option>`).join("");
  const resetForm = () => { $("form").hidden = false; $("done").hidden = true; };
  $("form").addEventListener("input", save);
  $("form").addEventListener("submit", e => {
    e.preventDefault();
    const bad = {
      "f-service": !cart.length && "Add at least one service.",
      "f-date": !$("f-date").value && "Choose a date.",
      "f-time": !$("f-time").value && "Choose another date. There are no times for this one.",
      "f-name": !$("f-name").value.trim() && "Enter your name.",
      "f-phone": $("f-phone").value.replace(/\D/g, "").length < 10 && "Enter a phone number with at least 10 digits."
    };
    for (const id in bad) $(id).setAttribute("aria-invalid", !!bad[id]);
    const first = Object.keys(bad).find(id => bad[id]);
    $("form-error").textContent = first ? bad[first] : "";
    if (first) return $(first).focus();

    const day = toDate($("f-date").value).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
    const text = [
      `${SALON.name} booking request`,
      `${day}, ${$("f-time").value}`,
      cart.map(id => byId(id).name).join(", ") + (cart.some(id => Array.isArray(byId(id).price)) ? ` (${LENGTHS[length].toLowerCase()} hair)` : ""),
      `About ${duration(minutes())}, ${rupees(total())}`,
      `Stylist: ${$("f-stylist").value}`,
      `${$("f-name").value.trim()}, ${$("f-phone").value.trim()}`,
      $("f-notes").value.trim()
    ].filter(Boolean).join("\n");
    $("summary").textContent = text;
    $("wa").hidden = !SALON.whatsapp;
    if (SALON.whatsapp) $("wa").href = `https://wa.me/${SALON.whatsapp}?text=${encodeURIComponent(text)}`;
    $("done-note").textContent = SALON.whatsapp
      ? "Send it on WhatsApp and we will confirm your chair."
      : "This is a demo site, so nothing has been sent.";
    $("form").hidden = true;
    $("done").hidden = false;
    $("done").focus();
  });
  $("copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($("summary").textContent); $("copy").textContent = "Copied"; }
    catch { $("copy").textContent = "Select the text to copy"; }
    setTimeout(() => { $("copy").textContent = "Copy details"; }, 2000);
  });
  $("again").addEventListener("click", () => {
    cart = [];
    $("f-notes").value = "";
    resetForm();
    refresh();
    $("f-service").focus();
  });

  /* Visit details and opening status */
  $("v-address").textContent = SALON.address;
  $("v-phone").textContent = SALON.phone;
  $("v-phone").href = "tel:" + SALON.phone.replace(/\s/g, "");
  $("v-email").textContent = SALON.email;
  $("v-email").href = "mailto:" + SALON.email;
  $("v-map").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Indiranagar, Bengaluru");

  /* Start */
  const now = new Date();
  let firstDay = now;
  $("f-date").min = iso(now);
  $("f-date").max = iso(addDays(now, 60));
  while (!slots(iso(firstDay)).length && firstDay < addDays(now, 8)) firstDay = addDays(firstDay, 1);
  $("f-date").value = iso(firstDay);
  for (const f of FIELDS) {
    const v = saved.fields?.[f];
    if (v && f !== "f-time" && !(f === "f-date" && v < iso(now))) $(f).value = v;
  }
  drawLooks();
  drawMenu();
  drawCart();
  drawTimes(saved.fields?.["f-time"]);
}
