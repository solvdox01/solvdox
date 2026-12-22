/* =========================================================
   SolvDox Interactive Task & Gmail Claim Logic
   ========================================================= */

// Your Gmail address where users send their completed-task screenshot
const REWARD_GMAIL = "solvdox01@gmail.com";

// List of 10 Tasks
const TASKS = [
  {
    id: 1,
    title: "Download the app (App Task #1)",
    desc: "Click the link and download the app and open the app login to a new account and paste the referral code 893IHSA3 complete your 1st app task.",
    type: "link",
    url: "https://play.google.com/store/apps/details?id=com.diamondwalafireffmaxredeemcode",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 2,
    title: "Explore CashPanda App (App Task #2)",
    desc: "Click the link to open CashPanda on Google Play and download the app and login to a new account complete your 2nd app task.",
    type: "link",
    url: "https://play.google.com/store/apps/details?id=com.rayole.cashpanda2&referrer=h09RhY",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 3,
    title: "Explore ProRewards App (App Task #3)",
    desc: "Click the link to open ProRewards on Google Play and download the app and register to a new account complete your 3rd app task.",
    type: "link",
    url: "https://play.google.com/store/apps/details?id=io.prorewards.twa&pcampaignid=web_share",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 4,
    title: "Explore mRewards App (App Task #4)",
    desc: "Click the link to open mRewards and register to a new account complete your 4th app task.",
    type: "link",
    url: "https://mrewards.app/?uid=Wb1XzWb2My",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 5,
    title: "Explore STAN App (App Task #5)",
    desc: "Click the link to open STAN and complete your 5th app task.",
    type: "link",
    url: "https://getstan.page.link/RvGTvEr7j3ZzmTmz6",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 6,
    title: "Explore CashRocket App (App Task #6)",
    desc: "Click the link to open CashRocket on Google Play and complete your 6th app task.",
    type: "link",
    url: "https://play.google.com/store/apps/details?id=com.rayole.cashrocket2&referrer=Gfpis8",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 7,
    title: "Explore GReward App (App Task #7)",
    desc: "Click the link to open GReward and complete your 7th app task.",
    type: "link",
    url: "https://greward.net/invite/GR8D2AF5",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 8,
    title: "Subscribe Channel SolvDox (Task #8)",
    desc: "Open the official SolvDox YouTube channel, subscribe, and wait 5 seconds to verify.",
    type: "subscribe",
    url: "https://youtube.com/@solvdox?si=qPT23Blwm-SbMiYi",
    buttonText: "Subscribe SolvDox ↗",
    featured: true
  },
  {
    id: 9,
    title: "Explore the Salt Mango app (Task #9)",
    desc: "Click the link Open Google Play and download the app and register to a new account.",
    type: "link",
     url: "https://apiv2.saltmangoquiz.com/api/referral/LgvYQ",
     buttonText: "Open App Link ↗",
     featured: true
  },
  {
    id: 10,
    title: "Explore the Cash Mafia app (Task #10)",
    desc: "Click the link Open Google Play and download the app and register to a new account.",
    type: "link",
     url: "https://play.google.com/store/apps/details?id=com.rayole.cashmafia2&referrer=AJ2bV7",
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

supportGmailText.textContent = REWARD_GMAIL;
inlineGmailRef.textContent = REWARD_GMAIL;

function updateGmailComposeUrl() {
  const platform = platformSelect.value;
  const subject = encodeURIComponent(`SolvDox 10 Tasks Completed Screenshot — ${platform}`);
  const body = encodeURIComponent(
    `Hello SolvDox Team,\n\nI have completed all 10 tasks (including subscribing to Channel SolvDox) and attached my screenshot.\nPreferred Reward Platform: ${platform}\n\nPlease send my redeem code to this Gmail within 3–5 hours.\n\nThank you!`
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

  if (completedIds.length === TASKS.length) {
    openRewardModal();
  }
}

function updateProgressUI() {
  const count = completedIds.length;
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

claimRewardBtn.addEventListener("click", openRewardModal);
closeModalBtn.addEventListener("click", () => rewardModal.classList.add("hidden"));
platformSelect.addEventListener("change", () => {
  updateGmailComposeUrl();
  copyFeedback.textContent = "";
});

copyGmailBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(REWARD_GMAIL);
    copyFeedback.textContent = `✓ Copied ${REWARD_GMAIL} to clipboard!`;
  } catch {
    copyFeedback.textContent = `Send your screenshot to ${REWARD_GMAIL}`;
  }
});

resetTasksBtn.addEventListener("click", () => {
  completedIds = [];
  localStorage.removeItem("solvdox_completed");
  updateProgressUI();
  renderTasks();
});

updateProgressUI();
renderTasks();

