/* =========================================================
   بنك الأسئلة — تصفح بالشابتر + بحث + «اختبر نفسك»
   البيانات بتيجي من ملفات bank-*.js (كل مادة ملف لوحدها)
   ========================================================= */
(function () {
  "use strict";

  var V = "20261228-1";
  var SUBJECTS = [
    { id: "pa", ar: "تقييم المريض", en: "Patient Assessment", file: "bank-patient-assessment.js", ready: true },
    { id: "tech", ar: "أجهزة طبية", en: "Technology of Emergency Devices", file: "bank-tech-devices.js", ready: true },
    { id: "cc", ar: "تقنيات طوارئ", en: "Critical Care and Emergency Techniques", file: "bank-critical-care.js", ready: true },
    { id: "ic", ar: "عناية مركزة", en: "Principles of Intensive Care", file: "bank-ic.js", ready: true },
    { id: "doc", ar: "توثيق", en: "Documentation and Emergency Report Writing", file: "bank-doc.js", ready: true }
  ];
  var DATA_FILES = SUBJECTS.filter(function (x) { return x.ready; }).map(function (x) { return x.file + "?v=" + V; });
  var filesLoaded = false;
  var root = null;
  var readyAt = 0;

  var state = {
    bank: null,
    sid: "pa",
    chapter: "all",
    q: "",
    shown: 20,
    test: null
  };

  var TYPE_LABEL = {
    C: "اختيار من متعدد",
    T: "صح وغلط",
    X: "سؤال مقالي"
  };
  var KIND_LABEL = {
    COMPLETE: "أكمل",
    CHOOSE: "اختيار من متعدد",
    "TRUE/FALSE": "صح وغلط",
    MATCH: "وصّل",
    DEFINE: "عرّف",
    TERM: "مصطلح",
    LIST: "عدّد",
    ACCOUNT: "اشرح",
    DIFF: "فرّق بين"
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[Number(d)]; });
  }
  function loadScripts(done) {
    if (filesLoaded) return done();
    var left = DATA_FILES.length;
    DATA_FILES.forEach(function (f) {
      var s = document.createElement("script");
      s.src = f;
      s.onload = s.onerror = function () {
        left--;
        if (left === 0) { filesLoaded = true; done(); }
      };
      document.head.appendChild(s);
    });
  }

  function graded(q) {
    return (q.t === "C" || q.t === "T") && q.a >= 0;
  }

  function boot() {
    root = document.getElementById("qbank-root");
    if (!root) return;
    loadScripts(function () {
      var banks = window.INST_BANKS || [];
      if (!banks.length) {
        root.innerHTML = '<div class="card"><p>مفيش بنك أسئلة متحمّل.</p></div>';
        return;
      }
      var want = (new URLSearchParams(location.search).get("b") || "").trim();
      var pick = banks.filter(function (b) { return b.id === want; })[0] || banks[0];
      state.bank = pick;
      state.sid = pick.id;
      render();
    });
  }

  function chapters() {
    return state.bank.chapters || [];
  }

  function filtered() {
    var b = state.bank;
    var q = state.q.trim().toLowerCase();
    return b.questions.filter(function (x) {
      if (state.chapter !== "all" && x.c !== state.chapter) return false;
      if (!q) return true;
      var hay = x.q + " " + (x.o ? x.o.join(" ") : "") + " " + (x.ans || "");
      return hay.toLowerCase().indexOf(q) !== -1;
    });
  }

  function render() {
    if (!state.bank) return;
    if (state.test) return renderTest();

    var b = state.bank;
    var total = b.questions.length;
    var grad = b.questions.filter(graded).length;
    var list = filtered();

    var chips = '<button class="chip' + (state.chapter === "all" ? " chip-ok" : "") + '" data-ch="all">الكل (' + ar(total) + ")</button>";
    chapters().forEach(function (c) {
      chips += '<button class="chip' + (state.chapter === c.n ? " chip-ok" : "") + '" data-ch="' + c.n + '">' +
        "ش " + ar(c.n) + " · " + esc(c.ar) + " (" + ar(c.count) + ")</button>";
    });

    var rows = list.slice(0, state.shown).map(function (q) { return cardHtml(q); }).join("");
    var more = list.length > state.shown
      ? '<div class="quiz-actions"><button class="btn btn-outline" data-more="1">شوف ' + ar(Math.min(20, list.length - state.shown)) + " كمان</button></div>"
      : "";

    var picker = '<div class="qbank-chips qbank-subjects">' + SUBJECTS.map(function (x) {
      if (!x.ready) {
        return '<span class="chip chip-muted" title="لسه">' + esc(x.ar) + " · قريبًا</span>";
      }
      var on = x.id === state.sid;
      return '<a class="chip' + (on ? " chip-ok" : "") + '" href="?b=' + x.id + '#qbank">' + esc(x.ar) + "</a>";
    }).join("") + "</div>";

    root.innerHTML =
      picker +
      '<div class="card qbank-head">' +
        "<div>" +
          '<span class="eyebrow">بنك الأسئلة</span>' +
          "<h2>" + esc(b.name) + ' <span class="en" style="font-size:.8rem;font-weight:600">' + esc(b.nameEn) + "</span></h2>" +
          '<p class="dim">' + esc(b.source) + "</p>" +
        "</div>" +
        '<div class="qbank-stats">' +
          "<div><b>" + ar(total) + "</b><span>سؤال</span></div>" +
          "<div><b>" + ar(chapters().length) + "</b><span>شابتر</span></div>" +
          "<div><b>" + ar(grad) + "</b><span>بيتصحح آليًا</span></div>" +
        "</div>" +
        '<div class="quiz-actions" style="margin-top:.7rem">' +
          '<button class="btn btn-primary" data-test="1">اختبر نفسك</button>' +
          '<span class="dim" style="font-size:.78rem;align-self:center">الأسئلة اللي إجابتها واضحة في الملف بس</span>' +
        "</div>" +
      "</div>" +

      '<div class="qbank-tools">' +
        '<label class="field" style="flex:1;min-width:200px"><span>بحث في البنك</span>' +
          '<input id="qbank-q" type="search" placeholder="اكتب كلمة… مثال: pulse deficit" value="' + esc(state.q) + '"></label>' +
      "</div>" +

      '<div class="qbank-chips">' + chips + "</div>" +

      '<p class="dim" style="margin:.6rem 0">' + ar(list.length) + " سؤال" +
        (state.chapter === "all" ? "" : " في الشابتر " + ar(state.chapter)) + "</p>" +

      '<div class="qbank-list">' + (rows || '<div class="card"><p class="dim">مفيش سؤال بالبحث ده.</p></div>') + "</div>" + more;

    var input = document.getElementById("qbank-q");
    if (input) {
      input.addEventListener("input", function () {
        state.q = input.value;
        state.shown = 20;
        var pos = input.selectionStart;
        render();
        var again = document.getElementById("qbank-q");
        if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (e) {} }
      });
    }
  }

  function cardHtml(q) {
    var kind = q.k ? (KIND_LABEL[q.k] || q.k) : (q.t === "T" ? "صح وغلط" : "اختيار من متعدد");
    var body = '<p class="qb-q">' + esc(q.q) + "</p>";

    if (q.t === "C" && q.o) {
      body += '<ol class="qb-opts">' + q.o.map(function (o, i) {
        return '<li><span class="qb-key">' + "ABCDE"[i] + "</span><span>" + esc(o) + "</span></li>";
      }).join("") + "</ol>";
    } else if (q.t === "T") {
      body += '<p class="qb-tf">صح / غلط</p>';
    }

    var ans = "";
    if (q.t === "C" && q.a >= 0) {
      ans = '<b>' + "ABCDE"[q.a] + " — " + esc(q.o[q.a]) + "</b>";
    } else if (q.t === "T" && q.a >= 0) {
      ans = "<b>" + (q.a === 0 ? "صح" : "غلط") + "</b>";
    } else if (q.ans) {
      ans = "<b>" + esc(q.ans) + "</b>";
    }

    return '<article class="card qb-card" data-qid="' + q.i + '">' +
      '<div class="qb-top"><span class="chip chip-muted">' + esc(kind) + "</span>" +
        '<span class="qb-ch">ش ' + ar(q.c) + " · س " + ar(q.i) + "</span></div>" +
      body +
      '<div class="qb-answer" hidden>' +
        '<div class="qb-ans-line"><span class="tag">الإجابة</span> ' + ans + "</div>" +
        (q.ev ? '<div class="qb-ev"><b>من الكتاب' + (q.p ? " — ص " + ar(q.p) : "") + ":</b> " + esc(q.ev) + "</div>" : "") +
      "</div>" +
      '<button class="btn btn-outline btn-sm" data-reveal="1">اعرض الإجابة</button>' +
    "</article>";
  }

  function renderTest() {
    var t = state.test;
    if (t.done) return renderTestResult();
    var q = t.pool[t.i];
    var pct = Math.round((t.i / t.pool.length) * 100);

    var options = (q.t === "C" ? q.o : ["صح", "غلط"]).map(function (o, i) {
      var on = t.picks[t.i] === i;
      return '<button class="option" type="button" data-pick="' + i + '" aria-pressed="' + (on ? "true" : "false") + '">' +
        '<span class="key">' + (q.t === "C" ? "ABCDE"[i] : (i === 0 ? "✓" : "✗")) + "</span>" +
        '<span class="txt">' + esc(o) + "</span></button>";
    }).join("");

    root.innerHTML =
      '<div class="quiz-card">' +
        '<div class="quiz-top">' +
          '<span class="count">سؤال ' + ar(t.i + 1) + " من " + ar(t.pool.length) + "</span>" +
          "<span>" + esc(state.bank.name) + "</span>" +
        "</div>" +
        '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + t.pool.length +
          '" aria-valuenow="' + t.i + '"><i style="width:' + pct + '%"></i></div>' +
        '<p class="q-text">' + esc(q.q) + "</p>" +
        '<div class="options" role="radiogroup">' + options + "</div>" +
        '<div class="quiz-actions">' +
          '<button class="btn btn-outline" type="button" data-act="prev"' + (t.i === 0 ? " disabled" : "") + ">السابق</button>" +
          '<button class="btn btn-primary" type="button" data-act="next"' + (t.picks[t.i] === undefined ? " disabled" : "") + ">" +
            (t.i === t.pool.length - 1 ? "خلّص واعرض النتيجة" : "التالي") + "</button>" +
          '<button class="btn btn-outline" type="button" data-act="quit">خروج</button>' +
        "</div>" +
      "</div>";
    if (t.qh) {
      var qe = root.querySelector(".q-text");
      if (qe) qe.style.height = t.qh + "px";
    } else {
      fixQuestionHeight();
    }
    readyAt = Date.now() + 250;
  }

  function renderTestResult() {
    var t = state.test;
    var score = 0;
    var wrong = [];
    t.pool.forEach(function (q, i) {
      if (typeof t.picks[i] !== "undefined" && Number(t.picks[i]) === Number(q.a)) score++;
      else wrong.push({ q: q, pick: t.picks[i], i: i });
    });
    var total = t.pool.length;
    var pct = Math.round((score / total) * 100);

    var review = wrong.length
      ? '<div class="review"><h3>الغلطات (' + ar(wrong.length) + ")</h3>" + wrong.map(function (w) {
          var pickTxt = w.pick === undefined ? "مفيش إجابة"
            : (w.q.t === "C" ? "ABCDE"[w.pick] + " — " + w.q.o[w.pick] : (w.pick === 0 ? "صح" : "غلط"));
          var rightTxt = w.q.t === "C" ? "ABCDE"[w.q.a] + " — " + w.q.o[w.q.a] : (w.q.a === 0 ? "صح" : "غلط");
          return '<div class="review-item">' +
            '<span class="q-badge">سؤال ' + ar(w.i + 1) + " · ش " + ar(w.q.c) + "</span>" +
            '<p class="q-text">' + esc(w.q.q) + "</p>" +
            '<div class="review-line"><span class="tag">إجابتك</span><span class="val">' + esc(pickTxt) + "</span></div>" +
            '<div class="review-line ok"><span class="tag">الصح</span><span class="val">' + esc(rightTxt) + "</span></div>" +
            (w.q.ev ? '<div class="reason"><b>من الكتاب' + (w.q.p ? " — ص " + ar(w.q.p) : "") + ":</b> " + esc(w.q.ev) + "</div>" : "") +
          "</div>";
        }).join("") + "</div>"
      : '<div class="review"><div class="review-item" style="background:#F3FBF7;border-color:#CDE9DC"><b style="color:#17795B">كله صح — مفيش حاجة تتراجع.</b></div></div>';

    root.innerHTML =
      '<div class="quiz-card">' +
        '<div class="result-head">' +
          '<div class="score-ring" style="--pct:' + pct + '"><div><b>' + ar(score) + "/" + ar(total) + "</b><small>درجتك</small></div></div>" +
          "<div><h2>نتيجة «اختبر نفسك»</h2>" +
          "<p>جبت " + ar(pct) + "٪ من " + ar(total) + " سؤال في " + esc(state.bank.name) +
          (state.test.saved ? " — النتيجة اتحفظت في حسابك." : " — النتيجة هتتحفظ في حسابك أول ما النت يرجع.") + "</p></div>" +
        "</div>" +
        review +
        '<div class="quiz-actions">' +
          '<button class="btn btn-primary" type="button" data-act="again">اختبر نفسك تاني</button>' +
          '<button class="btn btn-outline" type="button" data-act="quit">رجوع للبنك</button>' +
        "</div>" +
      "</div>";
  }

  function startTest(n) {
    var pool = state.bank.questions.filter(graded);
    var list = state.chapter === "all" ? pool : pool.filter(function (q) { return q.c === state.chapter; });
    if (list.length < n) n = list.length;
    var shuffled = list.slice();
    for (var i = shuffled.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = shuffled[i]; shuffled[i] = shuffled[j]; shuffled[j] = tmp;
    }
    state.test = { pool: shuffled.slice(0, n), i: 0, picks: {}, done: false, saved: false };
    renderTest();
  }

  function markPick(i) {
    var btns = root.querySelectorAll(".option");
    for (var k = 0; k < btns.length; k++) {
      btns[k].setAttribute("aria-pressed", Number(btns[k].getAttribute("data-pick")) === i ? "true" : "false");
    }
    var nx = root.querySelector('[data-act="next"]');
    if (nx) nx.disabled = false;
  }

  // ارتفاع ثابت لسؤال الاختبار: الأزرار متتحركش بين سؤال وسؤال
  function fixQuestionHeight() {
    var t = state.test;
    if (!t || t.qh) return;
    var el = root.querySelector(".q-text");
    if (!el || !el.clientWidth) return;
    var probe = document.createElement("p");
    probe.className = "q-text";
    probe.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden;margin:0;width:" + el.clientWidth + "px;";
    document.body.appendChild(probe);
    var max = 0;
    for (var i = 0; i < t.pool.length; i++) {
      probe.textContent = t.pool[i].q;
      if (probe.offsetHeight > max) max = probe.offsetHeight;
    }
    document.body.removeChild(probe);
    if (!max) return;
    t.qh = max;
    el.style.height = max + "px";
  }

  function askCount() {
    root.innerHTML =
      '<div class="quiz-card quiz-intro">' +
        "<h2>اختبر نفسك</h2>" +
        "<p>هنجيب أسئلة عشوائية من " + (state.chapter === "all" ? "البنك كله" : "الشابتر " + ar(state.chapter)) +
        " — الأسئلة اللي إجابتها واضحة في الملف بس.</p>" +
        '<div class="quiz-facts">' +
          [10, 20, 30, 50].map(function (n) {
            return '<button class="btn btn-outline" data-n="' + n + '">' + ar(n) + " سؤال</button>";
          }).join("") +
        "</div>" +
        '<div class="quiz-actions"><button class="btn btn-outline" data-act="quit">رجوع</button></div>' +
      "</div>";
  }

  function saveResult(score, total) {
    if (window.INST && window.INST.recordAttempt) {
      window.INST
        .recordAttempt({ subject: "بنك الأسئلة — " + state.bank.name, score: score, total: total, ts: Date.now() })
        .then(function (ok) { state.test.saved = !!ok; if (state.test && state.test.done) renderTestResult(); })
        .catch(function () {});
    }
  }

  document.addEventListener("click", function (e) {
    if (!root || !root.contains(e.target)) return;
    var el = e.target.closest("a,[data-ch],[data-more],[data-test],[data-n],[data-reveal],[data-pick],[data-act]");
    if (!el) return;

    if (el.tagName === "A" && el.closest(".qbank-subjects")) {
      return; // اللينك نفسه بيغيّر ?b= ويعيد التحميل
    }
    if (el.hasAttribute("data-ch")) {
      var ch = el.getAttribute("data-ch");
      state.chapter = ch === "all" ? "all" : Number(ch);
      state.shown = 20;
      render();
      return;
    }
    if (el.hasAttribute("data-more")) {
      state.shown += 20;
      render();
      return;
    }
    if (el.hasAttribute("data-test")) { askCount(); return; }
    if (el.hasAttribute("data-n")) { startTest(Number(el.getAttribute("data-n"))); return; }
    if (el.hasAttribute("data-reveal")) {
      var card = el.closest(".qb-card");
      var box = card && card.querySelector(".qb-answer");
      if (box) {
        box.hidden = !box.hidden;
        el.textContent = box.hidden ? "اعرض الإجابة" : "اخفي الإجابة";
      }
      return;
    }
    if (el.hasAttribute("data-pick") && state.test) {
      if (Date.now() < readyAt) return;
      var picked = Number(el.getAttribute("data-pick"));
      state.test.picks[state.test.i] = picked;
      markPick(picked);
      return;
    }
    if (el.hasAttribute("data-act") && state.test) {
      var act = el.getAttribute("data-act");
      var t = state.test;
      if (act === "next") {
        if (t.i === t.pool.length - 1) {
          t.done = true;
          var score = 0;
          t.pool.forEach(function (q, i) { if (typeof t.picks[i] !== "undefined" && Number(t.picks[i]) === Number(q.a)) score++; });
          renderTestResult();
          saveResult(score, t.pool.length);
        } else {
          t.i++;
          renderTest();
        }
      } else if (act === "prev" && t.i > 0) {
        t.i--;
        renderTest();
      } else if (act === "quit") {
        state.test = null;
        render();
      } else if (act === "again") {
        state.test = null;
        askCount();
      }
    }
  });

  window.QBANK = { boot: boot };

  // يتشغّل لما الصفحة تتفتح
  function maybe() {
    if (location.hash === "#qbank") boot();
  }
  window.addEventListener("hashchange", maybe);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", maybe);
  } else {
    maybe();
  }
})();
