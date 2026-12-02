/**
 * こもれびシッター「あそび育」2時間トライアルLP インタラクション制御
 * - スクロール連動フェードイン
 * - 年齢別 2時間タイムラインのタブ切り替え
 * - 2時間トライアル料金シミュレーター＆予約フォーム自動連携
 * - よくあるご質問アコーディオン開閉
 * - デジタル成長日誌サンプルモーダル・仮予約完了モーダル
 * - フローティングCTA表示制御
 */

const AGE_TIMELINES = {
  baby: {
    badge: "生後6ヶ月〜1歳（乳児）の2時間例",
    title: "五感にやさしく触れる・安心スキンシップ中心の2時間",
    items: [
      { time: "00〜15分", head: "うがい手洗い・引き継ぎ＆室内セーフティ点検", body: "授乳・ミルクの時間、お昼寝サイン、アレルギーや触れてほしくない場所を確認します。" },
      { time: "15〜55分", head: "わらべうた・布絵本・音の鳴る積み木あそび", body: "赤ちゃんのペースに合わせて視線を合わせながら、手遊びうたや指先を使う穏やかな遊びを楽しみます。" },
      { time: "55〜75分", head: "おむつ替え・水分／ミルク補給＆途中写真レポート送信", body: "生活リズムを崩さずケアを行い、保護者さまのスマホへ笑顔のスナップ写真をお送りします。" },
      { time: "75〜115分", head: "抱っこでの絵本の読み聞かせ・お昼寝見守り", body: "眠くなったサインに合わせて優しく寝かしつけ、呼吸と姿勢をこまめに見守りながら成長日誌を記入します。" },
      { time: "115〜120分", head: "お帰り時の引き継ぎ＆デジタル成長日誌のお届け", body: "体温・水分量・ご機嫌の様子を写真付き日誌でご報告して完了です。" }
    ]
  },
  toddler: {
    badge: "2〜3歳（幼児）の2時間例",
    title: "「自分でやってみたい！」を引き出す工作＆からだ遊び",
    items: [
      { time: "00〜10分", head: "ご挨拶＆好きなおもちゃでアイスブレイク", body: "人見知りのお子さまも安心できるよう、まずは距離感を大切にお気に入りのおもちゃから仲良くなります。" },
      { time: "10〜55分", head: "ちぎり絵・シール工作＆色分け積み木チャレンジ", body: "シッター持参の安全工作キットで指先を使いながら、「できた！」の達成感を一緒に喜びます。" },
      { time: "55〜70分", head: "おやつ・水分補給タイム＆スマホへ途中写真レポート", body: "手洗いを楽しく歌いながら済ませ、保護者さまへ元気に遊んでいる写真をLINE/メールで送信します。" },
      { time: "70〜110分", head: "リトミック・ボール遊び＆対話式の絵本読み聞かせ", body: "体を動かして発散したあと、絵本で気持ちを落ち着かせながら一緒にお片付けゲームを行います。" },
      { time: "110〜120分", head: "完成した作品のお披露目＆デジタル成長日誌の共有", body: "作った作品を保護者さまへ誇らしげに見せる時間をつくり、成長のポイントをご報告します。" }
    ]
  },
  preschool: {
    badge: "4〜6歳（年少〜年長）の2時間例",
    title: "創造力と言葉を広げる・テーマ探求型あそび育",
    items: [
      { time: "00〜10分", head: "今日の「あそび作戦会議」＆安全確認", body: "工作・絵本・英語カード・公園探検などから、お子さま自身が「今日はこれをやる！」と主体的に選びます。" },
      { time: "10〜60分", head: "立体クラフト制作・お店屋さんごっこ", body: "空き箱や折り紙を使って街やお店を設計。数字や言葉のやり取りを遊びの中に自然に織り込みます。" },
      { time: "60〜75分", head: "休憩・水分補給＆スマホへ途中写真レポート送信", body: "制作途中の真剣な表情や笑顔を写真に収め、保護者さまへリアルタイムでお知らせします。" },
      { time: "75〜110分", head: "英語のうた・リズムゲーム＆図鑑や絵本の読み広げ", body: "遊びの中で生まれた「なんで？」を図鑑や絵本で一緒に調べ、知的好奇心をぐんと伸ばします。" },
      { time: "110〜120分", head: "お片付け＆デジタル成長日誌の配信", body: "次に会うときの楽しみも話しながら笑顔で引き継ぎ。成長日誌をスマホへお届けします。" }
    ]
  },
  elementary: {
    badge: "小学1〜3年生の2時間例",
    title: "宿題スッキリ＋探求クラフトで充実の放課後タイム",
    items: [
      { time: "00〜10分", head: "今日の予定確認＆宿題スケジュールづくり", body: "「何分までに宿題を終わらせて遊ぶか」を一緒に決め、自分で時間を管理する力を育てます。" },
      { time: "10〜50分", head: "学校の宿題・音読チェック＆つまずきサポート", body: "答えを教えるのではなく「どこまで分かった？」と寄り添いながら、楽しくやり切る達成感を応援します。" },
      { time: "50〜65分", head: "おやつ休憩＆途中経過レポート送信", body: "宿題完了のご報告と元気な様子をスマホへお知らせします。" },
      { time: "65〜110分", head: "ボードゲーム・本格ペーパークラフト・自由研究アイデア", body: "集中したあとのご褒美タイムとして、思考力を使うボードゲームや工作を全力で楽しみます。" },
      { time: "110〜120分", head: "明日の持ち物チェック＆デジタル日誌のご報告", body: "机の片付けまで済ませて引き継ぎ完了。学習の様子も日誌で詳しく共有します。" }
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initScrollReveal();
  initFloatingCta();
  initAgeTimelineTabs();
  initAccordions(".acc-trigger");
  initPriceSimulator();
  initModals();
  initReserveForm();
});

/**
 * スクロール時の要素フェードイン
 */
function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/**
 * スクロール位置に応じたフローティングCTA表示制御
 */
function initFloatingCta() {
  const cta = document.getElementById("floatingCta");
  if (!cta) return;

  const updateVisibility = () => {
    cta.classList.toggle("is-shown", window.scrollY > 360);
  };

  window.addEventListener("scroll", updateVisibility, { passive: true });
  updateVisibility();
}

/**
 * 年齢別・2時間過ごし方タイムラインのタブ制御
 */
function initAgeTimelineTabs() {
  const tabs = document.querySelectorAll(".age-tab");
  const container = document.getElementById("timelineContent");
  if (!container || tabs.length === 0) return;

  const render = (key) => {
    const data = AGE_TIMELINES[key] || AGE_TIMELINES.baby;
    const rows = data.items
      .map(
        (item) => `
        <li class="tl-row">
          <span class="tl-time">${escapeHtml(item.time)}</span>
          <div class="tl-body">
            <h4>${escapeHtml(item.head)}</h4>
            <p>${escapeHtml(item.body)}</p>
          </div>
        </li>`
      )
      .join("");

    container.innerHTML = `
      <div class="tl-header">
        <span class="tl-badge">${escapeHtml(data.badge)}</span>
        <h3>${escapeHtml(data.title)}</h3>
      </div>
      <ol class="tl-list">${rows}</ol>
    `;
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      render(tab.dataset.age);
    });
  });

  render("baby");
}

/**
 * 汎用アコーディオン開閉
 */
function initAccordions(selector) {
  const triggers = document.querySelectorAll(selector);
  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panelId = btn.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      btn.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
    });
  });
}

/**
 * 2時間トライアル 料金シミュレーター
 * - 基本：2時間 5,500円（税込・交通費＆保険込み）
 * - 延長：30分毎 1,650円（税込）
 * - ご兄弟追加：2人目以降 1,100円/時間（税込）
 * - こども家庭庁ベビーシッター割引券：1枚 2,200円引
 */
function initPriceSimulator() {
  const chips = document.querySelectorAll(".sim-chip");
  const totalEl = document.getElementById("simTotalPrice");
  const baseEl = document.getElementById("simBaseFee");
  const siblingEl = document.getElementById("simSiblingFee");
  const discountEl = document.getElementById("simDiscount");
  const applyBtn = document.getElementById("applySimToForm");

  if (!totalEl || chips.length === 0) return;

  const state = {
    hours: 2,
    children: 1,
    vouchers: 0,
  };

  const calculate = () => {
    const extraHalfHours = Math.max(0, (state.hours - 2) * 2);
    const baseFee = 5500 + extraHalfHours * 1650;
    const siblingCount = Math.max(0, state.children - 1);
    const siblingFee = Math.round(1100 * state.hours * siblingCount);
    const discount = state.vouchers * 2200;
    const total = Math.max(0, baseFee + siblingFee - discount);

    baseEl.textContent = `${baseFee.toLocaleString("ja-JP")}円`;
    siblingEl.textContent = `${siblingFee.toLocaleString("ja-JP")}円`;
    discountEl.textContent = `-${discount.toLocaleString("ja-JP")}円`;
    totalEl.textContent = total.toLocaleString("ja-JP");

    return { ...state, baseFee, siblingFee, discount, total };
  };

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const group = chip.dataset.group;
      const val = Number(chip.dataset.val);
      if (!group || Number.isNaN(val)) return;

      document
        .querySelectorAll(`.sim-chip[data-group="${group}"]`)
        .forEach((btn) => btn.classList.remove("is-active"));
      chip.classList.add("is-active");

      state[group] = val;
      calculate();
    });
  });

  if (applyBtn) {
    applyBtn.addEventListener("click", () => {
      const res = calculate();
      const banner = document.getElementById("simSummaryBanner");
      const summaryText = document.getElementById("simSummaryText");
      const planSelect = document.getElementById("planHours");
      const childInput = document.getElementById("childInfo");
      const voucherCheck = document.querySelector('input[value="割引券を利用予定"]');

      if (planSelect) {
        const match = Array.from(planSelect.options).find((opt) =>
          opt.value.includes(`${res.hours}時間`)
        );
        if (match) planSelect.value = match.value;
      }

      if (childInput && !childInput.value.trim()) {
        childInput.value = `${res.children}人（例：2歳）`;
      }

      if (voucherCheck) {
        voucherCheck.checked = res.vouchers > 0;
      }

      if (banner && summaryText) {
        const voucherLabel = res.vouchers > 0 ? ` ／ 割引券 ${res.vouchers}枚利用` : "";
        summaryText.textContent = `ご希望：${res.hours}時間・お子さま${res.children}人${voucherLabel}（交通費込のお支払い目安：${res.total.toLocaleString("ja-JP")}円・税込）`;
        banner.hidden = false;
      }

      const reserveSection = document.getElementById("reserve");
      if (reserveSection) {
        reserveSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  calculate();
}

/**
 * モーダル制御
 */
function initModals() {
  const reportBtn = document.getElementById("openReportModal");
  const reportModal = document.getElementById("reportModal");

  const openModal = (modal) => {
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeAllModals = () => {
    document.querySelectorAll(".modal-overlay").forEach((m) => {
      m.hidden = true;
    });
    document.body.style.overflow = "";
  };

  if (reportBtn && reportModal) {
    reportBtn.addEventListener("click", () => openModal(reportModal));
  }

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });

  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeAllModals();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  window.__openThanksModal = () => openModal(document.getElementById("thanksModal"));
}

/**
 * 予約フォームのバリデーション＆完了モーダル
 */
function initReserveForm() {
  const form = document.getElementById("reserveForm");
  const errorEl = document.getElementById("formErrorMsg");
  const summaryEl = document.getElementById("thanksSummary");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (errorEl) errorEl.textContent = "";

    const name = form.parentName.value.trim();
    const kana = form.parentKana.value.trim();
    const email = form.parentEmail.value.trim();
    const tel = form.parentTel.value.trim();
    const area = form.area.value;
    const childInfo = form.childInfo.value.trim();

    if (!name || !kana || !email || !tel || !area || !childInfo) {
      if (errorEl) {
        errorEl.textContent = "必須項目（お名前・ふりがな・メール・お電話・エリア・お子さま情報）をすべてご入力ください。";
      }
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      if (errorEl) {
        errorEl.textContent = "メールアドレスの形式を正しくご入力ください。";
      }
      return;
    }

    const plan = form.planHours.value;
    const dateVal = form.preferredDate.value || "未定（ご相談）";

    if (summaryEl) {
      summaryEl.innerHTML = [
        `お名前：${escapeHtml(name)} 様`,
        `ご希望エリア：${escapeHtml(area)}`,
        `ご希望コース：${escapeHtml(plan)}`,
        `ご希望日：${escapeHtml(dateVal)}`,
        `お子さま情報：${escapeHtml(childInfo)}`,
      ].join("<br>");
    }

    form.reset();
    const simBanner = document.getElementById("simSummaryBanner");
    if (simBanner) simBanner.hidden = true;

    if (typeof window.__openThanksModal === "function") {
      window.__openThanksModal();
    }
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
