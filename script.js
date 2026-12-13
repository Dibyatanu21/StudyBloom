// ==========================================
// STUDYBLOOM - SMART STUDY PLANNER
// ==========================================


// ==========================================
// 1. BASIC SETTINGS AND VARIABLES
// ==========================================

const STORAGE_KEY = "studyBloomData_v1";

const DEFAULT_SUBJECTS = [
  "Mathematics",
  "Computer Science",
  "Physics",
  "English"
];

const $ = (id) => document.getElementById(id);

let data = loadData();

let timerSeconds = 25 * 60;
let timerInitial = 25 * 60;
let timerInterval = null;
let timerRunning = false;
let toastTimeout;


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

  if (Number.isNaN(parsed.getTime())) {
    return "Unknown date";
  }

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short"
  });
}


// ==========================================
// 3. CREATE UNIQUE ID
// ==========================================

function createId() {
  if (window.crypto && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return "task-" + Date.now() + "-" +
    Math.random().toString(36).slice(2);
}


// ==========================================
// 4. LOAD DATA
// ==========================================

function loadData() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY)
    );

    if (
      saved &&
      Array.isArray(saved.tasks) &&
      Array.isArray(saved.subjects)
    ) {
      return {
        tasks: saved.tasks.map(task => ({
          id: String(task.id || createId()),
          title: String(task.title || ""),
          subject: String(task.subject || ""),
          date: String(task.date || today()),

          priority: ["Low", "Medium", "High"].includes(task.priority)
            ? task.priority
            : "Medium",

          duration: Math.max(
            5,
            Math.min(600, Number(task.duration) || 30)
          ),

          notes: String(task.notes || ""),
          completed: Boolean(task.completed),
          completedAt: task.completedAt || null
        })),

        subjects: [
          ...new Set(
            saved.subjects.filter(s => typeof s === "string")
          )
        ],

        completedDates: Array.isArray(saved.completedDates)
          ? saved.completedDates.filter(d => typeof d === "string")
          : [],

        dark: Boolean(saved.dark)
      };
    }

  } catch (error) {
    console.warn("Could not load saved data:", error);
  }

  return {
    tasks: [],
    subjects: [...DEFAULT_SUBJECTS],
    completedDates: [],
    dark: false
  };
}


// ==========================================
// 5. SAVE DATA
// ==========================================

function saveData() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(data)
    );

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
// 8. STUDY STREAK
// ==========================================

function getStreak() {
  const dates = [...new Set(data.completedDates)]
    .sort()
    .reverse();

  if (!dates.length) return 0;

  let cursor = today();

  // If there is no activity today, check yesterday.
  if (dates[0] !== cursor) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    cursor = todayFromDate(yesterday);
  }

  let count = 0;

  for (const date of dates) {
    if (date !== cursor) break;

    count++;

    const previous = new Date(cursor + "T00:00:00");
    previous.setDate(previous.getDate() - 1);

    cursor = todayFromDate(previous);
  }

  return count;
}


// ==========================================
// 9. RECORD ACTIVITY
// ==========================================

function markActivity() {
  if (!data.completedDates.includes(today())) {
    data.completedDates.push(today());
  }
}


// ==========================================
// 10. UPDATE DASHBOARD STATISTICS
// ==========================================

function updateStats() {
  const done = data.tasks.filter(
    task => task.completed
  ).length;

  const pending = data.tasks.length - done;

  const todayTasks = data.tasks.filter(
    task => task.date === today()
  );

  const todayDone = todayTasks.filter(
    task => task.completed
  ).length;

  const todayPercent = todayTasks.length
    ? Math.round(todayDone / todayTasks.length * 100)
    : 0;

  const overall = data.tasks.length
    ? Math.round(done / data.tasks.length * 100)
    : 0;

  const streak = getStreak();

  $("completedCount").textContent = done;
  $("pendingCount").textContent = pending;

  $("streakCount").textContent =
    `${streak} ${streak === 1 ? "day" : "days"}`;

  $("sideStreak").textContent =
    `${streak} day streak`;

  $("todayPercent").textContent =
    todayPercent + "%";

  $("overallPercent").textContent =
    overall + "%";

  $("overallCircle").style.background =
    `conic-gradient(var(--purple) ${overall}%, #eeeaf7 ${overall}%)`;

  $("overallSummary").textContent =
    `${done} of ${data.tasks.length} tasks completed. Keep going!`;
}


// ==========================================
// 11. CREATE TASK HTML
// ==========================================

function taskMarkup(task) {
  const priority = ["Low", "Medium", "High"].includes(task.priority)
    ? task.priority
    : "Medium";

  return `
    <article class="task-item ${task.completed ? "completed" : ""}">

      <button
        class="task-check ${task.completed ? "done" : ""}"
        data-action="toggle"
        data-id="${escapeHTML(task.id)}"
        aria-label="Toggle task completion"
      >
        ${task.completed ? "✓" : ""}
      </button>

      <div class="task-main">

        <b>${escapeHTML(task.title)}</b>

        <small>
          ${escapeHTML(task.subject)}
          · Due ${dateLabel(task.date)}
          · ${Number(task.duration) || 30} min
          ${task.notes ? " · " + escapeHTML(task.notes) : ""}
        </small>

      </div>

      <span class="priority ${priority}">
        ${priority}
      </span>

      <div class="task-actions">

        <button
          data-action="edit"
          data-id="${escapeHTML(task.id)}"
          aria-label="Edit task"
        >✎</button>

        <button
          data-action="delete"
          data-id="${escapeHTML(task.id)}"
          aria-label="Delete task"
        >×</button>

      </div>

    </article>
  `;
}


// ==========================================
// 12. RENDER TASKS
// ==========================================

function renderTasks() {

  // Today's tasks
  const todays = data.tasks
    .filter(task => task.date === today())
    .sort((a, b) =>
      Number(a.completed) - Number(b.completed)
    );

  $("todayTasks").innerHTML = todays.length
    ? todays.slice(0, 5).map(taskMarkup).join("")
    : `
      <div class="empty-state">
        🌱 No tasks planned for today. Add one small goal!
      </div>
    `;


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
        subject === "all" ||
        task.subject === subject;

      return matchesSearch && matchesStatus && matchesSubject;

    })
    .sort((a, b) => a.date.localeCompare(b.date));


  $("allTasks").innerHTML = filtered.length
    ? filtered.map(taskMarkup).join("")
    : `
      <div class="empty-state">
        No matching tasks yet. Add a task to get started.
      </div>
    `;

  updateStats();
  drawCharts();
  renderBreakdown();
}


// ==========================================
// 13. FILL SUBJECT DROPDOWNS
// ==========================================

function fillSubjectOptions() {

  const options = data.subjects.map(subject => `
    <option value="${escapeHTML(subject)}">
      ${escapeHTML(subject)}
    </option>
  `).join("");

  $("taskSubject").innerHTML = options ||
    `<option value="">Add a subject first</option>`;

  const old = $("subjectFilter").value;

  $("subjectFilter").innerHTML =
    `<option value="all">All subjects</option>${options}`;

  if (data.subjects.includes(old)) {
    $("subjectFilter").value = old;
  }
}


// ==========================================
// 14. RENDER SUBJECTS
// ==========================================

function renderSubjects() {

  $("subjectGrid").innerHTML = data.subjects.length

    ? data.subjects.map(subject => {

        const tasks = data.tasks.filter(
          task => task.subject === subject
        );

        const done = tasks.filter(
          task => task.completed
        ).length;

        return `
          <article class="subject-card">

            <h3>📚 ${escapeHTML(subject)}</h3>

            <p>
              ${done} completed · ${tasks.length - done} pending
            </p>

            <button data-subject-delete="${escapeHTML(subject)}">
              Remove subject
            </button>

          </article>
        `;

      }).join("")

    : `
      <div class="empty-state">
        Add your first subject above.
      </div>
    `;
}


// ==========================================
// 15. SUBJECT-WISE PROGRESS
// ==========================================

function renderBreakdown() {

  $("subjectBreakdown").innerHTML = data.subjects.length

    ? data.subjects.map(subject => {

        const tasks = data.tasks.filter(
          task => task.subject === subject
        );

        const done = tasks.filter(
          task => task.completed
        ).length;

        const percent = tasks.length
          ? Math.round(done / tasks.length * 100)
          : 0;

        return `
          <div class="breakdown-row">

            <b>${escapeHTML(subject)}</b>

            <div class="bar-track">
              <div class="bar-fill"
                style="width:${percent}%">
              </div>
            </div>

            <span>${done}/${tasks.length}</span>

          </div>
        `;

      }).join("")

    : `
      <div class="empty-state">
        Add subjects to see a breakdown.
      </div>
    `;
}


// ==========================================
// 16. WEEKLY DATA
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
      label: date.toLocaleDateString("en-IN", {
        weekday: "short"
      }),
      count: count
    });

  }

  return days;
}


// ==========================================
// 17. DRAW CHART
// ==========================================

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

  const maxValue = Math.max(
    1,
    ...days.map(day => day.count)
  );

  const left = 30;
  const right = width - 15;
  const top = 18;
  const bottom = height - 35;

  const chartHeight = bottom - top;

  const chartWidth = right - left;

  const gap = chartWidth / days.length;

  const barWidth = Math.min(27, gap * 0.55);


  // Grid lines
  ctx.strokeStyle = getComputedStyle(document.body)
    .getPropertyValue("--border").trim() || "#eeeaf4";

  ctx.lineWidth = 1;

  for (let i = 0; i <= 4; i++) {

    const y = top + (chartHeight / 4) * i;

    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(right, y);
    ctx.stroke();

  }


  // Bars and labels
  days.forEach((day, index) => {

    const x = left + gap * index + gap / 2;

    const barHeight =
      (day.count / maxValue) * (chartHeight - 10);

    const y = bottom - barHeight;

    ctx.fillStyle = "#8065d8";

    const radius = Math.min(6, barWidth / 2);

    ctx.beginPath();

    ctx.roundRect(
      x - barWidth / 2,
      y,
      barWidth,
      Math.max(2, barHeight),
      radius
    );

    ctx.fill();


    // Day labels
    ctx.fillStyle = getComputedStyle(document.body)
      .getPropertyValue("--muted").trim() || "#898598";

    ctx.font = "11px Arial";
    ctx.textAlign = "center";

    ctx.fillText(day.label, x, height - 12);


    // Task count
    ctx.fillStyle = getComputedStyle(document.body)
      .getPropertyValue("--text").trim() || "#302d3d";

    ctx.font = "10px Arial";

    if (day.count > 0) {
      ctx.fillText(day.count, x, Math.max(12, y - 7));
    }

  });

}


// ==========================================
// 18. DRAW BOTH CHARTS
// ==========================================

function drawCharts() {
  drawChart("weeklyChart");
  drawChart("progressChart");
}


// ==========================================
// 19. RENDER EVERYTHING
// ==========================================

function renderAll() {

  // Apply theme before drawing charts
  document.body.classList.toggle("dark", data.dark);

  $("themeIcon").textContent =
    data.dark ? "☀" : "☾";

  fillSubjectOptions();

  renderTasks();

  renderSubjects();

  updateStats();

  renderBreakdown();
}


// ==========================================
// 20. OPEN TASK MODAL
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
}


function closeModal() {
  $("taskModal").classList.remove("open");
}


// ==========================================
// 21. ADD OR UPDATE TASK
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

  if (
    !Number.isInteger(duration) ||
    duration < 5 ||
    duration > 600
  ) {
    showToast("Duration must be between 5 and 600 minutes.");
    return;
  }

  if (!["Low", "Medium", "High"].includes(priority)) {
    showToast("Please select a valid priority.");
    return;
  }


  const oldTask = data.tasks.find(
    task => task.id === id
  );


  const task = {
    id: id || createId(),
    title,
    subject,
    date,
    priority,
    duration,
    notes,

    completed: oldTask ? oldTask.completed : false,

    completedAt: oldTask ? oldTask.completedAt : null
  };


  if (oldTask) {

    const index = data.tasks.findIndex(
      t => t.id === id
    );

    data.tasks[index] = task;

    showToast("Task updated successfully!");

  } else {

    data.tasks.push(task);

    showToast("New task added successfully!");

  }


  saveData();

  renderAll();

  closeModal();

});


// ==========================================
// 22. TASK ACTIONS
// ==========================================

function handleTaskAction(event) {

  const button = event.target.closest("[data-action]");

  if (!button) return;

  const id = button.dataset.id;

  const action = button.dataset.action;

  const task = data.tasks.find(
    t => t.id === id
  );

  if (!task) return;


  // COMPLETE OR UNCOMPLETE
  if (action === "toggle") {

    task.completed = !task.completed;

    if (task.completed) {

      task.completedAt = today();

      markActivity();

      showToast("Great work! Task completed 🎉");

    } else {

      task.completedAt = null;

      showToast("Task marked as pending.");

    }

  }


  // EDIT TASK
  else if (action === "edit") {

    openModal(task);

    return;

  }


  // DELETE TASK
  else if (action === "delete") {

    const confirmed = confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    data.tasks = data.tasks.filter(
      t => t.id !== id
    );

    showToast("Task deleted.");

  }


  saveData();

  renderAll();

}


// ==========================================
// 23. SUBJECT ACTIONS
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

  const hasTasks = data.tasks.some(
    task => task.subject === subject
  );

  if (hasTasks) {
    showToast("Delete or reassign its tasks first.");
    return;
  }

  const confirmed = confirm(
    `Remove ${subject} from your subjects?`
  );

  if (!confirmed) return;

  data.subjects = data.subjects.filter(
    s => s !== subject
  );

  saveData();

  renderAll();

  showToast("Subject removed.");

});


// ==========================================
// 24. NAVIGATION
// ==========================================

function showView(viewId) {

  document.querySelectorAll(".view").forEach(view => {
    view.classList.remove("active");
  });

  document.querySelectorAll(".nav-link[data-view]").forEach(link => {
    link.classList.remove("active");
  });

  const selected = $(viewId);

  if (!selected) return;

  selected.classList.add("active");

  const activeLink = document.querySelector(
    `.nav-link[data-view="${viewId}"]`
  );

  if (activeLink) {
    activeLink.classList.add("active");
  }

  const titles = {
    dashboard: "Dashboard",
    tasks: "My Tasks",
    subjects: "Subjects",
    focus: "Focus Timer",
    progress: "My Progress"
  };

  $("pageTitle").textContent =
    titles[viewId] || "StudyBloom";

  if (viewId === "progress" || viewId === "dashboard") {
    drawCharts();
  }

}


document.querySelectorAll(".nav-link[data-view]").forEach(link => {

  link.addEventListener("click", () => {
    showView(link.dataset.view);
  });

});


document.querySelectorAll("[data-go]").forEach(button => {

  button.addEventListener("click", () => {
    showView(button.dataset.go);
  });

});


// ==========================================
// 25. THEME TOGGLE
// ==========================================

$("themeToggle").addEventListener("click", function() {

  data.dark = !data.dark;

  saveData();

  renderAll();

  showToast(
    data.dark ? "Dark mode enabled." : "Light mode enabled."
  );

});


// ==========================================
// 26. SEARCH AND FILTER EVENTS
// ==========================================

$("taskSearch").addEventListener("input", renderTasks);

$("statusFilter").addEventListener("change", renderTasks);

$("subjectFilter").addEventListener("change", renderTasks);


// ==========================================
// 27. MODAL BUTTONS
// ==========================================

$("addTaskBtn").addEventListener("click", () => {
  openModal();
});

$("quickAddBtn").addEventListener("click", () => {
  openModal();
});

$("closeModal").addEventListener("click", closeModal);

$("cancelModal").addEventListener("click", closeModal);

$("taskModal").addEventListener("click", function(event) {

  if (event.target === $("taskModal")) {
    closeModal();
  }

});


// ==========================================
// 28. TASK LIST EVENT DELEGATION
// ==========================================

$("allTasks").addEventListener("click", handleTaskAction);

$("todayTasks").addEventListener("click", handleTaskAction);


// ==========================================
// 29. POMODORO TIMER
// ==========================================

function updateTimerDisplay() {

  const minutes = Math.floor(timerSeconds / 60);

  const seconds = timerSeconds % 60;

  $("timerDisplay").textContent =
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  const elapsed = timerInitial - timerSeconds;

  const progress = timerInitial > 0
    ? elapsed / timerInitial * 100
    : 0;

  $("timerDisplay").setAttribute(
    "aria-label",
    `${minutes} minutes and ${seconds} seconds remaining`
  );

  const angle = progress * 3.6;

  $("timerDisplay").closest(".timer-circle").style.background =
    `conic-gradient(var(--purple) ${angle}deg, #eeeaf7 ${angle}deg)`;

}


function stopTimer() {

  clearInterval(timerInterval);

  timerInterval = null;

  timerRunning = false;

  $("startTimer").textContent = "Start";

}


function startTimer() {

  if (timerRunning) return;

  timerRunning = true;

  $("startTimer").textContent = "Pause";

  timerInterval = setInterval(() => {

    timerSeconds--;

    updateTimerDisplay();

    if (timerSeconds <= 0) {

      stopTimer();

      timerSeconds = 0;

      updateTimerDisplay();

      showToast("Timer completed! Take a short break 🎉");

      if ("Notification" in window &&
          Notification.permission === "granted") {

        new Notification("StudyBloom", {
          body: "Your timer has finished. Well done!"
        });

      }

    }

  }, 1000);

}


function resetTimer() {

  stopTimer();

  timerSeconds = timerInitial;

  updateTimerDisplay();

}


function setTimerMode(mode) {

  stopTimer();

  if (mode === "focus") {

    timerInitial = 25 * 60;

    $("focusMode").classList.add("active");

    $("breakMode").classList.remove("active");

    $("timerLabel").textContent = "Time to focus!";

  } else {

    timerInitial = 5 * 60;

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

  } else {

    startTimer();

  }

});


$("resetTimer").addEventListener("click", resetTimer);

$("focusMode").addEventListener("click", () => {
  setTimerMode("focus");
});

$("breakMode").addEventListener("click", () => {
  setTimerMode("break");
});


// ==========================================
// 30. BROWSER NOTIFICATIONS
// ==========================================

$("notificationBtn").addEventListener("click", async function() {

  if (!("Notification" in window)) {

    showToast("Notifications are not supported by this browser.");

    return;

  }

  if (Notification.permission === "granted") {

    showToast("Notifications are already enabled.");

    return;

  }

  if (Notification.permission === "denied") {

    showToast("Notifications are blocked in browser settings.");

    return;

  }

  try {

    const permission = await Notification.requestPermission();

    if (permission === "granted") {

      showToast("Notifications enabled successfully!");

      new Notification("StudyBloom", {
        body: "Your study planner is ready!"
      });

    } else {

      showToast("Notification permission was not granted.");

    }

  } catch (error) {

    console.error(error);

    showToast("Could not enable notifications.");

  }

});


// ==========================================
// 31. MOTIVATIONAL QUOTES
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

  const index = new Date().getDate() % quotes.length;

  $("motivationQuote").textContent = quotes[index];

}


// ==========================================
// 32. CURRENT DATE
// ==========================================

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
// 33. RESIZE CHARTS
// ==========================================

let resizeTimeout;

window.addEventListener("resize", function() {

  clearTimeout(resizeTimeout);

  resizeTimeout = setTimeout(() => {
    drawCharts();
  }, 150);

});


// ==========================================
// 34. INITIALIZE APPLICATION
// ==========================================

function init() {

  updateCurrentDate();

  updateQuote();

  renderAll();

  updateTimerDisplay();

  showView("dashboard");
}
init();