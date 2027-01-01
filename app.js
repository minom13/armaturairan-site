/* ==========================================================================
   Арматура Иран — armaturairan.ir
   Настройки контактов — в одном месте (CONFIG ниже).
   Язык страницы берётся из <html lang="ru|tg|fa"> — все динамические
   подписи, числа и сообщения WhatsApp подставляются на нужном языке.
   ========================================================================== */

const CONFIG = {
  /* WhatsApp-номер в международном формате: только цифры, без «+» и пробелов.
     Все кнопки и ссылки сайта берут номер отсюда. */
  WHATSAPP_NUMBER: "989982299316",

  /* Как номер показывается текстом на странице */
  PHONE_DISPLAY: "+98 998 229 9316",

  /* Email для запросов (временно; можно заменить в любой момент) */
  EMAIL: "export@armaturairan.ir",

  /* Запасной канал Telegram */
  TELEGRAM_URL: "https://t.me/+989982299316",

  /* Счётчик Яндекс.Метрики для armaturairan.ir */
  YM_COUNTER_ID: 116722141
};

window.ARMATURA_CONFIG = CONFIG;

/* --- Язык страницы -------------------------------------------------------- */

const LANG = (document.documentElement.lang || "ru").toLowerCase().split("-")[0];

const I18N = {
  ru: {
    locale: "ru-RU",
    mills: {
      isfahan:  { name: "Зоб Ахан Исфахан", latin: "Zob Ahan Esfahan" },
      khorasan: { name: "Фулад Хорасан",    latin: "Khorasan Steel" },
      semnan:   { name: "Фулад Семнан",     latin: "Semnan Steel" },
      arian:    { name: "Ариан Фулад",      latin: "Arian Steel" },
      kerman:   { name: "Фулад Керман",     latin: "Kerman Steel" }
    },
    shown: (n) => "Показано позиций: " + n + ". ",
    rowMsg: (name, latin, d) =>
      "Здравствуйте! Интересует арматура из Ирана: завод " + name + (latin ? " (" + latin + ")" : "") +
      ", диаметр Ø" + d + " мм, класс A3 / A500C, длина 12 м. Подскажите, пожалуйста, актуальную цену и наличие.",
    qtyTons: "Количество, тонн",
    qtyPcs: "Количество, штук (12 м)",
    unitTons: "т",
    unitPcs: "шт",
    helpTons: "Можно указывать дробные значения, например 20,5",
    helpPcs: "Целое число стержней длиной 12 м",
    unitKg: "кг",
    pos: (d) => "Ø " + d + " мм · A3 / A500C · 12 м",
    cityUnset: "Не указан",
    note: (w, per) => "1 стержень — " + w + " кг · в 1 тонне — " + per + " шт.",
    calcMsg: (d, tons, bars, city) => {
      const lines = [
        "Здравствуйте! Нужна арматура из Ирана — прошу актуальную цену.",
        "",
        "Диаметр: Ø" + d + " мм, класс A3 / A500C, длина 12 м",
        "Объём: " + tons + " т (≈ " + bars + " шт. по 12 м)"
      ];
      if (city) lines.push("Город доставки: " + city);
      return lines.join("\n");
    },
    formMsg: (v) => {
      const lines = ["Здравствуйте! Запрос коммерческого предложения на арматуру из Ирана.", ""];
      lines.push("Имя: " + v.name);
      if (v.company) lines.push("Компания: " + v.company);
      lines.push("Телефон / WhatsApp: " + v.phone);
      if (v.city) lines.push("Город доставки: " + v.city);
      lines.push("Диаметр: " + (v.diameter ? "Ø" + v.diameter + " мм" : "несколько диаметров"));
      if (v.volume) lines.push("Объём: " + v.volume + " т");
      if (v.comment) lines.push("Комментарий: " + v.comment);
      return lines.join("\n");
    },
    formOpened: "Открываем WhatsApp с готовым сообщением. Если окно не появилось — ",
    formReady: "Готовое сообщение сформировано. ",
    formLink: "открыть WhatsApp с запросом",
    menuOpen: "Открыть меню",
    menuClose: "Закрыть меню",
    callback: {
      title: "Обратный звонок",
      text: "Оставьте свой номер телефона — наш менеджер свяжется с вами, чтобы уточнить наличие и актуальные условия поставки.",
      placeholder: "+992 XX XXX XX XX",
      button: "Заказать звонок",
      note: "Заявка отправляется через WhatsApp.",
      waLink: "Написать напрямую в WhatsApp",
      close: "Закрыть",
      phoneLabel: "Номер телефона",
      errorEmpty: "Пожалуйста, укажите номер телефона.",
      errorShort: "Проверьте номер: слишком мало цифр.",
      msg: (phone) =>
        "Здравствуйте! Прошу перезвонить по номеру: " + phone + " для уточнения наличия и условий поставки."
    }
  },

  tg: {
    locale: "ru-RU",
    mills: {
      isfahan:  { name: "Зоб Аҳан Исфаҳон", latin: "Zob Ahan Esfahan" },
      khorasan: { name: "Фулад Хуросон",    latin: "Khorasan Steel" },
      semnan:   { name: "Фулад Семнон",     latin: "Semnan Steel" },
      arian:    { name: "Ариан Фулад",      latin: "Arian Steel" },
      kerman:   { name: "Фулад Кирмон",     latin: "Kerman Steel" }
    },
    shown: (n) => "Мавқеъҳо: " + n + ". ",
    rowMsg: (name, latin, d) =>
      "Салом! Ман ба арматура аз Эрон шавқ дорам: заводи " + name + (latin ? " (" + latin + ")" : "") +
      ", диаметр Ø" + d + " мм, синфи A3 / A500C, дарозии 12 м. Лутфан нархи ҷорӣ ва мавҷудиро гӯед.",
    qtyTons: "Миқдор, тонна",
    qtyPcs: "Миқдор, дона (12 м)",
    unitTons: "т",
    unitPcs: "дона",
    helpTons: "Қиматҳои касриро низ нишон додан мумкин аст, масалан 20,5",
    helpPcs: "Шумораи бутуни меҳварҳои 12-метрӣ",
    unitKg: "кг",
    pos: (d) => "Ø " + d + " мм · A3 / A500C · 12 м",
    cityUnset: "Нишон дода нашудааст",
    note: (w, per) => "1 меҳвар — " + w + " кг · дар 1 тонна — " + per + " дона.",
    calcMsg: (d, tons, bars, city) => {
      const lines = [
        "Салом! Ба арматура аз Эрон ниёз дорам — лутфан нархи ҷориро гӯед.",
        "",
        "Диаметр: Ø" + d + " мм, синф A3 / A500C, дарозӣ 12 м",
        "Ҳаҷм: " + tons + " т (≈ " + bars + " дона, 12 м)"
      ];
      if (city) lines.push("Шаҳри расонидан: " + city);
      return lines.join("\n");
    },
    formMsg: (v) => {
      const lines = ["Салом! Дархости пешниҳоди тиҷоратӣ барои арматура аз Эрон.", ""];
      lines.push("Ном: " + v.name);
      if (v.company) lines.push("Ширкат: " + v.company);
      lines.push("Телефон / WhatsApp: " + v.phone);
      if (v.city) lines.push("Шаҳри расонидан: " + v.city);
      lines.push("Диаметр: " + (v.diameter ? "Ø" + v.diameter + " мм" : "якчанд диаметр"));
      if (v.volume) lines.push("Ҳаҷм: " + v.volume + " т");
      if (v.comment) lines.push("Тавзеҳ: " + v.comment);
      return lines.join("\n");
    },
    formOpened: "WhatsApp бо паёми омода кушода мешавад. Агар равзана кушода нашавад — ",
    formReady: "Паёми омода тартиб дода шуд. ",
    formLink: "кушодани WhatsApp бо дархост",
    menuOpen: "Кушодани меню",
    menuClose: "Пӯшидани меню",
    callback: {
      title: "Занги бозгашт",
      text: "Рақами телефони худро гузоред — мутахассиси мо бо шумо тамос мегирад ва мавҷудият ва шароити таъминотро дақиқ мекунад.",
      placeholder: "+992 XX XXX XX XX",
      button: "Дархости занг",
      note: "Дархост тавассути WhatsApp фиристода мешавад.",
      waLink: "Мустақиман дар WhatsApp нависед",
      close: "Пӯшидан",
      phoneLabel: "Рақами телефон",
      errorEmpty: "Лутфан рақами телефонро нависед.",
      errorShort: "Рақамро санҷед: рақамҳо кам ҳастанд.",
      msg: (phone) =>
        "Салом! Лутфан ба рақами " + phone + " занг занед барои дақиқ кардани мавҷудият ва шароити таъминот."
    }
  },

  fa: {
    locale: "fa-IR",
    mills: {
      isfahan:  { name: "ذوب آهن اصفهان", latin: "Zob Ahan Esfahan" },
      khorasan: { name: "فولاد خراسان",  latin: "Khorasan Steel" },
      semnan:   { name: "فولاد سمنان",    latin: "Semnan Steel" },
      arian:    { name: "فولاد آرین",     latin: "Arian Steel" },
      kerman:   { name: "فولاد کرمان",    latin: "Kerman Steel" }
    },
    shown: (n) => "نمایش " + n + " ردیف. ",
    rowMsg: (name, latin, d) =>
      "سلام! آرماتور از ایران لازم دارم: کارخانه " + name + (latin ? " (" + latin + ")" : "") +
      "، قطر Ø" + d + " میلی‌متر، کلاس A3 / A500C، طول 12 متر. لطفاً قیمت روز و موجودی را اعلام کنید.",
    qtyTons: "تعداد، تن",
    qtyPcs: "تعداد، شاخه (12 متر)",
    unitTons: "تن",
    unitPcs: "شاخه",
    helpTons: "عدد اعشاری هم می‌توانید بنویسید، مثلاً 20.5",
    helpPcs: "عدد صحیح شاخه‌های 12 متری",
    unitKg: "کیلوگرم",
    pos: (d) => "Ø " + d + " میلی‌متر · A3 / A500C · 12 متر",
    cityUnset: "انتخاب نشده",
    note: (w, per) => "هر شاخه — " + w + " کیلوگرم · در هر تن — " + per + " شاخه.",
    calcMsg: (d, tons, bars, city) => {
      const lines = [
        "سلام! آرماتور از ایران لازم دارم — لطفاً قیمت روز را اعلام کنید.",
        "",
        "قطر: Ø" + d + " میلی‌متر، کلاس A3 / A500C، طول 12 متر",
        "حجم: " + tons + " تن (تقریباً " + bars + " شاخه 12 متری)"
      ];
      if (city) lines.push("شهر مقصد: " + city);
      return lines.join("\n");
    },
    formMsg: (v) => {
      const lines = ["سلام! درخواست پیشنهاد قیمت برای آرماتور از ایران.", ""];
      lines.push("نام: " + v.name);
      if (v.company) lines.push("شرکت: " + v.company);
      lines.push("تلفن / واتس‌اپ: " + v.phone);
      if (v.city) lines.push("شهر مقصد: " + v.city);
      lines.push("قطر: " + (v.diameter ? "Ø" + v.diameter + " میلی‌متر" : "چند قطر"));
      if (v.volume) lines.push("حجم: " + v.volume + " تن");
      if (v.comment) lines.push("توضیحات: " + v.comment);
      return lines.join("\n");
    },
    formOpened: "واتس‌اپ با پیام آماده باز می‌شود. اگر پنجره باز نشد — ",
    formReady: "پیام آماده ساخته شد. ",
    formLink: "باز کردن واتس‌اپ با درخواست",
    menuOpen: "باز کردن منو",
    menuClose: "بستن منو",
    callback: {
      title: "درخواست تماس",
      text: "در صورت تمایل شماره تماس خود را وارد کنید تا همکاران ما برای اعلام موجودی و شرایط ارسال با شما تماس بگیرند.",
      placeholder: "09XX XXX XXXX یا +992...",
      button: "ثبت شماره و درخواست تماس",
      note: "درخواست از طریق واتس‌اپ ارسال می‌شود.",
      waLink: "ارسال مستقیم پیام در واتس‌اپ",
      close: "بستن",
      phoneLabel: "شماره تماس",
      errorEmpty: "لطفاً شماره تماس را وارد کنید.",
      errorShort: "شماره را بررسی کنید؛ تعداد ارقام کافی نیست.",
      msg: (phone) =>
        "سلام و وقت بخیر، لطفاً برای هماهنگی موجودی و شرایط ارسال با شماره " + phone + " تماس بگیرید."
    }
  }
};

const T = I18N[LANG] || I18N.ru;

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

const REBAR_GRADE = "A3 / A500C";
const BAR_LENGTH_M = 12;

/* --- Вспомогательные функции ------------------------------------------- */

const fmtNum = (value, minFrac, maxFrac) =>
  new Intl.NumberFormat(T.locale, {
    minimumFractionDigits: minFrac,
    maximumFractionDigits: maxFrac
  }).format(value);

const cleanSpaces = (str) => String(str).replace(/[\u00A0\u202F]/g, " ").replace(/\s{2,}/g, " ").trim();

/* Приводим персидские/арабские цифры и разделители к латинским */
const normalizeDigits = (raw) =>
  String(raw || "")
    .replace(/[۰-۹]/g, (c) => String(c.charCodeAt(0) - 0x06F0))
    .replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 0x0660))
    .replace(/[٫،]/g, ".")
    .replace(/٬/g, "");

const waLink = (text) =>
  "https://wa.me/" + CONFIG.WHATSAPP_NUMBER + (text ? "?text=" + encodeURIComponent(text) : "");

/* --- Яндекс.Метрика: цель «клик по WhatsApp» ------------------------------- */

const trackWhatsAppClick = () => {
  try {
    if (typeof window.ym === "function") {
      window.ym(CONFIG.YM_COUNTER_ID, "reachGoal", "whatsapp_click");
    }
  } catch (e) {
    /* Аналитика не должна мешать переходам сайта */
  }
};

function initMetrikaGoals() {
  /* Любой клик по ссылке wa.me (кнопки, карточки каталога, ссылки в тексте) */
  document.addEventListener(
    "click",
    (event) => {
      const target = event.target;
      const link = target && target.closest ? target.closest('a[href*="wa.me/"]') : null;
      if (link) trackWhatsAppClick();
    },
    true
  );
}

const parseQty = (raw) => {
  const normalized = normalizeDigits(raw).replace(/\s+/g, "").replace(",", ".").replace(/[^\d.]/g, "");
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
    /* Прямой переход в WhatsApp в одном касании: убираем открытие в новой вкладке и лишний rel */
    a.removeAttribute("target");
    const rel = (a.getAttribute("rel") || "")
      .split(/\s+/)
      .filter((token) => token && token.toLowerCase() !== "noopener");
    if (rel.length) {
      a.setAttribute("rel", rel.join(" "));
    } else {
      a.removeAttribute("rel");
    }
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
  const mill = T.mills[millId] || { name: millId, latin: "" };
  return T.rowMsg(mill.name, mill.latin, diameter);
}

function initCatalog() {
  const tabs = Array.from(document.querySelectorAll(".tab"));
  const rows = Array.from(document.querySelectorAll("#catalogBody tr"));
  const tableNote = document.getElementById("tableCount");
  const noteBase = tableNote ? tableNote.textContent.trim() : "";

  const updateCount = (n) => {
    if (tableNote) {
      tableNote.textContent = T.shown(n) + noteBase;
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
    btn.removeAttribute("target");
    btn.removeAttribute("rel");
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
      qtyLabel.textContent = T.qtyTons;
      qtyUnit.textContent = T.unitTons;
      calcHelp.textContent = T.helpTons;
    } else {
      qtyLabel.textContent = T.qtyPcs;
      qtyUnit.textContent = T.unitPcs;
      calcHelp.textContent = T.helpPcs;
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
      : fmtNum(0, 0, 0);
    resTons.textContent = tonsText + " " + T.unitTons;
    resKg.textContent =
      (weightKg >= 10 ? fmtNum(weightKg, 0, 0) : fmtNum(weightKg, 0, 2)) + " " + T.unitKg;
    resBars.textContent = fmtNum(bars, 0, 0) + " " + T.unitPcs;
    resPos.textContent = T.pos(diameter.d);
    resCity.textContent = city || T.cityUnset;
    resNote.textContent = T.note(fmtNum(diameter.w, 2, 2), fmtNum(1000 / diameter.w, 1, 1));

    if (valid) {
      calcWa.setAttribute("href", waLink(T.calcMsg(diameter.d, cleanSpaces(tonsText), cleanSpaces(fmtNum(bars, 0, 0)), city)));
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
            qtyInput.value = String(Number(prev.tons.toFixed(2)));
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

    const msg = T.formMsg({
      name: val("name"),
      company: val("company"),
      phone: val("phone"),
      city: val("city"),
      diameter: val("diameter"),
      volume: val("volume"),
      comment: val("comment")
    });

    const url = waLink(msg);
    trackWhatsAppClick();
    /* Прямой переход в WhatsApp без всплывающего окна — иначе мобильные
       браузеры его блокируют. Запасная ссылка остаётся на случай, если
       приложение не открылось. */
    window.location.href = url;

    status.textContent = "";
    const span = document.createElement("span");
    span.textContent = T.formOpened;
    status.appendChild(span);

    const link = document.createElement("a");
    link.href = url;
    link.textContent = T.formLink;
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
    toggle.setAttribute("aria-label", T.menuOpen);
  };

  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? T.menuClose : T.menuOpen);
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

/* --- Всплывающая карточка «Обратный звонок» ------------------------------ */

const CALLBACK_KEY = "ai_callback_dismissed_until";
const CALLBACK_DELAY_MS = 1300;
const CALLBACK_TTL_MS = 24 * 60 * 60 * 1000;

function callbackDismissed() {
  try {
    const until = Number(window.localStorage.getItem(CALLBACK_KEY) || 0);
    return Number.isFinite(until) && Date.now() < until;
  } catch (e) {
    return false;
  }
}

function dismissCallback() {
  try {
    window.localStorage.setItem(CALLBACK_KEY, String(Date.now() + CALLBACK_TTL_MS));
  } catch (e) {
    /* localStorage недоступен (приватный режим) — карточка появится на следующей странице */
  }
}

function initCallbackPopup() {
  const cb = T.callback;
  if (!cb || !document.body || document.getElementById("cbPopup")) return;
  if (callbackDismissed()) return;

  const phoneIcon =
    '<svg class="ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  const waIcon =
    '<svg class="ico" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5z"/></svg>';

  const popup = document.createElement("aside");
  popup.className = "cb-popup";
  popup.id = "cbPopup";
  popup.setAttribute("role", "dialog");
  popup.setAttribute("aria-modal", "false");
  popup.setAttribute("aria-labelledby", "cbTitle");
  popup.innerHTML =
    '<button class="cb-close" type="button" aria-label="' + cb.close + '">&times;</button>' +
    '<div class="cb-head">' +
      '<span class="cb-icon" aria-hidden="true">' + phoneIcon + '</span>' +
      '<h2 class="cb-title" id="cbTitle">' + cb.title + '</h2>' +
    '</div>' +
    '<p class="cb-text">' + cb.text + '</p>' +
    '<form class="cb-form" novalidate>' +
      '<label class="sr-only" for="cbPhone">' + cb.phoneLabel + '</label>' +
      '<input class="cb-input" id="cbPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" placeholder="' + cb.placeholder + '" required>' +
      '<p class="cb-error" id="cbError" role="alert" hidden></p>' +
      '<button class="btn btn-amber cb-submit" type="submit">' + cb.button + '</button>' +
      '<p class="cb-note">' + cb.note + '</p>' +
      '<a class="cb-wa" href="' + waLink("") + '">' + waIcon + '<span>' + cb.waLink + '</span></a>' +
    '</form>';
  document.body.appendChild(popup);

  const form = popup.querySelector(".cb-form");
  const input = popup.querySelector("#cbPhone");
  const error = popup.querySelector("#cbError");
  let visible = false;
  let timer = null;
  let closed = false;

  const onKey = (event) => {
    if (event.key === "Escape" && visible) close();
  };
  const onOutside = (event) => {
    if (visible && !popup.contains(event.target)) close();
  };

  function close() {
    if (closed) return;
    closed = true;
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    visible = false;
    dismissCallback();
    document.removeEventListener("keydown", onKey);
    document.removeEventListener("pointerdown", onOutside);
    popup.classList.remove("is-visible");
    setTimeout(() => {
      if (popup.parentNode) popup.parentNode.removeChild(popup);
    }, 380);
  }

  const showError = (message) => {
    error.textContent = message;
    error.hidden = false;
    input.setAttribute("aria-invalid", "true");
    input.focus();
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const raw = input.value.trim();
    if (!raw) {
      showError(cb.errorEmpty);
      return;
    }
    const normalized = normalizeDigits(raw);
    const digits = normalized.replace(/\D/g, "");
    if (digits.length < 5) {
      showError(cb.errorShort);
      return;
    }
    error.hidden = true;
    input.removeAttribute("aria-invalid");
    /* Прямой переход в WhatsApp в том же окне (без новой вкладки) */
    trackWhatsAppClick();
    dismissCallback();
    window.location.href = waLink(cb.msg(normalized));
  });

  input.addEventListener("input", () => {
    if (!error.hidden) {
      error.hidden = true;
      input.removeAttribute("aria-invalid");
    }
  });

  popup.querySelector(".cb-close").addEventListener("click", close);
  document.addEventListener("keydown", onKey);
  document.addEventListener("pointerdown", onOutside);

  timer = setTimeout(() => {
    timer = null;
    if (closed) return;
    visible = true;
    popup.classList.add("is-visible");
  }, CALLBACK_DELAY_MS);
}

/* --- Запуск -------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  initCatalog();
  initCalculator();
  initForm();
  initMenu();
  initCallbackPopup();
  initMetrikaGoals();
});
