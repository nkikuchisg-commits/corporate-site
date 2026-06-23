"use strict";

/* 共通スクリプト：モバイルメニュー開閉＋お問い合わせフォーム */

// モバイルナビ
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");
if (navToggle && nav) {
  navToggle.addEventListener("click", () => nav.classList.toggle("open"));
}

// お問い合わせフォーム（サンプル：送信せず完了表示）
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll("[required]").forEach((el) => {
      let bad = !el.value.trim();
      if (el.type === "email" && el.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim())) bad = true;
      el.classList.toggle("invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) { const first = form.querySelector(".invalid"); if (first) first.focus(); return; }
    form.hidden = true;
    document.getElementById("formDone").hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  form.addEventListener("input", (e) => {
    if (e.target.classList.contains("invalid")) e.target.classList.remove("invalid");
  });
}
