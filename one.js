const state = {
  student: { name: "Arjun Gupta", id: "STU-2024-001" },
  score: 1480,
  streak: 7,
  tasks: [
    { id: 1, title: "Complete Science Chapter 5", subject: "Science", points: 80, completed: false },
    { id: 2, title: "Solve Mathematics Worksheet", subject: "Mathematics", points: 60, completed: false },
    { id: 3, title: "Read English Literature Notes", subject: "English", points: 40, completed: true },
    { id: 4, title: "Practice 20 Coding Problems", subject: "Technology", points: 100, completed: false }
  ],
  leaderboard: [
    { name: "Maya Singh", score: 1920 },
    { name: "Rohan Das", score: 1760 },
    { name: "Zara Khan", score: 1610 },
    { name: "Arjun Gupta", score: 1480 },
    { name: "Leo Patel", score: 1320 }
  ],
  interests: ["Science", "Technology", "Mathematics"]
};

const taskList = document.getElementById("taskList");
const fullTaskList = document.getElementById("fullTaskList");
const taskDialog = document.getElementById("taskDialog");
const loginScreen = document.getElementById("loginScreen");
const appShell = document.getElementById("appShell");
const demoStudentId = "STU-2024-001";
const demoPassword = "studyquest";

function showApp() {
  loginScreen.classList.add("hidden");
  appShell.classList.remove("hidden");
}

document.getElementById("loginForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const studentId = document.getElementById("loginStudentId").value.trim();
  const password = document.getElementById("loginPassword").value;
  const error = document.getElementById("loginError");

  if (studentId !== demoStudentId || password !== demoPassword) {
    error.textContent = "That demo Student ID or password is not correct.";
    return;
  }

  sessionStorage.setItem("studyQuestSignedIn", "true");
  error.textContent = "";
  showApp();
});

document.getElementById("signOutButton").addEventListener("click", () => {
  sessionStorage.removeItem("studyQuestSignedIn");
  document.getElementById("loginForm").reset();
  loginScreen.classList.remove("hidden");
  appShell.classList.add("hidden");
});

function renderTasks() {
  const taskMarkup = state.tasks.map((task) => `
    <article class="task-item ${task.completed ? "completed" : ""}" data-task-id="${task.id}">
      <button class="task-check" aria-label="${task.completed ? "Mark incomplete" : "Complete task"}">${task.completed ? "✓" : ""}</button>
      <div>
        <h3>${task.title}</h3>
        <small>${task.subject}</small>
      </div>
      <span class="task-points">+${task.points} pts</span>
    </article>
  `).join("");

  taskList.innerHTML = taskMarkup;
  fullTaskList.innerHTML = taskMarkup;

  const completed = state.tasks.filter((task) => task.completed).length;
  document.getElementById("completedCount").textContent = String(completed + 9);
  document.getElementById("taskProgress").textContent = `of ${Math.max(18, completed + 9 + (state.tasks.length - completed))} this week`;
  updateProgress();
  bindTaskChecks();
}

function bindTaskChecks() {
  document.querySelectorAll(".task-item").forEach((item) => {
    const check = item.querySelector(".task-check");
    check.addEventListener("click", () => {
      const id = Number(item.dataset.taskId);
      const task = state.tasks.find((entry) => entry.id === id);
      if (!task) return;

      task.completed = !task.completed;
      state.score += task.completed ? task.points : -task.points;
      state.leaderboard.find((student) => student.name === state.student.name).score = state.score;
      document.getElementById("totalScore").textContent = state.score.toLocaleString();
      document.getElementById("scoreGrowth").textContent = `+${task.completed ? task.points : 0} points added`;
      renderTasks();
      renderLeaderboard();

      if (sessionStorage.getItem("studyQuestSignedIn") === "true") showApp();
      showToast(task.completed ? `Task complete! +${task.points} points` : "Task reopened");
    });
  });
}

function updateProgress() {
  const completed = state.tasks.filter((task) => task.completed).length;
  const percent = Math.round((completed / state.tasks.length) * 100);
  document.getElementById("progressPercent").textContent = `${percent}%`;
  document.getElementById("progressRing").style.setProperty("--progress", `${percent}%`);
}

function renderLeaderboard() {
  const ranking = [...state.leaderboard].sort((a, b) => b.score - a.score);
  const preview = document.getElementById("leaderboardPreview");
  preview.innerHTML = ranking.slice(0, 4).map((student, index) => `
    <article class="leader">
      <span class="leader-rank">#${index + 1}</span>
      <div><strong>${student.name}</strong><small>${student.score.toLocaleString()} pts</small></div>
    </article>
  `).join("");

  document.getElementById("fullLeaderboard").innerHTML = ranking.map((student, index) => `
    <article class="leader">
      <span class="leader-rank">#${index + 1}</span>
      <div><strong>${student.name}</strong><small>${student.score.toLocaleString()} pts</small></div>
    </article>
  `).join("");

  document.getElementById("podium").innerHTML = [ranking[1], ranking[0], ranking[2]].map((student, index) => {
    const position = index === 1 ? "first" : "";
    const medal = index === 1 ? "🥇" : index === 0 ? "🥈" : "🥉";
    return `<article class="podium-card ${position}">
      <div style="font-size:2.4rem">${medal}</div>
      <strong>${student.name}</strong>
      <span>${student.score.toLocaleString()} pts</span>
    </article>`;
  }).join("");

  const rank = ranking.findIndex((student) => student.name === state.student.name) + 1;
  document.getElementById("rankValue").textContent = `#${rank}`;
}

function showToast(message) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  Object.assign(toast.style, {
    position: "fixed",
    right: "24px",
    bottom: "24px",
    zIndex: "100",
    borderRadius: "10px",
    padding: "14px 18px",
    color: "#fff",
    background: "#20263a",
    boxShadow: "0 12px 30px rgba(0,0,0,.18)",
    fontWeight: "800"
  });
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2200);
}

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => switchView(button.dataset.view));
});

document.querySelectorAll("[data-view-link]").forEach((button) => {
  button.addEventListener("click", () => switchView(button.dataset.viewLink));
});

function switchView(viewName) {
  document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach((button) => button.classList.remove("active"));

  document.getElementById(`${viewName}View`).classList.add("active");
  document.querySelector(`.nav-item[data-view="${viewName}"]`).classList.add("active");
}

document.getElementById("completeAllButton").addEventListener("click", () => {
  let pointsEarned = 0;
  state.tasks.forEach((task) => {
    if (!task.completed) {
      task.completed = true;
      pointsEarned += task.points;
    }
  });
  state.score += pointsEarned;
  state.leaderboard.find((student) => student.name === state.student.name).score = state.score;
  document.getElementById("totalScore").textContent = state.score.toLocaleString();
  document.getElementById("scoreGrowth").textContent = `+${pointsEarned} points added`;
  renderTasks();
  renderLeaderboard();
  showToast(`All tasks complete! +${pointsEarned} points`);
});

document.getElementById("themeButton").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

document.getElementById("addTaskButton").addEventListener("click", () => {
  taskDialog.showModal();
});

document.getElementById("taskForm").addEventListener("submit", (event) => {
  const submitter = event.submitter;
  if (!submitter || submitter.value === "cancel") return;
  event.preventDefault();

  const title = document.getElementById("taskName").value.trim();
  const subject = document.getElementById("taskSubject").value;
  const points = Number(document.getElementById("taskPoints").value);
  if (!title) return;

  state.tasks.push({ id: Date.now(), title, subject, points, completed: false });
  taskDialog.close();
  event.target.reset();
  document.getElementById("taskPoints").value = "50";
  renderTasks();
  showToast("Study task added");
});

document.querySelectorAll(".interest-tags button").forEach((button) => {
  if (state.interests.includes(button.dataset.interest)) button.classList.add("selected");
  button.addEventListener("click", () => button.classList.toggle("selected"));
});

const initials = state.student.name.split(" ").map((part) => part[0]).join("");
document.getElementById("studentAvatar").textContent = initials;
document.getElementById("sidebarName").textContent = state.student.name;
document.getElementById("sidebarId").textContent = state.student.id;
document.getElementById("welcomeName").textContent = `Good morning, ${state.student.name.split(" ")[0]}!`;
document.getElementById("streakCount").textContent = state.streak;

renderTasks();
renderLeaderboard();
