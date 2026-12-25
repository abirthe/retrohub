"use strict";

/* ---------- seller links from config.js ---------- */
function applySeller() {
  const s = window.SELLER || {};
  document.querySelectorAll("[data-seller-text]").forEach((el) => {
    const v = s[el.dataset.sellerText];
    if (v) el.textContent = v;
  });
  let missing = 0;
  document.querySelectorAll("[data-seller-link]").forEach((el) => {
    const v = s[el.dataset.sellerLink];
    if (v) { el.href = v; if (/^https?:/.test(v)) el.rel = "noopener"; }
    else { el.hidden = true; if (el.dataset.sellerLink !== "liveDemoUrl") missing++; }
  });
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || location.protocol === "file:";
  const hint = document.querySelector(".setup-hint");
  if (hint && missing && local) hint.hidden = false;
}

/* ---------- the store's own rule for splitting a name into a two-tone wordmark (src/config/store.ts) ---------- */
function wordmarkParts(name) {
  const spaced = name.trim().split(/\s+/);
  if (spaced.length > 1) return [spaced[0], spaced.slice(1).join(" ")];
  const camel = name.match(/^([A-Z]?[a-z0-9]+)([A-Z].*)$/);
  if (camel) return [camel[1], camel[2]];
  return [name, ""];
}

const ITEMS = [
  { name: "PC game key", detail: "Delivered as a code", price: 1450 },
  { name: "Mobile game top-up", detail: "520 in-game gems", price: 780 },
  { name: "Console gift card", detail: "Digital, 25 credit", price: 3100 },
  { name: "Music subscription", detail: "3 months", price: 990 },
];

const $ = (id) => document.getElementById(id);
const taka = (n) => "৳" + n.toLocaleString("en-US", Number.isInteger(n) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 });
let chosen = null;
let orderNo = 1040;

function show(id) {
  for (const s of document.querySelectorAll(".screen")) s.hidden = s.id !== id;
}

function brand() {
  const name = $("s-name").value.trim() || "Your Store";
  const [a, b] = wordmarkParts(name);
  const wm = $("wm");
  wm.replaceChildren();
  const first = document.createElement("b"); first.textContent = a;
  wm.append(first);
  if (b) { const second = document.createElement("i"); second.textContent = (/\s/.test(name) ? " " : "") + b; wm.append(second); }
  else first.style.color = "var(--accent)";
  if (chosen && !$("screen-pay").hidden) bill();
}

function fee() {
  const f = Number($("s-fee").value);
  return Number.isFinite(f) && f >= 0 ? Math.min(f, 5) : 1;
}

function bill() {
  const charge = Math.round(chosen.price * fee()) / 100;
  const rows = [["Item", chosen.name], ["Price", taka(chosen.price)], [`bKash fee (${fee()}%)`, taka(charge)], ["Total to send", taka(chosen.price + charge)]];
  $("bill").replaceChildren(...rows.flatMap(([k, v], i) => {
    const a = document.createElement("span"); a.textContent = k;
    const b = document.createElement("span"); b.textContent = v; if (i === rows.length - 1) b.className = "t";
    return [a, b];
  }));
}

function renderItems() {
  $("items").replaceChildren(...ITEMS.map((it) => {
    const li = document.createElement("li");
    const btn = document.createElement("button"); btn.type = "button";
    // The accessible name comes from the visible text, so voice control ("click PC game key")
    // works; hidden words only add the verb and pauses (WCAG 2.5.3, Label in Name).
    const sr = (t) => { const s = document.createElement("span"); s.className = "sr-only"; s.textContent = t; return s; };
    const art = document.createElement("span"); art.className = "art"; art.setAttribute("aria-hidden", "true");
    const nm = document.createElement("span"); nm.className = "nm"; nm.textContent = it.name;
    const dt = document.createElement("span"); dt.className = "dt"; dt.textContent = it.detail;
    const pr = document.createElement("span"); pr.className = "pr"; pr.textContent = taka(it.price);
    btn.append(art, sr("Buy "), nm, sr(", "), dt, sr(", "), pr);
    btn.addEventListener("click", () => {
      chosen = it; $("cart-count").textContent = "1"; bill();
      $("trx").value = ""; $("trx-err").textContent = "";
      show("screen-pay"); $("trx").focus();
    });
    li.append(btn); return li;
  }));
}

function submitTrx() {
  // Same rule as the store's payment page: letters and digits, at least 6 of them.
  const clean = $("trx").value.replace(/[^a-z0-9]/gi, "").toUpperCase();
  if (clean.length < 6) { $("trx-err").textContent = "Enter the transaction ID from the bKash SMS: at least 6 letters or digits."; $("trx").focus(); return; }
  orderNo++;
  $("order-id").textContent = `#${orderNo}`;
  $("order-id-2").textContent = `#${orderNo}`;
  show("screen-wait");
  $("verify").focus();
}

function deliver() {
  const block = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), (b) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b % 32]).join("");
  $("key").textContent = `${block()}-${block()}-${block()}`;
  show("screen-done");
  $("again").focus();
}

document.addEventListener("DOMContentLoaded", () => {
  applySeller();
  renderItems();
  brand();
  $("settings").addEventListener("submit", (e) => e.preventDefault());
  $("s-name").addEventListener("input", brand);
  $("s-fee").addEventListener("input", () => { if (chosen) bill(); });
  $("submit-trx").addEventListener("click", submitTrx);
  $("trx").addEventListener("keydown", (e) => { if (e.key === "Enter") submitTrx(); });
  $("back").addEventListener("click", () => { show("screen-shop"); $("cart-count").textContent = "0"; });
  $("verify").addEventListener("click", deliver);
  $("again").addEventListener("click", () => { chosen = null; $("cart-count").textContent = "0"; show("screen-shop"); });
  document.querySelectorAll("[data-accent]").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll("[data-accent]").forEach((x) => x.setAttribute("aria-checked", String(x === b)));
    $("device").style.setProperty("--accent", b.dataset.accent);
  }));
  $("pay-number").textContent = "01XXXXXXXXX";
});
