const PLAN_STORAGE_KEY = "fce_c1_plan_progress_v1";

function loadPlanData() {
  const saved = localStorage.getItem(PLAN_STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error("Lỗi đọc dữ liệu plan:", e);
    }
  }
  return JSON.parse(JSON.stringify(DEFAULT_PLAN_DATA));
}

function savePlanData(data) {
  localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(data));
}

function renderPlan() {
  const container = document.getElementById("plan-container");
  if (!container) return;

  const planData = loadPlanData();
  let totalTasks = 0;
  let doneTasks = 0;

  planData.forEach((phase) => {
    phase.tasks.forEach((t) => {
      totalTasks++;
      if (t.done) doneTasks++;
    });
  });

  const percent = totalTasks === 0 ? 0 : Math.round((doneTasks / totalTasks) * 100);

  let html = `
    <div class="plan-summary">
      <div class="progress-header">
        <span>Tiến độ tổng thể: <strong>${doneTasks}/${totalTasks} mục tiêu</strong></span>
        <span class="percent-badge">${percent}%</span>
      </div>
      <div class="progress-bar-bg">
        <div class="progress-bar-fill" style="width: ${percent}%"></div>
      </div>
    </div>
  `;

  planData.forEach((phase, pIndex) => {
    html += `
      <div class="phase-card">
        <h3>${phase.phase}</h3>
        <p class="phase-goal">${phase.goal}</p>
        <ul class="task-list">
          ${phase.tasks
            .map(
              (task, tIndex) => `
            <li class="task-item ${task.done ? "completed" : ""}">
              <label>
                <input type="checkbox" ${task.done ? "checked" : ""} onchange="togglePlanTask(${pIndex}, ${tIndex})" />
                <span>${task.text}</span>
              </label>
            </li>
          `
            )
            .join("")}
        </ul>
        <div class="add-task-row">
          <input type="text" id="new-task-${pIndex}" placeholder="Thêm mục tiêu mới cho giai đoạn này..." />
          <button class="btn-magenta" onclick="addPlanTask(${pIndex})">+ Thêm</button>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

function togglePlanTask(phaseIndex, taskIndex) {
  const planData = loadPlanData();
  planData[phaseIndex].tasks[taskIndex].done = !planData[phaseIndex].tasks[taskIndex].done;
  savePlanData(planData);
  renderPlan();
}

function addPlanTask(phaseIndex) {
  const input = document.getElementById(`new-task-${phaseIndex}`);
  const text = input.value.trim();
  if (!text) return;

  const planData = loadPlanData();
  planData[phaseIndex].tasks.push({
    id: "custom-" + Date.now(),
    text: text,
    done: false
  });
  savePlanData(planData);
  renderPlan();
}

document.addEventListener("DOMContentLoaded", renderPlan);
