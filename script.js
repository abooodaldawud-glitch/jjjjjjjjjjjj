/*
  Birthday Surprise Website
  - Single Page App بدون Backend
  - الصور قابلة للاستبدال من assets/images
*/

const CONFIG = {
  password: "230806",
  images: {
    moon: "assets/images/moon-puzzle.jpg",
    her: "assets/images/her-puzzle.jpg"
  },
  timings: {
    firstVerification: 3000,
    retryVerification: 2000,
    questionEightLoading: 5000,
    stageTransition: 260
  }
};

const app = document.getElementById("app");
const confettiLayer = document.getElementById("confettiLayer");

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function setStage(html, afterRender) {
  app.classList.add("is-changing");
  window.setTimeout(() => {
    app.innerHTML = html;
    app.classList.remove("is-changing");
    if (typeof afterRender === "function") afterRender();
  }, CONFIG.timings.stageTransition);
}

function spinner() {
  return `<div class="spinner" role="status" aria-label="جاري التحميل"></div>`;
}

function disableButtons(container = app, state = true) {
  container.querySelectorAll("button").forEach((button) => {
    button.disabled = state;
  });
}

function launchConfetti(amount = 34) {
  const palette = ["#f178a9", "#96e5ff", "#ffc7dc", "#c9b6ff", "#ffffff"];
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = palette[Math.floor(Math.random() * palette.length)];
    piece.style.animationDelay = `${Math.random() * 0.45}s`;
    piece.style.transform = `rotate(${Math.random() * 180}deg)`;
    confettiLayer.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

function renderVerificationLoading(isRetry = false) {
  setStage(`
    <div class="stage">
      <div class="eyebrow">تحقق لطيف جدًا</div>
      <h1>جاري التحقق من أنك إنسان.</h1>
      <p class="soft-text">هذا لن يستغرق سوى بضع ثوانٍ.</p>
      ${spinner()}
    </div>
  `);

  wait(isRetry ? CONFIG.timings.retryVerification : CONFIG.timings.firstVerification).then(() => {
    if (isRetry) renderVerificationBeautyError();
    else renderVerificationError();
  });
}

function renderVerificationError() {
  setStage(`
    <div class="stage">
      <div class="eyebrow">النظام ارتبك</div>
      <h2>تعذّر التحقق.</h2>
      <p class="soft-text">يبدو أن النظام ارتبك قليلًا.</p>
      <div class="actions">
        <button class="primary-btn" id="retryBtn">إعادة المحاولة</button>
      </div>
    </div>
  `, () => {
    document.getElementById("retryBtn").addEventListener("click", () => renderVerificationLoading(true));
  });
}

function renderVerificationBeautyError() {
  setStage(`
    <div class="stage">
      <div class="eyebrow">نتيجة التحقق</div>
      <h2>عذرًا، لا يمكن للنظام أن يتعامل جيدًا مع هذا القدر من الجمال.</h2>
      <p class="soft-text">واضح أن المشكلة مش من الإنترنت.</p>
      <div class="actions">
        <button class="primary-btn" id="goPasswordBtn">المتابعة بكلمة السر</button>
      </div>
    </div>
  `, () => {
    document.getElementById("goPasswordBtn").addEventListener("click", renderPasswordStage);
  });
}

function renderPasswordStage() {
  setStage(`
    <div class="stage">
      <div class="eyebrow">بوابة سرّية</div>
      <h1>أدخلي كلمة السر</h1>
      <p class="soft-text">تلميح صغير: التاريخ الصح يعرف الطريق.</p>
      <form class="password-wrap" id="passwordForm" autocomplete="off">
        <input class="password-input" id="passwordInput" type="password" inputmode="numeric" placeholder="••••••" maxlength="12" aria-label="كلمة السر" />
        <div class="inline-message" id="passwordMessage"></div>
        <div class="actions">
          <button class="primary-btn" type="submit">دخول</button>
        </div>
      </form>
    </div>
  `, () => {
    const form = document.getElementById("passwordForm");
    const input = document.getElementById("passwordInput");
    const message = document.getElementById("passwordMessage");
    input.focus();

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const value = input.value.trim();
      if (value === CONFIG.password) {
        message.classList.add("success");
        message.textContent = "تم التحقق بنجاح. أهلًا بفتاتي المميزة جدًا.";
        launchConfetti(22);
        disableButtons(form, true);
        await wait(1350);
        renderQuizStage(0);
      } else {
        message.classList.remove("success");
        message.textContent = "لا لا، جرّبي الرقم اللي المفروض ما تنسيه.";
        input.value = "";
        input.focus();
      }
    });
  });
}

const QUESTIONS = [
  {
    text: "متى ناوية تعترفي بحبك لي؟",
    options: ["أنت زي أخوي.", "مين قال إني بحبك أصلًا؟", "قريبًا حُبي.", "مستحيل أعترف."],
    answer: 2
  },
  {
    text: "لو كان عندك زر سحري يحقق أمنية واحدة الآن، شو بتختاري؟",
    options: ["نوم طويل بدون إزعاج.", "تختفي من حياتي يا مريض.", "أشوفك وأقضي وقتًا جميلًا معك.", "أنحف لدرجة أختفي."],
    answer: 2
  },
  {
    text: "ما أكثر صفة مميزة حبيتيها فيني؟",
    options: ["عاق.", "مستفز.", "حنون ولطيف كثير معي.", "مريض."],
    answer: 2
  },
  {
    text: "هل بتعرفي إنك جميلة؟",
    options: ["فلاتر.", "أنت بس بتشوفني هيك.", "اهه، لأنه أنا فعلًا هيك.", "مش جميلة."],
    answer: 2
  },
  {
    text: "هل طبيعي أن أغار عليك من الصغار، خصوصًا إخوان جنى؟",
    options: ["جدًا طبيعي لأنك مريض.", "جدًا طبيعي، لأنه حتى الصغير آخريته يكبر.", "مش طبيعي لأنهم صغار.", "لا، مش طبيعي."],
    answer: 1
  },
  {
    text: "لو أنا زعلت منكِ، ما الحل الأفضل؟",
    options: ["أزعل أنا وأختفي.", "أحكيلك: مش طبيعي تتحسس على هيك إشي.", "أراضيك بكلام حلو واعتذار لطيف، كالعادة.", "أقولك: أنت مكبّر الموضوع."],
    answer: 2
  },
  {
    text: "هل طبيعي أنكِ ما زلتِ تشككين بحبي إلك؟",
    options: ["لا، بس أنا معاقة عاطفيًا.", "ما بشكك، متأكدة إنك ما بتحبني.", "آه، لأنك أحيانًا بتتغير.", "انطم."],
    answer: 0
  },
  {
    text: "لو الموقع علّق فجأة، ما السبب المتوقع؟",
    special: "glitch",
    options: ["الإنترنت سيئ.", "توجد مشكلة في الكود.", "الحق عليك، عامله بدون نفس.", "هاتفي علّق."]
  },
  {
    text: "ليش بتكرهيني؟",
    options: ["حرة.", "لأنك مستفز.", "لأنك مريض ومستفز.", "ما بكرهك، ولسا بالسؤال الأول قلتلك إني هعترفلك قريبًا يا حُبي."],
    answer: 3
  },
  {
    text: "بعد ما تخلصي الأسئلة، شو المفروض تعملي؟",
    options: ["تسبيني.", "تقولي: كان عادي.", "تبتسمي وتعترفي إن الموقع حلو، والأحلى منه أنا.", "انداري."],
    answer: 2
  }
];

const positiveFeedback = [
  "إجابة صحيحة طبعًا، واضح إنك ذكية جدًا.",
  "تمام، النظام بدأ يثق فيكِ شوي.",
  "هيك الكلام، جواب يرفع المعنويات.",
  "صح، ومش محتاجين لجنة تحكيم.",
  "إجابة ممتازة جدًا، كمّلي." 
];

function renderQuizStage(index) {
  if (index >= QUESTIONS.length) {
    renderQuizEnd();
    return;
  }

  const q = QUESTIONS[index];
  const progress = Math.round((index / QUESTIONS.length) * 100);
  setStage(`
    <div class="stage" id="quizStage">
      <div class="progress-line"><div class="progress-fill" style="width:${progress}%"></div></div>
      <div class="quiz-count">السؤال ${index + 1} من ${QUESTIONS.length}</div>
      <h2>${q.text}</h2>
      <div class="options-grid" id="optionsGrid">
        ${q.options.map((option, optionIndex) => `
          <button class="option-btn" data-index="${optionIndex}" type="button">${option}</button>
        `).join("")}
      </div>
      <div class="feedback" id="quizFeedback"></div>
    </div>
  `, () => {
    if (q.special === "glitch") attachGlitchQuestion(index);
    else attachNormalQuestion(index);
  });
}

function attachNormalQuestion(index) {
  const q = QUESTIONS[index];
  const buttons = [...document.querySelectorAll(".option-btn")];
  const feedback = document.getElementById("quizFeedback");

  buttons.forEach((button) => {
    button.addEventListener("click", async () => {
      const chosen = Number(button.dataset.index);
      if (chosen === q.answer) {
        button.classList.add("is-correct");
        feedback.classList.add("success");
        feedback.textContent = positiveFeedback[index % positiveFeedback.length];
        disableButtons(document.getElementById("optionsGrid"), true);
        await wait(950);
        renderQuizStage(index + 1);
      } else {
        button.classList.add("is-wrong");
        button.disabled = true;
      }
    });
  });
}

function attachGlitchQuestion(index) {
  const stage = document.getElementById("quizStage");
  const buttons = [...document.querySelectorAll(".option-btn")];
  const feedback = document.getElementById("quizFeedback");
  let removed = 0;

  buttons.forEach((button) => {
    button.addEventListener("click", async () => {
      if (button.classList.contains("is-wrong")) return;
      button.classList.add("is-wrong");
      button.disabled = true;
      removed += 1;

      if (removed === buttons.length) {
        await wait(560);
        stage.classList.add("quiz-glitch");
        feedback.innerHTML = `${spinner()}<p>جاري التحميل.</p>`;
        disableButtons(stage, true);
        await wait(CONFIG.timings.questionEightLoading);
        feedback.innerHTML = `<div class="true-answer-card">السبب الحقيقي: النظام انبهر من جمالك.</div>`;
        launchConfetti(18);
        await wait(2200);
        renderQuizStage(index + 1);
      }
    });
  });
}

function renderQuizEnd() {
  setStage(`
    <div class="stage">
      <div class="eyebrow">انتهى التحقيق</div>
      <h1>شكرًا لمشاعرك الصادقة تجاهي في الأسئلة السابقة.</h1>
      <p class="soft-text">تم توثيق كل الاعترافات بنجاح.</p>
      <div class="actions">
        <button class="primary-btn" id="goPuzzleBtn">الانتقال إلى الصفحة التالية</button>
      </div>
    </div>
  `, () => {
    launchConfetti(26);
    document.getElementById("goPuzzleBtn").addEventListener("click", () => renderPuzzleStage("moon"));
  });
}

const PIECE_POSITIONS_RTL = [
  { x: "100%", y: "0%" },
  { x: "0%", y: "0%" },
  { x: "100%", y: "100%" },
  { x: "0%", y: "100%" }
];

const PUZZLE_COPY = {
  moon: {
    eyebrow: "Puzzle Mode",
    title: "آر يو ريدي فور بازل قيم؟.",
    subtitle: "رتّبي القطع",
    image: CONFIG.images.moon
  },
  her: {
    eyebrow: "الصورة الصح",
    title: "حسنًا... الآن الصورة الصحيحة.",
    subtitle: "بعينك الله إردجي ركّبي القطع كمان المرة، ويمكن تفهمي ليش تخسي القمر.",
    image: CONFIG.images.her
  }
};

function renderPuzzleStage(type) {
  const copy = PUZZLE_COPY[type];
  setStage(`
    <div class="stage puzzle-stage" data-puzzle-type="${type}">
      <div class="eyebrow">${copy.eyebrow}</div>
      <h1>${copy.title}</h1>
      <p class="soft-text">${copy.subtitle}</p>
      <div class="puzzle-shell">
        <div class="puzzle-board" id="puzzleBoard" aria-label="مساحة تركيب البازل">
          ${[0, 1, 2, 3].map((slot) => `<div class="puzzle-slot" data-slot="${slot}"></div>`).join("")}
        </div>
        <div class="pieces-tray" id="piecesTray" aria-label="قطع البازل"></div>
      </div>
      <div class="feedback" id="puzzleFeedback"></div>
    </div>
  `, () => setupPuzzle(type));
}

function setupPuzzle(type) {
  const tray = document.getElementById("piecesTray");
  const board = document.getElementById("puzzleBoard");
  const image = PUZZLE_COPY[type].image;
  const order = shuffle([0, 1, 2, 3]);

  order.forEach((pieceIndex) => {
    const piece = document.createElement("button");
    piece.type = "button";
    piece.className = "puzzle-piece";
    piece.dataset.correct = String(pieceIndex);
    piece.setAttribute("aria-label", `قطعة بازل ${pieceIndex + 1}`);
    piece.style.backgroundImage = `url('${image}')`;
    piece.style.backgroundPosition = `${PIECE_POSITIONS_RTL[pieceIndex].x} ${PIECE_POSITIONS_RTL[pieceIndex].y}`;
    tray.appendChild(piece);
    makePieceDraggable(piece, type);
  });

  board.classList.remove("is-complete");
}

function shuffle(array) {
  const items = [...array];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function makePieceDraggable(piece, type) {
  let startParent = null;
  let startNextSibling = null;
  let offsetX = 0;
  let offsetY = 0;
  let size = null;

  piece.addEventListener("pointerdown", (event) => {
    if (piece.classList.contains("locked")) return;
    event.preventDefault();

    const rect = piece.getBoundingClientRect();
    startParent = piece.parentElement;
    startNextSibling = piece.nextElementSibling;
    offsetX = event.clientX - rect.left;
    offsetY = event.clientY - rect.top;
    size = { width: rect.width, height: rect.height };

    piece.classList.add("dragging");
    piece.style.width = `${rect.width}px`;
    piece.style.height = `${rect.height}px`;
    piece.style.position = "fixed";
    piece.style.left = `${rect.left}px`;
    piece.style.top = `${rect.top}px`;
    piece.style.margin = "0";
    document.body.appendChild(piece);
    piece.setPointerCapture?.(event.pointerId);
  });

  piece.addEventListener("pointermove", (event) => {
    if (!piece.classList.contains("dragging")) return;
    piece.style.left = `${event.clientX - offsetX}px`;
    piece.style.top = `${event.clientY - offsetY}px`;
  });

  piece.addEventListener("pointerup", (event) => {
    if (!piece.classList.contains("dragging")) return;
    const centerX = event.clientX;
    const centerY = event.clientY;
    const slot = document.elementsFromPoint(centerX, centerY).find((el) => el.classList?.contains("puzzle-slot"));
    const correct = piece.dataset.correct;

    if (slot && !slot.querySelector(".puzzle-piece") && slot.dataset.slot === correct) {
      lockPieceIntoSlot(piece, slot, type);
    } else {
      returnPiece(piece, startParent, startNextSibling);
    }
  });

  piece.addEventListener("pointercancel", () => {
    if (!piece.classList.contains("dragging")) return;
    returnPiece(piece, startParent, startNextSibling);
  });
}

function resetPiecePosition(piece) {
  piece.classList.remove("dragging");
  piece.style.position = "";
  piece.style.left = "";
  piece.style.top = "";
  piece.style.width = "";
  piece.style.height = "";
  piece.style.margin = "";
}

function returnPiece(piece, parent, nextSibling) {
  resetPiecePosition(piece);
  if (nextSibling && nextSibling.parentElement === parent) parent.insertBefore(piece, nextSibling);
  else parent.appendChild(piece);
  piece.classList.add("returning");
  window.setTimeout(() => piece.classList.remove("returning"), 430);
}

function lockPieceIntoSlot(piece, slot, type) {
  resetPiecePosition(piece);
  piece.classList.add("locked");
  piece.disabled = true;
  slot.appendChild(piece);
  slot.classList.add("is-ready");
  window.setTimeout(() => slot.classList.remove("is-ready"), 520);
  checkPuzzleCompletion(type);
}

async function checkPuzzleCompletion(type) {
  const board = document.getElementById("puzzleBoard");
  const lockedPieces = board.querySelectorAll(".puzzle-piece.locked");
  if (lockedPieces.length !== 4) return;

  board.classList.add("is-complete");
  launchConfetti(type === "moon" ? 14 : 28);

  if (type === "moon") {
    await wait(900);
    await triggerMoonRejection();
    renderPuzzleStage("her");
  } else {
    await wait(700);
    renderFinalPuzzleMessage();
  }
}

async function triggerMoonRejection() {
  document.body.classList.add("shake-screen");
  await wait(420);
  showMoonErrorOverlay();
  flyAwayCurrentPieces();
  await wait(3300);
  document.body.classList.remove("shake-screen");
  const overlay = document.querySelector(".error-overlay");
  if (overlay) overlay.remove();
}

function showMoonErrorOverlay() {
  const overlay = document.createElement("div");
  overlay.className = "error-overlay";
  overlay.innerHTML = `
    <div class="error-box">
      <span class="error-title">خطأ!</span>
      <h2>خسئ القمر وأنتِ موجودة.</h2>
      <p>النظام رفض المقارنة، وقرر يعيد البازل بالصورة الصح.</p>
    </div>
  `;
  document.body.appendChild(overlay);
}

function flyAwayCurrentPieces() {
  const pieces = [...document.querySelectorAll(".puzzle-piece")];
  pieces.forEach((piece, index) => {
    piece.style.setProperty("--fly-x", `${(index % 2 === 0 ? 1 : -1) * (60 + Math.random() * 90)}px`);
    piece.style.setProperty("--fly-y", `${-80 - Math.random() * 120}px`);
    piece.style.setProperty("--fly-r", `${(Math.random() > 0.5 ? 1 : -1) * (18 + Math.random() * 30)}deg`);
    piece.classList.add("fly-away");
  });
}

function renderFinalPuzzleMessage() {
  setStage(`
    <div class="stage">
      <div class="eyebrow">اكتمل البازل</div>
      <h1>شطورة.</h1>
      <div class="final-photo-wrap">
        <img src="${CONFIG.images.her}" alt="الصورة النهائية" />
      </div>
      <p class="soft-text"><span class="important">حتى البازل ما رضي يكتمل إلا فيكِ، بدك أنا أرضى بدونك؟.</span></p>
      <p class="soft-text">القمر كان مجرد بداية، أما الصورة الحقيقية فهي أنتِ.</p>
      <div class="actions">
        <button class="primary-btn" id="nextStageBtn">الانتقال إلى الصفحة التالية</button>
      </div>
    </div>
  `, () => {
    launchConfetti(42);
    document.getElementById("nextStageBtn").addEventListener("click", renderComingSoonStage);
  });
}

function renderComingSoonStage() {
  setStage(`
    <div class="stage">
      <div class="eyebrow">المرحلة التالية</div>
      <h1>خلصت المرحلة الجاهزة من الموقع.</h1>
      <p class="soft-text">هون ممكن تضيف صفحة الهدايا، الرسائل، الفيديو، العدّاد، أو أي مفاجأة ثانية بنفس الثيم.</p>
      <div class="actions">
        <button class="secondary-btn" id="restartBtn">إعادة التجربة من البداية</button>
      </div>
    </div>
  `, () => {
    document.getElementById("restartBtn").addEventListener("click", () => renderVerificationLoading(false));
  });
}

renderVerificationLoading(false);
