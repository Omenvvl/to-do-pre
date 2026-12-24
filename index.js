const defaultTasks = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду"
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const restoreButton = document.querySelector(".to-do__restore");
const template = document.querySelector("#to-do__item-template");
const itemTemplate = template.content.querySelector(".to-do__item");
const storageKey = "tasks";
let items;

function loadTasks() {
  const savedTasks = localStorage.getItem(storageKey);
  if (savedTasks === null) {
    return defaultTasks;
  }

  try {
    const tasks = JSON.parse(savedTasks);
    const isTaskList = Array.isArray(tasks) && tasks.every((task) => typeof task === "string");
    return isTaskList ? tasks : null;
  } catch {
    return null;
  }
}

function createItem(item) {
  const clone = itemTemplate.cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

  textElement.textContent = item;

  deleteButton.addEventListener("click", () => {
    clone.remove();
    updateTasks();
  });

  duplicateButton.addEventListener("click", () => {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);
    listElement.prepend(newItem);
    updateTasks();
  });

  editButton.addEventListener("click", () => {
    textElement.setAttribute("contenteditable", "true");
    textElement.focus();
  });

  textElement.addEventListener("blur", () => {
    textElement.setAttribute("contenteditable", "false");
    updateTasks();
  });

  return clone;
}

function getTasksFromDOM() {
  const itemsNamesElements = listElement.querySelectorAll(".to-do__item-text");
  const tasks = [];

  itemsNamesElements.forEach((textElement) => {
    tasks.push(textElement.textContent);
  });

  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function updateTasks() {
  items = getTasksFromDOM();
  saveTasks(items);
  updateRestoreButton();
}

function updateRestoreButton() {
  restoreButton.disabled = defaultTasks.every((task) => items.includes(task));
}

function restoreTasks() {
  defaultTasks.forEach((task) => {
    if (!items.includes(task)) {
      listElement.append(createItem(task));
    }
  });

  updateTasks();
}

function handleFormSubmit(event) {
  event.preventDefault();

  const itemName = inputElement.value.trim();
  if (!itemName) {
    return;
  }

  listElement.prepend(createItem(itemName));
  updateTasks();
  inputElement.value = "";
}

formElement.addEventListener("submit", handleFormSubmit);
restoreButton.addEventListener("click", restoreTasks);

items = loadTasks();
if (items === null) {
  // При повреждённых данных оставляем кнопку активной для сохранения исходного списка.
  items = defaultTasks;
} else {
  updateRestoreButton();
}

items.forEach((item) => {
  listElement.append(createItem(item));
});
