let items = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const storageKey = "tasks";

function loadTasks() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved !== null) {
      const tasks = JSON.parse(saved);
      if (Array.isArray(tasks) && tasks.every(task => typeof task === "string")) {
        return tasks;
      }
    }
  } catch (error) {
    console.warn("Не удалось загрузить список дел", error);
  }
  return items;
}

function getTasksFromDOM() {
  const tasks = [];
  listElement.querySelectorAll(".to-do__item-text").forEach(element => {
    tasks.push(element.textContent);
  });
  return tasks;
}

function saveTasks(tasks) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
  } catch (error) {
    console.warn("Не удалось сохранить список дел", error);
  }
}

function createItem(item) {
  const template = document.getElementById("to-do__item-template");
  const clone = template.content.querySelector(".to-do__item").cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

  textElement.textContent = item;

  deleteButton.addEventListener("click", () => {
    clone.remove();
    items = getTasksFromDOM();
    saveTasks(items);
  });
  duplicateButton.addEventListener("click", () => {
    listElement.prepend(createItem(textElement.textContent));
    items = getTasksFromDOM();
    saveTasks(items);
  });
  editButton.addEventListener("click", () => {
    textElement.setAttribute("contenteditable", "true");
    textElement.focus();
  });
  textElement.addEventListener("blur", () => {
    textElement.setAttribute("contenteditable", "false");
    items = getTasksFromDOM();
    saveTasks(items);
  });
  return clone;
}

formElement.addEventListener("submit", event => {
  event.preventDefault();
  const task = inputElement.value.trim();
  if (!task) return;
  listElement.prepend(createItem(task));
  items = getTasksFromDOM();
  saveTasks(items);
  inputElement.value = "";
});

items = loadTasks();
items.forEach(item => listElement.append(createItem(item)));
