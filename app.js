/* ==========================================================================
   Арматура Иран — armaturairan.ir
   Настройки контактов — в одном месте (CONFIG ниже).
   ========================================================================== */

const CONFIG = {
  /* WhatsApp-номер в международном формате: только цифры, без «+» и пробелов.
     Все кнопки и ссылки сайта берут номер отсюда. */
  WHATSAPP_NUMBER: "989029191889",

  /* Как номер показывается текстом на странице */
  PHONE_DISPLAY: "+98 902 919 1889",

  /* Email для запросов (временно; можно заменить в любой момент) */
  EMAIL: "export@armaturairan.ir",

  /* Запасной канал Telegram (placeholder — укажите реальный аккаунт) */
  TELEGRAM_URL: "https://t.me/+989982299316"
};

window.ARMATURA_CONFIG = CONFIG;

/* --- Данные каталога ---------------------------------------------------- */

const DIAMETERS = [
  { d: 8,  w: 4.74 },
  { d: 10, w: 7.40 },
  { d: 12, w: 10.66 },
  { d: 14, w: 14.52 },
  { d: 16, w: 18.96 },
  { d: 18, w: 24.00 },
  { d: 20, w: 29.64 },
  { d: 22, w: 35.76 },
  { d: 25, w: 46.20 },
  { d: 28, w: 57.96 },
  { d: 32, w: 75.72 }
];

const MILLS = {
  isfahan:  { name: "Зоб Ахан Исфахан", latin: "Zob Ahan Esfahan" },
  khorasan: { name: "Фулад Хорасан",    latin: "Khorasan Steel" },
  semnan:   { name: "Фулад Семнан",     latin: "Semnan Steel" },
  arian:    { name: "Ариан Фулад",      latin: "Arian Steel" },
  kerman:   { name: "Фулад Керман",     latin: "Kerman Steel" }
};

const REBAR_GRADE = "A3 / A500C";
const BAR_LENGTH_M = 12;

/* --- Вспомогательные функции ------------------------------------------- */

const fmtNum = (value, minFrac, maxFrac) =>
  new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: minFrac,
    maximumFractionDigits: maxFrac
  }).format(value);

const cleanSpaces = (str) => String(str).replace(/[\u00A0\u202F]/g, " ");

const waLink = (text) =>
  "https://wa.me/" + CONFIG.WHATSAPP_NUMBER + (text ? "?text=" + encodeURIComponent(text) : "");

const parseQty = (raw) => {
  const normalized = String(raw || "").replace(/\s+/g, "").replace(",", ".").replace(/[^\d.]/g, "");
  const n = parseFloat(normalized);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

/* --- Применение CONFIG ко всем контактам на странице -------------------- */

function applyConfig() {
  document.querySelectorAll("[data-phone-display]").forEach((el) => {
    el.textContent = CONFIG.PHONE_DISPLAY;
  });

  document.querySelectorAll("[data-phone-link]").forEach((a) => {
    a.setAttribute("href", waLink(""));
  });

  document.querySelectorAll('a[href^="tel:"]').forEach((a) => {
    a.setAttribute("href", "tel:+" + CONFIG.WHATSAPP_NUMBER);
  });

  document.querySelectorAll('a[href^="https://wa.me/"]').forEach((a) => {
    a.setAttribute("href", a.getAttribute("href").replace(/wa\.me\/\d+/, "wa.me/" + CONFIG.WHATSAPP_NUMBER));
  });

  document.querySelectorAll("[data-telegram]").forEach((a) => {
    a.setAttribute("href", CONFIG.TELEGRAM_URL);
  });

  document.querySelectorAll('a[href^="mailto:"]').forEach((a) => {
    a.setAttribute("href", "mailto:" + CONFIG.EMAIL);
    a.textContent = CONFIG.EMAIL;
  });
}

/* --- Каталог: фильтр по заводу и кнопки «Узнать цену» ------------------- */

function rowMessage(millId, diameter) {
  const mill = MILLS[millId] || { name: millId, latin: "" };
  const latin = mill.latin ? " (" + mill.latin + ")" : "";
  return (
    "Здравствуйте! Интересует арматура из Ирана: завод " + mill.name + latin +
    ", диаметр Ø" + diameter + " мм, класс " + REBAR_GRADE + ", длина " + BAR_LENGTH_M + " м. " +
    "Подскажите, пожалуйста, актуальную цену и наличие."
  );
}

function initCatalog() {
  const tabs = Array.from(document.querySelectorAll(".tab"));
  const rows = Array.from(document.querySelectorAll("#catalogBody tr"));
  const tableNote = document.getElementById("tableCount");
  const noteBase = tableNote ? tableNote.textContent.trim() : "";

  const updateCount = (n) => {
    if (tableNote) {
      tableNote.textContent = "Показано позиций: " + n + ". " + noteBase;
    }
  };

  if (tabs.length && rows.length) {
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.setAttribute("aria-pressed", String(t === tab)));
        const mill = tab.dataset.mill;
        let visible = 0;
        rows.forEach((tr) => {
          const show = mill === "all" || tr.dataset.mill === mill;
          tr.hidden = !show;
          if (show) visible += 1;
        });
        updateCount(visible);
      });
    });
    updateCount(rows.length);
  }

  document.querySelectorAll(".btn-row").forEach((btn) => {
    const millId = btn.dataset.mill;
    const d = Number(btn.dataset.d);
    btn.setAttribute("href", waLink(rowMessage(millId, d)));
    btn.setAttribute("target", "_blank");
    btn.setAttribute("rel", "noopener");
    btn.addEventListener("click", () => {
      const sel = document.getElementById("calc-diameter");
      if (sel) {
        sel.value = String(d);
        if (typeof updateCalc === "function") updateCalc();
      }
    });
  });
}

/* --- Калькулятор --------------------------------------------------------- */

function initCalculator() {
  const diameterSel = document.getElementById("calc-diameter");
  const qtyInput = document.getElementById("calc-qty");
  const citySel = document.getElementById("calc-city");
  const modeRadios = Array.from(document.querySelectorAll('input[name="calc-mode"]'));
  const qtyLabel = document.getElementById("qtyLabel");
  const qtyUnit = document.getElementById("qtyUnit");
  const calcHelp = document.getElementById("calcHelp");

  const resTons = document.getElementById("resTons");
  const resKg = document.getElementById("resKg");
  const resBars = document.getElementById("resBars");
  const resPos = document.getElementById("resPos");
  const resCity = document.getElementById("resCity");
  const resNote = document.getElementById("resNote");
  const calcWa = document.getElementById("calcWa");

  if (!diameterSel || !qtyInput || !calcWa) return;

  let lastMode = "tons";

  const getMode = () => {
    const checked = modeRadios.find((r) => r.checked);
    return checked ? checked.value : "tons";
  };

  const updateLabels = () => {
    const mode = getMode();
    if (mode === "tons") {
      qtyLabel.textContent = "Количество, тонн";
      qtyUnit.textContent = "т";
      calcHelp.textContent = "Можно указывать дробные значения, например 20,5";
    } else {
      qtyLabel.textContent = "Количество, штук (12 м)";
      qtyUnit.textContent = "шт";
      calcHelp.textContent = "Целое число стержней длиной 12 м";
    }
  };

  function compute(modeOverride) {
    const diameter = DIAMETERS.find((x) => x.d === Number(diameterSel.value)) || DIAMETERS[4];
    const mode = modeOverride || getMode();
    const qty = parseQty(qtyInput.value);

    let tons = 0;
    let bars = 0;
    if (qty > 0) {
      if (mode === "tons") {
        tons = qty;
        bars = Math.round((tons * 1000) / diameter.w);
      } else {
        bars = Math.round(qty);
        tons = (bars * diameter.w) / 1000;
      }
    }
    const weightKg = tons * 1000;
    return { diameter, mode, tons, bars, weightKg };
  }

  function updateCalc() {
    const { diameter, mode, tons, bars, weightKg } = compute();
    const city = citySel ? citySel.value : "";
    const valid = tons > 0 && bars > 0;

    const tonsText =
      tons >= 100 ? fmtNum(tons, 1, 1)
      : tons >= 1 ? fmtNum(tons, 2, 2)
      : tons > 0 ? fmtNum(tons, 4, 4)
      : "0";
    resTons.textContent = tonsText + " т";
    resKg.textContent =
      (weightKg >= 10 ? fmtNum(weightKg, 0, 0) : fmtNum(weightKg, 0, 2)) + " кг";
    resBars.textContent = fmtNum(bars, 0, 0) + " шт";
    resPos.textContent = "Ø " + diameter.d + " мм · " + REBAR_GRADE + " · " + BAR_LENGTH_M + " м";
    resCity.textContent = city || "Не указан";
    resNote.textContent =
      "1 стержень — " + fmtNum(diameter.w, 2, 2) + " кг · в 1 тонне — " +
      fmtNum(1000 / diameter.w, 1, 1) + " шт.";

    if (valid) {
      const lines = [
        "Здравствуйте! Нужна арматура из Ирана — прошу актуальную цену.",
        "",
        "Диаметр: Ø" + diameter.d + " мм, класс " + REBAR_GRADE + ", длина " + BAR_LENGTH_M + " м",
        "Объём: " + cleanSpaces(tonsText) + " т (≈ " + cleanSpaces(fmtNum(bars, 0, 0)) + " шт. по 12 м)"
      ];
      if (city) lines.push("Город доставки: " + city);
      calcWa.setAttribute("href", waLink(lines.join("\n")));
      calcWa.removeAttribute("aria-disabled");
    } else {
      calcWa.setAttribute("href", waLink(""));
      calcWa.setAttribute("aria-disabled", "true");
    }

    lastMode = mode;
  }

  modeRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      const nextMode = getMode();
      if (nextMode !== lastMode) {
        /* Пересчитываем введённое значение из прежней единицы в новую */
        const prev = compute(lastMode);
        if (prev.tons > 0) {
          if (nextMode === "pcs") {
            qtyInput.value = String(prev.bars);
          } else {
            qtyInput.value = fmtNum(prev.tons, 0, 2).replace(/[\s\u00A0\u202F]/g, "");
          }
        }
      }
      updateLabels();
      updateCalc();
    });
  });

  diameterSel.addEventListener("change", updateCalc);
  qtyInput.addEventListener("input", updateCalc);
  if (citySel) citySel.addEventListener("change", updateCalc);

  window.updateCalc = updateCalc;
  updateLabels();
  updateCalc();
}

/* --- Форма запроса ------------------------------------------------------- */

function initForm() {
  const form = document.getElementById("inquiryForm");
  const status = document.getElementById("formStatus");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const val = (key) => String(data.get(key) || "").trim();

    const lines = ["Здравствуйте! Запрос коммерческого предложения на арматуру из Ирана.", ""];
    lines.push("Имя: " + val("name"));
    if (val("company")) lines.push("Компания: " + val("company"));
    lines.push("Телефон / WhatsApp: " + val("phone"));
    if (val("city")) lines.push("Город доставки: " + val("city"));
    lines.push("Диаметр: " + (val("diameter") ? "Ø" + val("diameter") + " мм" : "несколько диаметров"));
    if (val("volume")) lines.push("Объём: " + val("volume") + " т");
    if (val("comment")) lines.push("Комментарий: " + val("comment"));

    const url = waLink(lines.join("\n"));
    const opened = window.open(url, "_blank", "noopener");

    status.textContent = "";
    const span = document.createElement("span");
    span.textContent = opened
      ? "Открываем WhatsApp с готовым сообщением. Если окно не появилось — "
      : "Готовое сообщение сформировано. ";
    status.appendChild(span);

    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "открыть WhatsApp с запросом";
    status.appendChild(link);
  });
}

/* --- Мобильное меню ------------------------------------------------------ */

function initMenu() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");
  if (!header || !toggle) return;

  const closeMenu = () => {
    header.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Открыть меню");
  };

  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  });

  header.querySelectorAll(".nav a").forEach((a) => {
    a.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.classList.contains("is-open")) {
      closeMenu();
      toggle.focus();
    }
  });
}

/* --- Запуск -------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  initCatalog();
  initCalculator();
  initForm();
  initMenu();
});
