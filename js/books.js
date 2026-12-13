// js/books.js
(function () {
  const books = window.BOOKS_DATA || [];
  if (!books.length) return;

  const book = books[0];
  let currentUnitId = book.units[0]?.id || "";
  let currentTab = "vocabulary"; // vocabulary | grammar | skills | practice

  // Tạo khung giao diện tự động nếu chưa có container sẵn trong index.html
  function ensureContainer() {
    let root = document.getElementById("book-study-app");
    if (!root) {
      root = document.createElement("section");
      root.id = "book-study-app";
      root.style.margin = "24px auto";
      root.style.maxWidth = "960px";
      root.style.padding = "16px";
      document.body.insertBefore(root, document.body.firstChild);
    }
    return root;
  }

  function getCurrentUnit() {
    return book.units.find((u) => u.id === currentUnitId) || book.units[0];
  }

  function renderVocabulary(unit) {
    if (!unit.vocabulary || !unit.vocabulary.length) {
      return "<p>Unit này chưa có dữ liệu từ vựng. Bạn có thể thêm vào <code>data/books-data.js</code>.</p>";
    }
    return unit.vocabulary
      .map(
        (item) => `
        <div style="border:1px solid #ddd;border-radius:8px;padding:12px;margin-bottom:10px;">
          <div><strong>${item.term || "(Chưa điền từ)"}</strong> ${item.ipa ? `<span>${item.ipa}</span>` : ""} ${item.pos ? `<em>(${item.pos})</em>` : ""}</div>
          <div><strong>Nghĩa:</strong> ${item.meaningVi || ""}</div>
          ${item.exampleEn ? `<div><strong>Ví dụ:</strong> ${item.exampleEn}</div>` : ""}
          ${item.exampleVi ? `<div><em>Dịch:</em> ${item.exampleVi}</div>` : ""}
          ${item.wubnNote ? `<div><strong>Cách dùng:</strong> ${item.wubnNote}</div>` : ""}
        </div>
      `
      )
      .join("");
  }

  function renderGrammar(unit) {
    if (!unit.grammar || !unit.grammar.length) {
      return "<p>Unit này chưa có dữ liệu ngữ pháp.</p>";
    }
    return unit.grammar
      .map(
        (g) => `
        <div style="border:1px solid #ddd;border-radius:8px;padding:12px;margin-bottom:10px;">
          <div><strong>${g.topic || "(Chưa điền chủ điểm)"}</strong></div>
          ${g.structure ? `<div><strong>Cấu trúc:</strong> <code>${g.structure}</code></div>` : ""}
          ${g.summary ? `<p>${g.summary}</p>` : ""}
          ${
            Array.isArray(g.examples) && g.examples.length
              ? `<ul>${g.examples.map((ex) => `<li>${ex.en || ""} — <em>${ex.vi || ""}</em></li>`).join("")}</ul>`
              : ""
          }
        </div>
      `
      )
      .join("");
  }

  function renderSkills(unit) {
    const s = unit.skills || {};
    return `
      <div style="border:1px solid #ddd;border-radius:8px;padding:12px;">
        <p><strong>Reading:</strong> ${s.reading || "Chưa cập nhật"}</p>
        <p><strong>Listening:</strong> ${s.listening || "Chưa cập nhật"}</p>
        <p><strong>Writing:</strong> ${s.writing || "Chưa cập nhật"}</p>
        <p><strong>Speaking:</strong> ${s.speaking || "Chưa cập nhật"}</p>
      </div>
    `;
  }

  function renderPractice(unit) {
    if (!unit.practice || !unit.practice.length) {
      return "<p>Unit này chưa có câu hỏi luyện tập.</p>";
    }
    return unit.practice
      .map((q, idx) => {
        const opts = Array.isArray(q.options) ? q.options : [];
        return `
          <div style="border:1px solid #ddd;border-radius:8px;padding:12px;margin-bottom:12px;">
            <div><strong>Câu ${idx + 1}:</strong> ${q.question || ""}</div>
            ${
              opts.length
                ? opts
                    .map(
                      (opt) => `
                      <label style="display:block;margin:6px 0;">
                        <input type="radio" name="q-${idx}" value="${opt}"> ${opt}
                      </label>
                    `
                    )
                    .join("")
                : `<input type="text" id="ans-input-${idx}" placeholder="Nhập đáp án..." style="margin-top:6px;padding:6px;">`
            }
            <button type="button" data-check-idx="${idx}" style="margin-top:8px;padding:6px 12px;cursor:pointer;">Kiểm tra</button>
            <div id="feedback-${idx}" style="margin-top:6px;font-weight:500;"></div>
          </div>
        `;
      })
      .join("");
  }

  function render() {
    const root = ensureContainer();
    const unit = getCurrentUnit();

    const unitButtons = book.units
      .map(
        (u) => `
        <button type="button" data-unit-id="${u.id}" style="padding:6px 10px;margin:2px;cursor:pointer;font-weight:${u.id === unit.id ? "700" : "400"};">
          ${u.code === "S" ? "Starter" : `Unit ${u.code}`}
        </button>
      `
      )
      .join("");

    const tabs = [
      { id: "vocabulary", label: "Từ vựng" },
      { id: "grammar", label: "Ngữ pháp" },
      { id: "skills", label: "Kỹ năng" },
      { id: "practice", label: "Luyện tập" }
    ];

    const tabButtons = tabs
      .map(
        (t) => `
        <button type="button" data-tab="${t.id}" style="padding:6px 12px;margin-right:6px;cursor:pointer;font-weight:${t.id === currentTab ? "700" : "400"};">
          ${t.label}
        </button>
      `
      )
      .join("");

    let bodyHtml = "";
    if (currentTab === "vocabulary") bodyHtml = renderVocabulary(unit);
    if (currentTab === "grammar") bodyHtml = renderGrammar(unit);
    if (currentTab === "skills") bodyHtml = renderSkills(unit);
    if (currentTab === "practice") bodyHtml = renderPractice(unit);

    root.innerHTML = `
      <h2>${book.title} — ${unit.code === "S" ? "Starter" : `Unit ${unit.code}`}: ${unit.title}</h2>
      ${unit.overview ? `<p>${unit.overview}</p>` : ""}
      <div style="margin-bottom:12px;">${unitButtons}</div>
      <div style="margin-bottom:14px;border-bottom:1px solid #eee;padding-bottom:8px;">${tabButtons}</div>
      <div>${bodyHtml}</div>
    `;

    root.querySelectorAll("[data-unit-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentUnitId = btn.getAttribute("data-unit-id");
        render();
      });
    });

    root.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentTab = btn.getAttribute("data-tab");
        render();
      });
    });

    root.querySelectorAll("[data-check-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-check-idx"));
        const q = unit.practice[idx];
        const feedback = root.querySelector(`#feedback-${idx}`);
        let userAns = "";

        const checkedRadio = root.querySelector(`input[name="q-${idx}"]:checked`);
        const textInput = root.querySelector(`#ans-input-${idx}`);
        if (checkedRadio) userAns = checkedRadio.value.trim();
        else if (textInput) userAns = textInput.value.trim();

        if (!userAns) {
          feedback.textContent = "Bạn chưa chọn hoặc nhập đáp án.";
          return;
        }

        const isCorrect = userAns.toLowerCase() === String(q.answer || "").trim().toLowerCase();
        feedback.textContent = isCorrect
          ? `Đúng rồi! ${q.explanation || ""}`
          : `Chưa đúng. Đáp án đúng là: ${q.answer || ""}. ${q.explanation || ""}`;
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
