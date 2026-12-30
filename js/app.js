/* =========================================================
   SolvDox Interactive Task & Gmail Claim Logic
   ========================================================= */

// Your Gmail address where users send their completed-task screenshot
const REWARD_GMAIL = "solvdox01@gmail.com";

// List of Tasks (10 main tasks + 2 extra tasks under Task #1)
const TASKS = [
  {
    id: 1,
    title: "Download Earn Burst (App Task #1)",
    desc: "Click the link to open Earn Burst on Google Play, sign in, and complete your 1st app task.",
    type: "link",
    url: "https://play.google.com/store/apps/details?id=com.ss.earnburst&referrer=utm_source%3Dref%26utm_medium%3DzOI6vZC5xhO4ANGXo07VO1wnDN23",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 1.1,
    title: "Download Diamond Wala App (Task #1b)",
    desc: "Click the link to open Diamond Wala on Google Play, sign up, and paste referral code 893IHSA3.",
    type: "link",
    url: "https://play.google.com/store/apps/details?id=com.diamondwalafireffmaxredeemcode",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 1.2,
    title: "Download mReward App (Task #1c)",
    desc: "Click the link to open mReward, complete the task, and take your screenshot proof.",
    type: "link",
    url: "https://share.google/32N6vAZx0nxNowDdW",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 2,
    title: "Explore Earn Coins App (App Task #2)",
    desc: "Click the link to open Earn Coins on Google Play, complete tasks, and collect your screenshot proof.",
    type: "link",
    url: "https://play.google.com/store/apps/details?id=com.gog.earncoins&referrer=utm_source%3Dref%26utm_medium%3DShayCCfVGXMX05P9s6yJqloH4Fy1%26anid%3Dadmob",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 3,
    title: "Explore Snap Rewards App (App Task #3)",
    desc: "Click the link to open Snap Rewards on Google Play and complete your 3rd app task.",
    type: "link",
    url: "https://play.google.com/store/apps/details?id=com.snap.rewards&referrer=AEnexpzdKtcxSeugD1OEGXAYNMi1",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 4,
    title: "Explore RP Rewards App (App Task #4)",
    desc: "Click the link to open RP Rewards, complete tasks or surveys, and take your screenshot proof.",
    type: "link",
    url: "https://rprewards.b4a.io/?uid=7GRaUzezjh",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 5,
    title: "Explore FlashEarn App (App Task #5)",
    desc: "Click the link to open FlashEarn, sign in with Google, and use referral code 0I95ST if prompted.",
    type: "link",
    url: "https://flashearn.shop/App/reffer.php?code=0I95ST",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 6,
    title: "Explore Kamai App (App Task #6)",
    desc: "Click the link to open Kamai and use referral code KAMAILKS5 to complete your 6th app task.",
    type: "link",
    url: "https://kamai.klikto.in/ref/KAMAILKS5",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 7,
    title: "Explore MatchPanda App (App Task #7)",
    desc: "Click the link to open MatchPanda with ref CFC42D23, play games or surveys, and verify.",
    type: "link",
    url: "https://matchpanda.fun/rewards?ref=CFC42D23",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 8,
    title: "Explore CashAdda App (App Task #8)",
    desc: "Click the link to open CashAdda via referral 1881768 and complete your 8th app task.",
    type: "link",
    url: "https://cashaddas.meapps.xyz/refer/1881768",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 9,
    title: "Explore Granny Rewards App (App Task #9)",
    desc: "Click the link to open Granny Rewards with ref juvNZ6KG, complete offers, and take a screenshot.",
    type: "link",
    url: "https://grwrds.link/ref/juvNZ6KG",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 10,
    title: "Explore RewardX App (App Task #10)",
    desc: "Click the link to open RewardX on Google Play and use referral code 7362269.",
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
const resetTasksBtn = document.getElementById("resetTasksBtn");
const rewardModal = document.getElementById("rewardModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const supportGmailText = document.getElementById("supportGmailText");
const inlineGmailRef = document.getElementById("inlineGmailRef");
const copyGmailBtn = document.getElementById("copyGmailBtn");
const platformSelect = document.getElementById("platformSelect");
const composeGmailLink = document.getElementById("composeGmailLink");
const copyFeedback = document.getElementById("copyFeedback");

if (supportGmailText) supportGmailText.textContent = REWARD_GMAIL;
if (inlineGmailRef) inlineGmailRef.textContent = REWARD_GMAIL;


function updateGmailComposeUrl() {
  const platform = platformSelect.value;
  const total = TASKS.length;
  const subject = encodeURIComponent(`SolvDox ${total} Tasks Completed Screenshot — ${platform}`);
  const body = encodeURIComponent(
    `Hello SolvDox Team,\n\nI have completed all ${total} tasks and attached my screenshot.\nPreferred Reward Platform: ${platform}\n\nPlease send my redeem code to this Gmail within 3–5 hours.\n\nThank you!`
  );
  composeGmailLink.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(REWARD_GMAIL)}&su=${subject}&body=${body}`;
}

updateGmailComposeUrl();

function switchTab(tabName) {
  tabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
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
  el.addEventListener("click", (e) => {
    e.preventDefault();
    switchTab(el.dataset.tabLink);
  });
});

function completeTask(id) {
  if (!completedIds.includes(id)) {
    completedIds.push(id);
    localStorage.setItem("solvdox_completed", JSON.stringify(completedIds));
  }
  updateProgressUI();
  renderTasks();

  const completedCount = completedIds.filter((doneId) =>
    TASKS.some((task) => task.id === doneId)
  ).length;

  if (completedCount === TASKS.length) {
    openRewardModal();
  }
}

function updateProgressUI() {
  const count = completedIds.filter((doneId) =>
    TASKS.some((task) => task.id === doneId)
  ).length;
  const total = TASKS.length;
  const pct = Math.round((count / total) * 100);

  document.getElementById("navProgressBadge").textContent = `${count}/${total}`;
  document.getElementById("homeProgressText").textContent = `${count} / ${total} Completed`;
  document.getElementById("homeProgressBar").style.width = `${pct}%`;
  document.getElementById("taskProgressLabel").textContent = `${pct}% (${count} of ${total} Tasks Done)`;
  document.getElementById("taskProgressBar").style.width = `${pct}%`;

  if (count === total) {
    claimRewardBtn.disabled = false;
    claimRewardBtn.textContent = "🎉 Claim Redeem Code via Gmail";
  } else {
    claimRewardBtn.disabled = true;
    claimRewardBtn.innerHTML = `🔒 Claim Redeem Code (<span id="btnCount">${count}</span>/${total})`;
  }
}

function renderTasks() {
  taskListContainer.innerHTML = "";

  TASKS.forEach((task) => {
    const isDone = completedIds.includes(task.id);
    const card = document.createElement("div");
    card.className = `task-card ${task.featured ? "featured" : ""} ${isDone ? "done" : ""}`;

    const info = document.createElement("div");
    info.className = "task-info";
    info.innerHTML = `
      <div class="task-num">${isDone ? "✓" : task.id}</div>
      <div>
        <div class="task-title">${task.title}</div>
        <div class="task-desc">${task.desc}</div>
      </div>
    `;

    const action = document.createElement("div");
    action.className = "task-action";

    if (isDone) {
      action.innerHTML = `<span class="status-done">✓ Completed</span>`;
    } else if (task.type === "link" || task.type === "subscribe") {
      const linkBtn = document.createElement("a");
      linkBtn.href = task.url;
      linkBtn.target = "_blank";
      linkBtn.rel = "noopener noreferrer";
      linkBtn.className = task.type === "subscribe" ? "btn btn-youtube btn-sm" : "btn btn-primary btn-sm";
      linkBtn.textContent = task.buttonText || "Open App Link ↗";
      linkBtn.addEventListener("click", () => {
        linkBtn.style.pointerEvents = "none";
        linkBtn.style.opacity = "0.75";
        let sec = 5;
        linkBtn.textContent = `Verifying (${sec}s)...`;
        const timer = setInterval(() => {
          sec--;
          if (sec > 0) {
            linkBtn.textContent = `Verifying (${sec}s)...`;
          } else {
            clearInterval(timer);
            completeTask(task.id);
          }
        }, 1000);
      });
      action.appendChild(linkBtn);
    } else {
      const btn = document.createElement("button");
      btn.className = "btn btn-primary btn-sm";
      btn.textContent = "Complete Task";
      btn.onclick = () => completeTask(task.id);
      action.appendChild(btn);
    }

    card.append(info, action);
    taskListContainer.appendChild(card);
  });
}

function openRewardModal() {
  updateGmailComposeUrl();
  copyFeedback.textContent = "";
  rewardModal.classList.remove("hidden");
}
if (claimRewardBtn) {
  claimRewardBtn.addEventListener("click", openRewardModal);
}
if (closeModalBtn && rewardModal) {
  closeModalBtn.addEventListener("click", () => rewardModal.classList.add("hidden"));
}
if (platformSelect) {
  platformSelect.addEventListener("change", () => {
    updateGmailComposeUrl();
    if (copyFeedback) copyFeedback.textContent = "";
  });
}
if (copyGmailBtn) {
  copyGmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(REWARD_GMAIL);
      if (copyFeedback) copyFeedback.textContent = `✓ Copied ${REWARD_GMAIL} to clipboard!`;
    } catch {
      if (copyFeedback) copyFeedback.textContent = `Send your screenshot to ${REWARD_GMAIL}`;
    }
  });
}



if (resetTasksBtn) {
  resetTasksBtn.addEventListener("click", () => {
    completedIds = [];
    localStorage.removeItem("solvdox_completed");
    updateProgressUI();
    renderTasks();
  });
}


updateProgressUI();
renderTasks();
