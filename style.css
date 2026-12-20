/* =====================================
   STUDYBLOOM - SMART STUDY PLANNER
   ===================================== */

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --purple: #8065d8;
  --purple-dark: #674bc0;
  --purple-light: #eee8ff;
  --peach: #ffe4d9;
  --mint: #d9f5e9;
  --yellow: #fff1c9;
  --pink: #ffe0ed;

  --background: #f8f7fc;
  --surface: #ffffff;
  --text: #302d3d;
  --muted: #7a7589;
  --border: #eeeaf4;
  --track: #eeeaf7;

  --stat-text: #696276;
  --stat-small: #7a7288;

  --shadow: 0 8px 28px rgba(50, 35, 90, 0.06);
}

body {
  font-family: Arial, Helvetica, sans-serif;
  background: var(--background);
  color: var(--text);
  transition: background 0.3s, color 0.3s;
}

button,
input,
select,
textarea {
  font: inherit;
}

button {
  cursor: pointer;
}

button:focus-visible,
input:focus-visible,
select:focus-visible,
textarea:focus-visible {
  outline: 3px solid rgba(128, 101, 216, 0.35);
  outline-offset: 2px;
}

.app {
  display: flex;
  min-height: 100vh;
}


/* =====================================
   SIDEBAR
   ===================================== */

.sidebar {
  width: 245px;
  background: var(--surface);
  border-right: 1px solid var(--border);
  padding: 28px 18px;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 32px;
  padding-left: 5px;
}

.brand-icon { font-size: 34px; }

.brand h2 {
  font-size: 20px;
  color: var(--purple);
}

.brand small {
  color: var(--muted);
  font-size: 12px;
}

.profile {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--background);
  padding: 13px;
  border-radius: 14px;
  margin-bottom: 32px;
}

.avatar {
  width: 39px;
  height: 39px;
  background: var(--purple-light);
  color: var(--purple);
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-weight: bold;
}

.profile b {
  display: block;
  font-size: 13px;
}

.profile small {
  color: var(--muted);
  font-size: 12px;
}

.nav-heading {
  color: var(--muted);
  font-size: 11px;
  letter-spacing: 1.5px;
  font-weight: bold;
  margin: 0 0 12px 10px;
}

.navigation {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nav-link {
  border: none;
  background: transparent;
  color: var(--muted);
  padding: 13px 14px;
  text-align: left;
  border-radius: 11px;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: 0.2s;
}

.nav-link span {
  font-size: 19px;
  width: 22px;
  text-align: center;
}

.nav-link:hover,
.nav-link.active {
  background: var(--purple-light);
  color: var(--purple-dark);
  font-weight: bold;
}

.sidebar-bottom { margin-top: auto; }

.mini-quote {
  background: var(--yellow);
  padding: 16px;
  border-radius: 14px;
  margin-bottom: 15px;
}

.mini-quote span { font-size: 22px; }

.mini-quote p {
  font-size: 13px;
  line-height: 1.6;
  margin-top: 7px;
  color: #66573d;
}


/* =====================================
   MAIN CONTENT
   ===================================== */

.main-content {
  flex: 1;
  min-width: 0;
  padding: 30px 36px;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 27px;
}

.date-text {
  color: var(--muted);
  font-size: 13px;
  margin-bottom: 7px;
}

.topbar h1 { font-size: 27px; }

.top-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.icon-button {
  width: 42px;
  height: 42px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  font-size: 18px;
}

.primary-button {
  background: var(--purple);
  color: white;
  border: none;
  padding: 12px 19px;
  border-radius: 10px;
  font-weight: bold;
  transition: 0.2s;
}

.primary-button:hover {
  background: var(--purple-dark);
  transform: translateY(-1px);
}

.secondary-button {
  background: var(--background);
  color: var(--text);
  border: 1px solid var(--border);
  padding: 11px 17px;
  border-radius: 10px;
  font-weight: bold;
}

.text-button {
  border: none;
  background: none;
  color: var(--purple);
  font-size: 13px;
  font-weight: bold;
}


/* =====================================
   PAGE VIEWS
   ===================================== */

.view { display: none; }
.view.active { display: block; }

.section-intro {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 22px;
}

.section-intro h2 {
  font-size: 23px;
  margin-bottom: 7px;
}

.section-intro p {
  font-size: 14px;
  color: var(--muted);
}


/* =====================================
   WELCOME CARD
   ===================================== */

.welcome-card {
  background: linear-gradient(115deg, #e8ddff, #ffe4dc);
  border-radius: 20px;
  padding: 27px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 23px;
  min-height: 180px;
}

.welcome-label {
  font-size: 11px;
  color: #7658b9;
  font-weight: bold;
  letter-spacing: 2px;
}

.welcome-card h2 {
  font-size: 27px;
  margin: 10px 0;
  color: #46356d;
}

.welcome-card p {
  font-size: 14px;
  color: #675b7d;
  margin-bottom: 18px;
}

.welcome-art { font-size: 75px; }

.welcome-button {
  background: white;
  color: var(--purple-dark);
  border: none;
  padding: 10px 15px;
  border-radius: 9px;
  font-size: 13px;
  font-weight: bold;
}


/* =====================================
   STATISTICS CARDS
   ===================================== */

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 23px;
}

.stat-card {
  padding: 19px;
  border-radius: 16px;
  min-height: 145px;
}

.purple-card { background: var(--purple-light); }
.peach-card  { background: var(--peach); }
.mint-card   { background: var(--mint); }
.yellow-card { background: var(--yellow); }

.stat-icon {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  background: rgba(255,255,255,0.65);
  border-radius: 10px;
  margin-bottom: 10px;
  font-size: 18px;
}

.stat-card p {
  font-size: 13px;
  color: var(--stat-text);
}

.stat-card h2 {
  font-size: 25px;
  margin: 5px 0;
  color: var(--text);
}

.stat-card small {
  font-size: 12px;
  color: var(--stat-small);
}


/* =====================================
   PANELS
   ===================================== */

.content-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 19px;
  margin-bottom: 20px;
}

.panel {
  background: var(--surface);
  padding: 22px;
  border-radius: 17px;
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
  min-width: 0;
}

.panel h3 { font-size: 16px; }

.panel-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.panel-heading p {
  color: var(--muted);
  font-size: 12px;
  margin-top: 5px;
}

.muted {
  color: var(--muted);
  font-size: 13px;
  margin-top: 7px;
  line-height: 1.5;
}


/* =====================================
   TASK LIST
   ===================================== */

.task-list {
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface);
  min-width: 0;
}

.task-item.overdue {
  border-color: #f0b8b8;
}

.task-check {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  border: 2px solid #c9bfdf;
  border-radius: 7px;
  background: transparent;
  color: white;
  font-weight: bold;
}

.task-check.done {
  background: var(--purple);
  border-color: var(--purple);
}

.task-main {
  flex: 1;
  min-width: 0;
}

.task-main b {
  font-size: 13px;
  display: block;
  overflow-wrap: anywhere;
}

.task-main small {
  display: block;
  color: var(--muted);
  font-size: 12px;
  margin-top: 5px;
  line-height: 1.5;
}

.task-notes {
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-style: italic;
}

.task-item.completed .task-main b {
  text-decoration: line-through;
  color: var(--muted);
}

.overdue-tag {
  color: #c64a4a;
  font-weight: bold;
}

.priority {
  font-size: 11px;
  padding: 5px 9px;
  border-radius: 20px;
  font-weight: bold;
  flex-shrink: 0;
}

.priority.High   { background: #ffe1e1; color: #c64a4a; }
.priority.Medium { background: #fff0d2; color: #8f6215; }
.priority.Low    { background: #dcf5e8; color: #2f7451; }

.task-actions {
  display: flex;
  gap: 5px;
  flex-shrink: 0;
}

.task-actions button {
  border: none;
  background: var(--background);
  width: 29px;
  height: 29px;
  border-radius: 7px;
  color: var(--muted);
  font-size: 15px;
}

.task-actions button:hover { color: var(--purple); }

.empty-state {
  text-align: center;
  padding: 30px 12px;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.6;
}


/* =====================================
   QUOTE
   ===================================== */

.quote-card {
  background: #e0f4ec;
  border-radius: 15px;
  padding: 20px;
}

.quote-card span {
  color: #3b7a5d;
  font-size: 11px;
  letter-spacing: 1.5px;
  font-weight: bold;
}

.quote-card h3 {
  color: #3b7059;
  margin-top: 9px;
  font-size: 16px;
}


/* =====================================
   TASK FILTERS
   ===================================== */

.filter-panel {
  display: flex;
  gap: 12px;
  margin-bottom: 19px;
}

.filter-panel input,
.filter-panel select,
.subject-form input {
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text);
  padding: 12px;
  border-radius: 10px;
  min-width: 0;
}

.filter-panel input { flex: 1; }
.filter-panel select { width: 170px; }


/* =====================================
   SUBJECTS
   ===================================== */

.subject-form {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.subject-form input { flex: 1; }

.subject-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.subject-card {
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
  padding: 20px;
  border-radius: 15px;
}

.subject-card h3 {
  font-size: 15px;
  overflow-wrap: anywhere;
}

.subject-card p {
  color: var(--muted);
  font-size: 13px;
  margin: 12px 0;
}

.subject-card button {
  border: none;
  background: var(--pink);
  color: #b44d78;
  padding: 8px 11px;
  border-radius: 8px;
  font-size: 12px;
}


/* =====================================
   FOCUS TIMER
   ===================================== */

.focus-layout {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 20px;
}

.timer-panel { text-align: center; }

.timer-tabs {
  display: flex;
  justify-content: center;
  gap: 10px;
}

.timer-tab {
  background: var(--background);
  border: none;
  padding: 10px 20px;
  border-radius: 20px;
  color: var(--muted);
}

.timer-tab.active {
  background: var(--purple-light);
  color: var(--purple-dark);
  font-weight: bold;
}

.timer-circle {
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: conic-gradient(var(--purple) 0deg, var(--track) 0deg);
  margin: 28px auto;
  display: grid;
  place-items: center;
  position: relative;
}

.timer-circle::before {
  content: "";
  position: absolute;
  width: 190px;
  height: 190px;
  background: var(--surface);
  border-radius: 50%;
}

.timer-circle > div {
  position: relative;
  z-index: 1;
}

.timer-circle h1 {
  font-size: 43px;
  font-variant-numeric: tabular-nums;
}

.timer-circle p {
  color: var(--muted);
  font-size: 13px;
  margin-top: 7px;
}

.timer-controls {
  display: flex;
  justify-content: center;
  gap: 12px;
}

.timer-note {
  font-size: 12px;
  color: var(--muted);
  margin-top: 19px;
  line-height: 1.5;
}

.checklist {
  display: flex;
  flex-direction: column;
  gap: 17px;
  margin-top: 25px;
}

.checklist label {
  font-size: 14px;
  display: flex;
  gap: 10px;
  align-items: center;
}

.checklist input {
  accent-color: var(--purple);
  width: 17px;
  height: 17px;
}


/* =====================================
   PROGRESS
   ===================================== */

.progress-grid {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 20px;
  margin-bottom: 20px;
}

.progress-panel { text-align: center; }
.progress-panel h3 { text-align: left; }

.progress-circle {
  width: 190px;
  height: 190px;
  border-radius: 50%;
  background: conic-gradient(var(--purple) 0%, var(--track) 0);
  margin: 25px auto;
  display: grid;
  place-items: center;
  position: relative;
}

.progress-circle::before {
  content: "";
  position: absolute;
  width: 155px;
  height: 155px;
  border-radius: 50%;
  background: var(--surface);
}

.progress-circle > div { position: relative; }
.progress-circle h2 { font-size: 34px; }
.progress-circle small { color: var(--muted); }

.breakdown-panel { margin-bottom: 20px; }
.breakdown-panel h3 { margin-bottom: 20px; }

.breakdown-row {
  display: grid;
  grid-template-columns: 130px 1fr 45px;
  gap: 12px;
  align-items: center;
  margin-bottom: 17px;
  font-size: 12px;
}

.bar-track {
  height: 9px;
  background: var(--track);
  border-radius: 20px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background: var(--purple);
  border-radius: 20px;
  transition: width 0.3s;
}

.backup-panel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.backup-actions {
  display: flex;
  gap: 10px;
  flex-shrink: 0;
}


/* =====================================
   TASK MODAL
   ===================================== */

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(30, 20, 50, 0.45);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 18px;
  z-index: 100;
}

.modal-overlay.open { display: flex; }

.modal {
  background: var(--surface);
  color: var(--text);
  width: 100%;
  max-width: 480px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 25px;
  border-radius: 18px;
  box-shadow: 0 20px 70px rgba(0,0,0,0.2);
}

.modal-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 20px;
}

.modal-heading h2 { font-size: 21px; }

.modal-heading p {
  color: var(--muted);
  font-size: 13px;
  margin-top: 6px;
}

.close-button {
  border: none;
  background: var(--background);
  color: var(--muted);
  width: 32px;
  height: 32px;
  border-radius: 8px;
  font-size: 22px;
}

#taskForm {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

#taskForm label {
  font-size: 13px;
  font-weight: bold;
  margin-top: 5px;
}

#taskForm input,
#taskForm select,
#taskForm textarea {
  width: 100%;
  border: 1px solid var(--border);
  background: var(--background);
  color: var(--text);
  padding: 11px;
  border-radius: 9px;
  outline-color: var(--purple);
}

#taskForm textarea { resize: vertical; }

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.form-row > div { min-width: 0; }

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 15px;
}


/* =====================================
   TOAST
   ===================================== */

.toast {
  position: fixed;
  bottom: 25px;
  left: 50%;
  transform: translate(-50%, 20px);
  background: #302d3d;
  color: white;
  padding: 12px 20px;
  border-radius: 10px;
  font-size: 13px;
  opacity: 0;
  pointer-events: none;
  transition: 0.25s;
  z-index: 200;
  max-width: calc(100% - 30px);
  text-align: center;
}

.toast.show {
  opacity: 1;
  transform: translate(-50%, 0);
}


/* =====================================
   DARK MODE
   ===================================== */

body.dark {
  --background: #191725;
  --surface: #252234;
  --text: #f0edf8;
  --muted: #aaa4bd;
  --border: #383249;
  --track: #383249;
  --purple-light: #39304f;

  --peach: #4a3a3d;
  --mint: #2c4439;
  --yellow: #4a4128;
  --pink: #4d2f3e;

  --stat-text: #d6d0e4;
  --stat-small: #b3adc4;

  --shadow: 0 8px 28px rgba(0,0,0,0.15);
}

body.dark .welcome-card {
  background: linear-gradient(115deg, #45355f, #583d53);
}

body.dark .welcome-card h2,
body.dark .welcome-card p,
body.dark .welcome-label {
  color: #f4eaff;
}

body.dark .mini-quote p { color: #f0dfb9; }

body.dark .quote-card { background: #263e35; }

body.dark .quote-card h3,
body.dark .quote-card span {
  color: #c6ead7;
}

body.dark .stat-icon { background: rgba(255,255,255,0.12); }

body.dark .subject-card button { color: #f3a9c6; }

body.dark .priority.High   { background: #5a2f33; color: #ffb3b3; }
body.dark .priority.Medium { background: #55432a; color: #ffd9a0; }
body.dark .priority.Low    { background: #284637; color: #aee6c8; }

body.dark .task-item.overdue { border-color: #7a4247; }
body.dark .overdue-tag { color: #ff9c9c; }


/* =====================================
   TABLET SCREEN
   ===================================== */

@media (max-width: 1000px) {

  .sidebar { width: 205px; }

  .main-content { padding: 25px 22px; }

  .stats-grid { grid-template-columns: repeat(2, 1fr); }

  .content-grid,
  .focus-layout,
  .progress-grid {
    grid-template-columns: 1fr;
  }

  .subject-grid { grid-template-columns: repeat(2, 1fr); }

}


/* =====================================
   MOBILE SCREEN
   ===================================== */

@media (max-width: 650px) {

  .app { display: block; }

  .sidebar {
    width: 100%;
    padding: 13px;
    border-right: none;
    border-bottom: 1px solid var(--border);
  }

  .brand { margin-bottom: 12px; }

  .profile,
  .mini-quote,
  .nav-heading {
    display: none;
  }

  /* keep the theme button reachable on phones */
  .sidebar-bottom {
    display: block;
    margin-top: 6px;
  }

  .sidebar-bottom .nav-link { padding: 8px 10px; }

  .navigation {
    flex-direction: row;
    overflow-x: auto;
    gap: 6px;
    padding-bottom: 3px;
  }

  .nav-link {
    white-space: nowrap;
    padding: 10px;
    font-size: 12px;
    gap: 5px;
  }

  .nav-link span {
    font-size: 15px;
    width: auto;
  }

  .main-content { padding: 20px 14px; }

  .topbar h1 { font-size: 21px; }

  .top-actions { gap: 7px; }

  .primary-button {
    padding: 10px 12px;
    font-size: 12px;
  }

  .welcome-card {
    padding: 20px;
    min-height: 150px;
  }

  .welcome-card h2 { font-size: 21px; }

  .welcome-card p {
    max-width: 230px;
    line-height: 1.5;
  }

  .welcome-art { font-size: 42px; }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }

  .stat-card {
    padding: 13px;
    min-height: 125px;
  }

  .stat-card h2 { font-size: 20px; }

  .content-grid { grid-template-columns: 1fr; }

  .filter-panel { flex-direction: column; }
  .filter-panel select { width: 100%; }

  .subject-grid {
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  .subject-form { flex-direction: column; }

  .task-item { flex-wrap: wrap; }

  .task-main { min-width: 55%; }

  .task-actions { margin-left: auto; }

  .section-intro {
    gap: 10px;
    align-items: flex-start;
  }

  .section-intro h2 { font-size: 19px; }

  .panel { padding: 16px; }

  .breakdown-row {
    grid-template-columns: 90px 1fr 40px;
    gap: 8px;
  }

  .backup-panel {
    flex-direction: column;
    align-items: stretch;
  }

  .form-row { grid-template-columns: 1fr; }

  .modal { padding: 19px; }

  .timer-circle {
    width: 190px;
    height: 190px;
  }

  .timer-circle::before {
    width: 164px;
    height: 164px;
  }

  .timer-circle h1 { font-size: 36px; }

}


/* =====================================
   EXAMS, SETTINGS AND NOTICES
   ===================================== */

body.text-small { zoom: 0.92; }
body.text-large { zoom: 1.15; }

.subject-form select,
.subject-form input[type="date"] {
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text);
  padding: 12px;
  border-radius: 10px;
  min-width: 0;
}

.day-notice { font-size: 13px; color: var(--muted); margin-bottom: 12px; }
.day-notice:empty { display: none; }
.day-notice.warn { color: #c64a4a; font-weight: bold; }
body.dark .day-notice.warn { color: #ff9c9c; }
#rescheduleBtn { margin-bottom: 14px; }

.exam-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
}

.exam-card {
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
  border-radius: 15px;
  padding: 20px;
  min-width: 0;
}

.exam-card.soon { border-color: #e9b36a; }
.exam-card.past { opacity: 0.6; }

.exam-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 14px;
}

.exam-head h3 { font-size: 16px; overflow-wrap: anywhere; }

.countdown {
  background: var(--purple-light);
  color: var(--purple-dark);
  font-size: 12px;
  font-weight: bold;
  padding: 6px 10px;
  border-radius: 20px;
  white-space: nowrap;
}

body.dark .countdown { color: #d8ccff; }

.exam-topics { margin-top: 12px; gap: 10px; }

.exam-topic-form { display: flex; gap: 8px; margin: 14px 0; }

.exam-topic-form input {
  flex: 1;
  min-width: 0;
  background: var(--background);
  border: 1px solid var(--border);
  color: var(--text);
  padding: 9px;
  border-radius: 9px;
}

.danger-button,
.danger-link {
  border: none;
  background: var(--pink);
  color: #b44d78;
  padding: 9px 14px;
  border-radius: 9px;
  font-weight: bold;
  font-size: 13px;
}

body.dark .danger-button,
body.dark .danger-link { color: #f3a9c6; }

.settings-panel {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  margin-bottom: 20px;
}

.settings-panel label {
  display: flex;
  flex-direction: column;
  gap: 7px;
  font-size: 13px;
  font-weight: bold;
}

.settings-panel input[type="number"],
.settings-panel select {
  background: var(--background);
  border: 1px solid var(--border);
  color: var(--text);
  padding: 11px;
  border-radius: 9px;
}

.settings-panel .check-row {
  flex-direction: row;
  align-items: center;
  font-weight: normal;
  grid-column: 1 / -1;
}

.settings-panel .check-row input { accent-color: var(--purple); width: 17px; height: 17px; }

.privacy-panel .danger-button { margin-top: 16px; }

@media (max-width: 1000px) {
  .exam-list { grid-template-columns: 1fr; }
}

@media (max-width: 650px) {
  .settings-panel { grid-template-columns: 1fr; }
}


/* =====================================
   PLANNER, SUBJECT DETAIL, TIMER TASK
   ===================================== */

.week-nav { display: flex; gap: 8px; }

.plan-form {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 18px;
}

.plan-form input,
.plan-form select,
.mini-form input,
.mini-form textarea,
.field textarea,
.timer-task select {
  background: var(--background);
  border: 1px solid var(--border);
  color: var(--text);
  padding: 10px;
  border-radius: 9px;
  min-width: 0;
}

.plan-form #planTitle { flex: 2 1 200px; }
.plan-form select, .plan-form input[type="date"], .plan-form input[type="time"] { flex: 1 1 130px; }
.plan-form #planMinutes { flex: 0 1 90px; }

.week-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 10px;
}

.day-col {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 12px;
  min-height: 160px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.day-col.today { border-color: var(--purple); box-shadow: 0 0 0 2px rgba(128,101,216,0.2); }

.day-col h4 { font-size: 13px; display: flex; justify-content: space-between; }
.day-col h4 span { color: var(--muted); }

.plan-item {
  position: relative;
  background: var(--purple-light);
  border-radius: 9px;
  padding: 8px 24px 8px 8px;
  font-size: 12px;
  overflow-wrap: anywhere;
}

.plan-item small { display: block; color: var(--muted); font-size: 11px; margin-top: 3px; }

.plan-item button {
  position: absolute;
  top: 4px;
  right: 4px;
  border: none;
  background: none;
  color: var(--muted);
  font-size: 15px;
}

.plan-task {
  font-size: 12px;
  padding: 6px 8px;
  border-radius: 8px;
  border: 1px dashed var(--border);
  overflow-wrap: anywhere;
}

.day-load { margin-top: auto; font-size: 11px; color: var(--muted); }
.day-load.warn { color: #c64a4a; font-weight: bold; }
body.dark .day-load.warn { color: #ff9c9c; }

.subject-card .open-btn { background: var(--purple-light); color: var(--purple-dark); margin-right: 6px; }
body.dark .subject-card .open-btn { color: #d8ccff; }

.detail-panel { margin-top: 20px; }
.detail-panel h4 { margin: 22px 0 8px; font-size: 14px; }
.field { display: flex; flex-direction: column; gap: 7px; font-size: 13px; font-weight: bold; }
.field textarea { resize: vertical; font-weight: normal; }

.item-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
  padding: 9px 0;
  border-bottom: 1px solid var(--border);
  font-size: 13px;
  overflow-wrap: anywhere;
}

.item-row a { color: var(--purple); font-weight: bold; }
.item-row small { display: block; color: var(--muted); font-size: 11px; margin-top: 3px; }

.item-row .x {
  border: none;
  background: var(--background);
  color: var(--muted);
  width: 26px;
  height: 26px;
  border-radius: 7px;
  flex-shrink: 0;
}

details.card-item { padding: 9px 0; border-bottom: 1px solid var(--border); font-size: 13px; }
details.card-item summary { cursor: pointer; font-weight: bold; }
details.card-item p { margin: 8px 0; color: var(--muted); }

.mini-form { display: flex; gap: 8px; margin-top: 10px; flex-wrap: wrap; }
.mini-form input, .mini-form textarea { flex: 1 1 160px; }

.timer-task {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-width: 320px;
  margin: 18px auto 0;
  font-size: 12px;
  color: var(--muted);
  text-align: left;
}

@media (max-width: 1000px) {
  .week-grid { grid-template-columns: 1fr; }
  .day-col { min-height: 0; }
}


/* ---- Beginner guide and help text ---- */
.guide-card {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  background: var(--yellow);
  border-radius: 16px;
  padding: 20px 24px;
  margin-bottom: 20px;
}
.guide-card[hidden] { display: none; }
.guide-card h3 { font-size: 16px; margin-bottom: 8px; color: #4d4023; }
.guide-card ol { padding-left: 20px; font-size: 14px; line-height: 1.8; color: #4d4023; }
body.dark .guide-card h3, body.dark .guide-card ol { color: #f0dfb9; }
.help-text { font-size: 13px; color: var(--muted); margin-top: 4px; }
@media (max-width: 650px) { .guide-card { flex-direction: column; } }
