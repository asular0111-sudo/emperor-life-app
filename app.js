const storageKey = "life-mini-app-v2";

const defaultFoods = [
  { name: "砂锅米线", category: "粉面", image: "./assets/foods/rice_noodles.png" },
  { name: "黄焖鸡米饭", category: "盖饭简餐", image: "./assets/foods/braised_chicken_rice.png" },
  { name: "麻辣烫", category: "火锅烧烤", image: "./assets/foods/malatang.png" },
  { name: "寿司", category: "日式", image: "./assets/foods/sushi.png" },
  { name: "螺蛳粉", category: "粉面", image: "./assets/foods/malatang.png" },
  { name: "饺子", category: "中式", image: "./assets/foods/wonton_soup.png" },
  { name: "番茄炒蛋盖饭", category: "盖饭简餐", image: "./assets/foods/tomato_egg_noodles.png" },
  { name: "咖喱鸡饭", category: "盖饭简餐", image: "./assets/foods/braised_chicken_rice.png" },
  { name: "日式拉面", category: "日式", image: "./assets/foods/rice_noodles.png" },
  { name: "烤肉拌饭", category: "火锅烧烤", image: "./assets/foods/claypot_rice.png" },
  { name: "海鲜炒饭", category: "海鲜", image: "./assets/foods/claypot_rice.png" },
  { name: "酸菜鱼", category: "海鲜", image: "./assets/foods/rice_noodles.png" },
  { name: "炸鸡汉堡", category: "西式简餐", image: "./assets/foods/egg_sandwich.png" },
  { name: "牛肉粉", category: "粉面", image: "./assets/foods/rice_noodles.png" },
  { name: "冒菜", category: "火锅烧烤", image: "./assets/foods/malatang.png" },
  { name: "轻食鸡胸沙拉", category: "轻食", image: "./assets/foods/salad.png" },
  { name: "小龙虾拌面", category: "海鲜", image: "./assets/foods/tomato_egg_noodles.png" },
  { name: "烤鱼", category: "海鲜", image: "./assets/foods/malatang.png" },
];

const mealDefaults = {
  breakfast: [
    { name: "豆浆油条", category: "早餐", image: "./assets/foods/soy_milk_youtiao.png" },
    { name: "鸡蛋三明治", category: "西式简餐", image: "./assets/foods/egg_sandwich.png" },
    { name: "小馄饨", category: "早餐", image: "./assets/foods/wonton_soup.png" },
    { name: "牛奶燕麦", category: "轻食", image: "./assets/foods/oatmeal.png" },
  ],
  lunch: defaultFoods,
  dinner: [
    { name: "清粥小菜", category: "中式", image: "./assets/foods/congee.png" },
    { name: "番茄鸡蛋面", category: "粉面", image: "./assets/foods/tomato_egg_noodles.png" },
    { name: "轻食沙拉", category: "轻食", image: "./assets/foods/salad.png" },
    { name: "煲仔饭", category: "盖饭简餐", image: "./assets/foods/claypot_rice.png" },
    { name: "酸菜鱼", category: "海鲜", image: "./assets/foods/rice_noodles.png" },
    { name: "烤肉拌饭", category: "火锅烧烤", image: "./assets/foods/claypot_rice.png" },
    { name: "番茄鸡蛋面", category: "粉面", image: "./assets/foods/tomato_egg_noodles.png" },
    { name: "海鲜炒饭", category: "海鲜", image: "./assets/foods/claypot_rice.png" },
  ],
};

const placeCoordinates = [
  ["北京", 116.4074, 39.9042],
  ["故宫", 116.3972, 39.9163],
  ["天安门", 116.3975, 39.9087],
  ["上海", 121.4737, 31.2304],
  ["杭州", 120.1551, 30.2741],
  ["西湖", 120.143, 30.247],
  ["苏州", 120.5853, 31.2989],
  ["南京", 118.7969, 32.0603],
  ["成都", 104.0665, 30.5723],
  ["重庆", 106.5516, 29.563],
  ["西安", 108.9398, 34.3416],
  ["广州", 113.2644, 23.1291],
  ["深圳", 114.0579, 22.5431],
  ["武汉", 114.3054, 30.5931],
  ["长沙", 112.9388, 28.2282],
  ["厦门", 118.0894, 24.4798],
  ["青岛", 120.3826, 36.0671],
  ["天津", 117.2008, 39.0842],
  ["大理", 100.2676, 25.6065],
  ["丽江", 100.2278, 26.8565],
  ["昆明", 102.8329, 24.8801],
  ["三亚", 109.5119, 18.2528],
  ["拉萨", 91.1172, 29.6469],
  ["乌鲁木齐", 87.6168, 43.8256],
  ["哈尔滨", 126.6424, 45.7567],
  ["沈阳", 123.4315, 41.8057],
  ["郑州", 113.6254, 34.7466],
  ["洛阳", 112.4536, 34.6197],
  ["开封", 114.3076, 34.7973],
  ["济南", 117.1201, 36.6512],
  ["福州", 119.2965, 26.0745],
  ["桂林", 110.2902, 25.2736],
  ["贵阳", 106.6302, 26.647],
  ["呼和浩特", 111.7492, 40.8426],
  ["兰州", 103.8343, 36.0611],
  ["银川", 106.2309, 38.4872],
  ["西宁", 101.7782, 36.6171],
  ["海口", 110.1983, 20.044],
  ["香港", 114.1694, 22.3193],
  ["澳门", 113.5439, 22.1987],
  ["台北", 121.5654, 25.033],
];

const provinceCapitalNames = {
  北京市: "北京",
  天津市: "天津",
  河北省: "石家庄",
  山西省: "太原",
  内蒙古自治区: "呼和浩特",
  辽宁省: "沈阳",
  吉林省: "长春",
  黑龙江省: "哈尔滨",
  上海市: "上海",
  江苏省: "南京",
  浙江省: "杭州",
  安徽省: "合肥",
  福建省: "福州",
  江西省: "南昌",
  山东省: "济南",
  河南省: "郑州",
  湖北省: "武汉",
  湖南省: "长沙",
  广东省: "广州",
  广西壮族自治区: "南宁",
  海南省: "海口",
  重庆市: "重庆",
  四川省: "成都",
  贵州省: "贵阳",
  云南省: "昆明",
  西藏自治区: "拉萨",
  陕西省: "西安",
  甘肃省: "兰州",
  青海省: "西宁",
  宁夏回族自治区: "银川",
  新疆维吾尔自治区: "乌鲁木齐",
  香港特别行政区: "香港",
  澳门特别行政区: "澳门",
  台湾省: "台北",
};

let todoFilter = "today";
let draggedTodoId = "";
let calendarCursor = new Date();
let selectedCalendarDate = getLocalDate();
const state = loadState();

const pages = document.querySelectorAll(".page");
const navButtons = document.querySelectorAll("[data-page]");
const dateText = document.querySelector("#dateText");
const clockText = document.querySelector("#clockText");
const todoList = document.querySelector("#todoList");
const todoEmpty = document.querySelector("#todoEmpty");
const todoOpenCount = document.querySelector("#todoOpenCount");
const todoDoneCount = document.querySelector("#todoDoneCount");
const emperorStateImage = document.querySelector("#emperorStateImage");
const emperorStateText = document.querySelector("#emperorStateText");
const todoDialog = document.querySelector("#todoDialog");
const todoForm = document.querySelector("#todoForm");
const todoName = document.querySelector("#todoName");
const todoDate = document.querySelector("#todoDate");
const todoTime = document.querySelector("#todoTime");
const todoCategory = document.querySelector("#todoCategory");
const todoNote = document.querySelector("#todoNote");
const foodDialog = document.querySelector("#foodDialog");
const foodEditDialog = document.querySelector("#foodEditDialog");
const foodStatsDialog = document.querySelector("#foodStatsDialog");
const foodForm = document.querySelector("#foodForm");
const foodEditMode = document.querySelector("#foodEditMode");
const foodEditTitle = document.querySelector("#foodEditTitle");
const foodEditIndex = document.querySelector("#foodEditIndex");
const foodName = document.querySelector("#foodName");
const foodDesc = document.querySelector("#foodDesc");
const foodRating = document.querySelector("#foodRating");
const foodLibraryList = document.querySelector("#foodLibraryList");
const deleteFoodButton = document.querySelector("#deleteFoodButton");
const breakfastFood = document.querySelector("#breakfastFood");
const lunchFood = document.querySelector("#lunchFood");
const dinnerFood = document.querySelector("#dinnerFood");
const breakfastPhoto = document.querySelector("#breakfastPhoto");
const lunchPhoto = document.querySelector("#lunchPhoto");
const dinnerPhoto = document.querySelector("#dinnerPhoto");
const foodReason = document.querySelector("#foodReason");
const foodStatsList = document.querySelector("#foodStatsList");
const travelDialog = document.querySelector("#travelDialog");
const travelForm = document.querySelector("#travelForm");
const travelPlace = document.querySelector("#travelPlace");
const travelDate = document.querySelector("#travelDate");
const travelType = document.querySelector("#travelType");
const travelCost = document.querySelector("#travelCost");
const travelScore = document.querySelector("#travelScore");
const travelScoreText = document.querySelector("#travelScoreText");
const travelCompanion = document.querySelector("#travelCompanion");
const travelNote = document.querySelector("#travelNote");
const travelList = document.querySelector("#travelList");
const travelMap = document.querySelector("#travelMap");
const travelMapHint = document.querySelector("#travelMapHint");
const travelEmpty = document.querySelector("#travelEmpty");
const travelTotal = document.querySelector("#travelTotal");
const travelCityTotal = document.querySelector("#travelCityTotal");
const travelAvg = document.querySelector("#travelAvg");
const travelLatest = document.querySelector("#travelLatest");

dateText.textContent = new Intl.DateTimeFormat("zh-CN", {
  month: "long",
  day: "numeric",
  weekday: "long",
}).format(new Date());
todoDate.valueAsDate = new Date();
travelDate.valueAsDate = new Date();
updateClock();
updateEmperorState();
setInterval(updateClock, 30000);
setInterval(updateEmperorState, 60000);

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => document.querySelector(`#${button.dataset.close}`).close());
});

document.querySelector("#openTodoDialog").addEventListener("click", () => todoDialog.showModal());
document.querySelector("#openFoodLibrary").addEventListener("click", () => {
  renderFoodLibrary();
  foodDialog.showModal();
});
document.querySelector("#addFoodButton").addEventListener("click", () => openFoodEditor());
document.querySelector("#openFoodStats").addEventListener("click", () => {
  renderFoodStats();
  foodStatsDialog.showModal();
});
document.querySelector("#openTravelDialog").addEventListener("click", () => travelDialog.showModal());
document.querySelector("#pickFood").addEventListener("click", pickFood);
document.querySelector("#randomFood").addEventListener("click", pickFood);
document.querySelectorAll("[data-meal-lock]").forEach((button) => {
  button.addEventListener("click", () => toggleMealLock(button.dataset.mealLock));
});

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    pages.forEach((page) => page.classList.toggle("active", page.id === button.dataset.page));
    navButtons.forEach((item) => item.classList.toggle("active", item === button));
  });
});

document.querySelectorAll("[data-todo-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    todoFilter = button.dataset.todoFilter;
    document.querySelectorAll("[data-todo-filter]").forEach((item) => item.classList.toggle("active", item === button));
    renderTodos();
  });
});

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  state.todos.unshift({
    id: crypto.randomUUID(),
    title: todoName.value.trim(),
    date: todoDate.value,
    time: todoTime.value,
    category: todoCategory.value,
    note: todoNote.value.trim(),
    done: false,
    pinned: false,
    createdAt: Date.now(),
  });
  todoForm.reset();
  todoDate.valueAsDate = new Date();
  todoDialog.close();
  persist();
});

todoList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (!button.dataset.action) return;
  const id = button.dataset.id;

  if (button.dataset.action === "toggle") {
    const todo = state.todos.find((item) => item.id === id);
    if (todo) todo.done = !todo.done;
  }

  if (button.dataset.action === "pin") {
    pinTodo(id);
  }

  if (button.dataset.action === "delete") {
    state.todos = state.todos.filter((item) => item.id !== id);
  }

  persist();
});

todoList.addEventListener("dragstart", (event) => {
  if (!event.target.closest(".drag-handle")) {
    event.preventDefault();
    return;
  }
  const card = event.target.closest(".todo-card");
  if (!card) return;
  draggedTodoId = card.dataset.id;
  card.classList.add("dragging");
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", draggedTodoId);
});

todoList.addEventListener("dragover", (event) => {
  const card = event.target.closest(".todo-card");
  if (!card || card.dataset.id === draggedTodoId) return;
  event.preventDefault();
  card.classList.add("drag-over");
});

todoList.addEventListener("dragleave", (event) => {
  event.target.closest(".todo-card")?.classList.remove("drag-over");
});

todoList.addEventListener("drop", (event) => {
  const target = event.target.closest(".todo-card");
  if (!target || !draggedTodoId || target.dataset.id === draggedTodoId) return;
  event.preventDefault();
  moveTodo(draggedTodoId, target.dataset.id);
  draggedTodoId = "";
  persist();
});

todoList.addEventListener("dragend", () => {
  draggedTodoId = "";
  document.querySelectorAll(".todo-card").forEach((card) => card.classList.remove("dragging", "drag-over"));
});

todoList.addEventListener("change", (event) => {
  if (event.target.id !== "calendarMonth") return;
  const [year, month] = event.target.value.split("-").map(Number);
  calendarCursor = new Date(year, month - 1, 1);
  selectedCalendarDate = event.target.value === selectedCalendarDate.slice(0, 7) ? selectedCalendarDate : `${event.target.value}-01`;
  renderTodos();
});

todoList.addEventListener("click", (event) => {
  const calendarButton = event.target.closest("[data-calendar-date]");
  if (!calendarButton) return;
  selectedCalendarDate = calendarButton.dataset.calendarDate;
  renderTodos();
});

foodForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = foodName.value.trim();
  if (!name) return;
  const food = {
    name,
    category: foodDesc.value.trim() || inferFoodCategory(name),
    rating: foodRating.value,
    image: getFoodImage({ name }, "lunch"),
  };
  const editIndex = Number(foodEditIndex.value);
  if (Number.isInteger(editIndex) && editIndex >= 0) {
    state.foods[editIndex] = {
      ...state.foods[editIndex],
      ...food,
    };
  } else {
    state.foods.push(food);
  }
  foodForm.reset();
  foodEditDialog.close();
  renderFoodLibrary();
  persist();
});

foodLibraryList.addEventListener("click", (event) => {
  const row = event.target.closest("[data-food-index]");
  if (!row) return;
  openFoodEditor(Number(row.dataset.foodIndex));
});

deleteFoodButton.addEventListener("click", () => {
  const editIndex = Number(foodEditIndex.value);
  if (!Number.isInteger(editIndex) || editIndex < 0) return;
  const [removed] = state.foods.splice(editIndex, 1);
  Object.entries(state.currentMeals || {}).forEach(([mealType, food]) => {
    if (food?.name === removed?.name) {
      state.fixedMeals[mealType] = false;
      state.currentMeals[mealType] = pickOne(mealType === "dinner" ? mealDefaults.dinner : mealType === "breakfast" ? mealDefaults.breakfast : state.foods);
    }
  });
  foodEditDialog.close();
  renderFoodLibrary();
  persist();
});

travelScore.addEventListener("input", () => {
  travelScoreText.textContent = travelScore.value;
});

travelForm.addEventListener("submit", (event) => {
  event.preventDefault();
  state.travels.unshift({
    id: crypto.randomUUID(),
    place: travelPlace.value.trim(),
    date: travelDate.value,
    type: travelType.value,
    cost: Number(travelCost.value) || 0,
    score: Number(travelScore.value),
    companion: travelCompanion.value.trim(),
    note: travelNote.value.trim(),
    createdAt: Date.now(),
  });
  travelForm.reset();
  travelDate.valueAsDate = new Date();
  travelScore.value = 4;
  travelScoreText.textContent = "4";
  travelDialog.close();
  persist();
});

travelList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  state.travels = state.travels.filter((travel) => travel.id !== button.dataset.id);
  persist();
});

function loadState() {
  const oldSaved = localStorage.getItem("life-mini-app-v1");
  const savedText = localStorage.getItem(storageKey) || oldSaved;
  try {
    const saved = JSON.parse(savedText);
    return {
      todos: Array.isArray(saved?.todos)
        ? saved.todos.map((todo) => ({
            ...todo,
            pinned: Boolean(todo.pinned),
          }))
        : [],
      foods: mergeDefaultFoods(normalizeFoods(Array.isArray(saved?.foods) && saved.foods.length ? saved.foods : defaultFoods)),
      currentFood: saved?.currentFood || defaultFoods[0],
      currentMeals: saved?.currentMeals || pickMeals(Array.isArray(saved?.foods) && saved.foods.length ? saved.foods : defaultFoods),
      fixedMeals: saved?.fixedMeals || {},
      foodStats: saved?.foodStats || {},
      travels: Array.isArray(saved?.travels) ? saved.travels : [],
    };
  } catch {
    return {
      todos: [],
      foods: normalizeFoods(defaultFoods),
      currentFood: defaultFoods[0],
      currentMeals: pickMeals(defaultFoods),
      fixedMeals: {},
      foodStats: {},
      travels: [],
    };
  }
}

function persist() {
  localStorage.setItem(storageKey, JSON.stringify(state));
  render();
}

function render() {
  renderTodos();
  renderFood();
  renderTravels();
}

function renderTodos() {
  const today = getLocalDate();
  let content = "";

  if (todoFilter === "today") {
    const visible = sortTodayTodos(state.todos.filter((todo) => todo.date === today));
    content = visible.map(renderTodoCard).join("");
    todoEmpty.textContent = "今天很清爽，还没有待办。";
    todoEmpty.classList.toggle("hidden", visible.length > 0);
  }

  if (todoFilter === "pending") {
    const visible = sortPendingTodos(state.todos.filter((todo) => !todo.done));
    content = renderPendingGroups(visible);
    todoEmpty.textContent = "目前没有待完成任务。";
    todoEmpty.classList.toggle("hidden", visible.length > 0);
  }

  if (todoFilter === "calendar") {
    content = renderMonthCalendar();
    todoEmpty.classList.add("hidden");
  }

  todoOpenCount.textContent = state.todos.filter((todo) => !todo.done).length;
  todoDoneCount.textContent = state.todos.filter((todo) => todo.done).length;
  todoList.innerHTML = content;
}

function pinTodo(id) {
  const todo = state.todos.find((item) => item.id === id);
  if (!todo) return;
  todo.pinned = !todo.pinned;
}

function moveTodo(sourceId, targetId) {
  const visibleIds = [...todoList.querySelectorAll(".todo-card")].map((card) => card.dataset.id);
  const sourceIndex = visibleIds.indexOf(sourceId);
  const targetIndex = visibleIds.indexOf(targetId);
  if (sourceIndex < 0 || targetIndex < 0) return;

  visibleIds.splice(sourceIndex, 1);
  visibleIds.splice(visibleIds.indexOf(targetId), 0, sourceId);

  visibleIds.forEach((id, index) => {
    const todo = state.todos.find((item) => item.id === id);
    if (todo) todo.sortOrder = index + 1;
  });
}

function renderTodoCard(todo) {
  const time = [todo.date, todo.time].filter(Boolean).join(" ");
  const note = todo.note ? `<p class="card-note">${escapeHtml(todo.note)}</p>` : "";
  const pin = todo.pinned ? `<span class="pin-mark">已置顶</span>` : "";
  const pinTitle = todo.pinned ? "取消置顶" : "置顶";
  return `
    <article class="list-card todo-card ${todo.done ? "done" : ""}" draggable="true" data-id="${todo.id}">
      <button class="check" data-action="toggle" data-id="${todo.id}" aria-label="切换完成状态">${todo.done ? "✓" : ""}</button>
      <div>
        <span class="card-title">${escapeHtml(todo.title)}${pin}</span>
        <p class="card-meta">${escapeHtml(todo.category)} · ${escapeHtml(time || "未设置时间")}</p>
        ${note}
      </div>
      <button class="task-action ${todo.pinned ? "pinned" : ""}" data-action="pin" data-id="${todo.id}" title="${pinTitle}" aria-label="${pinTitle}">↑</button>
      <button class="task-action drag-handle" type="button" draggable="true" title="拖动排序" aria-label="拖动排序">···</button>
      <button class="delete" data-action="delete" data-id="${todo.id}" aria-label="删除">×</button>
    </article>
  `;
}

function renderPendingGroups(todos) {
  const groups = new Map();
  todos.forEach((todo) => {
    const key = todo.date || "未设置日期";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(todo);
  });

  return [...groups.entries()]
    .map(
      ([date, items]) => `
        <section class="todo-date-group">
          <div class="date-label">${escapeHtml(formatDateLabel(date))}</div>
          <div class="list">${items.map(renderTodoCard).join("")}</div>
        </section>
      `,
    )
    .join("");
}

function renderMonthCalendar() {
  const year = calendarCursor.getFullYear();
  const month = calendarCursor.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const today = getLocalDate();
  const totalCells = Math.ceil((firstDay.getDay() + lastDay.getDate()) / 7) * 7;
  const taskCounts = state.todos.reduce((counts, todo) => {
    if (!todo.date) return counts;
    counts[todo.date] = (counts[todo.date] || 0) + 1;
    return counts;
  }, {});

  const days = Array.from({ length: totalCells }, (_, index) => {
    const dayNumber = index - firstDay.getDay() + 1;
    if (dayNumber < 1 || dayNumber > lastDay.getDate()) {
      return `<div class="calendar-day muted"></div>`;
    }
    const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(dayNumber).padStart(2, "0")}`;
    const count = taskCounts[dateKey] || 0;
    const lunar = getLunarText(new Date(year, month, dayNumber));
    const holiday = getHolidayText(new Date(year, month, dayNumber), lunar);
    return `
      <button class="calendar-day ${dateKey === today ? "today" : ""} ${dateKey === selectedCalendarDate ? "selected" : ""}" type="button" data-calendar-date="${dateKey}">
        <strong>${dayNumber}</strong>
        <small>${escapeHtml(holiday || lunar.label)}</small>
        ${count ? `<span>${count} 项</span>` : ""}
      </button>
    `;
  }).join("");

  const selectedTasks = state.todos
    .filter((todo) => todo.date === selectedCalendarDate)
    .sort(compareTodoTime);

  return `
    <section class="calendar-card">
      <div class="calendar-head">
        <h3>${year} 年 ${month + 1} 月</h3>
        <label class="month-picker">
          年月
          <input id="calendarMonth" type="month" value="${year}-${String(month + 1).padStart(2, "0")}" />
        </label>
      </div>
      <div class="calendar-weekdays">
        <span>日</span><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span>
      </div>
      <div class="calendar-grid">${days}</div>
      <div class="selected-day-tasks">
        <div class="selected-day-head">
          <strong>${escapeHtml(formatDateLabel(selectedCalendarDate))}</strong>
          <span>${selectedTasks.length} 项任务</span>
        </div>
        ${
          selectedTasks.length
            ? selectedTasks.map(renderCalendarTask).join("")
            : `<p class="mini-empty">这天还没有任务。</p>`
        }
      </div>
    </section>
  `;
}

function renderCalendarTask(todo) {
  const categoryClass = `category-${getCategoryKey(todo.category)}`;
  const time = todo.time || "未定时间";
  return `
    <div class="mini-task ${categoryClass} ${todo.done ? "done" : ""}">
      <span>${escapeHtml(time)}</span>
      <strong>${escapeHtml(todo.title)}</strong>
      <em>${escapeHtml(todo.category)}</em>
    </div>
  `;
}

function sortTodayTodos(todos) {
  return [...todos].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    const orderCompare = compareManualOrder(a, b);
    if (orderCompare !== 0) return orderCompare;
    return compareTodoTime(a, b);
  });
}

function sortPendingTodos(todos) {
  return [...todos].sort((a, b) => {
    const dateCompare = normalizeDate(a.date).localeCompare(normalizeDate(b.date));
    if (dateCompare !== 0) return dateCompare;
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    const orderCompare = compareManualOrder(a, b);
    if (orderCompare !== 0) return orderCompare;
    return compareTodoTime(a, b);
  });
}

function compareManualOrder(a, b) {
  const aOrder = Number.isFinite(a.sortOrder) ? a.sortOrder : null;
  const bOrder = Number.isFinite(b.sortOrder) ? b.sortOrder : null;
  if (aOrder === null && bOrder === null) return 0;
  if (aOrder === null) return 1;
  if (bOrder === null) return -1;
  return aOrder - bOrder;
}

function compareTodoTime(a, b) {
  const aTime = a.time || "23:59";
  const bTime = b.time || "23:59";
  const timeCompare = aTime.localeCompare(bTime);
  if (timeCompare !== 0) return timeCompare;
  return (a.createdAt || 0) - (b.createdAt || 0);
}

function normalizeDate(date) {
  return date || "9999-12-31";
}

function formatDateLabel(date) {
  if (date === "未设置日期") return date;
  const parsed = new Date(`${date}T00:00:00`);
  return new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric",
    weekday: "long",
  }).format(parsed);
}

function getCategoryKey(category) {
  const map = {
    生活: "life",
    学习: "study",
    工作: "work",
    购物: "shop",
  };
  return map[category] || "other";
}

function getLunarText(date) {
  const parts = new Intl.DateTimeFormat("zh-CN-u-ca-chinese", {
    month: "long",
    day: "numeric",
  }).formatToParts(date);
  const month = parts.find((part) => part.type === "month")?.value || "";
  const day = parts.find((part) => part.type === "day")?.value || "";
  const dayNumber = parseChineseNumber(day);
  return {
    month: parseChineseNumber(month.replace("闰", "").replace("月", "")),
    day: dayNumber,
    label: dayNumber === 1 ? `${month}` : formatLunarDay(dayNumber),
  };
}

function getHolidayText(date, lunar) {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const solarKey = `${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const solarHolidays = {
    "01-01": "元旦",
    "05-01": "劳动节",
    "10-01": "国庆节",
  };
  const lunarHolidays = {
    "1-1": "春节",
    "1-15": "元宵",
    "5-5": "端午",
    "7-7": "七夕",
    "8-15": "中秋",
    "9-9": "重阳",
    "12-8": "腊八",
  };
  if (solarHolidays[solarKey]) return solarHolidays[solarKey];
  if (month === 4 && day === getQingmingDay(date.getFullYear())) return "清明";
  return lunarHolidays[`${lunar.month}-${lunar.day}`] || "";
}

function getQingmingDay(year) {
  const offsetYear = year - 2000;
  return Math.floor(offsetYear * 0.2422 + 4.81) - Math.floor(offsetYear / 4);
}

function parseChineseNumber(value) {
  const digits = {
    正: 1,
    一: 1,
    二: 2,
    三: 3,
    四: 4,
    五: 5,
    六: 6,
    七: 7,
    八: 8,
    九: 9,
    十: 10,
    冬: 11,
    腊: 12,
  };
  const clean = String(value).replace("初", "").replace("廿", "二十").replace("卅", "三十");
  if (digits[clean]) return digits[clean];
  if (clean === "十") return 10;
  if (clean.startsWith("十")) return 10 + (digits[clean.slice(1)] || 0);
  if (clean.includes("十")) {
    const [tens, ones] = clean.split("十");
    return (digits[tens] || 1) * 10 + (digits[ones] || 0);
  }
  return digits[clean] || Number(clean) || 0;
}

function formatLunarDay(day) {
  const names = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十"];
  if (day <= 10) return `初${names[day]}`;
  if (day < 20) return `十${names[day - 10]}`;
  if (day === 20) return "二十";
  if (day < 30) return `廿${names[day - 20]}`;
  return "三十";
}

function renderFood() {
  if (!state.currentMeals) {
    state.currentMeals = pickMeals(state.foods);
  }
  const meals = state.currentMeals;
  breakfastFood.textContent = meals.breakfast?.name || "先添加菜品";
  lunchFood.textContent = meals.lunch?.name || "先添加菜品";
  dinnerFood.textContent = meals.dinner?.name || "先添加菜品";
  setMealPhoto(breakfastPhoto, meals.breakfast, "breakfast");
  setMealPhoto(lunchPhoto, meals.lunch, "lunch");
  setMealPhoto(dinnerPhoto, meals.dinner, "dinner");
  renderMealLocks();
  foodReason.textContent = buildMealReason(meals);
}

function pickFood() {
  state.currentMeals = pickMeals(state.foods, state.currentMeals, state.fixedMeals);
  state.currentFood = state.currentMeals.lunch;
  persist();
}

function pickMeals(userFoods, currentMeals = {}, fixedMeals = {}) {
  const lunchPool = Array.isArray(userFoods) && userFoods.length ? userFoods : mealDefaults.lunch;
  return {
    breakfast: fixedMeals.breakfast ? currentMeals.breakfast : pickOne(mealDefaults.breakfast),
    lunch: fixedMeals.lunch ? currentMeals.lunch : pickOne(lunchPool),
    dinner: fixedMeals.dinner ? currentMeals.dinner : pickOne(mealDefaults.dinner),
  };
}

function toggleMealLock(mealType) {
  if (!state.currentMeals) state.currentMeals = pickMeals(state.foods);
  state.fixedMeals[mealType] = !state.fixedMeals[mealType];
  if (state.fixedMeals[mealType]) {
    recordFoodEat(state.currentMeals[mealType]);
  }
  persist();
}

function renderMealLocks() {
  document.querySelectorAll("[data-meal-lock]").forEach((button) => {
    const mealType = button.dataset.mealLock;
    const locked = Boolean(state.fixedMeals?.[mealType]);
    button.classList.toggle("locked", locked);
    button.textContent = locked ? "传膳" : "翻牌子";
  });
}

function recordFoodEat(food) {
  if (!food?.name) return;
  const item = state.foodStats[food.name] || {
    count: 0,
    rating: food.rating || "未评价",
    category: food.category || inferFoodCategory(food.name),
  };
  item.count += 1;
  item.rating = food.rating || item.rating || "未评价";
  item.category = food.category || item.category || inferFoodCategory(food.name);
  state.foodStats[food.name] = item;
}

function renderFoodStats() {
  const entries = Object.entries(state.foodStats || {}).sort((a, b) => b[1].count - a[1].count);
  const groups = groupFoodStatsByCategory(entries);
  foodStatsList.innerHTML = groups.length
    ? groups
        .map(([category, items]) => `
          <section class="food-stat-group">
            <div class="date-label">${escapeHtml(category)}</div>
            ${items
              .map(
                ([name, item]) => `
                  <div class="food-stat-row">
                    <strong>${escapeHtml(name)}</strong>
                    <span>${item.count} 次</span>
                    <em>${escapeHtml(item.rating || "未评价")}</em>
                  </div>
                `,
              )
              .join("")}
          </section>
        `)
        .join("")
    : `<p class="mini-empty">还没有固定过餐品，点“就吃这个”后会开始统计。</p>`;
}

function renderFoodLibrary() {
  foodLibraryList.innerHTML = state.foods.length
    ? state.foods
        .map(
          (food, index) => `
            <button class="food-library-row" type="button" data-food-index="${index}">
              <img src="${escapeHtml(getFoodImage(food, "lunch"))}" alt="" />
              <span>
                <strong>${escapeHtml(food.name)}</strong>
                <small>${escapeHtml(food.category || inferFoodCategory(food.name))}</small>
              </span>
              <em>${escapeHtml(food.rating || "未评价")}</em>
            </button>
          `,
        )
        .join("")
    : `<p class="mini-empty">菜品库还空着，点下面的加号添加。</p>`;
}

function openFoodEditor(index = null) {
  const food = Number.isInteger(index) ? state.foods[index] : null;
  foodEditMode.textContent = food ? "EDIT FOOD" : "NEW FOOD";
  foodEditTitle.textContent = food ? "编辑菜品" : "添加菜品";
  foodEditIndex.value = food ? String(index) : "";
  foodName.value = food?.name || "";
  foodDesc.value = food?.category || (food?.name ? inferFoodCategory(food.name) : "");
  foodRating.value = food?.rating || "夯";
  deleteFoodButton.classList.toggle("hidden", !food);
  foodEditDialog.showModal();
}

function normalizeFoods(foods) {
  return foods.map((food) => ({
    ...food,
    category: food.category || inferFoodCategory(`${food.name} ${food.desc || ""}`),
    image: food.image || getFoodImage(food, "lunch"),
  }));
}

function mergeDefaultFoods(foods) {
  const names = new Set(foods.map((food) => food.name));
  const missingDefaults = defaultFoods.filter((food) => !names.has(food.name));
  return [...foods, ...missingDefaults];
}

function inferFoodCategory(name) {
  const text = String(name);
  const rules = [
    ["奶茶", ["奶茶", "茶", "拿铁", "波波", "珍珠", "椰椰", "果茶"]],
    ["日式", ["寿司", "刺身", "拉面", "鳗鱼", "天妇罗", "乌冬", "日式"]],
    ["火锅烧烤", ["火锅", "烧烤", "烤", "串", "麻辣烫", "冒菜", "烤肉"]],
    ["海鲜", ["虾", "蟹", "鱼", "贝", "海鲜", "生蚝", "鱿鱼"]],
    ["粉面", ["面", "粉", "米线", "螺蛳粉", "河粉", "馄饨"]],
    ["盖饭简餐", ["饭", "盖浇", "黄焖鸡", "煲仔", "便当", "套餐"]],
    ["轻食", ["沙拉", "燕麦", "轻食", "三明治"]],
    ["早餐", ["豆浆", "油条", "早餐", "包子", "粥"]],
  ];
  const match = rules.find(([, keywords]) => keywords.some((keyword) => text.includes(keyword)));
  return match ? match[0] : "其他";
}

function groupFoodStatsByCategory(entries) {
  const groups = new Map();
  entries.forEach(([name, item]) => {
    const category = item.category || inferFoodCategory(name);
    if (!groups.has(category)) groups.set(category, []);
    groups.get(category).push([name, item]);
  });
  return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b, "zh-CN"));
}

function setMealPhoto(element, food, mealType) {
  element.src = getFoodImage(food, mealType);
  element.alt = food?.name || "餐品图片";
}

function getFoodImage(food, mealType) {
  if (food?.image) return food.image;
  const name = food?.name || "";
  const fallbackByName = [
    ["三明治", "./assets/foods/egg_sandwich.png"],
    ["油条", "./assets/foods/soy_milk_youtiao.png"],
    ["豆浆", "./assets/foods/soy_milk_youtiao.png"],
    ["馄饨", "./assets/foods/wonton_soup.png"],
    ["燕麦", "./assets/foods/oatmeal.png"],
    ["米线", "./assets/foods/rice_noodles.png"],
    ["黄焖鸡", "./assets/foods/braised_chicken_rice.png"],
    ["麻辣烫", "./assets/foods/malatang.png"],
    ["寿司", "./assets/foods/sushi.png"],
    ["番茄", "./assets/foods/tomato_egg_noodles.png"],
    ["粥", "./assets/foods/congee.png"],
    ["沙拉", "./assets/foods/salad.png"],
    ["煲仔饭", "./assets/foods/claypot_rice.png"],
  ];
  const match = fallbackByName.find(([keyword]) => name.includes(keyword));
  if (match) return match[1];
  const mealFallbacks = {
    breakfast: "./assets/foods/soy_milk_youtiao.png",
    lunch: "./assets/foods/rice_noodles.png",
    dinner: "./assets/foods/congee.png",
  };
  return mealFallbacks[mealType] || "./assets/foods/rice_noodles.png";
}

function pickOne(items) {
  if (!items.length) return null;
  return items[Math.floor(Math.random() * items.length)];
}

function buildMealReason(meals) {
  const names = [meals.breakfast?.name, meals.lunch?.name, meals.dinner?.name].filter(Boolean);
  if (!names.length) return "菜品库空空的，先放几个常吃选项吧。";
  return `今日安排：${names.join("、")}。三餐都想好了，脑子可以先休息一下。`;
}

function renderTravels() {
  const travels = Array.isArray(state.travels) ? state.travels : [];
  const cityCount = new Set(travels.map((travel) => String(travel.place || "").trim()).filter(Boolean)).size;
  const avg = travels.length ? travels.reduce((sum, travel) => sum + Number(travel.score || 0), 0) / travels.length : 0;
  const sorted = [...travels].sort((a, b) => normalizeDate(b.date).localeCompare(normalizeDate(a.date)) || (b.createdAt || 0) - (a.createdAt || 0));

  travelTotal.textContent = travels.length;
  travelCityTotal.textContent = cityCount;
  travelAvg.textContent = avg.toFixed(1);
  travelLatest.textContent = sorted[0] ? `最近到访：${sorted[0].place}` : "暂无行程";
  travelEmpty.classList.toggle("hidden", travels.length > 0);
  renderTravelMap(sorted);
  travelList.innerHTML = sorted.map(renderTravelCard).join("");
}

function renderTravelMap(travels) {
  const located = travels
    .map((travel) => ({
      travel,
      coordinate: findPlaceCoordinate(travel.place),
    }))
    .filter((item) => item.coordinate);
  const unlocatedCount = travels.length - located.length;

  travelMapHint.textContent = located.length ? `${located.length} 处已标点${unlocatedCount ? `，${unlocatedCount} 处待补` : ""}` : "等待标点";
  travelMap.innerHTML = `
    <div class="map-land">
      ${renderChinaProvinceMapSvg()}
      <span class="map-compass">北</span>
      ${located.map(renderMapMarker).join("")}
    </div>
  `;
}

function renderChinaProvinceMapSvg() {
  const geojson = window.CHINA_PROVINCES_GEOJSON;
  const features = Array.isArray(geojson?.features) ? geojson.features : [];
  if (!features.length) {
    return `<div class="map-data-empty">地图数据未加载</div>`;
  }
  const provincePaths = features.map(renderProvincePath).join("");
  const capitalMarks = features.map(renderCapitalMark).join("");
  return `
    <svg class="china-map-drawing" viewBox="0 0 1000 620" aria-label="中国省级地图" role="img" focusable="false">
      <g class="province-layer">${provincePaths}</g>
      <g class="capital-layer">${capitalMarks}</g>
    </svg>
  `;
}

function renderProvincePath(feature) {
  const name = feature?.properties?.name || "";
  const path = geometryToSvgPath(feature?.geometry);
  return path ? `<path class="province-shape" d="${path}"><title>${escapeHtml(name)}</title></path>` : "";
}

function renderCapitalMark(feature) {
  const name = feature?.properties?.name || "";
  const center = feature?.properties?.center;
  if (!Array.isArray(center)) return "";
  const point = projectMapSvgPoint(center[0], center[1]);
  const capitalName = provinceCapitalNames[name] || name.replace(/省|市|自治区|特别行政区/g, "");
  return `
    <g class="capital-mark" transform="translate(${point.x} ${point.y})">
      <circle r="4"></circle>
      <text x="7" y="4">${escapeHtml(capitalName)}</text>
    </g>
  `;
}

function geometryToSvgPath(geometry) {
  if (!geometry) return "";
  if (geometry.type === "Polygon") return polygonToSvgPath(geometry.coordinates);
  if (geometry.type === "MultiPolygon") return geometry.coordinates.map(polygonToSvgPath).join(" ");
  return "";
}

function polygonToSvgPath(polygon) {
  return polygon
    .map((ring) =>
      ring
        .map(([lng, lat], index) => {
          const point = projectMapSvgPoint(lng, lat);
          return `${index === 0 ? "M" : "L"}${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
        })
        .join(" ") + " Z",
    )
    .join(" ");
}

function renderMapMarker({ travel, coordinate }) {
  const point = projectMapPoint(coordinate.lng, coordinate.lat);
  return `
    <button class="map-marker" style="left: ${point.x}%; top: ${point.y}%;" type="button" title="${escapeHtml(travel.place)}">
      <span>${escapeHtml(getTravelTypeIcon(travel.type))}</span>
      <em>${escapeHtml(travel.place)}</em>
    </button>
  `;
}

function findPlaceCoordinate(place) {
  const text = String(place || "");
  const match = placeCoordinates.find(([name]) => text.includes(name));
  if (!match) return null;
  return {
    name: match[0],
    lng: match[1],
    lat: match[2],
  };
}

function projectMapPoint(lng, lat) {
  const point = projectMapSvgPoint(lng, lat);
  return {
    x: (point.x / 1000) * 100,
    y: (point.y / 620) * 100,
  };
}

function projectMapSvgPoint(lng, lat) {
  const bounds = {
    west: 73,
    east: 135,
    north: 54,
    south: 3,
  };
  const x = ((lng - bounds.west) / (bounds.east - bounds.west)) * 900 + 50;
  const y = ((bounds.north - lat) / (bounds.north - bounds.south)) * 540 + 40;
  return {
    x: Math.max(20, Math.min(980, x)),
    y: Math.max(20, Math.min(600, y)),
  };
}

function renderTravelCard(travel) {
  const date = travel.date ? formatTravelDate(travel.date) : "未定日期";
  const companion = travel.companion ? ` / ${escapeHtml(travel.companion)}` : "";
  const cost = travel.cost ? ` / 花费 ${travel.cost} 元` : "";
  const note = travel.note ? `<p class="card-note">${escapeHtml(travel.note)}</p>` : "";
  return `
    <article class="list-card travel-card">
      <div class="travel-stamp">${escapeHtml(getTravelTypeIcon(travel.type))}</div>
      <div>
        <span class="card-title">${escapeHtml(travel.place)}</span>
        <p class="card-meta">${escapeHtml(date)} / ${escapeHtml(travel.type || "其他")}${companion}${cost}</p>
        <p class="stars">${"★".repeat(Math.floor(travel.score || 0))}${travel.score % 1 ? "½" : ""} ${travel.score || 0} 分</p>
        ${note}
      </div>
      <button class="delete" data-id="${travel.id}" aria-label="删除">×</button>
    </article>
  `;
}

function getTravelTypeIcon(type) {
  const icons = {
    山水: "山",
    古迹: "宫",
    市集: "市",
    美食: "膳",
    展馆: "展",
  };
  return icons[type] || "游";
}

function formatTravelDate(date) {
  const parsed = new Date(`${date}T00:00:00`);
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(parsed);
}

function updateClock() {
  clockText.textContent = new Intl.DateTimeFormat("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

function updateEmperorState() {
  const hour = new Date().getHours();
  const states = [
    {
      from: 5,
      to: 10,
      image: "./assets/emperor-states/morning-court.png",
      text: "早朝听政",
    },
    {
      from: 10,
      to: 17,
      image: "./assets/emperor-states/day-review.png",
      text: "正在批阅奏章",
    },
    {
      from: 17,
      to: 22,
      image: "./assets/emperor-states/evening-dining.png",
      text: "晚膳时分",
    },
  ];
  const state = states.find((item) => hour >= item.from && hour < item.to) || {
    image: "./assets/emperor-states/night-sleepy.png",
    text: "夜深该安寝了",
  };
  emperorStateImage.src = state.image;
  emperorStateText.textContent = state.text;
}

function getLocalDate() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

render();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
