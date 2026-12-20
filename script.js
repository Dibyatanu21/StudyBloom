// ==========================================
// STUDYBLOOM - SMART STUDY PLANNER
// ==========================================


// ==========================================
// 1. SETTINGS AND VARIABLES
// ==========================================

const STORAGE_KEY = "studyBloomData_v1";

const DEFAULT_SUBJECTS = [
  "Mathematics",
  "Computer Science",
  "Physics",
  "English"
];

const PRIORITY_ORDER = { High: 0, Medium: 1, Low: 2 };
const BASE_TITLE = document.title;

const $ = (id) => document.getElementById(id);

let data = loadData();

let timerMode = "focus";
let timerSeconds = data.settings.focus * 60;
let timerInitial = data.settings.focus * 60;
let timerInterval = null;
let timerRunning = false;
let timerEndTime = null;
let toastTimeout;
let currentDay = today();


// ==========================================
// 2. DATE FUNCTIONS
// ==========================================

function today() {
  return todayFromDate(new Date());
}

function todayFromDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function dateLabel(date) {
  const parsed = new Date(date + "T00:00:00");

  if (Number.isNaN(parsed.getTime())) return "Unknown date";

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short"
  });
}


// ==========================================
// 3. CREATE UNIQUE ID
// ==========================================

function createId() {
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();

  return "task-" + Date.now() + "-" + Math.random().toString(36).slice(2);
}


// ==========================================
// 4. LOAD / NORMALIZE DATA
// ==========================================

function prefersDark() {
  return Boolean(
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

// Validates any saved or imported object. Returns null if unusable.
function normalizeData(saved) {
  if (
    !saved ||
    !Array.isArray(saved.tasks) ||
    !Array.isArray(saved.subjects)
  ) {
    return null;
  }

  return {
    ...normalizeExtras(saved),
    tasks: saved.tasks.map(task => ({
      id: String(task.id || createId()),
      title: String(task.title || ""),
      subject: String(task.subject || ""),
      date: String(task.date || today()),

      priority: ["Low", "Medium", "High"].includes(task.priority)
        ? task.priority
        : "Medium",

      duration: Math.max(5, Math.min(600, Number(task.duration) || 30)),

      notes: String(task.notes || ""),
      spent: Math.max(0, Number(task.spent) || 0),
      completed: Boolean(task.completed),
      completedAt: task.completedAt || null
    })),

    subjects: [
      ...new Set(saved.subjects.filter(s => typeof s === "string"))
    ],

    dark: typeof saved.dark === "boolean" ? saved.dark : prefersDark(),

    lastReminder: typeof saved.lastReminder === "string"
      ? saved.lastReminder
      : ""
  };
}

function loadData() {
  try {
    const saved = normalizeData(
      JSON.parse(localStorage.getItem(STORAGE_KEY))
    );

    if (saved) return saved;

  } catch (error) {
    console.warn("Could not load saved data:", error);
  }

  return {
    tasks: [],
    subjects: [...DEFAULT_SUBJECTS],
    ...normalizeExtras({}),
    dark: prefersDark(),
    lastReminder: ""
  };
}


// ==========================================
// 5. SAVE DATA
// ==========================================

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;

  } catch (error) {
    console.error("Could not save data:", error);
    showToast("Unable to save data in this browser.");
    return false;
  }
}


// ==========================================
// 6. ESCAPE HTML
// ==========================================

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}


// ==========================================
// 7. TOAST MESSAGE
// ==========================================

function showToast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    $("toast").classList.remove("show");
  }, 2400);
}


// ==========================================
// 8. STUDY STREAK (derived from real tasks)
// ==========================================

// Dates are calculated from tasks that are currently completed, so
// un-ticking or deleting a task can no longer keep a streak alive.
function getCompletedDates() {
  return [
    ...new Set(
      data.tasks
        .filter(task => task.completed && task.completedAt)
        .map(task => task.completedAt)
    )
  ];
}

function getStreak() {
  const dates = getCompletedDates().sort().reverse();

  if (!dates.length) return 0;

  let cursor = today();

  // No activity today yet? The streak can still be alive from yesterday.
  if (dates[0] !== cursor) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    cursor = todayFromDate(yesterday);
  }

  let count = 0;

  for (const date of dates) {
    if (date !== cursor) {
      if (date > cursor) continue;
      break;
    }

    count++;

    const previous = new Date(cursor + "T00:00:00");
    previous.setDate(previous.getDate() - 1);
    cursor = todayFromDate(previous);
  }

  return count;
}


// ==========================================
// 9. UPDATE DASHBOARD STATISTICS
// ==========================================

function updateStats() {
  $("studyTime").textContent =
    `Study time: ${fmtMin(studyMinutes(1))} today · ${fmtMin(studyMinutes(7))} this week`;

  const done = data.tasks.filter(task => task.completed).length;
  const pending = data.tasks.length - done;

  const todayTasks = data.tasks.filter(task => task.date === today());
  const todayDone = todayTasks.filter(task => task.completed).length;

  const todayPercent = todayTasks.length
    ? Math.round(todayDone / todayTasks.length * 100)
    : 0;

  const overall = data.tasks.length
    ? Math.round(done / data.tasks.length * 100)
    : 0;

  const streak = getStreak();

  $("completedCount").textContent = done;
  $("pendingCount").textContent = pending;

  $("streakCount").textContent = `${streak} ${streak === 1 ? "day" : "days"}`;
  $("sideStreak").textContent = `${streak} day streak`;

  $("todayPercent").textContent = todayPercent + "%";
  $("overallPercent").textContent = overall + "%";

  $("overallCircle").style.background =
    `conic-gradient(var(--purple) ${overall}%, var(--track) ${overall}%)`;

  $("overallSummary").textContent =
    `${done} of ${data.tasks.length} tasks completed. Keep going!`;
}


// ==========================================
// 10. TASK HELPERS
// ==========================================

function isOverdue(task) {
  return !task.completed && task.date < today();
}

function compareTasks(a, b) {
  return (
    a.date.localeCompare(b.date) ||
    PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] ||
    a.title.localeCompare(b.title)
  );
}

function taskMarkup(task) {
  const priority = ["Low", "Medium", "High"].includes(task.priority)
    ? task.priority
    : "Medium";

  const overdue = isOverdue(task);

  return `
    <article class="task-item ${task.completed ? "completed" : ""} ${overdue ? "overdue" : ""}">

      <button
        class="task-check ${task.completed ? "done" : ""}"
        data-action="toggle"
        data-id="${escapeHTML(task.id)}"
        aria-label="Toggle task completion"
        aria-pressed="${task.completed}"
      >
        ${task.completed ? "✓" : ""}
      </button>

      <div class="task-main">

        <b>${escapeHTML(task.title)}</b>

        <small>
          ${escapeHTML(task.subject)}
          · ${overdue ? '<span class="overdue-tag">Overdue</span> · ' : ""}Due ${dateLabel(task.date)}
          · ${task.spent ? task.spent + "/" : ""}${Number(task.duration) || 30} min
        </small>

        ${task.notes
          ? `<small class="task-notes" title="${escapeHTML(task.notes)}">${escapeHTML(task.notes)}</small>`
          : ""}

      </div>

      <span class="priority ${priority}">${priority}</span>

      <div class="task-actions">

        <button data-action="edit" data-id="${escapeHTML(task.id)}"
          aria-label="Edit task">✎</button>

        <button data-action="delete" data-id="${escapeHTML(task.id)}"
          aria-label="Delete task">×</button>

      </div>

    </article>
  `;
}


// ==========================================
// 11. RENDER TASKS
// ==========================================

function renderTasks() {

  // Today's tasks + anything unfinished from earlier days
  const todays = data.tasks
    .filter(task => task.date === today() || isOverdue(task))
    .sort((a, b) =>
      Number(a.completed) - Number(b.completed) || compareTasks(a, b)
    );

  $("todayTasks").innerHTML = todays.length
    ? todays.slice(0, 5).map(taskMarkup).join("")
    : `<div class="empty-state">🌱 No tasks planned for today. Add one small goal!</div>`;


  const load = dayLoad(today());
  const limit = data.settings.dailyLimit;

  $("dayNotice").textContent = load > limit
    ? `⚠ ${fmtMin(load)} planned today is over your ${fmtMin(limit)} limit. Consider moving some tasks.`
    : load ? `${fmtMin(load)} of study planned today.` : "";

  $("dayNotice").classList.toggle("warn", load > limit);
  $("rescheduleBtn").hidden = !data.tasks.some(isOverdue);

  // Search and filter
  const query = $("taskSearch").value.toLowerCase();
  const status = $("statusFilter").value;
  const subject = $("subjectFilter").value;

  const filtered = data.tasks
    .filter(task => {

      const matchesSearch =
        task.title.toLowerCase().includes(query) ||
        task.subject.toLowerCase().includes(query);

      const matchesStatus =
        status === "all" ||
        (status === "completed") === task.completed;

      const matchesSubject =
        subject === "all" || task.subject === subject;

      return matchesSearch && matchesStatus && matchesSubject;

    })
    .sort(compareTasks);


  $("allTasks").innerHTML = filtered.length
    ? filtered.map(taskMarkup).join("")
    : `<div class="empty-state">No matching tasks yet. Add a task to get started.</div>`;

  updateStats();
  drawCharts();
  renderBreakdown();
}


// ==========================================
// 12. FILL SUBJECT DROPDOWNS
// ==========================================

function fillSubjectOptions() {

  const options = data.subjects.map(subject => `
    <option value="${escapeHTML(subject)}">${escapeHTML(subject)}</option>
  `).join("");

  $("taskSubject").innerHTML =
    options || `<option value="">Add a subject first</option>`;

  const old = $("subjectFilter").value;

  $("subjectFilter").innerHTML =
    `<option value="all">All subjects</option>${options}`;

  if (data.subjects.includes(old)) {
    $("subjectFilter").value = old;
  }
}


// ==========================================
// 13. RENDER SUBJECTS
// ==========================================

function renderSubjects() {

  $("subjectGrid").innerHTML = data.subjects.length

    ? data.subjects.map(subject => {

        const tasks = data.tasks.filter(task => task.subject === subject);
        const done = tasks.filter(task => task.completed).length;

        return `
          <article class="subject-card">
            <h3>📚 ${escapeHTML(subject)}</h3>
            <p>${done} completed · ${tasks.length - done} pending</p>
            <button class="open-btn" data-subject-open="${escapeHTML(subject)}">Open</button><button data-subject-delete="${escapeHTML(subject)}">Remove</button>
          </article>
        `;

      }).join("")

    : `<div class="empty-state">Add your first subject above.</div>`;
}


// ==========================================
// 14. SUBJECT-WISE PROGRESS
// ==========================================

function renderBreakdown() {

  $("subjectBreakdown").innerHTML = data.subjects.length

    ? data.subjects.map(subject => {

        const tasks = data.tasks.filter(task => task.subject === subject);
        const done = tasks.filter(task => task.completed).length;

        const percent = tasks.length
          ? Math.round(done / tasks.length * 100)
          : 0;

        return `
          <div class="breakdown-row">
            <b>${escapeHTML(subject)}</b>
            <div class="bar-track">
              <div class="bar-fill" style="width:${percent}%"></div>
            </div>
            <span>${done}/${tasks.length}</span>
          </div>
        `;

      }).join("")

    : `<div class="empty-state">Add subjects to see a breakdown.</div>`;
}


// ==========================================
// 15. WEEKLY DATA
// ==========================================

function getWeekData() {

  const days = [];

  for (let i = 6; i >= 0; i--) {

    const date = new Date();
    date.setDate(date.getDate() - i);

    const key = todayFromDate(date);

    const count = data.tasks.filter(task =>
      task.completed && task.completedAt === key
    ).length;

    days.push({
      date: key,
      label: date.toLocaleDateString("en-IN", { weekday: "short" }),
      count
    });

  }

  return days;
}


// ==========================================
// 16. DRAW CHARTS
// ==========================================

function cssVar(name, fallback) {
  return getComputedStyle(document.body)
    .getPropertyValue(name).trim() || fallback;
}

function drawChart(canvasId) {

  const canvas = $(canvasId);

  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  const width = Math.max(260, canvas.clientWidth);
  const height = 220;
  const dpr = window.devicePixelRatio || 1;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  canvas.style.width = "100%";
  canvas.style.height = height + "px";

  ctx.scale(dpr, dpr);

  const days = getWeekData();

  const maxValue = Math.max(1, ...days.map(day => day.count));

  const left = 30;
  const right = width - 15;
  const top = 18;
  const bottom = height - 35;

  const chartHeight = bottom - top;
  const chartWidth = right - left;

  const gap = chartWidth / days.length;
  const barWidth = Math.min(27, gap * 0.55);


  // Grid lines
  ctx.strokeStyle = cssVar("--border", "#eeeaf4");
  ctx.lineWidth = 1;

  for (let i = 0; i <= 4; i++) {
    const y = top + (chartHeight / 4) * i;

    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(right, y);
    ctx.stroke();
  }


  const mutedColor = cssVar("--muted", "#7a7589");
  const textColor = cssVar("--text", "#302d3d");


  // Bars and labels
  days.forEach((day, index) => {

    const x = left + gap * index + gap / 2;

    const barHeight = (day.count / maxValue) * (chartHeight - 10);
    const barH = Math.max(2, barHeight);
    const y = bottom - barH;

    ctx.fillStyle = "#8065d8";

    const radius = Math.min(6, barWidth / 2);

    ctx.beginPath();

    // roundRect is missing in older browsers (e.g. Safari < 16)
    if (ctx.roundRect) {
      ctx.roundRect(x - barWidth / 2, y, barWidth, barH, radius);
    } else {
      ctx.rect(x - barWidth / 2, y, barWidth, barH);
    }

    ctx.fill();


    // Day labels
    ctx.fillStyle = mutedColor;
    ctx.font = "11px Arial";
    ctx.textAlign = "center";
    ctx.fillText(day.label, x, height - 12);


    // Task count
    if (day.count > 0) {
      ctx.fillStyle = textColor;
      ctx.font = "11px Arial";
      ctx.fillText(day.count, x, Math.max(12, y - 7));
    }

  });

}

function drawCharts() {
  drawChart("weeklyChart");
  drawChart("progressChart");
}


// ==========================================
// 17. RENDER EVERYTHING
// ==========================================

function renderAll() {

  // Apply theme before drawing charts
  document.body.classList.toggle("dark", data.dark);

  $("themeIcon").textContent = data.dark ? "☀" : "☾";

  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.content = data.dark ? "#191725" : "#8065d8";

  fillSubjectOptions();

  // renderTasks already refreshes stats, charts and the breakdown
  applySettings();

  renderTasks();

  renderSubjects();

  $("guideCard").hidden = data.guideHidden;

  renderExams();

  renderSubjectDetail();

  renderPlanner();

  fillTimerTasks();
}


// ==========================================
// 18. TASK MODAL
// ==========================================

function openModal(task = null) {

  $("taskForm").reset();

  $("editTaskId").value = "";
  $("taskDate").value = today();
  $("taskPriority").value = "Medium";
  $("taskDuration").value = 30;

  fillSubjectOptions();

  if (task) {

    $("modalTitle").textContent = "Edit Task";

    $("editTaskId").value = task.id;
    $("taskTitle").value = task.title;
    $("taskSubject").value = task.subject;
    $("taskDate").value = task.date;
    $("taskPriority").value = task.priority;
    $("taskDuration").value = task.duration;
    $("taskNotes").value = task.notes;

  } else {

    $("modalTitle").textContent = "Add New Task";

  }

  $("taskModal").classList.add("open");

  $("taskTitle").focus();
}

function closeModal() {
  $("taskModal").classList.remove("open");
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && $("taskModal").classList.contains("open")) {
    closeModal();
  }
});


// ==========================================
// 19. ADD OR UPDATE TASK
// ==========================================

$("taskForm").addEventListener("submit", function(event) {

  event.preventDefault();

  const id = $("editTaskId").value;
  const title = $("taskTitle").value.trim();
  const subject = $("taskSubject").value;
  const date = $("taskDate").value;
  const priority = $("taskPriority").value;
  const duration = Number($("taskDuration").value);
  const notes = $("taskNotes").value.trim();

  if (!title || !subject || !date) {
    showToast("Please complete all required fields.");
    return;
  }

  if (!data.subjects.includes(subject)) {
    showToast("Please select a valid subject.");
    return;
  }

  if (!Number.isInteger(duration) || duration < 5 || duration > 600) {
    showToast("Duration must be between 5 and 600 minutes.");
    return;
  }

  if (!["Low", "Medium", "High"].includes(priority)) {
    showToast("Please select a valid priority.");
    return;
  }

  const oldTask = data.tasks.find(task => task.id === id);

  const task = {
    id: id || createId(),
    title,
    subject,
    date,
    priority,
    duration,
    notes,
    completed: oldTask ? oldTask.completed : false,
    completedAt: oldTask ? oldTask.completedAt : null,
    spent: oldTask ? oldTask.spent : 0
  };

  if (oldTask) {
    const index = data.tasks.findIndex(t => t.id === id);
    data.tasks[index] = task;
    showToast("Task updated successfully!");
  } else {
    data.tasks.push(task);
    showToast("New task added successfully!");
  }

  saveData();
  renderAll();
  closeModal();

  const load = dayLoad(date);

  if (load > data.settings.dailyLimit) {
    showToast(`Heads up: ${fmtMin(load)} planned on ${dateLabel(date)} is over your daily limit.`);
  }

});


// ==========================================
// 20. TASK ACTIONS
// ==========================================

function handleTaskAction(event) {

  const button = event.target.closest("[data-action]");

  if (!button) return;

  const id = button.dataset.id;
  const action = button.dataset.action;

  const task = data.tasks.find(t => t.id === id);

  if (!task) return;

  if (action === "toggle") {

    task.completed = !task.completed;

    if (task.completed) {
      task.completedAt = today();
      showToast("Great work! Task completed 🎉");
    } else {
      task.completedAt = null;
      showToast("Task marked as pending.");
    }

  } else if (action === "edit") {

    openModal(task);
    return;

  } else if (action === "delete") {

    if (!confirm("Are you sure you want to delete this task?")) return;

    data.tasks = data.tasks.filter(t => t.id !== id);

    showToast("Task deleted.");

  }

  saveData();
  renderAll();

}


// ==========================================
// 21. SUBJECT ACTIONS
// ==========================================

$("subjectForm").addEventListener("submit", function(event) {

  event.preventDefault();

  const subject = $("subjectName").value.trim();

  if (!subject) {
    showToast("Enter a subject name.");
    return;
  }

  const exists = data.subjects.some(
    s => s.toLowerCase() === subject.toLowerCase()
  );

  if (exists) {
    showToast("This subject already exists.");
    return;
  }

  data.subjects.push(subject);

  $("subjectName").value = "";

  saveData();
  renderAll();

  showToast("Subject added successfully!");

});

$("subjectGrid").addEventListener("click", function(event) {

  const button = event.target.closest("[data-subject-delete]");

  if (!button) return;

  const subject = button.dataset.subjectDelete;

  if (data.tasks.some(task => task.subject === subject)) {
    showToast("Delete or reassign its tasks first.");
    return;
  }

  if (!confirm(`Remove ${subject} from your subjects?`)) return;

  data.subjects = data.subjects.filter(s => s !== subject);
  delete data.subjectInfo[subject];
  if (selectedSubject === subject) selectedSubject = "";

  saveData();
  renderAll();

  showToast("Subject removed.");

});


// ==========================================
// 22. NAVIGATION
// ==========================================

function showView(viewId) {

  const selected = $(viewId);

  if (!selected) return;

  document.querySelectorAll(".view").forEach(view => {
    view.classList.remove("active");
  });

  document.querySelectorAll(".nav-link[data-view]").forEach(link => {
    link.classList.remove("active");
    link.removeAttribute("aria-current");
  });

  selected.classList.add("active");

  const activeLink = document.querySelector(`.nav-link[data-view="${viewId}"]`);

  if (activeLink) {
    activeLink.classList.add("active");
    activeLink.setAttribute("aria-current", "page");
  }

  const titles = {
    dashboard: "Home",
    tasks: "To-Do List",
    subjects: "Subjects",
    focus: "Focus Timer",
    progress: "My Progress",
    exams: "Exam Prep",
    planner: "Weekly Plan",
    settings: "Settings"
  };

  $("pageTitle").textContent = titles[viewId] || "StudyBloom";

  if (viewId === "progress" || viewId === "dashboard") {
    drawCharts();
  }

}

document.querySelectorAll(".nav-link[data-view]").forEach(link => {
  link.addEventListener("click", () => showView(link.dataset.view));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showView(button.dataset.go));
});


// ==========================================
// 23. THEME TOGGLE
// ==========================================

$("themeToggle").addEventListener("click", function() {

  data.dark = !data.dark;

  saveData();
  renderAll();

  showToast(data.dark ? "Dark mode enabled." : "Light mode enabled.");

});


// ==========================================
// 24. SEARCH, FILTER AND MODAL EVENTS
// ==========================================

$("taskSearch").addEventListener("input", renderTasks);
$("statusFilter").addEventListener("change", renderTasks);
$("subjectFilter").addEventListener("change", renderTasks);

$("addTaskBtn").addEventListener("click", () => openModal());
$("quickAddBtn").addEventListener("click", () => openModal());
$("closeModal").addEventListener("click", closeModal);
$("cancelModal").addEventListener("click", closeModal);

$("taskModal").addEventListener("click", function(event) {
  if (event.target === $("taskModal")) closeModal();
});

$("allTasks").addEventListener("click", handleTaskAction);
$("todayTasks").addEventListener("click", handleTaskAction);


// ==========================================
// 25. NOTIFICATIONS AND SOUND
// ==========================================

function notify(body) {
  if ("Notification" in window && Notification.permission === "granted") {
    try {
      new Notification("StudyBloom", { body });
    } catch (error) {
      console.warn("Notification failed:", error);
    }
  }
}

function beep() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;

    if (!AudioCtx) return;

    const audio = new AudioCtx();

    [0, 0.25, 0.5].forEach(offset => {
      const osc = audio.createOscillator();
      const gain = audio.createGain();

      osc.frequency.value = 880;
      gain.gain.value = 0.08;

      osc.connect(gain);
      gain.connect(audio.destination);

      osc.start(audio.currentTime + offset);
      osc.stop(audio.currentTime + offset + 0.15);
    });

    setTimeout(() => audio.close(), 1200);

  } catch (error) {
    console.warn("Could not play sound:", error);
  }
}

// Once per day: remind about tasks and exams (respecting Settings).
function checkDeadlineReminders() {

  if (!("Notification" in window) || Notification.permission !== "granted") return;

  if (data.lastReminder === today()) return;

  const parts = [];

  if (data.settings.remindTasks) {
    const due = data.tasks.filter(task => !task.completed && task.date <= today());
    const overdue = due.filter(task => task.date < today()).length;

    if (due.length) {
      parts.push(
        `${due.length} task${due.length === 1 ? "" : "s"} to finish` +
        (overdue ? ` (${overdue} overdue)` : " today")
      );
    }
  }

  if (data.settings.remindExams) {
    const soon = data.exams
      .filter(exam => daysUntil(exam.date) >= 0 && daysUntil(exam.date) <= 7)
      .sort((a, b) => a.date.localeCompare(b.date));

    if (soon.length) {
      const d = daysUntil(soon[0].date);
      parts.push(`${soon[0].name} ${d === 0 ? "is today" : `in ${d} day${d === 1 ? "" : "s"}`}`);
    }
  }

  if (!parts.length) return;

  notify("Reminder: " + parts.join(" · ") + ".");

  data.lastReminder = today();
  saveData();
}

$("notificationBtn").addEventListener("click", async function() {

  if (!("Notification" in window)) {
    showToast("Notifications are not supported by this browser.");
    return;
  }

  if (Notification.permission === "granted") {
    showToast("Reminders are already enabled.");
    return;
  }

  if (Notification.permission === "denied") {
    showToast("Notifications are blocked in browser settings.");
    return;
  }

  try {

    const permission = await Notification.requestPermission();

    if (permission === "granted") {
      showToast("Reminders enabled! You'll hear about due tasks and the timer.");
      notify("Your study planner is ready!");
      checkDeadlineReminders();
    } else {
      showToast("Notification permission was not granted.");
    }

  } catch (error) {
    console.error(error);
    showToast("Could not enable notifications.");
  }

});


// ==========================================
// 26. POMODORO TIMER
// ==========================================

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function updateTimerDisplay() {

  const text = formatTime(timerSeconds);

  $("timerDisplay").textContent = text;

  const elapsed = timerInitial - timerSeconds;

  const progress = timerInitial > 0 ? elapsed / timerInitial * 100 : 0;

  const angle = progress * 3.6;

  $("timerDisplay").closest(".timer-circle").style.background =
    `conic-gradient(var(--purple) ${angle}deg, var(--track) ${angle}deg)`;

  // Show the countdown in the browser tab while it is running
  document.title = timerRunning
    ? `${text} · ${timerMode === "focus" ? "Focus" : "Break"} | StudyBloom`
    : BASE_TITLE;

}

function stopTimer() {

  clearInterval(timerInterval);

  timerInterval = null;
  timerRunning = false;
  timerEndTime = null;

  $("startTimer").textContent = "Start";

  document.title = BASE_TITLE;

}

function tickTimer() {

  // Based on the real clock, so background tabs cannot slow it down
  timerSeconds = Math.max(0, Math.ceil((timerEndTime - Date.now()) / 1000));

  if (timerSeconds > 0) {
    updateTimerDisplay();
    return;
  }

  const finishedMode = timerMode;

  stopTimer();
  updateTimerDisplay();
  beep();

  if (finishedMode === "focus") {
    addStudyTime(data.settings.focus);
    showToast("Focus session complete! Time for a break 🎉");
    notify("Focus session finished. Take a 5-minute break!");
    setTimerMode("break");
  } else {
    showToast("Break over! Ready for the next focus session?");
    notify("Break finished. Ready to focus again?");
    setTimerMode("focus");
  }

}

function startTimer() {

  if (timerRunning) return;

  timerRunning = true;
  timerEndTime = Date.now() + timerSeconds * 1000;

  $("startTimer").textContent = "Pause";

  timerInterval = setInterval(tickTimer, 250);

  updateTimerDisplay();

}

function resetTimer() {
  stopTimer();
  timerSeconds = timerInitial;
  updateTimerDisplay();
}

function setTimerMode(mode) {

  stopTimer();

  timerMode = mode;

  if (mode === "focus") {
    timerInitial = data.settings.focus * 60;
    $("focusMode").classList.add("active");
    $("breakMode").classList.remove("active");
    $("timerLabel").textContent = "Time to focus!";
  } else {
    timerInitial = data.settings.break * 60;
    $("breakMode").classList.add("active");
    $("focusMode").classList.remove("active");
    $("timerLabel").textContent = "Take a short break!";
  }

  timerSeconds = timerInitial;

  updateTimerDisplay();

}

$("startTimer").addEventListener("click", function() {
  if (timerRunning) {
    stopTimer();
    updateTimerDisplay();
  } else {
    startTimer();
  }
});

$("resetTimer").addEventListener("click", resetTimer);
$("focusMode").addEventListener("click", () => setTimerMode("focus"));
$("breakMode").addEventListener("click", () => setTimerMode("break"));


// ==========================================
// 27. EXPORT / IMPORT BACKUP
// ==========================================

$("exportBtn").addEventListener("click", function() {

  const blob = new Blob(
    [JSON.stringify(data, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `studybloom-backup-${today()}.json`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);

  showToast("Backup downloaded.");

});

$("importBtn").addEventListener("click", () => $("importFile").click());

$("importFile").addEventListener("change", function() {

  const file = this.files && this.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {

    try {

      const imported = normalizeData(JSON.parse(reader.result));

      if (!imported) {
        showToast("That file is not a valid StudyBloom backup.");
        return;
      }

      if (!confirm(
        `Replace your current data with this backup (${imported.tasks.length} tasks)?`
      )) return;

      data = imported;

      saveData();
      renderAll();

      showToast("Backup restored successfully!");

    } catch (error) {
      console.error(error);
      showToast("Could not read that file.");
    }

  };

  reader.onerror = () => showToast("Could not read that file.");

  reader.readAsText(file);

  this.value = "";

});


// ==========================================
// 28. QUOTE AND DATE
// ==========================================

function updateQuote() {

  const quotes = [
    "Believe in your ability to grow.",
    "Small progress is still progress.",
    "Your future is created by what you do today.",
    "Stay focused and keep learning.",
    "Every expert was once a beginner.",
    "Consistency is more important than perfection.",
    "Dream big, study smart and work hard."
  ];

  $("motivationQuote").textContent = quotes[new Date().getDate() % quotes.length];

}

function updateCurrentDate() {

  $("currentDate").textContent =
    new Date().toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });

}


// ==========================================
// 29. MIDNIGHT ROLLOVER AND RESIZE
// ==========================================

function checkNewDay() {

  if (today() === currentDay) return;

  currentDay = today();

  updateCurrentDate();
  updateQuote();
  renderAll();
  checkDeadlineReminders();

}

setInterval(checkNewDay, 60 * 1000);

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) checkNewDay();
});

let resizeTimeout;

window.addEventListener("resize", function() {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(drawCharts, 150);
});


// ==========================================
// EXTRA DATA: EXAMS, STUDY TIME, SETTINGS
// ==========================================

function clampNum(value, min, max, fallback) {
  const n = Math.round(Number(value));
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
}

function normalizeExtras(saved) {
  const s = saved.settings || {};

  return {
    ...extraLists(saved),
    exams: (Array.isArray(saved.exams) ? saved.exams : []).map(exam => ({
      id: String(exam.id || createId()),
      name: String(exam.name || "Exam"),
      subject: String(exam.subject || ""),
      date: String(exam.date || today()),
      topics: (Array.isArray(exam.topics) ? exam.topics : []).map(topic => ({
        id: String(topic.id || createId()),
        text: String(topic.text || ""),
        done: Boolean(topic.done)
      }))
    })),

    sessions: saved.sessions && typeof saved.sessions === "object" && !Array.isArray(saved.sessions)
      ? Object.fromEntries(
          Object.entries(saved.sessions)
            .filter(([, v]) => Number.isFinite(Number(v)))
            .map(([k, v]) => [k, Number(v)])
        )
      : {},

    settings: {
      textSize: ["small", "medium", "large"].includes(s.textSize) ? s.textSize : "medium",
      focus: clampNum(s.focus, 1, 180, 25),
      break: clampNum(s.break, 1, 60, 5),
      dailyLimit: clampNum(s.dailyLimit, 30, 1440, 240),
      remindTasks: s.remindTasks !== false,
      remindExams: s.remindExams !== false
    }
  };
}

function fmtMin(m) {
  if (m < 60) return `${m} min`;
  return `${Math.floor(m / 60)} h` + (m % 60 ? ` ${m % 60} min` : "");
}

function daysUntil(date) {
  const a = new Date(date + "T00:00:00");
  const b = new Date(today() + "T00:00:00");
  return Math.round((a - b) / 86400000);
}

function dayLoad(date) {
  return data.tasks
    .filter(task => !task.completed && task.date === date)
    .reduce((sum, task) => sum + task.duration, 0) + planMinutes(date);
}

function studyMinutes(days) {
  let total = 0;

  for (let i = 0; i < days; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    total += data.sessions[todayFromDate(d)] || 0;
  }

  return total;
}

function addStudyTime(minutes) {
  data.sessions[today()] = (data.sessions[today()] || 0) + minutes;

  const linked = data.tasks.find(t => t.id === $("timerTask").value);
  if (linked) linked.spent = (linked.spent || 0) + minutes;
  saveData();
  renderAll();
}


// ==========================================
// SMART RESCHEDULING
// ==========================================

function rescheduleOverdue() {

  const late = data.tasks
    .filter(isOverdue)
    .sort((a, b) =>
      PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] ||
      a.date.localeCompare(b.date)
    );

  if (!late.length) return;

  late.forEach(task => {
    for (let i = 0; i < 60; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const key = todayFromDate(d);
      const load = dayLoad(key);

      if (load === 0 || load + task.duration <= data.settings.dailyLimit || i === 59) {
        task.date = key;
        break;
      }
    }
  });

  saveData();
  renderAll();

  showToast(`Moved ${late.length} task${late.length === 1 ? "" : "s"} to days with free time.`);
}

$("rescheduleBtn").addEventListener("click", rescheduleOverdue);


// ==========================================
// EXAM PREP
// ==========================================

function examMarkup(exam) {

  const d = daysUntil(exam.date);
  const label = d > 0 ? `${d} day${d === 1 ? "" : "s"} left` : d === 0 ? "Today!" : "Finished";

  const total = exam.topics.length;
  const done = exam.topics.filter(topic => topic.done).length;
  const left = total - done;
  const pct = total ? Math.round(done / total * 100) : 0;
  const id = escapeHTML(exam.id);

  let plan = "";

  if (!total) plan = "Add topics to build a revision plan.";
  else if (d > 0 && left) plan = `Revision plan: about ${Math.ceil(left / d)} topic${Math.ceil(left / d) === 1 ? "" : "s"} per day.`;
  else if (d > 0) plan = "All topics revised 🎉";

  return `
    <article class="exam-card ${d >= 0 && d <= 7 ? "soon" : ""} ${d < 0 ? "past" : ""}">

      <div class="exam-head">
        <div>
          <h3>${escapeHTML(exam.name)}</h3>
          <p class="muted">${escapeHTML(exam.subject)} · ${dateLabel(exam.date)}</p>
        </div>
        <span class="countdown">${label}</span>
      </div>

      <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
      <p class="muted">${done}/${total} topics revised. ${plan}</p>

      <div class="checklist exam-topics">
        ${exam.topics.map(topic => `
          <label>
            <input type="checkbox" data-topic="${escapeHTML(topic.id)}" data-exam="${id}" ${topic.done ? "checked" : ""}>
            ${escapeHTML(topic.text)}
          </label>`).join("")}
      </div>

      <form class="exam-topic-form" data-exam="${id}">
        <input type="text" maxlength="80" placeholder="Add a topic" aria-label="Add a topic" required>
        <button class="secondary-button" type="submit">Add</button>
      </form>

      <button class="danger-link" data-exam-delete="${id}">Delete exam</button>

    </article>
  `;
}

function renderExams() {

  const current = $("examSubject").value;

  $("examSubject").innerHTML = data.subjects.map(subject =>
    `<option value="${escapeHTML(subject)}">${escapeHTML(subject)}</option>`
  ).join("") || `<option value="">No subject</option>`;

  if (data.subjects.includes(current)) $("examSubject").value = current;

  const exams = [...data.exams].sort((a, b) => a.date.localeCompare(b.date));

  $("examList").innerHTML = exams.length
    ? exams.map(examMarkup).join("")
    : `<div class="empty-state">No exams yet. Add one above to start a countdown.</div>`;
}

$("examForm").addEventListener("submit", function(event) {

  event.preventDefault();

  const name = $("examName").value.trim();
  const subject = $("examSubject").value;
  const date = $("examDate").value;

  if (!name || !date) {
    showToast("Enter an exam name and date.");
    return;
  }

  data.exams.push({ id: createId(), name, subject, date, topics: [] });

  $("examName").value = "";

  saveData();
  renderAll();

  showToast("Exam added!");
});

$("examList").addEventListener("change", function(event) {

  const box = event.target.closest("[data-topic]");

  if (!box) return;

  const exam = data.exams.find(e => e.id === box.dataset.exam);
  const topic = exam && exam.topics.find(t => t.id === box.dataset.topic);

  if (!topic) return;

  topic.done = box.checked;

  saveData();
  renderAll();
});

$("examList").addEventListener("submit", function(event) {

  const form = event.target.closest(".exam-topic-form");

  if (!form) return;

  event.preventDefault();

  const text = form.querySelector("input").value.trim();
  const exam = data.exams.find(e => e.id === form.dataset.exam);

  if (!text || !exam) return;

  exam.topics.push({ id: createId(), text, done: false });

  saveData();
  renderAll();
});

$("examList").addEventListener("click", function(event) {

  const button = event.target.closest("[data-exam-delete]");

  if (!button) return;

  if (!confirm("Delete this exam and its topics?")) return;

  data.exams = data.exams.filter(e => e.id !== button.dataset.examDelete);

  saveData();
  renderAll();
});


// ==========================================
// SETTINGS AND PRIVACY
// ==========================================

function applySettings() {

  const s = data.settings;

  document.body.classList.toggle("text-small", s.textSize === "small");
  document.body.classList.toggle("text-large", s.textSize === "large");

  $("textSize").value = s.textSize;
  $("focusMinutes").value = s.focus;
  $("breakMinutes").value = s.break;
  $("dailyLimit").value = s.dailyLimit;
  $("remindTasks").checked = s.remindTasks;
  $("remindExams").checked = s.remindExams;
}

["textSize", "focusMinutes", "breakMinutes", "dailyLimit", "remindTasks", "remindExams"]
  .forEach(id => $(id).addEventListener("change", () => {

    const s = data.settings;

    s.textSize = $("textSize").value;
    s.focus = clampNum($("focusMinutes").value, 1, 180, s.focus);
    s.break = clampNum($("breakMinutes").value, 1, 60, s.break);
    s.dailyLimit = clampNum($("dailyLimit").value, 30, 1440, s.dailyLimit);
    s.remindTasks = $("remindTasks").checked;
    s.remindExams = $("remindExams").checked;

    saveData();

    if (!timerRunning) setTimerMode(timerMode);

    renderAll();

    showToast("Settings saved.");
  }));

$("hideGuide").addEventListener("click", () => {
  data.guideHidden = true;
  saveData();
  renderAll();
});

$("showGuide").addEventListener("click", () => {
  data.guideHidden = false;
  saveData();
  renderAll();
  showView("dashboard");
});

$("deleteAllBtn").addEventListener("click", function() {

  if (!confirm("Delete ALL your StudyBloom data from this browser? This cannot be undone. Export a backup first if you are unsure.")) return;

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn(error);
  }

  data = loadData();

  stopTimer();
  setTimerMode("focus");
  renderAll();

  showToast("All data deleted.");
});


// ==========================================
// SAFE DATA HELPERS
// ==========================================

function cleanList(list, fn) {
  return Array.isArray(list) ? list.filter(x => x && typeof x === "object").map(fn) : [];
}

function safeUrl(value) {
  try {
    const url = new URL(String(value));
    return /^https?:$/.test(url.protocol) ? url.href : "";
  } catch (error) {
    return "";
  }
}

function extraLists(saved) {

  const info = saved.subjectInfo && typeof saved.subjectInfo === "object" ? saved.subjectInfo : {};

  return {
    guideHidden: saved.guideHidden === true,
    subjectInfo: Object.fromEntries(
      Object.entries(info)
        .filter(([, v]) => v && typeof v === "object")
        .map(([name, v]) => [name, {
          goal: String(v.goal || ""),
          topics: cleanList(v.topics, t => ({ id: String(t.id || createId()), text: String(t.text || ""), done: Boolean(t.done) })),
          notes: cleanList(v.notes, n => ({ id: String(n.id || createId()), text: String(n.text || ""), date: String(n.date || today()) })),
          links: cleanList(v.links, l => ({ id: String(l.id || createId()), title: String(l.title || ""), url: safeUrl(l.url) })).filter(l => l.url),
          cards: cleanList(v.cards, c => ({ id: String(c.id || createId()), q: String(c.q || ""), a: String(c.a || "") }))
        }])
    ),

    plan: cleanList(saved.plan, p => ({
      id: String(p.id || createId()),
      title: String(p.title || "Study session"),
      subject: String(p.subject || ""),
      date: String(p.date || today()),
      time: /^\d{2}:\d{2}$/.test(p.time) ? p.time : "09:00",
      minutes: clampNum(p.minutes, 5, 600, 60),
      repeat: ["once", "weekly", "weekdays"].includes(p.repeat) ? p.repeat : "once"
    }))
  };
}


// ==========================================
// SUBJECT DETAIL: GOALS, TOPICS, NOTES, LINKS, FLASHCARDS
// ==========================================

let selectedSubject = "";

function getInfo(subject) {
  if (!data.subjectInfo[subject]) {
    data.subjectInfo[subject] = { goal: "", topics: [], notes: [], links: [], cards: [] };
  }
  return data.subjectInfo[subject];
}

function renderSubjectDetail() {

  const box = $("subjectDetail");

  if (!selectedSubject || !data.subjects.includes(selectedSubject)) {
    box.innerHTML = "";
    return;
  }

  const info = getInfo(selectedSubject);

  const row = (kind, id, inner) => `
    <div class="item-row"><div>${inner}</div>
    <button class="x" data-del="${kind}:${escapeHTML(id)}" aria-label="Delete">×</button></div>`;

  const done = info.topics.filter(t => t.done).length;

  box.innerHTML = `
    <div class="panel detail-panel">

      <div class="panel-heading">
        <div>
          <h3>📚 ${escapeHTML(selectedSubject)}</h3>
          <p>Goal, topics, notes, links and flashcards</p>
        </div>
        <button class="text-button" data-detail-close>Close ✕</button>
      </div>

      <label class="field">Learning goal
        <textarea id="goalInput" rows="2" maxlength="300" placeholder="e.g. Score 85% in the final exam">${escapeHTML(info.goal)}</textarea>
      </label>

      <h4>Topics (${done}/${info.topics.length} done)</h4>
      ${info.topics.map(t => `
        <div class="item-row"><label><input type="checkbox" data-topic-toggle="${escapeHTML(t.id)}" ${t.done ? "checked" : ""}> ${escapeHTML(t.text)}</label>
        <button class="x" data-del="topics:${escapeHTML(t.id)}" aria-label="Delete">×</button></div>`).join("")}
      <form class="mini-form" data-form="topic">
        <input type="text" maxlength="80" placeholder="Add a topic" aria-label="Topic" required>
        <button class="secondary-button" type="submit">Add</button>
      </form>

      <h4>Notes</h4>
      ${info.notes.map(n => row("notes", n.id, `${escapeHTML(n.text)}<small>${dateLabel(n.date)}</small>`)).join("")}
      <form class="mini-form" data-form="note">
        <textarea rows="2" maxlength="1000" placeholder="Write a note" aria-label="Note" required></textarea>
        <button class="secondary-button" type="submit">Add note</button>
      </form>

      <h4>Links and resources</h4>
      ${info.links.map(l => row("links", l.id, `<a href="${escapeHTML(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(l.title)}</a>`)).join("")}
      <form class="mini-form" data-form="link">
        <input type="text" maxlength="80" placeholder="Title" aria-label="Link title" required>
        <input type="text" maxlength="500" placeholder="https://..." aria-label="Link address" required>
        <button class="secondary-button" type="submit">Add link</button>
      </form>

      <h4>Flashcards (${info.cards.length})</h4>
      ${info.cards.map(c => `
        <details class="card-item"><summary>${escapeHTML(c.q)}</summary><p>${escapeHTML(c.a)}</p>
        <button class="x item-row-x" data-del="cards:${escapeHTML(c.id)}" aria-label="Delete card">×</button></details>`).join("")}
      <form class="mini-form" data-form="card">
        <input type="text" maxlength="150" placeholder="Question" aria-label="Question" required>
        <input type="text" maxlength="300" placeholder="Answer" aria-label="Answer" required>
        <button class="secondary-button" type="submit">Add card</button>
      </form>

    </div>`;
}

$("subjectGrid").addEventListener("click", function(event) {

  const button = event.target.closest("[data-subject-open]");

  if (!button) return;

  selectedSubject = button.dataset.subjectOpen;

  renderSubjectDetail();

  $("subjectDetail").scrollIntoView({ behavior: "smooth", block: "start" });
});

$("subjectDetail").addEventListener("submit", function(event) {

  const form = event.target.closest("[data-form]");

  if (!form) return;

  event.preventDefault();

  const values = [...form.querySelectorAll("input, textarea")].map(el => el.value.trim());

  if (values.some(v => !v)) return;

  const info = getInfo(selectedSubject);
  const id = createId();
  const kind = form.dataset.form;

  if (kind === "topic") info.topics.push({ id, text: values[0], done: false });
  else if (kind === "note") info.notes.push({ id, text: values[0], date: today() });
  else if (kind === "card") info.cards.push({ id, q: values[0], a: values[1] });
  else if (kind === "link") {
    const url = safeUrl(/^https?:\/\//i.test(values[1]) ? values[1] : "https://" + values[1]);

    if (!url) {
      showToast("Enter a valid web address.");
      return;
    }

    info.links.push({ id, title: values[0], url });
  }

  saveData();
  renderSubjectDetail();
});

$("subjectDetail").addEventListener("change", function(event) {

  const info = getInfo(selectedSubject);

  if (event.target.id === "goalInput") {
    info.goal = event.target.value.trim();
    saveData();
    showToast("Goal saved.");
    return;
  }

  const box = event.target.closest("[data-topic-toggle]");

  if (!box) return;

  const topic = info.topics.find(t => t.id === box.dataset.topicToggle);

  if (topic) {
    topic.done = box.checked;
    saveData();
    renderSubjectDetail();
  }
});

$("subjectDetail").addEventListener("click", function(event) {

  if (event.target.closest("[data-detail-close]")) {
    selectedSubject = "";
    renderSubjectDetail();
    return;
  }

  const del = event.target.closest("[data-del]");

  if (!del) return;

  const [kind, id] = del.dataset.del.split(":");
  const info = getInfo(selectedSubject);

  if (!Array.isArray(info[kind])) return;

  info[kind] = info[kind].filter(item => item.id !== id);

  saveData();
  renderSubjectDetail();
});


// ==========================================
// WEEKLY PLANNER
// ==========================================

let weekOffset = 0;

function weekStart(offset) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + offset * 7);
  return d;
}

function occursOn(p, key) {

  if (key < p.date) return false;
  if (p.repeat === "once") return key === p.date;

  const weekday = new Date(key + "T00:00:00").getDay();

  if (p.repeat === "weekly") return weekday === new Date(p.date + "T00:00:00").getDay();

  return weekday >= 1 && weekday <= 5;
}

function sessionsOn(key) {
  return data.plan.filter(p => occursOn(p, key)).sort((a, b) => a.time.localeCompare(b.time));
}

function planMinutes(key) {
  return sessionsOn(key).reduce((sum, p) => sum + p.minutes, 0);
}

function renderPlanner() {

  const start = weekStart(weekOffset);
  const end = new Date(start);
  end.setDate(end.getDate() + 6);

  $("weekLabel").textContent = `${dateLabel(todayFromDate(start))} – ${dateLabel(todayFromDate(end))}`;

  const current = $("planSubject").value;

  $("planSubject").innerHTML = data.subjects.map(s =>
    `<option value="${escapeHTML(s)}">${escapeHTML(s)}</option>`
  ).join("") || `<option value="">No subject</option>`;

  if (data.subjects.includes(current)) $("planSubject").value = current;

  if (!$("planDate").value) $("planDate").value = today();

  let html = "";

  for (let i = 0; i < 7; i++) {

    const d = new Date(start);
    d.setDate(start.getDate() + i);

    const key = todayFromDate(d);
    const load = dayLoad(key);

    const sessions = sessionsOn(key).map(p => `
      <div class="plan-item">
        <b>${p.time}</b> ${escapeHTML(p.title)}
        <small>${escapeHTML(p.subject)} · ${fmtMin(p.minutes)}${p.repeat !== "once" ? " · repeats" : ""}</small>
        <button data-plan-del="${escapeHTML(p.id)}" aria-label="Delete session">×</button>
      </div>`).join("");

    const tasks = data.tasks
      .filter(t => !t.completed && t.date === key)
      .map(t => `<div class="plan-task">✓ ${escapeHTML(t.title)}</div>`).join("");

    html += `
      <div class="day-col ${key === today() ? "today" : ""}">
        <h4>${d.toLocaleDateString("en-IN", { weekday: "short" })} <span>${d.getDate()}</span></h4>
        ${sessions}${tasks}
        ${!sessions && !tasks ? '<p class="muted">Free day</p>' : ""}
        <small class="day-load ${load > data.settings.dailyLimit ? "warn" : ""}">${load ? fmtMin(load) + " planned" : ""}</small>
      </div>`;
  }

  $("weekGrid").innerHTML = html;
}

$("prevWeek").addEventListener("click", () => { weekOffset--; renderPlanner(); });
$("nextWeek").addEventListener("click", () => { weekOffset++; renderPlanner(); });
$("thisWeek").addEventListener("click", () => { weekOffset = 0; renderPlanner(); });

$("planForm").addEventListener("submit", function(event) {

  event.preventDefault();

  const title = $("planTitle").value.trim();
  const minutes = Number($("planMinutes").value);

  if (!title || !$("planDate").value || !$("planTime").value) {
    showToast("Please fill in the session details.");
    return;
  }

  if (!Number.isInteger(minutes) || minutes < 5 || minutes > 600) {
    showToast("Minutes must be between 5 and 600.");
    return;
  }

  data.plan.push({
    id: createId(),
    title,
    subject: $("planSubject").value,
    date: $("planDate").value,
    time: $("planTime").value,
    minutes,
    repeat: $("planRepeat").value
  });

  $("planTitle").value = "";

  saveData();
  renderAll();

  showToast("Session added to your planner.");
});

$("weekGrid").addEventListener("click", function(event) {

  const button = event.target.closest("[data-plan-del]");

  if (!button) return;

  if (!confirm("Delete this session (and all of its repeats)?")) return;

  data.plan = data.plan.filter(p => p.id !== button.dataset.planDel);

  saveData();
  renderAll();
});

// Alert when a planned session starts (while the page is open)
const alertedSessions = new Set();

function checkSessionAlerts() {

  const now = new Date();
  const key = todayFromDate(now);
  const hm = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");

  sessionsOn(key).filter(p => p.time === hm).forEach(p => {

    if (alertedSessions.has(p.id + key)) return;

    alertedSessions.add(p.id + key);

    showToast(`Study session now: ${p.title}`);
    notify(`Time to study: ${p.title} (${fmtMin(p.minutes)})`);
  });
}

setInterval(checkSessionAlerts, 20000);


// ==========================================
// TIMER: LINK A SESSION TO A TASK
// ==========================================

function fillTimerTasks() {

  const current = $("timerTask").value;

  $("timerTask").innerHTML =
    `<option value="">No specific task</option>` +
    data.tasks
      .filter(t => !t.completed)
      .sort(compareTasks)
      .map(t => `<option value="${escapeHTML(t.id)}">${escapeHTML(t.title)}</option>`)
      .join("");

  if (data.tasks.some(t => t.id === current && !t.completed)) $("timerTask").value = current;
}


// ==========================================
// 30. INITIALIZE APPLICATION
// ==========================================

function init() {

  updateCurrentDate();
  updateQuote();
  renderAll();
  updateTimerDisplay();
  showView("dashboard");
  checkDeadlineReminders();

}

init();
