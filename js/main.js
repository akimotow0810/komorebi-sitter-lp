/**
 * こもれびシッター 初回お試しプランLP インタラクション制御
 * - スクロール連動フェードイン
 * - サービス指針 3H / 補足アコーディオン開閉
 * - かんたん料金シミュレーター＆予約フォーム自動連携
 * - 保育レポート拡大モーダル・予約完了モーダル
 * - フローティングCTAの表示制御
 */

document.addEventListener("DOMContentLoaded", () => {
  initScrollReveal();
  initFloatingCta();
  initAccordions(".principle-trigger");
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
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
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
    if (window.scrollY > 360) {
      cta.classList.add("is-shown");
    } else {
      cta.classList.remove("is-shown");
    }
  };

  window.addEventListener("scroll", updateVisibility, { passive: true });
  updateVisibility();
}

/**
 * 汎用アコーディオン開閉（ARIA準拠）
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
 * 初回お試し 料金シミュレーター
 * - 基本：3時間 9,900円（税込）、延長：30分毎 1,650円（税込）
 * - 兄弟2人目以降：シッター費50%OFF
 * - スタッフ交通費：990円（税込・一律）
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
    hours: 3,
    children: 1,
    vouchers: 0,
  };

  const calculate = () => {
    const extraHalfHours = Math.max(0, (state.hours - 3) * 2);
    const baseFee = 9900 + extraHalfHours * 1650;
    const siblingCount = Math.max(0, state.children - 1);
    const siblingFee = Math.round(baseFee * 0.5 * siblingCount);
    const transportFee = 990;
    const discount = state.vouchers * 2200;
    const total = Math.max(0, baseFee + siblingFee + transportFee - discount);

    baseEl.textContent = `${baseFee.toLocaleString("ja-JP")}円`;
    siblingEl.textContent = `${siblingFee.toLocaleString("ja-JP")}円`;
    discountEl.textContent = `-${discount.toLocaleString("ja-JP")}円`;
    totalEl.textContent = total.toLocaleString("ja-JP");

    return { ...state, baseFee, siblingFee, transportFee, discount, total };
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
        childInput.value = `${res.children}人（例：4歳）`;
      }

      if (voucherCheck) {
        voucherCheck.checked = res.vouchers > 0;
      }

      if (banner && summaryText) {
        const voucherLabel = res.vouchers > 0 ? ` ／ 割引券 ${res.vouchers}枚利用` : "";
        summaryText.textContent = `ご希望：${res.hours}時間・お子さま${res.children}人${voucherLabel}（お支払い目安：${res.total.toLocaleString("ja-JP")}円・税込）`;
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
 * モーダル制御（保育レポート拡大・予約完了）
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
 * Web予約フォームのバリデーション＆デモ完了モーダル表示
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
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
