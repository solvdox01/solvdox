/* =========================================================
   SolvDox Interactive Task & Gmail Claim Logic
   ========================================================= */

// Your Gmail address where users send their completed-task screenshot
const REWARD_GMAIL = "solvdox01@gmail.com";

// Optional website URL (update if you want a different site)
const WEBSITE_URL = "https://solvdox01.github.io/solvdox/";

// 10 main tasks + 2 extra tasks under Task #1 (12 items total)
const TASKS = [
  {
    id: 1,
    title: "Download Earn Burst (App Task #1)",
    desc: "Install Earn Burst from Google Play, sign in, and start earning coins & rewards.",
    type: "link",
    url: "https://play.google.com/store/apps/details?id=com.ss.earnburst&referrer=utm_source%3Dref%26utm_medium%3DzOI6vZC5xhO4ANGXo07VO1wnDN23",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 1.1,
    title: "Download Diamond Wala App (Task #1b)",
    desc: "Install Diamond Wala from Google Play and enter referral code 893IHSA3 for 100 tokens.",
    type: "link",
    url: "https://play.google.com/store/apps/details?id=com.diamondwalafireffmaxredeemcode",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 1.2,
    title: "Download mReward App (Task #1c)",
    desc: "Open the mReward link, complete the task, and take your screenshot proof.",
    type: "link",
    url: "https://share.google/32N6vAZx0nxNowDdW",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 2,
    title: "Explore Earn Coins App (App Task #2)",
    desc: "Open Earn Coins on Google Play, complete tasks, and collect your screenshot proof.",
    type: "link",
    url: "https://play.google.com/store/apps/details?id=com.gog.earncoins&referrer=utm_source%3Dref%26utm_medium%3DShayCCfVGXMX05P9s6yJqloH4Fy1%26anid%3Dadmob",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 3,
    title: "Explore Snap Rewards (App Task #3)",
    desc: "Install Snap Rewards via the referral link and finish your 3rd app task.",
    type: "link",
    url: "https://play.google.com/store/apps/details?id=com.snap.rewards&referrer=AEnexpzdKtcxSeugD1OEGXAYNMi1",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 4,
    title: "Explore RP Rewards (App Task #4)",
    desc: "Open RP Rewards, complete tasks/surveys, and take your completion screenshot.",
    type: "link",
    url: "https://rprewards.b4a.io/?uid=7GRaUzezjh",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 5,
    title: "Download FlashEarn (App Task #5)",
    desc: "Install FlashEarn, sign in with Google, and use referral code 0I95ST if prompted.",
    type: "link",
    url: "https://flashearn.shop/App/reffer.php?code=0I95ST",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 6,
    title: "Join Kamai App (App Task #6)",
    desc: "Install Kamai using referral code KAMAILKS5 and complete your 6th task.",
    type: "link",
    url: "https://kamai.klikto.in/ref/KAMAILKS5",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 7,
    title: "Play MatchPanda (App Task #7)",
    desc: "Download MatchPanda with ref CFC42D23, play games/surveys, and verify.",
    type: "link",
    url: "https://matchpanda.fun/rewards?ref=CFC42D23",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 8,
    title: "Explore CashAdda (App Task #8)",
    desc: "Open CashAdda via referral 1881768 and complete your 8th task.",
    type: "link",
    url: "https://cashaddas.meapps.xyz/refer/1881768",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 9,
    title: "Try Granny Rewards (App Task #9)",
    desc: "Download Granny Rewards with ref juvNZ6KG, complete offers, and screenshot.",
    type: "link",
    url: "https://grwrds.link/ref/juvNZ6KG",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 10,
    title: "Download RewardX (App Task #10)",
    desc: "Install RewardX from Google Play and use referral code 7362269.",
    type: "link",
    url: "https://play.google.com/store/apps/details?id=com.loftlime.rewardx&referrer=7362269",
    buttonText: "Open App Link ↗",
    featured: true
  }
];

let completedIds = JSON.parse(localStorage.getItem("solvdox_completed") || "[]");

const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");
const tabLinks = document.querySelectorAll("[data-tab-link]");
const taskListContainer = document.getElementById("taskListContainer");
const claimRewardBtn = document.getElementById("claimRewardBtn");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const claimStatusText = document.getElementById("claimStatusText");
const resetProgressBtn = document.getElementById("resetProgressBtn");

// Claim Modal Elements
const claimModal = document.getElementById("claimModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalProgressSummary = document.getElementById("modalProgressSummary");
const modalGmailDisplay = document.getElementById("modalGmailDisplay");
const openGmailComposeBtn = document.getElementById("openGmailComposeBtn");
const copyGmailBtn = document.getElementById("copyGmailBtn");
const copyTemplateBtn = document.getElementById("copyTemplateBtn");
const modalFeedback = document.getElementById("modalFeedback");

// Link Update Tab Elements
const linkUpdateForm = document.getElementById("linkUpdateForm");
const saveLinksBtn = document.getElementById("saveLinksBtn");
const resetLinksBtn = document.getElementById("resetLinksBtn");
const linkUpdateFeedback = document.getElementById("linkUpdateFeedback");

// Toast
const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2600);
}

function getSavedCustomUrls() {
  try {
    return JSON.parse(localStorage.getItem("solvdox_custom_urls") || "{}");
  } catch {
    return {};
  }
}

function getEffectiveTaskUrl(task) {
  const customUrls = getSavedCustomUrls();
  const custom = (customUrls[task.id] || "").trim();
  return custom || task.url;
}

function switchTab(tabName) {
  tabButtons.forEach((btn) => {
    const isActive = btn.dataset.tab === tabName;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  tabPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

tabLinks.forEach((el) => {
  el.addEventListener("click", () => {
    const targetTab = el.dataset.tabLink;
    if (targetTab) switchTab(targetTab);
  });
});

function saveCompletedIds() {
  localStorage.setItem("solvdox_completed", JSON.stringify(completedIds));
}

function isTaskCompleted(id) {
  return completedIds.includes(id);
}

function markTaskCompleted(id) {
  if (!completedIds.includes(id)) {
    completedIds.push(id);
    saveCompletedIds();
    updateProgressUI();
    renderTasks();
  }
}

function toggleTaskCompleted(id) {
  if (isTaskCompleted(id)) {
    completedIds = completedIds.filter((item) => item !== id);
    showToast(`Task #${id} marked as incomplete.`);
  } else {
    completedIds.push(id);
    showToast(`Task #${id} marked as completed.`);
  }
  saveCompletedIds();
  updateProgressUI();
  renderTasks();
}

function updateProgressUI() {
  const total = TASKS.length;
  const count = completedIds.filter((id) => TASKS.some((t) => t.id === id)).length;
  const percent = Math.round((count / total) * 100);

  if (progressText) progressText.textContent = `${count}/${total}`;
  if (progressFill) progressFill.style.width = `${percent}%`;

  if (claimRewardBtn) {
    claimRewardBtn.disabled = count < total;
  }

  if (claimStatusText) {
    if (count === total) {
      claimStatusText.textContent =
        `All ${total}/${total} tasks completed! Click "Claim Redeem Code via Gmail" and send your screenshot to ${REWARD_GMAIL}.`;
    } else {
      const remaining = total - count;
      claimStatusText.textContent =
        `Complete all ${total} tasks to unlock Gmail claim (${remaining} task${remaining === 1 ? "" : "s"} remaining).`;
    }
  }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderTasks() {
  if (!taskListContainer) return;
  taskListContainer.innerHTML = "";

  TASKS.forEach((task) => {
    const done = isTaskCompleted(task.id);
    const effectiveUrl = getEffectiveTaskUrl(task);

    const card = document.createElement("article");
    card.className = `task-card${done ? " completed" : ""}`;
    card.dataset.taskId = String(task.id);

    card.innerHTML = `
      <div class="task-top">
        <div class="task-badges">
          <span class="task-num">Task #${task.id}</span>
          <span class="task-status ${done ? "done" : "pending"}">
            ${done ? "✓ Completed" : "Pending"}
          </span>
        </div>
      </div>

      <div>
        <h3 class="task-title">${escapeHtml(task.title)}</h3>
        <p class="task-desc">${escapeHtml(task.desc)}</p>
      </div>

      <div class="task-url-preview" title="${escapeHtml(effectiveUrl)}">
        Link: ${escapeHtml(effectiveUrl)}
      </div>

      <div class="task-actions">
        <button
          type="button"
          class="btn btn-primary task-open-btn"
          data-task-id="${task.id}"
        >
          ${escapeHtml(task.buttonText)}
        </button>

        <button
          type="button"
          class="btn btn-ghost task-toggle-btn"
          data-toggle-id="${task.id}"
        >
          ${done ? "Mark Pending" : "Mark Done"}
        </button>
      </div>
    `;

    taskListContainer.appendChild(card);
  });

  document.querySelectorAll(".task-open-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.taskId);
      const task = TASKS.find((t) => t.id === id);
      if (!task) return;

      const url = getEffectiveTaskUrl(task);
      window.open(url, "_blank", "noopener,noreferrer");

      setTimeout(() => {
        markTaskCompleted(id);
        showToast(`Task #${id} verified & marked completed.`);
      }, 1200);
    });
  });

  document.querySelectorAll(".task-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.toggleId);
      toggleTaskCompleted(id);
    });
  });
}

function buildClaimEmailBody() {
  const completedList = TASKS.map(
    (t) => `- Task #${t.id}: ${t.title} (${isTaskCompleted(t.id) ? "Completed" : "Pending"})`
  ).join("\n");

  return [
    "Hello SolvDox Team,",
    "",
    `I have completed all ${TASKS.length} tasks on ${WEBSITE_URL} and attached my completion screenshot.`,
    "",
    "Task Checklist:",
    completedList,
    "",
    "My Redeem Code Delivery Gmail: [Enter your Gmail here]",
    "Expected Delivery Window: Within 3–5 hours"
  ].join("\n");
}

function openClaimModal() {
  const count = completedIds.filter((id) => TASKS.some((t) => t.id === id)).length;
  if (count < TASKS.length) {
    showToast(`Please complete all ${TASKS.length} tasks first.`);
    return;
  }

  if (modalProgressSummary) {
    modalProgressSummary.textContent = `${count}/${TASKS.length} Tasks Completed`;
  }
  if (modalGmailDisplay) {
    modalGmailDisplay.textContent = REWARD_GMAIL;
  }
  if (modalFeedback) {
    modalFeedback.textContent = "";
  }

  const subject = encodeURIComponent(`SolvDox ${TASKS.length} Tasks Completed - Redeem Code Claim`);
  const body = encodeURIComponent(buildClaimEmailBody());
  const mailtoUrl = `mailto:${encodeURIComponent(REWARD_GMAIL)}?subject=${subject}&body=${body}`;

  if (openGmailComposeBtn) {
    openGmailComposeBtn.href = mailtoUrl;
  }

  if (claimModal) {
    claimModal.classList.add("open");
    claimModal.setAttribute("aria-hidden", "false");
  }
}

function closeClaimModal() {
  if (!claimModal) return;
  claimModal.classList.remove("open");
  claimModal.setAttribute("aria-hidden", "true");
}

if (claimRewardBtn) {
  claimRewardBtn.addEventListener("click", openClaimModal);
}
if (closeModalBtn) {
  closeModalBtn.addEventListener("click", closeClaimModal);
}
if (claimModal) {
  claimModal.addEventListener("click", (e) => {
    if (e.target === claimModal) closeClaimModal();
  });
}

if (copyGmailBtn) {
  copyGmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(REWARD_GMAIL);
      if (modalFeedback) modalFeedback.textContent = `Copied ${REWARD_GMAIL} to clipboard.`;
      showToast("Reward Gmail copied!");
    } catch {
      if (modalFeedback) modalFeedback.textContent = `Copy manually: ${REWARD_GMAIL}`;
    }
  });
}

if (copyTemplateBtn) {
  copyTemplateBtn.addEventListener("click", async () => {
    const template = buildClaimEmailBody();
    try {
      await navigator.clipboard.writeText(template);
      if (modalFeedback) modalFeedback.textContent = "Claim message template copied.";
      showToast("Claim template copied!");
    } catch {
      if (modalFeedback) modalFeedback.textContent = "Unable to auto-copy on this browser.";
    }
  });
}

if (resetProgressBtn) {
  resetProgressBtn.addEventListener("click", () => {
    completedIds = [];
    saveCompletedIds();
    updateProgressUI();
    renderTasks();
    showToast("Task progress reset.");
  });
}

function renderLinkUpdateForm() {
  if (!linkUpdateForm) return;
  const customUrls = getSavedCustomUrls();
  linkUpdateForm.innerHTML = "";

  TASKS.forEach((task) => {
    const row = document.createElement("div");
    row.className = "link-row";

    const currentVal = customUrls[task.id] || task.url;

    row.innerHTML = `
      <label for="task-url-${task.id}">
        Task #${task.id} — ${escapeHtml(task.title)}
      </label>
      <input
        id="task-url-${task.id}"
        type="url"
        data-task-input="${task.id}"
        value="${escapeHtml(currentVal)}"
        placeholder="https://..."
        required
      />
    `;
    linkUpdateForm.appendChild(row);
  });
}

if (saveLinksBtn) {
  saveLinksBtn.addEventListener("click", () => {
    const inputs = document.querySelectorAll("[data-task-input]");
    const nextCustomUrls = {};
    let allValid = true;

    inputs.forEach((input) => {
      const id = Number(input.dataset.taskInput);
      const val = input.value.trim();
      try {
        const parsed = new URL(val);
        if (!["http:", "https:"].includes(parsed.protocol)) {
          allValid = false;
          return;
        }
        nextCustomUrls[id] = val;
      } catch {
        allValid = false;
      }
    });

    if (!allValid) {
      if (linkUpdateFeedback) {
        linkUpdateFeedback.textContent = "Please enter valid http:// or https:// URLs for all tasks.";
      }
      showToast("Invalid URL detected.");
      return;
    }

    localStorage.setItem("solvdox_custom_urls", JSON.stringify(nextCustomUrls));
    if (linkUpdateFeedback) {
      linkUpdateFeedback.textContent = "All task links updated and saved in browser storage.";
    }
    renderTasks();
    showToast("Task links updated!");
  });
}

if (resetLinksBtn) {
  resetLinksBtn.addEventListener("click", () => {
    localStorage.removeItem("solvdox_custom_urls");
    renderLinkUpdateForm();
    renderTasks();
    if (linkUpdateFeedback) {
      linkUpdateFeedback.textContent = "Restored default links from app.js.";
    }
    showToast("Default links restored.");
  });
}

// Initial Render
renderLinkUpdateForm();
renderTasks();
updateProgressUI();
