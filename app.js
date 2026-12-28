/* patch: فلاش كار لكل مادة — البيانات في cards-data.js */
(function () {
  "use strict";
  function boot() {
    var root = document.getElementById("cards-root");
    if (!root) return;
    var a = document.createElement("script");
    a.src = "cards-data.js?v=" + Date.now();
    a.onload = function () {
      var b = document.createElement("script");
      b.src = "cards-data3.js?v=" + Date.now();
      b.onload = function () {
        window.INST_CARDS = Object.assign({}, window.INST_CARDS || {}, window.INST_CARDS3 || {});
        render(root);
      };
      document.head.appendChild(b);
    };
    document.head.appendChild(a);
  }
  function render(root) {
    var data = window.INST_CARDS || {};
    var ids = Object.keys(data);
    if (!ids.length) return;
    var cur = ids[0], i = 0, flipped = false;

    root.innerHTML =
      '<div class="fc-wrap"><div class="qbank-subjects" id="fc-tabs"></div>' +
      '<div class="fc-card" id="fc-card"><div class="fc-q" id="fc-q"></div><div class="fc-a" id="fc-a" hidden></div></div>' +
      '<div class="fc-bar"><button type="button" class="btn btn-primary" id="fc-flip">اقلب الكارت</button>' +
      '<button type="button" class="btn" id="fc-next">التالي</button>' +
      '<span class="fc-count" id="fc-count"></span></div></div>';

    var tabs = root.querySelector("#fc-tabs");
    tabs.innerHTML = ids.map(function (id) {
      return '<button type="button" class="chip' + (id === cur ? " active" : "") + '" data-id="' + id + '">' + data[id].ar + "</button>";
    }).join("");
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-id]");
      if (!b) return;
      cur = b.getAttribute("data-id"); i = 0; flipped = false;
      [].forEach.call(tabs.children, function (c) { c.classList.toggle("active", c === b); });
      paint();
    });

    function paint() {
      var list = data[cur].cards || [];
      var c = list[i] || { q: "", a: "" };
      root.querySelector("#fc-q").textContent = c.q;
      var a = root.querySelector("#fc-a");
      a.textContent = c.a; a.hidden = !flipped;
      root.querySelector("#fc-count").textContent = (i + 1) + " / " + list.length + " · " + data[cur].ar;
      root.querySelector("#fc-flip").textContent = flipped ? "اقلب" : "اعرض الإجابة";
    }
    root.querySelector("#fc-flip").addEventListener("click", function () { flipped = !flipped; paint(); });
    root.querySelector("#fc-next").addEventListener("click", function () {
      var list = data[cur].cards || [];
      i = (i + 1) % list.length; flipped = false; paint();
    });
    paint();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
/* patch: فلاش كار لكل مادة — البيانات في cards-data.js */
(function () {
  "use strict";
  function boot() {
    var root = document.getElementById("cards-root");
    if (!root) return;
    var a = document.createElement("script");
    a.src = "cards-data.js?v=" + Date.now();
    a.onload = function () {
      var b = document.createElement("script");
      b.src = "cards-data2.js?v=" + Date.now();
      b.onload = function () {
        window.INST_CARDS = Object.assign({}, window.INST_CARDS || {}, window.INST_CARDS2 || {});
        render(root);
      };
      document.head.appendChild(b);
    };
    document.head.appendChild(a);
  }
  function render(root) {
    var data = window.INST_CARDS || {};
    var ids = Object.keys(data);
    if (!ids.length) return;
    var cur = ids[0], i = 0, flipped = false;

    root.innerHTML =
      '<div class="fc-wrap"><div class="qbank-subjects" id="fc-tabs"></div>' +
      '<div class="fc-card" id="fc-card"><div class="fc-q" id="fc-q"></div><div class="fc-a" id="fc-a" hidden></div></div>' +
      '<div class="fc-bar"><button type="button" class="btn btn-primary" id="fc-flip">اقلب الكارت</button>' +
      '<button type="button" class="btn" id="fc-next">التالي</button>' +
      '<span class="fc-count" id="fc-count"></span></div></div>';

    var tabs = root.querySelector("#fc-tabs");
    tabs.innerHTML = ids.map(function (id) {
      return '<button type="button" class="chip' + (id === cur ? " active" : "") + '" data-id="' + id + '">' + data[id].ar + "</button>";
    }).join("");
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-id]");
      if (!b) return;
      cur = b.getAttribute("data-id"); i = 0; flipped = false;
      [].forEach.call(tabs.children, function (c) { c.classList.toggle("active", c === b); });
      paint();
    });

    function paint() {
      var list = data[cur].cards || [];
      var c = list[i] || { q: "", a: "" };
      root.querySelector("#fc-q").textContent = c.q;
      var a = root.querySelector("#fc-a");
      a.textContent = c.a; a.hidden = !flipped;
      root.querySelector("#fc-count").textContent = (i + 1) + " / " + list.length + " · " + data[cur].ar;
      root.querySelector("#fc-flip").textContent = flipped ? "اقلب" : "اعرض الإجابة";
    }
    root.querySelector("#fc-flip").addEventListener("click", function () { flipped = !flipped; paint(); });
    root.querySelector("#fc-next").addEventListener("click", function () {
      var list = data[cur].cards || [];
      i = (i + 1) % list.length; flipped = false; paint();
    });
    paint();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
/* patch: فلاش كار لكل مادة — البيانات في cards-data.js */
(function () {
  "use strict";
  function boot() {
    var root = document.getElementById("cards-root");
    if (!root) return;
    var sc = document.createElement("script");
    sc.src = "cards-data.js?v=" + Date.now();
    sc.onload = function () { render(root); };
    document.head.appendChild(sc);
  }
  function render(root) {
    var data = window.INST_CARDS || {};
    var ids = Object.keys(data);
    if (!ids.length) return;
    var cur = ids[0], i = 0, flipped = false;

    root.innerHTML =
      '<div class="fc-wrap"><div class="qbank-subjects" id="fc-tabs"></div>' +
      '<div class="fc-card" id="fc-card"><div class="fc-q" id="fc-q"></div><div class="fc-a" id="fc-a" hidden></div></div>' +
      '<div class="fc-bar"><button type="button" class="btn btn-primary" id="fc-flip">اقلب الكارت</button>' +
      '<button type="button" class="btn" id="fc-next">التالي</button>' +
      '<span class="fc-count" id="fc-count"></span></div></div>';

    var tabs = root.querySelector("#fc-tabs");
    tabs.innerHTML = ids.map(function (id) {
      return '<button type="button" class="chip' + (id === cur ? " active" : "") + '" data-id="' + id + '">' + data[id].ar + "</button>";
    }).join("");
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-id]");
      if (!b) return;
      cur = b.getAttribute("data-id"); i = 0; flipped = false;
      [].forEach.call(tabs.children, function (c) { c.classList.toggle("active", c === b); });
      paint();
    });

    function paint() {
      var list = data[cur].cards || [];
      var c = list[i] || { q: "", a: "" };
      root.querySelector("#fc-q").textContent = c.q;
      var a = root.querySelector("#fc-a");
      a.textContent = c.a; a.hidden = !flipped;
      root.querySelector("#fc-count").textContent = (i + 1) + " / " + list.length + " · " + data[cur].ar;
      root.querySelector("#fc-flip").textContent = flipped ? "اقلب" : "اعرض الإجابة";
    }
    root.querySelector("#fc-flip").addEventListener("click", function () { flipped = !flipped; paint(); });
    root.querySelector("#fc-next").addEventListener("click", function () {
      var list = data[cur].cards || [];
      i = (i + 1) % list.length; flipped = false; paint();
    });
    paint();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
/* patch: يشيل كارت «مفتوح للكل» وينسّق ردود الشات */
(function () {
  "use strict";
  function strip() {
    var all = document.querySelectorAll(".card, .feature-card, .subject-card");
    for (var i = 0; i < all.length; i++) {
      if (/مفتوح للكل|هيتشير لشخص واحد/.test(all[i].textContent || "")) all[i].remove();
    }
  }
  function fmt(el) {
    if (!el || el.dataset.fmt === "1") return;
    var t = el.textContent || "";
    if (!/[*`]/.test(t)) { el.dataset.fmt = "1"; return; }
    el.dataset.fmt = "1";
    el.innerHTML = t
      .replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; })
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
      .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<i>$2</i>")
      .replace(/^\s*[-*•]\s+/gm, "• ")
      .replace(/\n/g, "<br>");
  }
  function boot() {
    strip();
    setInterval(strip, 1500);
    var log = document.getElementById("chat-log");
    if (log) {
      new MutationObserver(function (muts) {
        muts.forEach(function (m) {
          Array.prototype.forEach.call(m.addedNodes, function (n) {
            if (n.nodeType === 1 && n.classList.contains("bot")) fmt(n);
          });
        });
      }).observe(log, { childList: true });
      Array.prototype.forEach.call(log.querySelectorAll(".bot"), fmt);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
/* =========================================================
   المعهد الفني الصحي — قسم الطوارئ والرعاية الحرجة
   الحسابات ونتايج الكويزات: Firebase Authentication + Realtime Database
   ---------------------------------------------------------
   الدخول بالاسم والباسورد (من غير إيميل): بنحوّل الاسم لإيميل داخلي
   مشتق منه، والباسورد بيتحفظ مشفّر عند Firebase Auth نفسه.
   النتايج بتتخزن في قاعدة البيانات مربوطة بالحساب، مش في المتصفح.
   ========================================================= */

import { initializeApp, deleteApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updatePassword,
  reauthenticateWithCredential,
  EmailAuthProvider
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getDatabase, ref, set, get, push } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

var firebaseConfig = {
  apiKey: "AIzaSyCJIyrZXbTGbaTIE0AF_YneS1GqgjePeTc",
  authDomain: "ideas-room-9f2c1.firebaseapp.com",
  databaseURL: "https://ideas-room-9f2c1-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "ideas-room-9f2c1",
  storageBucket: "ideas-room-9f2c1.firebasestorage.app",
  messagingSenderId: "222479360917",
  appId: "1:222479360917:web:19ffe11b644ea77315cc9c"
};

var app = initializeApp(firebaseConfig);
var auth = getAuth(app);
var db = getDatabase(app);

var current = null;          // { uid, name, isAdmin }
var bootstrapOpen = false;   // مفيش مدير لسه
var mode = "busy";           // busy | login | setup
var setupInProgress = false;

/* ---------------- أدوات صغيرة ---------------- */

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function ar(n) {
  return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[Number(d)]; });
}

function fmt(ts) {
  if (!ts) return "—";
  try {
    return new Date(ts).toLocaleString("ar-EG", {
      timeZone: "Africa/Cairo", day: "2-digit", month: "2-digit", year: "numeric",
      hour: "2-digit", minute: "2-digit"
    });
  } catch (e) {
    return new Date(ts).toLocaleString();
  }
}

var toastEl = null;
var toastTimer = null;
function toast(text) {
  if (!toastEl) {
    toastEl = document.createElement("div");
    toastEl.className = "toast";
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = text;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 4200);
}

/* ---------------- الاسم ← الإيميل الداخلي ---------------- */

function normName(s) {
  return String(s || "")
    .trim()
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g, "")   // تشكيل وتطويل
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[^\p{L}\p{N} ]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

function emailFor(name) {
  var n = normName(name);
  var h = 2166136261;
  for (var i = 0; i < n.length; i++) {
    h ^= n.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return "u" + h.toString(36) + "@institute-demo.local";
}

/* ---------------- بوابة الدخول ---------------- */

var gate = document.getElementById("auth-gate");
var form = document.getElementById("auth-form");
var nameEl = document.getElementById("auth-name");
var passEl = document.getElementById("auth-pass");
var pass2El = document.getElementById("auth-pass2");
var errEl = document.getElementById("auth-error");
var noteEl = document.getElementById("auth-note");
var smallEl = document.getElementById("auth-small");
var submitEl = document.getElementById("auth-submit");
var gateMark = document.getElementById("auth-mark");

function openGate(m) {
  if (!gate) return;
  mode = m;
  gate.hidden = false;
  document.documentElement.classList.add("gate-locked");
  if (errEl) { errEl.hidden = true; errEl.textContent = ""; }

  var setup = m === "setup";
  var busy = m === "busy";

  if (nameEl) { nameEl.hidden = busy; nameEl.disabled = busy; }
  if (passEl) { passEl.hidden = busy; passEl.disabled = busy; }
  if (pass2El) { pass2El.hidden = !setup; pass2El.disabled = !setup; }
  if (submitEl) {
    submitEl.hidden = busy;
    submitEl.textContent = setup ? "إنشاء حساب المدير" : "دخول";
  }

  if (passEl && !busy) passEl.value = "";
  if (pass2El && !busy) pass2El.value = "";

  if (noteEl) {
    noteEl.textContent = busy
      ? "لحظة…"
      : setup
        ? "أول مرة: اعمل حساب المدير (الاسم والباسورد بتوعك)."
        : "ادخل بالاسم والباسورد بتاعك.";
  }
  if (smallEl) {
    smallEl.textContent = setup
      ? "الحساب ده هو حساب الإدارة — منه تضيف حسابات أي حد تاني."
      : "محتاج حساب؟ كلم مدير الموقع.";
  }
  if (setup && pass2El) pass2El.setAttribute("placeholder", "الباسورد تاني");
  if (!busy) {
    setTimeout(function () {
      if (setup && nameEl) nameEl.focus();
      else if (nameEl && !nameEl.value) nameEl.focus();
      else if (passEl) passEl.focus();
    }, 120);
  }
}

function closeGate() {
  if (!gate) return;
  gate.hidden = true;
  document.documentElement.classList.remove("gate-locked");
}

function gateError(msg) {
  if (!errEl) return;
  errEl.textContent = msg;
  errEl.hidden = false;
  if (gate) {
    gate.classList.remove("shake");
    void gate.offsetWidth;
    gate.classList.add("shake");
  }
}

function errorText(e) {
  var code = (e && (e.code || "")) + "";
  if (/invalid-credential|wrong-password|user-not-found|invalid-login|missing-password|invalid-email/.test(code)) {
    return "الاسم أو الباسورد غلط.";
  }
  if (/too-many-requests/.test(code)) return "محاولات كتير — استنى دقيقة وجرب تاني.";
  if (/email-already-in-use/.test(code)) return "الاسم ده متسجل قبل كده. لو هو حسابك ادخل بالباسورد، ولو مش حسابك اختار اسم مختلف.";
  if (/weak-password/.test(code)) return "الباسورد لازم ٦ حروف أو أرقام على الأقل.";
  if (/network-request-failed/.test(code)) return "مش قادر أوصل للسيرفر — اتأكد من النت وجرب تاني.";
  if (/permission-denied/.test(code)) return "مش مسموح بالعملية دي.";
  return (e && e.message ? e.message : "حصل خطأ، جرب تاني.");
}

if (form) {
  form.addEventListener("submit", async function (ev) {
    ev.preventDefault();
    var name = (nameEl && nameEl.value || "").trim();
    var pass = passEl && passEl.value || "";

    if (mode === "login") {
      if (!name || !pass) return gateError("اكتب الاسم والباسورد.");
      submitEl.disabled = true;
      try {
        await signInWithEmailAndPassword(auth, emailFor(name), pass);
        passEl.value = "";
      } catch (e) {
        gateError(errorText(e));
        passEl.value = "";
        passEl.focus();
      } finally {
        submitEl.disabled = false;
      }
      return;
    }

    if (mode === "setup") {
      var pass2 = pass2El && pass2El.value || "";
      if (!name) return gateError("اكتب اسمك.");
      if (pass.length < 6) return gateError("الباسورد لازم ٦ حروف أو أرقام على الأقل.");
      if (pass !== pass2) return gateError("الباسوردين مش زي بعض.");
      submitEl.disabled = true;
      setupInProgress = true;
      try {
        var cred = await createUserWithEmailAndPassword(auth, emailFor(name), pass);
        var uid = cred.user.uid;
        // بنسجّل المدير الأول: نقفل البوابة، بعدين نضيف الـ uid، بعدين البروفايل
        await set(ref(db, "meta/bootstrap"), false);
        await set(ref(db, "admins/" + uid), true);
        await set(ref(db, "users/" + uid + "/profile"), {
          name: name,
          createdAt: Date.now(),
          createdBy: uid
        });
        bootstrapOpen = false;
      } catch (e) {
        gateError(errorText(e));
      } finally {
        setupInProgress = false;
        submitEl.disabled = false;
      }
    }
  });
}

/* ---------------- حالة الدخول ---------------- */

async function loadProfile(user, attempt) {
  attempt = attempt || 0;
  var prof = null;
  try {
    var snap = await get(ref(db, "users/" + user.uid + "/profile"));
    prof = snap.val();
  } catch (e) {
    prof = null;
  }

  if (!prof || !prof.name) {
    // ممكن الحساب لسه بيتسجل (أول مرة) — بنستنى شوية ونجرب تاني
    if (setupInProgress || attempt < 3) {
      setTimeout(function () { loadProfile(user, attempt + 1); }, 700);
      return;
    }
    current = null;
    try { await signOut(auth); } catch (e) {}
    openGate("login");
    gateError("الحساب ده مش متسجل. كلم مدير الموقع.");
    return;
  }

  var isAdmin = false;
  try {
    var a = await get(ref(db, "admins/" + user.uid));
    isAdmin = !!a.val();
  } catch (e) {
    isAdmin = false;
  }

  current = {
    uid: user.uid,
    name: prof.name,
    isAdmin: isAdmin,
    createdAt: prof.createdAt || null
  };

  closeGate();
  paintChrome();

  try { await set(ref(db, "users/" + user.uid + "/lastLogin"), Date.now()); } catch (e) {}

  await flushQueue();
  await migrateLocalHistory(user.uid);
  await refreshProgress();
  guard();

  window.dispatchEvent(new CustomEvent("inst-user", { detail: current }));
}

async function boot() {
  openGate("busy");
  try {
    var s = await get(ref(db, "meta/bootstrap"));
    bootstrapOpen = s.val() !== false;
  } catch (e) {
    bootstrapOpen = true;
  }

  onAuthStateChanged(auth, function (user) {
    if (!user) {
      current = null;
      paintChrome();
      openGate(bootstrapOpen ? "setup" : "login");
      return;
    }
    loadProfile(user);
  });
}

/* ---------------- واجهة الصفحة ---------------- */

function paintChrome() {
  var chip = document.getElementById("account-chip");
  var who = document.getElementById("account-who");
  var adminLink = document.getElementById("nav-admin");

  if (chip && who) {
    if (current) {
      who.textContent = current.name;
      who.setAttribute("href", "#account");
      chip.hidden = false;
    } else {
      chip.hidden = true;
    }
  }
  if (adminLink) adminLink.hidden = !(current && current.isAdmin);

  if (!current) {
    var ar_ = document.getElementById("admin-root");
    var ac_ = document.getElementById("account-root");
    if (ar_) ar_.innerHTML = "";
    if (ac_) ac_.innerHTML = "";
  }
}

function guard() {
  if (location.hash === "#admin" && !(current && current.isAdmin)) {
    location.hash = "#home";
    return;
  }
  if (location.hash === "#admin" && current && current.isAdmin) renderAdmin();
  if (location.hash === "#account" && current) renderAccount();
  if (location.hash === "#progress" && current) refreshProgress();
}
window.addEventListener("hashchange", guard);

var logoutBtn = document.getElementById("logout-btn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", async function () {
    try { await signOut(auth); } catch (e) {}
    location.hash = "#home";
    toast("خرجت من الحساب");
  });
}

/* ---------------- النتايج ---------------- */

var QKEY = "institute_pending_attempts";

function readQueue() {
  try {
    var q = JSON.parse(window.localStorage.getItem(QKEY) || "[]");
    return Array.isArray(q) ? q : [];
  } catch (e) { return []; }
}

function writeQueue(q) {
  try { window.localStorage.setItem(QKEY, JSON.stringify(q.slice(-50))); } catch (e) {}
}

async function recordAttempt(a) {
  if (!current) return false;
  var payload = {
    subject: a.subject || "",
    score: Number(a.score) || 0,
    total: Number(a.total) || 0,
    ts: a.ts || Date.now()
  };
  try {
    var r = push(ref(db, "users/" + current.uid + "/results"));
    await set(r, payload);
    await flushQueue();
    await refreshProgress();
    return true;
  } catch (e) {
    var q = readQueue();
    q.push(payload);
    writeQueue(q);
    toast("النتيجة اتحفظت على الجهاز وهتترفع لوحدها أول ما النت يرجع");
    return false;
  }
}

async function flushQueue() {
  if (!current) return;
  var q = readQueue();
  if (!q.length) return;
  var keep = [];
  for (var i = 0; i < q.length; i++) {
    try {
      var r = push(ref(db, "users/" + current.uid + "/results"));
      await set(r, q[i]);
    } catch (e) {
      keep.push(q[i]);
    }
  }
  writeQueue(keep);
}

async function loadAttempts(uid) {
  var id = uid || (current && current.uid);
  if (!id) return [];
  var snap = await get(ref(db, "users/" + id + "/results"));
  var v = snap.val() || {};
  return Object.keys(v).map(function (k) { return v[k]; })
    .filter(function (x) { return x && typeof x === "object"; })
    .sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); });
}

async function refreshProgress() {
  if (!current) return;
  var hist = [];
  var err = "";
  try {
    hist = await loadAttempts();
  } catch (e) {
    err = "مش قادر أجيب نتايجك دلوقتي — اتأكد من النت.";
  }
  if (window.INST_UI && window.INST_UI.paintProgress) {
    window.INST_UI.paintProgress(hist, err);
  }
}

/* نقل نتايج المتصفح القديمة لحساب المستخدم أول مرة يدخل */
async function migrateLocalHistory(uid) {
  var key = "institute_migrated_" + uid;
  try {
    if (window.localStorage.getItem(key) === "1") return;
    var raw = window.localStorage.getItem("institute_quiz_history");
    var hist = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(hist) || !hist.length) {
      window.localStorage.setItem(key, "1");
      return;
    }
    for (var i = 0; i < hist.length; i++) {
      var h = hist[i];
      if (!h || typeof h !== "object") continue;
      var r = push(ref(db, "users/" + uid + "/results"));
      await set(r, {
        subject: h.subject || "",
        score: Number(h.score) || 0,
        total: Number(h.total) || 0,
        ts: h.ts || Date.now()
      });
    }
    window.localStorage.setItem(key, "1");
    window.localStorage.removeItem("institute_quiz_history");
  } catch (e) {
    /* لو فشل، بنجرب تاني في المرة الجاية */
  }
}

/* ---------------- صفحة حسابي ---------------- */

function renderAccount() {
  var root = document.getElementById("account-root");
  if (!root || !current) return;

  root.innerHTML =
    '<div class="card acc-card">' +
      '<div class="acc-line"><span>الاسم</span><b>' + esc(current.name) + "</b></div>" +
      '<div class="acc-line"><span>نوع الحساب</span><b>' + (current.isAdmin ? "مدير" : "طالب") + "</b></div>" +
      '<div class="acc-line"><span>تاريخ الإنشاء</span><b>' + fmt(current.createdAt) + "</b></div>" +
    "</div>" +
    '<div class="card acc-card" style="margin-top:.85rem">' +
      "<h3>تغيير الباسورد</h3>" +
      '<form id="pass-form" class="admin-form" novalidate>' +
        '<label class="field"><span>الباسورد الحالي</span>' +
          '<input id="pass-old" type="password" autocomplete="current-password" dir="ltr"></label>' +
        '<label class="field"><span>الباسورد الجديد</span>' +
          '<input id="pass-new" type="password" autocomplete="new-password" dir="ltr"></label>' +
        '<label class="field"><span>الباسورد الجديد تاني</span>' +
          '<input id="pass-new2" type="password" autocomplete="new-password" dir="ltr"></label>' +
        '<button class="btn btn-primary" type="submit">حفظ الباسورد</button>' +
        '<p class="admin-msg" id="pass-msg" hidden></p>' +
      "</form>" +
    "</div>" +
    '<div class="quiz-actions" style="margin-top:1rem">' +
      '<a class="btn btn-outline" href="#bank">ابدأ كويز</a>' +
      '<button class="btn btn-outline" type="button" id="logout-2">خروج من الحساب</button>' +
    "</div>";

  var pf = document.getElementById("pass-form");
  var msg = document.getElementById("pass-msg");

  function say(t, ok) {
    msg.hidden = false;
    msg.textContent = t;
    msg.className = "admin-msg " + (ok ? "ok" : "bad");
  }

  pf.addEventListener("submit", async function (ev) {
    ev.preventDefault();
    var oldP = document.getElementById("pass-old").value;
    var n1 = document.getElementById("pass-new").value;
    var n2 = document.getElementById("pass-new2").value;
    if (n1.length < 6) return say("الباسورد الجديد لازم ٦ حروف أو أرقام على الأقل.", false);
    if (n1 !== n2) return say("الباسوردين الجداد مش زي بعض.", false);
    try {
      var user = auth.currentUser;
      var cred = EmailAuthProvider.credential(user.email, oldP);
      await reauthenticateWithCredential(user, cred);
      await updatePassword(user, n1);
      say("اتغيّر. المرة الجاية ادخل بالباسورد الجديد.", true);
      pf.reset();
    } catch (e) {
      say(errorText(e), false);
    }
  });

  var lo = document.getElementById("logout-2");
  if (lo) lo.addEventListener("click", async function () {
    try { await signOut(auth); } catch (e) {}
    location.hash = "#home";
  });
}

/* ---------------- صفحة الإدارة ---------------- */

function pct(a, b) {
  if (!b) return "—";
  return ar(Math.round((a / b) * 100)) + "٪";
}

async function renderAdmin() {
  var root = document.getElementById("admin-root");
  if (!root || !current || !current.isAdmin) return;

  root.innerHTML = '<div class="card"><p>بيتحمّل…</p></div>';

  var users = null;
  try {
    var snap = await get(ref(db, "users"));
    users = snap.val() || {};
  } catch (e) {
    root.innerHTML = '<div class="card"><p class="gate-error">مش قادر أقرا البيانات: ' + esc(errorText(e)) + "</p></div>";
    return;
  }

  var ids = Object.keys(users).filter(function (k) {
    return users[k] && users[k].profile && users[k].profile.name;
  });

  var rows = ids.map(function (uid) {
    var u = users[uid] || {};
    var res = u.results ? Object.keys(u.results).map(function (k) { return u.results[k]; }) : [];
    res = res.filter(function (x) { return x && typeof x === "object"; })
             .sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
    var scores = res.map(function (r) { return r.total ? r.score / r.total : 0; });
    return {
      uid: uid,
      name: u.profile.name,
      createdAt: u.profile.createdAt || null,
      lastLogin: u.lastLogin || null,
      results: res,
      count: res.length,
      best: scores.length ? Math.max.apply(null, scores) : null,
      last: scores.length ? scores[0] : null
    };
  }).sort(function (a, b) { return (b.lastLogin || 0) - (a.lastLogin || 0); });

  var totalAttempts = rows.reduce(function (n, r) { return n + r.count; }, 0);
  var lastAny = rows.reduce(function (m, r) { return Math.max(m, r.lastLogin || 0); }, 0);

  var stats =
    '<div class="grid grid-3 admin-stats">' +
      '<div class="card stat"><b>' + ar(rows.length) + "</b><span>حساب</span></div>" +
      '<div class="card stat"><b>' + ar(totalAttempts) + "</b><span>محاولة كويز</span></div>" +
      '<div class="card stat"><b>' + (lastAny ? fmt(lastAny) : "—") + "</b><span>آخر دخول</span></div>" +
    "</div>";

  var accounts = rows.length
    ? rows.map(function (r) {
        var list = r.results.length
          ? '<ul class="res-list">' + r.results.map(function (x) {
              return "<li>" +
                '<span class="res-date">' + fmt(x.ts) + "</span>" +
                '<span class="res-sub">' + esc(x.subject || "") + "</span>" +
                '<span class="res-score">' + ar(x.score) + "/" + ar(x.total) +
                  " · " + pct(x.score, x.total) + "</span>" +
              "</li>";
            }).join("") + "</ul>"
          : '<p class="dim">مفيش محاولات لسه.</p>';

        return '<article class="card acc-card">' +
          '<div class="acc-head">' +
            "<div><b>" + esc(r.name) + "</b> " +
              '<span class="chip chip-muted">' + (r.count ? ar(r.count) + " محاولة" : "لسه ما بدأش") + "</span>" +
            "</div>" +
            '<div class="acc-meta">آخر دخول: ' + fmt(r.lastLogin) + " · اتضاف: " + fmt(r.createdAt) + "</div>" +
          "</div>" +
          '<div class="acc-stats">' +
            "<div><b>" + (r.count ? ar(r.count) : "٠") + "</b><span>محاولات</span></div>" +
            "<div><b>" + (r.best == null ? "—" : pct(r.best, 1)) + "</b><span>أحسن نتيجة</span></div>" +
            "<div><b>" + (r.last == null ? "—" : pct(r.last, 1)) + "</b><span>آخر نتيجة</span></div>" +
          "</div>" +
          '<details class="acc-results"><summary>النتايج بالتفصيل (' + ar(r.count) + ")</summary>" + list + "</details>" +
        "</article>";
      }).join("")
    : '<div class="card"><p class="dim">مفيش حسابات لسه. ضيف أول حساب من الفورم فوق.</p></div>';

  root.innerHTML =
    stats +
    '<div class="card admin-form-card" style="margin-top:1rem">' +
      "<h2>إضافة حساب</h2>" +
      '<p class="dim">اكتب الاسم والباسورد اللي هيدخل بيهم صاحب الحساب. الاسم هو اللي بيدخل بيه، فخليه زي ما هو مكتوب.</p>' +
      '<form id="add-form" class="admin-form" novalidate>' +
        '<label class="field"><span>الاسم</span>' +
          '<input id="new-name" type="text" autocomplete="off" placeholder="مثال: محمد أحمد"></label>' +
        '<label class="field"><span>الباسورد</span>' +
          '<input id="new-pass" type="password" autocomplete="new-password" dir="ltr" placeholder="٦ حروف أو أرقام على الأقل"></label>' +
        '<button class="btn btn-primary" type="submit" id="add-btn">إضافة الحساب</button>' +
        '<p class="admin-msg" id="add-msg" hidden></p>' +
      "</form>" +
    "</div>" +
    '<h2 style="margin-top:1.6rem">الحسابات</h2>' +
    '<div class="acc-list">' + accounts + "</div>";

  var addForm = document.getElementById("add-form");
  var addMsg = document.getElementById("add-msg");
  var addBtn = document.getElementById("add-btn");

  function say(t, ok) {
    addMsg.hidden = false;
    addMsg.textContent = t;
    addMsg.className = "admin-msg " + (ok ? "ok" : "bad");
  }

  addForm.addEventListener("submit", async function (ev) {
    ev.preventDefault();
    var nm = document.getElementById("new-name").value.trim();
    var pw = document.getElementById("new-pass").value;
    if (!nm) return say("اكتب الاسم.", false);
    if (pw.length < 6) return say("الباسورد لازم ٦ حروف أو أرقام على الأقل.", false);

    addBtn.disabled = true;
    say("بيتعمل…", true);
    try {
      var uid = await createAccount(nm, pw);
      say("اتعمل حساب «" + nm + "» — اديله الاسم والباسورد وهو يدخل.", true);
      addForm.reset();
      await renderAdmin();
    } catch (e) {
      say(errorText(e), false);
      addBtn.disabled = false;
    }
  });
}

async function createAccount(name, password) {
  if (!current || !current.isAdmin) throw { code: "permission-denied" };

  var secondary = initializeApp(firebaseConfig, "add-" + Date.now());
  var sAuth = getAuth(secondary);
  var uid = null;
  try {
    var cred = await createUserWithEmailAndPassword(sAuth, emailFor(name), password);
    uid = cred.user.uid;
  } finally {
    try { await signOut(sAuth); } catch (e) {}
    try { await deleteApp(secondary); } catch (e) {}
  }

  await set(ref(db, "users/" + uid + "/profile"), {
    name: name,
    createdAt: Date.now(),
    createdBy: current.uid
  });
  return uid;
}

/* ---------------- الواجهة العامة ---------------- */

window.INST = {
  recordAttempt: recordAttempt,
  loadAttempts: loadAttempts,
  refreshProgress: refreshProgress,
  createAccount: createAccount,
  current: function () { return current; },
  emailFor: emailFor
};
window.dispatchEvent(new Event("inst-ready"));

boot();

/* =========================================================
   طبقة التحديث والمكتبة — بتشتغل من غير ما index.html يتغير
   ========================================================= */
(function () {
  "use strict";

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* ١) خدمة التحديث: تسجيل السويسر + شارة النسخة + زرار تحديث */
  function bootUpdate() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js", { scope: "./" }).catch(function () {});
    }

    var footer = document.querySelector(".site-footer .footer-inner") || document.querySelector(".site-footer");
    if (!footer) return;

    var box = el("div", "footer-build");
    var badge = el("span", "build-badge", "v…");
    badge.id = "build-badge";
    var btn = el("button", "build-refresh", "تحديث");
    btn.type = "button";
    btn.id = "hard-refresh";
    box.appendChild(badge);
    box.appendChild(btn);
    footer.appendChild(box);

    fetch("version.json?t=" + Date.now(), { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (d) { if (d && d.build) badge.textContent = "v" + d.build; })
      .catch(function () {});

    btn.addEventListener("click", function () {
      btn.disabled = true;
      btn.textContent = "بيحدّث…";
      var jobs = [];
      if (window.caches) {
        jobs.push(caches.keys().then(function (ks) {
          return Promise.all(ks.map(function (k) { return caches.delete(k); }));
        }));
      }
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
        jobs.push(navigator.serviceWorker.getRegistrations().then(function (rs) {
          return Promise.all(rs.map(function (r) { return r.unregister(); }));
        }));
      }
      Promise.all(jobs).then(function () { location.reload(); }, function () { location.reload(); });
    });
  }

  /* ٢) المكتبة: امتحانات سابقة + ملخصات، من library.js */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function size(mb) {
    if (!mb) return "";
    return mb < 1 ? Math.round(mb * 1024) + " ك.ب" : Math.round(mb * 10) / 10 + " م.ب";
  }
  function card(s) {
    var links = s.files.map(function (f) {
      return '<li><a href="https://drive.google.com/file/d/' + f.id + '/view" target="_blank" rel="noopener">' +
        '<span class="lib-name">' + esc(f.n.replace(/\.pdf$/i, "")) + "</span>" +
        '<span class="lib-meta">PDF · ' + size(f.mb) + "</span></a></li>";
    }).join("");
    return '<article class="card lib-card">' +
      '<div class="past-top"><div><h3>' + esc(s.ar) + '</h3><span class="en">' + esc(s.en) + "</span></div>" +
      '<span class="chip chip-ok">' + s.files.length + " ملف</span></div>" +
      '<ul class="lib-list">' + links + "</ul>" +
      '<a class="lib-folder" href="https://drive.google.com/drive/folders/' + s.folder + '" target="_blank" rel="noopener">افتح مجلد المادة على درايف</a>' +
      "</article>";
  }
  function fill(pageName, items) {
    var page = document.querySelector('.page[data-page="' + pageName + '"]');
    if (!page || !items || !items.length) return;
    var grid = page.querySelector(".grid.grid-3");
    if (grid) grid.style.display = "none"; /* الكروت القديمة «قريبًا» تتشال من العرض */
    var host = el("section", "section wrap");
    var inner = el("div", "grid grid-3");
    inner.innerHTML = items.map(card).join("");
    host.appendChild(inner);
    var head = page.querySelector(".page-head");
    if (head && head.nextSibling) page.insertBefore(host, head.nextSibling);
    else page.appendChild(host);
  }
  function bootLibrary() {
    var sc = document.createElement("script");
    sc.src = "library.js?v=" + Date.now();
    sc.onload = function () {
      var lib = window.INST_LIBRARY || {};
      fill("past", lib.exams);
      fill("summaries", lib.summaries);
    };
    sc.onerror = function () {};
    document.head.appendChild(sc);
  }


  /* ٣) ستايل المكتبة وشارة النسخة */
  var CSS = ".footer-build{display:flex;align-items:center;gap:.5rem;margin-inline-start:auto}"
    + ".build-badge{font:.75rem/1 ui-monospace,monospace;color:#5C7276;background:#EEF4F4;padding:.35rem .5rem;border-radius:8px}"
    + ".build-refresh{font:.78rem/1 inherit;color:#0F766E;background:#fff;border:1px solid #CFE0E0;padding:.35rem .6rem;border-radius:8px;cursor:pointer}"
    + ".build-refresh[disabled]{opacity:.6}"
    + ".lib-card{display:flex;flex-direction:column;gap:.6rem}"
    + ".lib-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:.35rem}"
    + ".lib-list a{display:flex;justify-content:space-between;gap:.6rem;align-items:baseline;padding:.5rem .65rem;border-radius:10px;background:#F4F8F8;text-decoration:none;color:#123B3F}"
    + ".lib-list a:hover{background:#E4EFEF}"
    + ".lib-name{font-size:.92rem;line-height:1.5}"
    + ".lib-meta{font-size:.72rem;color:#5C7276;white-space:nowrap}"
    + ".lib-folder{margin-top:auto;font-size:.82rem;color:#0F766E;text-decoration:none}"
    + ".plan-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:.6rem}"
    + ".plan-day{display:flex;gap:.75rem;align-items:flex-start;padding:.6rem .7rem;border-radius:12px;background:#F7FAFA}"
    + ".plan-when{display:flex;flex-direction:column;align-items:center;min-width:3.2rem;color:#123B3F}"
    + ".plan-when span{font-size:.72rem;color:#5C7276}"
    + ".plan-what h4{margin:.25rem 0 .15rem;font-size:1rem}"
    + ".plan-what p{margin:0;font-size:.82rem;color:#5C7276;line-height:1.6}"
    + ".plan-links{display:flex;gap:.4rem;flex-wrap:wrap;margin-top:.35rem}"
    + ".plan-link{font-size:.75rem;color:#0F766E;background:#fff;border:1px solid #CFE0E0;padding:.25rem .5rem;border-radius:8px;text-decoration:none}"
    + ".grid-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:1rem}"
    + "#xmas-snow{position:fixed;inset:0;pointer-events:none;z-index:3}"
    + ".xmas-hat{margin-inline-start:.35rem;font-size:1.1rem}"
    + ".xmas-ribbon{position:fixed;top:0;left:0;right:0;text-align:center;font-size:.78rem;padding:.15rem;background:linear-gradient(90deg,#0f766e,#b91c1c);color:#fff;z-index:5}"
    + ".xmas-bell{position:fixed;bottom:1rem;left:1rem;width:2.6rem;height:2.6rem;border-radius:50%;border:0;background:#0f766e;color:#fff;font-size:1.2rem;cursor:pointer;z-index:6;box-shadow:0 6px 18px rgba(0,0,0,.18)}"
    + ".xmas-toggle{font:.78rem/1 inherit;color:#0F766E;background:#fff;border:1px solid #CFE0E0;padding:.35rem .6rem;border-radius:8px;cursor:pointer}"
    + "html.xmas{--bg:#FBF4EF;--muted:#6B5A55;--line:#EFDCD5;--brand:#0F5132;--brand-2:#B91C1C;--brand-soft:#EAF5EE;--accent:#C9A227;--accent-soft:#FBF1D6;--accent-ink:#6B4E00;--ok:#0F5132;--ok-soft:#E7F4EC;--shadow:0 14px 34px -22px rgba(15,81,50,.5)}"
    + "html.xmas .hero-card{background:linear-gradient(155deg,#0F5132 0%,#14603A 50%,#8C1D18 100%);box-shadow:0 30px 60px -40px rgba(15,81,50,.9)}"
    + "html.xmas .hero-card::after{background:radial-gradient(circle,rgba(201,162,39,.45),transparent 70%)}"
    + "html.xmas .site-header{background:rgba(251,244,239,.92)}"
    + "html.xmas .btn-light{color:#0F5132}"
    + "html.xmas .eyebrow{color:#B91C1C}"
    + "html.xmas .chip-ok{background:#EAF5EE;color:#0F5132}"
    + "html.xmas .footer-build .build-badge{background:#FBF1D6;color:#6B4E00}"
    + "html.xmas .hero h1,html.xmas .hero .lead{color:#FFF8EE}"
    + "html.xmas .eyebrow{color:#B91C1C}"
    + "html.xmas .btn-primary{background:#0F5132;border-color:#0F5132}"
    + "html.xmas .card{border-color:#EFDCD5}"
    + "html.xmas .site-header{border-bottom:1px solid #EFDCD5}";
  function injectCss() {
    if (document.getElementById("inst-patch-css")) return;
    var st = document.createElement("style");
    st.id = "inst-patch-css";
    st.textContent = CSS;
    document.head.appendChild(st);
  }


  /* ٤) صفحة خطة المذاكرة — بتتحقن من غير ما index.html يتغير */
  function planPage(plan) {
    var rows = plan.weeks.map(function (w) {
      var days = w.days.map(function (d) {
        var links = [];
        if (d.b) links.push('<a class="plan-link" href="?b=' + d.b + '#qbank">بنك ' + esc(d.subject) + "</a>");
        links.push('<a class="plan-link" href="#past">امتحانات سابقة</a>');
        return '<li class="plan-day">' +
          '<div class="plan-when"><b>' + esc(d.dow) + "</b><span>" + esc(d.date.slice(5).replace("-", "/")) + "</span></div>" +
          '<div class="plan-what"><span class="chip ' + (d.kind === "حل" ? "chip-ok" : "") + '">' + esc(d.kind) + "</span>" +
          "<h4>" + esc(d.subject) + "</h4><p>" + esc(d.note || "") + "</p>" +
          '<div class="plan-links">' + links.join("") + "</div></div></li>";
      }).join("");
      return '<article class="card plan-card"><div class="past-top"><div><h3>' + esc(w.label) + "</h3>" +
        '<span class="en">' + w.days.length + " يوم</span></div></div><ul class=\"plan-list\">" + days + "</ul></article>";
    }).join("");
    return '<section class="wrap page-head"><span class="eyebrow">الخطة</span><h1>' + esc(plan.title) +
      "</h1><p>" + esc(plan.intro) + "</p></section>" +
      '<section class="section wrap"><div class="grid grid-2">' + rows + "</div></section>";
  }

  function bootPlan() {
    var nav = document.querySelector('nav a[data-page-link="summaries"]');
    if (nav && !document.querySelector('a[data-page-link="plan"]')) {
      var a = document.createElement("a");
      a.href = "#plan";
      a.setAttribute("data-page-link", "plan");
      a.textContent = "خطة المذاكرة";
      nav.parentNode.insertBefore(a, nav.nextSibling);
    }
    var main = document.getElementById("main") || document.querySelector("main");
    if (!main || document.querySelector('.page[data-page="plan"]')) return;
    var page = document.createElement("div");
    page.className = "page";
    page.setAttribute("data-page", "plan");
    page.hidden = true;
    main.appendChild(page);

    var sc = document.createElement("script");
    sc.src = "plan.js?v=" + Date.now();
    sc.onload = function () {
      if (window.INST_PLAN) page.innerHTML = planPage(window.INST_PLAN);
    };
    document.head.appendChild(sc);

    function sync() {
      var on = location.hash === "#plan";
      if (on) {
        [].forEach.call(document.querySelectorAll(".page[data-page]"), function (p) { p.hidden = p !== page; });
        window.scrollTo(0, 0);
      } else {
        page.hidden = true;
      }
    }
    window.addEventListener("hashchange", sync);
    sync();
  }


  /* ٥) وضع الكريسماس: تلج + زينة + زرار صوت + إيقاف بزرار واحد */
  function bootXmas() {
    var OFF = "inst_xmas_off";
    var nodes = [];
    var raf = null;

    function stopAll() {
      document.documentElement.classList.remove("xmas");
      nodes.forEach(function (n) { if (n && n.parentNode) n.parentNode.removeChild(n); });
      nodes = [];
      if (raf) { cancelAnimationFrame(raf); raf = null; }
    }

    function addToggle() {
      var footer = document.querySelector(".site-footer .footer-inner") || document.querySelector(".site-footer");
      if (!footer || document.getElementById("xmas-toggle")) return;
      var on = localStorage.getItem(OFF) !== "1";
      var b = document.createElement("button");
      b.type = "button";
      b.id = "xmas-toggle";
      b.className = "xmas-toggle";
      b.textContent = on ? "إيقاف وضع الكريسماس" : "تشغيل وضع الكريسماس";
      b.addEventListener("click", function () {
        if (localStorage.getItem(OFF) === "1") {
          localStorage.removeItem(OFF);
          b.textContent = "إيقاف وضع الكريسماس";
          start();
        } else {
          localStorage.setItem(OFF, "1");
          b.textContent = "تشغيل وضع الكريسماس";
          stopAll();
        }
      });
      footer.appendChild(b);
      nodes.push(b);
    }

    function snow() {
      var c = document.createElement("canvas");
      c.id = "xmas-snow";
      c.setAttribute("aria-hidden", "true");
      document.body.appendChild(c);
      nodes.push(c);
      var ctx = c.getContext("2d");
      var flakes = [];
      function size() { c.width = innerWidth; c.height = innerHeight; }
      size();
      window.addEventListener("resize", size);
      for (var i = 0; i < 45; i++) {
        flakes.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight,
          r: 1 + Math.random() * 2.4, s: 0.35 + Math.random() * 0.9, d: Math.random() * 6.28 });
      }
      function frame() {
        ctx.clearRect(0, 0, c.width, c.height);
        ctx.fillStyle = "rgba(255,255,255,.85)";
        flakes.forEach(function (f) {
          f.y += f.s; f.d += 0.01; f.x += Math.sin(f.d) * 0.4;
          if (f.y > c.height + 4) { f.y = -4; f.x = Math.random() * c.width; }
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
        });
        raf = requestAnimationFrame(frame);
      }
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) frame();
    }

    function decor() {
      var brand = document.querySelector(".site-header .brand, header .brand, .brand");
      if (brand && !document.getElementById("xmas-hat")) {
        var s = document.createElement("span");
        s.id = "xmas-hat";
        s.className = "xmas-hat";
        s.textContent = "🎄";
        brand.appendChild(s);
        nodes.push(s);
      }
      var ribbon = document.createElement("div");
      ribbon.id = "xmas-ribbon";
      ribbon.className = "xmas-ribbon";
      ribbon.textContent = "كل سنة وانت طيب 🎁";
      document.body.appendChild(ribbon);
      nodes.push(ribbon);
    }

    function sound() {
      if (document.getElementById("xmas-bell")) return;
      var b = document.createElement("button");
      b.type = "button";
      b.id = "xmas-bell";
      b.className = "xmas-bell";
      b.title = "دقّ الجرس";
      b.setAttribute("aria-label", "دقّ الجرس");
      b.textContent = "🔔";
      b.addEventListener("click", function () {
        try {
          var AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          var ac = new AC();
          var notes = [659.25, 783.99, 987.77, 1318.51];
          notes.forEach(function (f, i) {
            var o = ac.createOscillator(), g = ac.createGain();
            o.type = "triangle"; o.frequency.value = f;
            g.gain.value = 0.0001;
            o.connect(g); g.connect(ac.destination);
            var t = ac.currentTime + i * 0.22;
            g.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
            o.start(t); o.stop(t + 0.4);
          });
          setTimeout(function () { ac.close(); }, 2000);
        } catch (e) {}
      });
      document.body.appendChild(b);
      nodes.push(b);
    }

    function start() {
      document.documentElement.classList.add("xmas");
      if (document.getElementById("xmas-snow")) return;
      snow(); decor(); sound();
    }

    addToggle();
    if (localStorage.getItem(OFF) !== "1") start();
  }


  /* ٦) الشات: Gemini عبر Cloudflare Worker */
  var WORKER_URL = "https://institute-chat.zyadabwalhars.workers.dev/";

  async function chatToken() {
    try { return auth.currentUser ? await auth.currentUser.getIdToken() : ""; }
    catch (e) { return ""; }
  }
  function chatUid() {
    return (auth && auth.currentUser && auth.currentUser.uid) || (current && current.uid) || "";
  }
  async function saveChatMsg(role, text) {
    try {
      var uid = chatUid();
      if (!uid) return;
      var r = push(ref(db, "users/" + uid + "/profile/chat"));
      await set(r, { role: role, text: String(text).slice(0, 2000), ts: Date.now() });
    } catch (e) {}
  }

  function bootChat() {
    var form = document.getElementById("chat-form");
    var log = document.getElementById("chat-log");
    var input = document.getElementById("chat-input");
    if (!form || !log || !input) return;
    if (form.dataset.wired === "1") return;

    var fresh = form.cloneNode(true);
    form.parentNode.replaceChild(fresh, form);
    form = fresh;
    form.dataset.wired = "1";
    input = document.getElementById("chat-input");
    log.innerHTML = "";

    var history = [];

    function fmt(text) {
      var out = String(text == null ? "" : text)
        .replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; })
        .replace(/\*\*([^*\n]{1,90})\*\*/g, "<strong>$1</strong>")
        .replace(/\r/g, "");
      return out.split("\n").join("<br>");
    }

    function bubble(cls, text) {
      var d = document.createElement("div");
      d.className = "msg " + cls;
      d.textContent = text;
      log.appendChild(d);
      log.scrollTop = log.scrollHeight;
      return d;
    }

    var CHAT_TIMEOUT = 90000;

    function askWorker(token, msgs, ctl) {
      return fetch(WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken: token, messages: msgs, stream: true }),
        signal: ctl.signal
      });
    }

    async function send(q) {
      q = String(q || "").trim();
      if (!q) return;
      bubble("user", q);
      history.push({ role: "user", text: q });
      saveChatMsg("user", q);
      var pending = bubble("typing", "بيكتب…");
      var slow = setTimeout(function () {
        if (pending.className.indexOf("typing") >= 0) pending.textContent = "بيجهز الإجابة…";
      }, 2500);
      var reply = "";
      try {
        var token = await chatToken();
        if (!token) {
          clearTimeout(slow);
          pending.className = "msg bot";
          pending.textContent = "لازم تسجّل دخول الأول عشان تستخدم الشات.";
          return;
        }
        var msgs = history.slice(-8).map(function (m) {
          return { role: m.role, text: String(m.text || "").slice(0, 2500) };
        });

        var res = null, ctl = new AbortController();
        var killer = setTimeout(function () { try { ctl.abort(); } catch (e) {} }, CHAT_TIMEOUT);
        try {
          res = await askWorker(token, msgs, ctl);
        } catch (e1) {
          clearTimeout(killer);
          ctl = new AbortController();
          killer = setTimeout(function () { try { ctl.abort(); } catch (e) {} }, CHAT_TIMEOUT);
          res = await askWorker(token, msgs, ctl);
        }

        var ctype = (res.headers.get("Content-Type") || "");
        if (ctype.indexOf("text/plain") >= 0 && res.body && res.body.getReader) {
          pending.className = "msg bot";
          pending.innerHTML = "";
          var reader = res.body.getReader();
          var dec = new TextDecoder();
          while (true) {
            var chunk = await reader.read();
            if (chunk.done) break;
            reply += dec.decode(chunk.value, { stream: true });
            pending.innerHTML = fmt(reply);
            log.scrollTop = log.scrollHeight;
          }
          clearTimeout(killer);
          if (!reply.trim()) {
            pending.className = "msg bot";
            pending.textContent = "مش قادر أرد دلوقتي — جرّب تاني بعد شوية.";
            return;
          }
        } else {
          var data = await res.json().catch(function () { return {}; });
          clearTimeout(killer);
          if (data && data.reply) {
            reply = data.reply;
            pending.className = "msg bot";
            pending.innerHTML = fmt(reply);
          } else {
            pending.className = "msg bot";
            pending.textContent = (data && data.message) || "مش قادر أرد دلوقتي — جرّب تاني بعد شوية.";
            return;
          }
        }
        clearTimeout(slow);
        history.push({ role: "assistant", text: reply });
        saveChatMsg("assistant", reply);
      } catch (e) {
        clearTimeout(slow);
        pending.className = "msg bot";
        pending.textContent = "النت قطع — جرّب تاني.";
      }
      log.scrollTop = log.scrollHeight;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var q = input.value;
      input.value = "";
      send(q);
    }, true);

    var sug = document.getElementById("chat-suggest");
    if (sug) {
      sug.addEventListener("click", function (e) {
        var b = e.target.closest("button[data-say]");
        if (b) { e.preventDefault(); send(b.getAttribute("data-say")); }
      }, true);
    }

    /* شيل سطر «واجهة تجريبية» القديم */
    var page = document.querySelector('.page[data-page="chat"]');
    if (page) {
      [].forEach.call(page.querySelectorAll(".card, .feature-card, .subject-card"), function (c) {
        if (/مفتوح للكل|هيتشير لشخص واحد/.test(c.textContent || "")) c.remove();
      });
      [].forEach.call(page.querySelectorAll("span, p, .page-note"), function (p) {
        var t = p.textContent || "";
        if (/تجريبي\s*[·•]\s*ردود جاهزة/.test(t)) { p.textContent = "متصل بـ Gemini"; p.className = "chip chip-ok"; }
        else if (/واجهة تجريبية|ردود جاهزة|مفيش اتصال بأي خدمة/.test(t)) {
          p.textContent = "اسأل في أي حاجة في المنهج — الإجابة بتيجي من Gemini، والمحادثة بتتحفظ في حسابك.";
        }
      });
    }

    /* رجّع آخر الرسايل المحفوظة */
    (async function () {
      try {
        var uid = "";
        for (var i = 0; i < 20 && !uid; i++) {
          uid = chatUid();
          if (!uid) await new Promise(function (r) { setTimeout(r, 600); });
        }
        if (!uid) return;
        var snap = await get(ref(db, "users/" + uid + "/profile/chat"));
        var all = snap && snap.val ? snap.val() : null;
        if (!all) return;
        var list = Object.keys(all).map(function (k) { return all[k]; })
          .filter(function (m) { return m && m.text; })
          .sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); })
          .slice(-20);
        if (!list.length) return;
        log.innerHTML = "";
        list.forEach(function (m) {
          bubble(m.role === "assistant" ? "bot" : "user", m.text);
          history.push({ role: m.role === "assistant" ? "assistant" : "user", text: m.text });
        });
      } catch (e) {}
    })();

    bubble("bot", "أهلاً " + ((current && current.name) || "") + "! اسألني في أي حاجة في المنهج — تقييم المريض، الأجهزة، التقنيات، العناية المركزة، التوثيق.");
  }

  function start() { injectCss(); bootUpdate(); bootLibrary(); bootPlan(); bootXmas(); bootChat(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();

window.INST_GLOSS = {
 "tech": {
  "ar": "أجهزة طبية",
  "en": "Technology of Emergency Devices",
  "terms": [
   {
    "en": "Pulse oximeter",
    "ar": "جهاز قياس الأكسجين",
    "def": "A test used to measure the oxygen level of the blood."
   },
   {
    "en": "Oxygen saturation",
    "ar": "تشبع الأكسجين",
    "def": "The fraction of oxygen-saturated hemoglobin relative to total hemoglobin in the blood."
   },
   {
    "en": "SaO2",
    "ar": "تشبع الأكسجين الشرياني",
    "def": "Arterial oxygen saturation measured directly from arterial blood."
   },
   {
    "en": "SpO2",
    "ar": "تشبع الأكسجين المحيطي",
    "def": "Peripheral oxygen saturation estimated via pulse oximetry."
   },
   {
    "en": "SvO2",
    "ar": "تشبع الأكسجين الوريدي",
    "def": "Venous blood oxygen saturation collected from the tissues."
   },
   {
    "en": "HbO2",
    "ar": "هيموجلوبين مؤكسج",
    "def": "Oxygenated hemoglobin concentration."
   },
   {
    "en": "Hb",
    "ar": "هيموجلوبين (غير مؤكسج)",
    "def": "Deoxygenated hemoglobin."
   },
   {
    "en": "Transmission probe",
    "ar": "مجس الإرسال",
    "def": "A probe where light passes through the tissue from emitter to detector."
   },
   {
    "en": "Reflectance probe",
    "ar": "مجس الانعكاس",
    "def": "A probe where light is reflected back to the detector from the tissue."
   },
   {
    "en": "LED",
    "ar": "صمام ثنائي مضيء",
    "def": "Light emitting diodes which shine red and infrared light."
   },
   {
    "en": "Photo-detector",
    "ar": "كاشف ضوئي",
    "def": "A sensor part used to detect transmitted or reflected light intensity."
   },
   {
    "en": "Infrared Light",
    "ar": "",
    "def": "Light wavelength used by sensors to detect oxygenated hemoglobin."
   },
   {
    "en": "Tidal Volume",
    "ar": "",
    "def": "The amount of air delivered with each breath cycle."
   },
   {
    "en": "Defibrillator",
    "ar": "",
    "def": "Device that delivers an electric shock to restore normal heart rhythm."
   },
   {
    "en": "Paddles",
    "ar": "",
    "def": "Electrodes placed on the chest to deliver electrical current."
   },
   {
    "en": "Infusion Pump",
    "ar": "",
    "def": "Device that delivers fluids and medications into a patient's body in controlled amounts."
   },
   {
    "en": "Flow Rate",
    "ar": "",
    "def": "The speed at which fluid or medication is infused per unit of time."
   }
  ]
 },
 "cc": {
  "ar": "تقنيات طوارئ",
  "en": "Critical Care and Emergency Techniques",
  "terms": [
   {
    "en": "Medical emergency",
    "ar": "حالة طوارئ طبية",
    "def": "An acute injury or illness that poses an immediate risk to a person's life or long-term health."
   },
   {
    "en": "Cardiac arrest",
    "ar": "توقف القلب",
    "def": "A sudden, unexpected loss of heart function, breathing, and consciousness."
   },
   {
    "en": "Cardiopulmonary resuscitation (CPR)",
    "ar": "إنعاش قلبي رئوي",
    "def": "An emergency procedure that can help maintain the flow of oxygen to the brain and vital organs."
   },
   {
    "en": "Defibrillator",
    "ar": "جهاز مزيل الرجفان",
    "def": "A device that consists of an electric supply unit and two metal electrodes called paddles to deliver an electric shock."
   },
   {
    "en": "External infusion pump",
    "ar": "مضخة إحقن خارجي",
    "def": "A device used to infuse fluids into a patient's body in a controlled manner."
   },
   {
    "en": "Enteral pump",
    "ar": "مضخة تغذية معوية",
    "def": "A medical device used to deliver liquid nutrition directly into the gastrointestinal tract."
   },
   {
    "en": "Pocket monitor video laryngoscope",
    "ar": "منظار حنجري بفيديو وشاشة",
    "def": "A device that captures pictures and videos in real time to allow intubation."
   },
   {
    "en": "Endotracheal tube",
    "ar": "أنبوب رغامي",
    "def": "A flexible plastic tube that is placed through the mouth into the trachea to help a patient breathe."
   },
   {
    "en": "Ambu bag",
    "ar": "كيس إنعاش يدوي",
    "def": "A hand-held device commonly used to provide positive pressure ventilation to a patient who is not breathing or not breathing adequately."
   },
   {
    "en": "Acute coronary syndrome",
    "ar": "متلازمة الشريان التاجي الحادة",
    "def": "A term used to describe a range of conditions associated with sudden, reduced blood flow to the heart."
   },
   {
    "en": "Pulmonary embolism",
    "ar": "انسداد رئوي",
    "def": "A blockage in one of the pulmonary arteries in the lungs, usually caused by blood clots."
   },
   {
    "en": "Cerebral stroke",
    "ar": "سكتة دماغية",
    "def": "A medical condition in which poor blood flow to the brain results in cell death."
   },
   {
    "en": "Respiratory failure",
    "ar": "فشل تنفسي",
    "def": "A condition in which the respiratory system fails in one or both of its gas exchange functions."
   },
   {
    "en": "Shock",
    "ar": "صدمة",
    "def": "A life-threatening medical condition of low blood perfusion to tissues resulting in cellular injury."
   }
  ]
 },
 "ic": {
  "ar": "عناية مركزة",
  "en": "Principles of Intensive Care",
  "terms": [
   {
    "en": "Satellite ICU pharmacy",
    "ar": "صيدلية فرعية",
    "def": "A fully equipped satellite ICU pharmacy is necessary if pharmacy services are remote."
   },
   {
    "en": "Infection prevention",
    "ar": "منع العدوى",
    "def": "Infection prevention requires careful hand hygiene and adequate isolation facilities."
   },
   {
    "en": "Informed consent",
    "ar": "موافقة مستنيرة",
    "def": "All invasive procedures require informed consent."
   },
   {
    "en": "Patient care technician",
    "ar": "فني رعاية المرضى",
    "def": "The role of the patient care technician includes assisting with activities of daily living and taking vital signs."
   },
   {
    "en": "Occupational therapist",
    "ar": "أخصائي علاج وظيفي",
    "def": "The role of the occupational therapist includes improving upper extremity function and activities of daily living."
   },
   {
    "en": "Speech pathologist",
    "ar": "أخصائي تخاطب",
    "def": "The role of the speech pathologist includes evaluating and treating swallowing and communication disorders."
   },
   {
    "en": "Dietitian",
    "ar": "أخصائي تغذية",
    "def": "The role of the dietitian includes assessing nutritional status and planning nutritional support."
   },
   {
    "en": "Simulation laboratory",
    "ar": "معمل محاكاة",
    "def": "New technologies should be tested in a simulation laboratory before purchase."
   },
   {
    "en": "Intensive Care Unit",
    "ar": "عناية مركزة",
    "def": "Specialized hospital ward for critically ill patients requiring continuous monitoring."
   },
   {
    "en": "Infection Control",
    "ar": "منع العدوى",
    "def": "Practices and procedures to prevent the spread of infections in healthcare settings."
   },
   {
    "en": "End-of-life Care",
    "ar": "رعاية الاحتضار",
    "def": "Support and medical care given during the time surrounding death."
   },
   {
    "en": "Mechanical Ventilation",
    "ar": "تهوية ميكانيكية",
    "def": "Use of a machine to support or replace spontaneous breathing."
   },
   {
    "en": "Hemodynamic Monitoring",
    "ar": "مراقبة الدورة الدموية",
    "def": "Observation of cardiovascular function and blood flow parameters."
   }
  ]
 },
 "doc": {
  "ar": "توثيق",
  "en": "Documentation and Emergency Report Writing",
  "terms": [
   {
    "en": "Documentation",
    "ar": "التوثيق الطبي",
    "def": "A written, legal record of all pertinent interactions with the patient."
   },
   {
    "en": "Record",
    "ar": "سجل المريض",
    "def": "Accumulating a patient's health information."
   },
   {
    "en": "Report",
    "ar": "التقرير الطبي",
    "def": "Oral or written exchange of information between caregivers."
   },
   {
    "en": "Chart",
    "ar": "ملف المريض",
    "def": "Documentation that describes the patient's presenting complaint."
   },
   {
    "en": "Electronic medical record (EMR)",
    "ar": "السجل الإلكتروني",
    "def": "A patient medical report from various sources related to the patient."
   },
   {
    "en": "ED",
    "ar": "قسم الطوارئ",
    "def": "Emergency department."
   },
   {
    "en": "PCR",
    "ar": "تقرير حالة الإسعاف",
    "def": "Pre-hospital care report."
   },
   {
    "en": "ECG",
    "ar": "رسم القلب",
    "def": "Electrocardiogram."
   },
   {
    "en": "CPR",
    "ar": "الإنعاش القلبي",
    "def": "Cardiopulmonary resuscitation."
   },
   {
    "en": "SOAP method",
    "ar": "طريقة صواب",
    "def": "A charting method including Subjective, Objective, Assessment, and Plan."
   },
   {
    "en": "Prefixes",
    "ar": "بادئة الكلمة",
    "def": "Word parts that appear at the beginning of a word."
   },
   {
    "en": "Suffixes",
    "ar": "لاحقة الكلمة",
    "def": "Word parts placed at the end of words to change the original meaning."
   },
   {
    "en": "Root words",
    "ar": "جذر الكلمة",
    "def": "The main part or stem of a word that conveys the essential meaning."
   },
   {
    "en": "SOP",
    "ar": "الإجراءات المعيارية",
    "def": "Standard operating procedure."
   },
   {
    "en": "Debriefing",
    "ar": "جلسة استخلاص",
    "def": "Reviewing an incident or call after completion."
   }
  ]
 }
};


/* ---------- قاموس المصطلحات: كل المواد ---------- */
(function () {
  function bootGloss() {
    var root = document.getElementById("glossary-root");
    if (!root) return;
    if (!window.INST_GLOSS) return;
    var input = document.getElementById("gloss-q");
    var countEl = document.getElementById("gloss-count");
    var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    var ar = function (n) { return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); };

    var subs = [];
    if (window.TERMS && window.TERMS.length) {
      subs.push({ id: "pa", label: "تقييم المرضى", terms: window.TERMS.map(function (t) { return { en: t.en, ar: t.ar, def: t.def, gloss: t.gloss || "" }; }) });
    }
    Object.keys(window.INST_GLOSS).forEach(function (k) {
      var s = window.INST_GLOSS[k];
      subs.push({ id: k, label: s.ar, terms: (s.terms || []).map(function (t) { return { en: t.en, ar: t.ar, def: t.def, gloss: "" }; }) });
    });
    if (!subs.length) return;

    var total = subs.reduce(function (a, s) { return a + s.terms.length; }, 0);
    var head = document.querySelector('.page[data-page="glossary"] .page-head p');
    if (head) head.textContent = ar(total) + " مصطلح إنجليزي–عربي في " + ar(subs.length) + " مواد. اكتب أي جزء من الكلمة بالإنجليزي أو بالعربي.";

    var cur = subs[0].id;

    var tabs = document.createElement("div");
    tabs.className = "subject-tabs";
    tabs.style.cssText = "display:flex;gap:.45rem;flex-wrap:wrap;margin-bottom:.9rem";
    tabs.innerHTML = subs.map(function (s) {
      return '<button type="button" class="btn btn-outline btn-sm" data-gsub="' + s.id + '"' + (s.id === cur ? ' style="background:var(--accent);color:#fff;border-color:var(--accent)"' : "") + ">" + esc(s.label) + " <span style=\"opacity:.7\">" + ar(s.terms.length) + "</span></button>";
    }).join("");
    root.parentNode.insertBefore(tabs, root);

    function active() {
      for (var i = 0; i < subs.length; i++) if (subs[i].id === cur) return subs[i];
      return subs[0];
    }

    function render() {
      var s = active();
      var q = (input ? input.value : "").trim().toLowerCase();
      var list = s.terms.filter(function (t) {
        if (!q) return true;
        return (t.en + " " + t.ar + " " + t.def + " " + t.gloss).toLowerCase().indexOf(q) !== -1;
      });
      if (countEl) countEl.textContent = ar(list.length) + " نتيجة";
      if (!list.length) {
        root.innerHTML = '<div class="card"><p style="color:#5C7276">مفيش مصطلح بالكلمة دي في المادة دي. جرّب كلمة تانية أو مادة تانية.</p></div>';
        return;
      }
      root.innerHTML = list.map(function (t) {
        return '<article class="term-row">' +
          '<div class="term-head"><b>' + esc(t.en) + '</b><span class="term-ar">' + esc(t.ar) + "</span></div>" +
          '<p class="term-def">' + esc(t.def) + "</p>" +
          (t.gloss ? '<p class="term-gloss">' + esc(t.gloss) + "</p>" : "") +
        "</article>";
      }).join("");
    }

    tabs.addEventListener("click", function (e) {
      var b = e.target.closest("[data-gsub]");
      if (!b) return;
      cur = b.getAttribute("data-gsub");
      Array.prototype.forEach.call(tabs.children, function (c) {
        var on = c === b;
        c.style.background = on ? "var(--accent)" : "";
        c.style.color = on ? "#fff" : "";
        c.style.borderColor = on ? "var(--accent)" : "";
      });
      render();
    });

    if (input) input.addEventListener("input", render);
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootGloss);
  else bootGloss();
})();

/* patch: تاب إنجليزي في الفلاش كار + شكل الكارت المنسّق */
(function () {
  "use strict";
  function boot() {
    var root = document.getElementById("cards-root");
    if (!root) return;
    var files = ["cards-data.js", "cards-data2.js", "cards-data3.js", "cards-data4.js"];
    var i = 0;
    function next() {
      if (i >= files.length) { render(root); return; }
      var s = document.createElement("script");
      s.src = files[i] + "?v=" + Date.now();
      s.onload = function () { i++; next(); };
      s.onerror = function () { i++; next(); };
      document.head.appendChild(s);
    }
    next();
  }
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }

  var CTRL = null;
  var ST = (window.__fcState = window.__fcState || { cur: null, i: 0, flipped: false });
  function render(root) {
    if (!root.__fcMine) {
      var fresh = root.cloneNode(false);
      fresh.__fcMine = true;
      root.parentNode.replaceChild(fresh, root);
      root = fresh;
    }
    var data = Object.assign({}, window.INST_CARDS || {}, window.INST_CARDS2 || {}, window.INST_CARDS3 || {}, window.INST_CARDS4 || {});
    var order = ["pa", "tech", "cc", "ic", "doc", "en"];
    var ids = order.filter(function (id) { return data[id]; });
    Object.keys(data).forEach(function (id) { if (ids.indexOf(id) === -1) ids.push(id); });
    if (!ids.length) return;

    // شيل كارت «المصطلحات من فين؟» القديم
    Array.prototype.forEach.call(document.querySelectorAll(".card"), function (c) {
      if (/المصطلحات من فين/.test(c.textContent || "")) c.remove();
    });


    // تحديث وصف الصفحة
    var total = 0;
    ids.forEach(function (id) { total += ((data[id] && data[id].cards) || []).length; });
    var head = document.querySelector('.page[data-page="cards"] .page-head p');
    if (head) head.textContent = ar(total) + " بطاقة في " + ar(ids.length) + " مواد. اقرأ السؤال، فكّر، وبعدين اقلب البطاقة تتأكد.";

    if (!ST.cur || ids.indexOf(ST.cur) === -1) { ST.cur = ids[0]; ST.i = 0; ST.flipped = false; }

    root.innerHTML =
      '<div><div class="qbank-subjects" id="fc-tabs" style="margin-bottom:1rem"></div>' +
      '<div class="flash" id="fc-flash">' +
        '<div class="flash-top"><span class="chip" id="fc-count"></span>' +
        '<button class="btn btn-outline btn-sm" type="button" data-flip>اقلب البطاقة</button></div>' +
        '<div class="flash-card" data-flip role="button" tabindex="0" aria-label="اقلب البطاقة">' +
          '<div class="flash-inner">' +
            '<div class="face face-front"><span class="flash-term" id="fc-q"></span>' +
            '<span class="flash-hint">دوس على البطاقة تشوف الإجابة</span></div>' +
            '<div class="face face-back"><span class="flash-def" id="fc-a"></span></div>' +
          '</div>' +
        '</div>' +
        '<div class="flash-actions"><button class="btn btn-outline" type="button" data-prev>السابق</button>' +
        '<button class="btn btn-primary" type="button" data-next>التالي</button></div>' +
      '</div></div>';

    var tabs = root.querySelector("#fc-tabs");
    tabs.innerHTML = ids.map(function (id) {
      return '<button type="button" class="chip' + (id === ST.cur ? " active" : "") + '" data-id="' + id + '">' + esc(data[id].ar) + "</button>";
    }).join("");

    function paint() {
      var list = (data[ST.cur] && data[ST.cur].cards) || [];
      var c = list[ST.i] || { q: "", a: "" };
      root.querySelector("#fc-q").textContent = c.q;
      root.querySelector("#fc-a").textContent = c.a;
      root.querySelector("#fc-flash").classList.toggle("flipped", ST.flipped);
      root.querySelector("#fc-count").textContent = "بطاقة " + ar(ST.i + 1) + " من " + ar(list.length) + " · " + data[ST.cur].ar;
      fitCard();
    }

    // ارتفاع البطاقة على قد المحتوى: مفيش قص ولا سكرول جوه الكارت
    function fitCard() {
      var card = root.querySelector(".flash-card");
      if (!card) return;
      card.style.height = "";
      var f = root.querySelector(".face-front");
      var b = root.querySelector(".face-back");
      var h = 280;
      if (f && f.scrollHeight > h) h = f.scrollHeight;
      if (b && b.scrollHeight > h) h = b.scrollHeight;
      card.style.height = h + "px";
    }

    tabs.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-id]");
      if (!b) return;
      ST.cur = b.getAttribute("data-id"); ST.i = 0; ST.flipped = false;
      [].forEach.call(tabs.children, function (c) { c.classList.toggle("active", c === b); });
      paint();
    });
    CTRL = {
      root: root,
      flip: function () { ST.flipped = !ST.flipped; paint(); },
      prev: function () { ST.i = Math.max(0, ST.i - 1); ST.flipped = false; paint(); },
      next: function () {
        var list = (data[ST.cur] && data[ST.cur].cards) || [];
        ST.i = (ST.i + 1) % list.length; ST.flipped = false; paint();
      }
    };
    root.addEventListener("keydown", function (e) {
      if ((e.key === " " || e.key === "Enter") && e.target.closest("[data-flip]")) { e.preventDefault(); ST.flipped = !ST.flipped; paint(); }
    });
    paint();
    // لو حصل رسم تاني من السكريبت الأصلي، نرجّع نسختنا (اللي فيها كل المواد)
    var rerender = null;
    new MutationObserver(function () {
      if (root.querySelector("#fc-tabs")) return;
      if (rerender) return;
      rerender = setTimeout(function () { rerender = null; render(root); }, 120);
    }).observe(root, { childList: true });

  }
  function installDelegate() {
    if (window.__fcDelegate) return;
    window.__fcDelegate = true;
    document.addEventListener("click", function (e) {
      if (!CTRL || !CTRL.root || !CTRL.root.isConnected) return;
      var t = e.target.closest ? e.target.closest("[data-flip],[data-next],[data-prev]") : null;
      if (!t || !CTRL.root.contains(t)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (t.hasAttribute("data-flip")) CTRL.flip();
      else if (t.hasAttribute("data-prev")) CTRL.prev();
      else CTRL.next();
    }, true);
  }
  function bootAll() { installDelegate(); boot(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootAll);
  else bootAll();
})();


/* patch: جرس الكريسماس يشغّل صوت زياد (bell-audio.js) */
(function () {
  "use strict";
  var audio = null, loading = false, ready = false, failed = false;

  function load(cb) {
    if (ready) { cb(true); return; }
    if (failed) { cb(false); return; }
    if (loading) { setTimeout(function () { load(cb); }, 150); return; }
    loading = true;
    var s = document.createElement("script");
    s.src = "bell-audio.js?v=1";
    s.onload = function () { loading = false; ready = !!window.BELL_AUDIO; cb(ready); };
    s.onerror = function () { loading = false; failed = true; cb(false); };
    document.head.appendChild(s);
  }

  function oldTone() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var ac = new AC();
      var notes = [659.25, 783.99, 987.77, 1318.51];
      notes.forEach(function (f, i) {
        var o = ac.createOscillator(), g = ac.createGain();
        o.type = "triangle"; o.frequency.value = f;
        g.gain.value = 0.0001;
        o.connect(g); g.connect(ac.destination);
        var t = ac.currentTime + i * 0.22;
        g.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
        o.start(t); o.stop(t + 0.4);
      });
      setTimeout(function () { ac.close(); }, 2000);
    } catch (e) {}
  }

  function stop() {
    if (audio) { try { audio.pause(); audio.currentTime = 0; } catch (e) {} }
  }

  function play() {
    if (audio && !audio.paused) { stop(); return; }
    if (ready && window.BELL_AUDIO) {
      if (!audio) { audio = new Audio(window.BELL_AUDIO); audio.preload = "auto"; }
      try { audio.currentTime = 0; } catch (e) {}
      var p = audio.play();
      if (p && p.catch) p.catch(function () { oldTone(); });
      return;
    }
    load(function (ok) {
      if (ok && window.BELL_AUDIO) {
        audio = audio || new Audio(window.BELL_AUDIO);
        try { audio.currentTime = 0; } catch (e) {}
        var q = audio.play();
        if (q && q.catch) q.catch(function () { oldTone(); });
      } else {
        oldTone();
      }
    });
  }

  function bind() {
    var b = document.getElementById("xmas-bell");
    if (!b || b.dataset.bellBound === "1") return;
    var fresh = b.cloneNode(true);
    fresh.dataset.bellBound = "1";
    b.parentNode.replaceChild(fresh, b);
    fresh.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); play(); });
  }

  function boot() {
    bind();
    new MutationObserver(function () { bind(); }).observe(document.body, { childList: true, subtree: true });
    new MutationObserver(function () {
      if (!document.documentElement.classList.contains("xmas")) stop();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    if (localStorage.getItem("inst_xmas_off") !== "1") load(function () {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

/* patch: تحديث أسئلة وأجوبة الموقع بالأرقام الحقيقية */
(function () {
  "use strict";
  var QA = [
    ["الموقع ده إيه؟",
     "بوابة قسم الطوارئ والرعاية الحرجة: المواد الستة، بنك أسئلة بوضع «اختبر نفسك»، امتحانات سابقة وملخصات، خطة مذاكرة، فلاش كار، قاموس مصطلحات، وشات بذكاء اصطناعي — ونتايجك محفوظة في حسابك."],
    ["أسئلة البنك من فين؟",
     "من بنوك أسئلة المواد ومفاتيح الإجابات بتاعتها: تقييم المرضى ٨٧٩ سؤال في ١٣ شابتر، أجهزة طبية ٥٢٢ في ٢٦ شابتر، تقنيات طوارئ ٥٠٨ في ١٠ شابتر، عناية مركزة ٣٧٧ في ٢٤ شابتر، توثيق ١١٢ في ٩ شابتر — يعني ٢٣٩٨ سؤال في ٥ مواد، وكل سؤال وراه إجابته. مادة إنجليزي ملهاش بنك أسئلة، عندها ملخص وفلاش كار بس."],
    ["الفلاش كار إيه؟",
     "٣٤٤ بطاقة في ٦ مواد: تقييم ٣٩، أجهزة ٤٦، تقنيات ٢٠، عناية ٤٠، توثيق ١٧، وإنجليزي ١٨٢ (مفردات القطع الثمانية + قواعد ch.1–8 + تدريباتها). تقرا الوش، تفكر، وتقلب البطاقة تشوف الإجابة."],
    ["القاموس فيه إيه؟",
     "٧٧ مصطلح إنجليزي–عربي بتعريفه في ٥ مواد: تقييم ١٨، أجهزة ١٧، تقنيات ١٤، عناية ١٣، توثيق ١٥. كل مصطلح متأكد إنه موجود في بنك مادته، وفيه خانة بحث بالعربي أو الإنجليزي."],
    ["مكتبة الملفات فيها إيه؟",
     "١٨ امتحان من سنين سابقة في ٥ مواد، و١٥ ملخص في ٦ مواد. بتفتح من صفحة «مكتبة الملفات» جوه الموقع. لو ملف مش راضي يفتح معاك، قول للمدير يظبط صلاحية المشاركة."],
    ["خطة المذاكرة بتاعة إيه؟",
     "أسبوعين، ١٢ يوم مذاكرة (٢٦–٣١ ديسمبر و٢–٧ يناير): ٣ أيام مذاكرة + ٣ أيام حل كل أسبوع، والجمعة راحة. المبادئ والأساسيات في الآخر عشان تثبت."],
    ["الشات بيرد بالذكاء الاصطناعي؟",
     "أيوه، متوصل بـGemini وبردود حقيقية مش جاهزة. لازم تكون مسجل دخول عشان تشغله، ومحادثتك بتتحفظ في حسابك، وفيه حد ٤٠ رسالة في الساعة."],
    ["وضع الكريسماس إيه؟",
     "زينة وتلج وجرس بصوت، وألوان الصفحة بتتغير. بيتقفل من زرار واحد وبيرجع الموقع زي ما كان بالظبط."],
    ["إزاي أدخل الموقع؟",
     "باسمك والباسورد اللي المدير عمله لك — من غير إيميل ومفيش تأكيد. لو نسيت الباسورد، كلم المدير."],
    ["نتايجي بتتحفظ فين؟",
     "في حسابك على السيرفر. تدخل من أي موبايل أو لاب توب وتلاقي كل نتايجك، ولو مسحت بيانات المتصفح النتايج بتفضل موجودة."],
    ["مين اللي بيشوف الموقع؟",
     "الموقع للحسابات اللي المدير بيعملها بس، والتصميم مظبوط على مواد السنة الثانية."],
    ["الموقع محتاج نت؟",
     "أيوه، الموقع بيفتح من لينك في المتصفح. الدخول والنتايج والشات على السيرفر."],
    ["أقدر أضيف مادة أو أسئلة؟",
     "أيوه — ابعت الملف أو الأسئلة وأنا أضيفها للمادة، وأعملها بنك أسئلة لو تحب."]
  ];
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }
  function boot() {
    var box = document.querySelector('.page[data-page="faq"] .faq');
    if (!box) return;
    box.innerHTML = QA.map(function (p) {
      return '<details class="faq-item"><summary>' + esc(p[0]) + '</summary>' +
        '<div class="faq-body"><p>' + esc(p[1]) + '</p></div></details>';
    }).join("");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

/* patch: تحديث المواد والنصوص القديمة + حاسبات الأدوات */
(function () {
  "use strict";
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; }

  var SUBJ = [
    { re: /تقييم المريض/, q: 879, ch: 13, cards: 39, sums: 3, exams: 3 },
    { re: /تقنيات الطوارئ/, q: 508, ch: 10, cards: 20, sums: 2, exams: 9 },
    { re: /الرعاية المركزة/, q: 377, ch: 24, cards: 40, sums: 2, exams: 3 },
    { re: /أجهزة الطوارئ/, q: 522, ch: 26, cards: 46, sums: 6, exams: 2 },
    { re: /توثيق/, q: 112, ch: 9, cards: 17, sums: 1, exams: 1 },
    { re: /إنجليزي/, q: 0, ch: 0, cards: 182, sums: 1, exams: 0 }
  ];

  function subjects() {
    var page = document.querySelector('.page[data-page="subjects"]');
    if (!page) return;
    [].forEach.call(page.querySelectorAll(".subject-card"), function (card) {
      var h = card.querySelector("h3");
      if (!h) return;
      var s = null;
      for (var i = 0; i < SUBJ.length; i++) if (SUBJ[i].re.test(h.textContent)) { s = SUBJ[i]; break; }
      if (!s) return;
      var chips = card.querySelector(".chips");
      if (chips) {
        var out = "";
        if (s.q) out += '<span class="chip chip-ok">' + ar(s.q) + " سؤال · " + ar(s.ch) + " شابتر</span>";
        else out += '<span class="chip chip-muted">ملخص + فلاش كار</span>';
        out += '<span class="chip chip-muted">' + ar(s.sums) + " ملخص</span>";
        if (s.exams) out += '<span class="chip chip-muted">' + ar(s.exams) + " امتحان سابق</span>";
        out += '<span class="chip chip-muted">' + ar(s.cards) + " بطاقة</span>";
        chips.innerHTML = out;
      }
      if (!card.querySelector("a.btn")) {
        var a = el('<a class="btn ' + (s.q ? "btn-primary" : "btn-outline") + '" href="' + (s.q ? "#qbank" : "#cards") + '" style="margin-top:.4rem">' + (s.q ? "افتح بنك الأسئلة" : "افتح فلاش كار إنجليزي") + "</a>");
        card.appendChild(a);
      }
    });
    var cta = page.querySelector(".cta");
    if (cta) {
      var h2 = cta.querySelector("h2"), p = cta.querySelector("p");
      if (h2) h2.textContent = "بنك الأسئلة جاهز في ٥ مواد";
      if (p) p.textContent = "٢٣٩٨ سؤال في ٥ مواد، بوضع «اختبر نفسك» — وإنجليزي عندها ملخص وفلاش كار.";
    }
  }

  function cleanOld() {
    // صفحة الملخصات: شيل كروت «قريبًا» القديمة اللي جنب ملفات المكتبة
    var sp = document.querySelector('.page[data-page="summaries"]');
    if (sp) {
      [].forEach.call(sp.querySelectorAll(".grid"), function (g) {
        if (g.id === "library-sums") return;
        if (/قريبًا/.test(g.textContent || "")) g.remove();
      });
      var p = sp.querySelector(".page-head p");
      if (p) p.textContent = "ملخصات المعهد لكل المواد (١٥ ملف في ٦ مواد) — بتفتح من هنا على طول.";
    }
    var pp = document.querySelector('.page[data-page="past"]');
    if (pp) {
      var p2 = pp.querySelector(".page-head p");
      if (p2) p2.textContent = "١٨ امتحان من سنين سابقة في ٥ مواد، مرتبة مادة مادة — بتفتح من هنا على طول.";
    }
    // عن المعهد: شيل وعود «اللي لسه»
    var ap = document.querySelector('.page[data-page="about"]');
    if (ap) {
      [].forEach.call(ap.querySelectorAll("p"), function (p) {
        var t = p.textContent || "";
        if (/اللي لسه/.test(t)) p.textContent = "الموقع فيه دلوقتي: بنوك أسئلة ٥ مواد (٢٣٩٨ سؤال)، امتحانات سابقة وملخصات، خطة مذاكرة، فلاش كار، قاموس مصطلحات، وشات بيفهم المنهج.";
        else if (/بوابة القسم/.test(t)) p.textContent = "الموقع ده بوابة مذاكرة لقسم الطوارئ والرعاية الحرجة: بيجمع المواد وبنك الأسئلة والأدوات في مكان واحد، ونتايجك بتتحفظ في حسابك وتفتحها من أي جهاز.";
      });
    }
    // الشات
    var cp = document.querySelector('.page[data-page="chat"]');
    if (cp) {
      var hp = cp.querySelector(".page-head p");
      if (hp) hp.textContent = "اسأل عن المنهج والامتحانات، والرد بييجي من Gemini. لازم تكون مسجل دخول، ومحادثتك بتتحفظ في حسابك.";
      [].forEach.call(cp.querySelectorAll("p"), function (p) {
        var t = p.textContent || "";
        if (/واجهة تجريبية|ردود جاهزة|مفيش اتصال بأي خدمة/.test(t)) {
          p.textContent = "الشات متوصل بـGemini فعلاً وبيحفظ المحادثة في حسابك، وفيه حد ٤٠ رسالة في الساعة.";
        }
      });
    }
    // كارت الشات في الرئيسية
    [].forEach.call(document.querySelectorAll(".feature-card"), function (c) {
      if (c.getAttribute("href") !== "#chat") return;
      var p = c.querySelector("p");
      if (p) p.textContent = "تسأل عن المنهج وتاخد رد حقيقي من Gemini — بشرط تسجيل الدخول.";
    });
    // الفوتر + العنوان
    var fn = document.querySelector(".footer-note");
    if (fn) fn.textContent = "بوابة مذاكرة لطلاب قسم الطوارئ والرعاية الحرجة — السنة الثانية، الترم الأول.";
    document.title = "المعهد الفني الصحي — قسم الطوارئ والرعاية الحرجة";
  }

  function calculators() {
    var page = document.querySelector('.page[data-page="tools"]');
    if (!page || document.getElementById("calc-wrap")) return;
    var wrap = el('<div class="section wrap" id="calc-wrap"><h2 style="font-size:1.15rem;margin-bottom:.6rem">حاسبات سريعة</h2><div class="grid grid-3" id="calc-grid"></div></div>');
    var grid = wrap.querySelector("#calc-grid");

    var box = function (title, inner, fn) {
      var c = el('<article class="card"><h3 style="font-size:1rem;margin-bottom:.6rem">' + title + "</h3>" + inner + '<div class="calc-out" style="margin-top:.6rem;font-weight:800;color:#0F766E"></div></article>');
      grid.appendChild(c);
      fn(c);
      return c;
    };

    var sel = function (id, opts) {
      return '<select id="' + id + '" style="width:100%;padding:.45rem;border:1px solid #CFE0E0;border-radius:10px;margin-bottom:.4rem;font:inherit">' +
        opts.map(function (o) { return '<option value="' + o[0] + '">' + o[1] + "</option>"; }).join("") + "</select>";
    };

    // GCS
    box("GCS — مقياس جلاسكو للوعي",
      sel("gcs-e", [[4, "فتح العين تلقائي (4)"], [3, "على الصوت (3)"], [2, "على الألم/الضغط (2)"], [1, "مفيش (1)"]]) +
      sel("gcs-v", [[5, "متجاوب ومدرك (5)"], [4, "مشوش (4)"], [3, "كلام غير مناسب (3)"], [2, "أصوات غير مفهومة (2)"], [1, "مفيش (1)"]]) +
      sel("gcs-m", [[6, "بينفذ الأوامر (6)"], [5, "بيتحرك ناحية الألم (5)"], [4, "بيسحب طرفه (4)"], [3, "انثناء غير طبيعي (3)"], [2, "بسط (2)"], [1, "مفيش (1)"]]),
      function (c) {
        var out = c.querySelector(".calc-out");
        function go() {
          var t = +c.querySelector("#gcs-e").value + +c.querySelector("#gcs-v").value + +c.querySelector("#gcs-m").value;
          var band = t >= 13 ? "إصابة بسيطة" : (t >= 9 ? "متوسطة" : "شديدة (≤٨)");
          out.textContent = "المجموع: " + t + " من ١٥ — " + band;
        }
        c.addEventListener("change", go); go();
      });

    // Dose
    box("حساب الجرعة",
      '<input id="dose-w" type="number" inputmode="decimal" placeholder="الوزن (كجم)" style="width:100%;padding:.45rem;border:1px solid #CFE0E0;border-radius:10px;margin-bottom:.4rem;font:inherit">' +
      '<input id="dose-d" type="number" inputmode="decimal" placeholder="الجرعة (مجم/كجم)" style="width:100%;padding:.45rem;border:1px solid #CFE0E0;border-radius:10px;margin-bottom:.4rem;font:inherit">' +
      '<input id="dose-c" type="number" inputmode="decimal" placeholder="تركيز الأمبول (مجم/مل) — اختياري" style="width:100%;padding:.45rem;border:1px solid #CFE0E0;border-radius:10px;font:inherit">',
      function (c) {
        var out = c.querySelector(".calc-out");
        function go() {
          var w = parseFloat(c.querySelector("#dose-w").value), d = parseFloat(c.querySelector("#dose-d").value), cc = parseFloat(c.querySelector("#dose-c").value);
          if (!w || !d) { out.textContent = "اكتب الوزن والجرعة."; return; }
          var total = w * d;
          var txt = "الجرعة الكلية: " + (Math.round(total * 100) / 100) + " مجم";
          if (cc) txt += " = " + (Math.round((total / cc) * 100) / 100) + " مل";
          out.textContent = txt;
        }
        c.addEventListener("input", go); go();
      });

    // Vitals / MAP
    box("العلامات الحيوية — MAP",
      '<input id="vit-s" type="number" inputmode="decimal" placeholder="الضغط الانقباضي (SBP)" style="width:100%;padding:.45rem;border:1px solid #CFE0E0;border-radius:10px;margin-bottom:.4rem;font:inherit">' +
      '<input id="vit-d" type="number" inputmode="decimal" placeholder="الضغط الانبساطي (DBP)" style="width:100%;padding:.45rem;border:1px solid #CFE0E0;border-radius:10px;font:inherit">' +
      '<p style="font-size:.78rem;color:#5C7276;margin-top:.5rem">قيم مرجعية للبالغ: نبض ٦٠–١٠٠ · تنفس ١٢–٢٠ · ضغط ٩٠/٦٠–١٢٠/٨٠ · SpO₂ ٩٥–١٠٠٪ · حرارة ٣٦.٥–٣٧.٥°م · MAP ٧٠–١٠٠</p>',
      function (c) {
        var out = c.querySelector(".calc-out");
        function go() {
          var s = parseFloat(c.querySelector("#vit-s").value), d = parseFloat(c.querySelector("#vit-d").value);
          if (!s || !d) { out.textContent = "اكتب الضغط الانقباضي والانبساطي."; return; }
          var map = (s + 2 * d) / 3;
          var band = map < 65 ? "منخفض (أقل من ٦٥)" : (map <= 100 ? "في المدى الطبيعي" : "مرتفع");
          out.textContent = "MAP = " + (Math.round(map * 10) / 10) + " مم زئبق — " + band;
        }
        c.addEventListener("input", go); go();
      });

    var host = page.querySelectorAll(".section");
    if (host.length) host[host.length - 1].parentNode.insertBefore(wrap, host[host.length - 1]);
    else page.appendChild(wrap);
  }

  function boot() {
    try { subjects(); } catch (e) {}
    try { cleanOld(); } catch (e) {}
    try { calculators(); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

/* patch: شيل آخر النصوص القديمة (قريبًا / واجهة تجريبية) */
(function () {
  "use strict";
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
  var SUBJ = [
    { re: /تقييم المريض/, q: 879, ch: 13, cards: 39, sums: 3, exams: 3 },
    { re: /تقنيات الطوارئ/, q: 508, ch: 10, cards: 20, sums: 2, exams: 9 },
    { re: /الرعاية المركزة/, q: 377, ch: 24, cards: 40, sums: 2, exams: 3 },
    { re: /أجهزة الطوارئ/, q: 522, ch: 26, cards: 46, sums: 6, exams: 2 },
    { re: /توثيق/, q: 112, ch: 9, cards: 17, sums: 1, exams: 1 },
    { re: /إنجليزي/, q: 0, ch: 0, cards: 182, sums: 1, exams: 0 }
  ];
  function boot() {
    // ١) كروت المواد في الرئيسية
    [].forEach.call(document.querySelectorAll(".subject-card"), function (card) {
      var chips = card.querySelector(".chips");
      if (!chips || !/قريبًا/.test(chips.textContent || "")) return;
      var h = card.querySelector("h3");
      if (!h) return;
      var s = null;
      for (var i = 0; i < SUBJ.length; i++) if (SUBJ[i].re.test(h.textContent)) { s = SUBJ[i]; break; }
      if (!s) { chips.remove(); return; }
      chips.innerHTML = (s.q ? '<span class="chip chip-ok">' + ar(s.q) + " سؤال</span>" : '<span class="chip chip-muted">ملخص + فلاش كار</span>') +
        '<span class="chip chip-muted">' + ar(s.sums) + " ملخص</span>" +
        '<span class="chip chip-muted">' + ar(s.cards) + " بطاقة</span>";
    });
    // ٢) امتحانات سابقة: شيل الشبكة القديمة اللي فيها «(قريبًا)»
    [].forEach.call(document.querySelectorAll('.page[data-page="past"] .grid'), function (g) {
      if (g.id === "library-past") return;
      if (/قريبًا/.test(g.textContent || "")) g.remove();
    });
    // ٣) ملاحظة الملخصات
    [].forEach.call(document.querySelectorAll('.page[data-page="summaries"] .page-note'), function (p) {
      if (/واجهة تجريبية|النسخة الكاملة/.test(p.textContent || "")) p.remove();
    });
    // ٤) الشات
    [].forEach.call(document.querySelectorAll('.page[data-page="chat"] p'), function (p) {
      if (/في النسخة النهائية|واجهة تجريبية/.test(p.textContent || "")) {
        p.textContent = "تسأل عن تعريف أو خطوات إجراء، والرد بييجي من Gemini من مواد القسم.";
      }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

/* patch: تنظيف نهائي للنصوص القديمة */
(function () {
  "use strict";
  function clean() {
    try {
      [].forEach.call(document.querySelectorAll(".chip"), function (c) {
        if ((c.textContent || "").trim() === "قريبًا") c.remove();
      });
    } catch (e) {}
    try {
      [].forEach.call(document.querySelectorAll('.page[data-page="past"] .grid, .page[data-page="past"] .card'), function (g) {
        if (g.id === "library-past") return;
        if (/\(قريبًا\)|قريبًا/.test(g.textContent || "")) g.remove();
      });
    } catch (e) {}
    try {
      [].forEach.call(document.querySelectorAll(".page-note"), function (p) {
        if (/واجهة تجريبية|النسخة الكاملة/.test(p.textContent || "")) p.remove();
      });
    } catch (e) {}
    try {
      [].forEach.call(document.querySelectorAll('.page[data-page="chat"] p'), function (p) {
        if (/في النسخة النهائية|واجهة تجريبية/.test(p.textContent || "")) {
          p.textContent = "تسأل عن تعريف أو خطوات إجراء، والرد بييجي من Gemini من مواد القسم.";
        }
      });
    } catch (e) {}
  }
  function boot() { clean(); setTimeout(clean, 1200); setTimeout(clean, 3000); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

/* patch: الشات ينزل لوحده على آخر رسالة */
(function () {
  "use strict";
  var lastForced = 0;
  function log() { return document.getElementById("chat-log"); }
  function atBottom(el) {
    return el.scrollHeight - el.scrollTop - el.clientHeight < 140;
  }
  function toBottom(force) {
    var el = log();
    if (!el) return;
    var near = atBottom(el);
    if (force || near) {
      el.scrollTop = el.scrollHeight;
      if (force) {
        var page = document.querySelector('.page[data-page="chat"]');
        if (page && !page.hidden) {
          var rect = el.getBoundingClientRect();
          if (rect.bottom > window.innerHeight) window.scrollTo(0, document.body.scrollHeight);
        }
      }
    }
  }
  function boot() {
    var el = log();
    if (!el) { setTimeout(boot, 700); return; }
    // أول ما الصفحة تفتح أو المحادثة تتحمل
    toBottom(true);
    setTimeout(function () { toBottom(true); }, 900);
    setTimeout(function () { toBottom(true); }, 2500);
    // رد جديد
    new MutationObserver(function () { toBottom(false); }).observe(el, { childList: true });
    // لو رجع للصفحة
    window.addEventListener("hashchange", function () {
      if (location.hash === "#chat") { setTimeout(function () { toBottom(true); }, 250); setTimeout(function () { toBottom(true); }, 1200); }
    });
    var page = document.querySelector('.page[data-page="chat"]');
    if (page) {
      new MutationObserver(function () {
        if (!page.hidden) { setTimeout(function () { toBottom(true); }, 200); setTimeout(function () { toBottom(true); }, 1000); }
      }).observe(page, { attributes: true, attributeFilter: ["hidden"] });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

/* patch: تنسيق ردود الشات (عريض/نقط) بدل النجوم الخام */
(function () {
  "use strict";
  function esc(s) { return s.replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }
  function md(t) {
    var out = esc(t);
    out = out.replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>");
    out = out.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<i>$2</i>");
    out = out.replace(/^\s*[-*•]\s+/gm, "• ");
    out = out.replace(/\n/g, "<br>");
    return out;
  }
  function fmt(el) {
    if (!el || el.nodeType !== 1 || el.dataset.md === "1") return;
    var cls = (el.className || "").toString();
    if (cls.indexOf("msg") === -1 || cls.indexOf("user") > -1) return;
    var t = el.textContent || "";
    if (!/[*`]/.test(t)) { el.dataset.md = "1"; return; }
    el.dataset.md = "1";
    el.innerHTML = md(t);
  }
  function boot() {
    var log = document.getElementById("chat-log");
    if (!log) { setTimeout(boot, 600); return; }
    [].forEach.call(log.children, fmt);
    new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        [].forEach.call(m.addedNodes, function (n) {
          if (n.nodeType !== 1) return;
          fmt(n);
          [].forEach.call(n.children || [], fmt);
        });
        if (m.type === "characterData" && m.target && m.target.parentElement) fmt(m.target.parentElement);
      });
      [].forEach.call(log.children, fmt);
    }).observe(log, { childList: true, subtree: true, characterData: true });
    setInterval(function () { [].forEach.call(log.children, fmt); }, 1500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
