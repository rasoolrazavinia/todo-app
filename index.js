const taskList = JSON.parse(localStorage.getItem("taskData")) || []; // Load Tasks from Local Storage.
let titleOnEdit = ""; // Temporary Remeber Title of Edited Task.

renderTaskList();

document.getElementById("add-btn").addEventListener("click", addTask);

// Add New Task to Array.
function addTask() {
  const newTitle = document.getElementById("task-title").value;
  if (isNewTitleValid(newTitle)) {
    const titleElem = document.getElementById("task-title");
    const descriptionElem = document.getElementById("task-description");
    const dateElem = document.getElementById("task-date");
    taskList.push({
      title: titleElem.value,
      description: descriptionElem.value || "",
      date: dateElem.value || "",
      isDone: false,
      hide: false,
    });
    renderTaskList();
    titleElem.value = "";
    descriptionElem.value = "";
    dateElem.value = "";
  }
}

// Render Task List on Screen.
function renderTaskList() {
  saveTaskData();
  const taskListElem = document.getElementById("task-list");
  const doneListElem = document.getElementById("done-task");
  taskListElem.innerHTML = "";
  doneListElem.innerHTML = "";
  taskList.forEach((task) => {
    if (!task.hide) {
      if (task.isDone) {
        doneListElem.innerHTML += `
          <li class="done">
            <div class="task-title-container">
              <h3>${task.title}</h3>
              <div class="info-box">
                <button type="button" class="btn info-btn">
                  <i class="fa-regular fa-comment-dots"></i>
                </button>
                <div class="info-popup"><p>${task.description}</p></div>
              </div>
            </div>
            <p>Done!</p>
            <div class="task-btn-container">
              <button type="button" class="btn done-btn">
                <i class="fa-regular fa-circle-xmark"></i>
              </button>
              <button type="button" class="btn remove-btn">
                <i class="fa-regular fa-trash-can"></i>
              </button>
            </div>
          </li>
      `;
      } else {
        taskListElem.innerHTML += `
          <li>
            <div class="task-title-container">
              <h3>${task.title}</h3>
              <div class="info-box">
                <button type="button" class="btn info-btn">
                  <i class="fa-regular fa-comment-dots"></i>
                </button>
                <div class="info-popup"><p>${task.description}</p></div>
              </div>
            </div>
            <p>${task.date}</p>
            <div class="task-btn-container">
              <button type="button" class="btn done-btn">
                <i class="fa-regular fa-circle-check"></i>
              </button>
              <button type="button" class="btn edit-btn">
                <i class="fa-regular fa-pen-to-square"></i>
              </button>
              <button type="button" class="btn remove-btn">
                <i class="fa-regular fa-trash-can"></i>
              </button>
            </div>
          </li>
      `;
      }
    }
  });
}

// Validation of Titles.
function isNewTitleValid(newTitle) {
  if (newTitle === "") {
    showError("Task Title can't be Empty!");
    return false;
  } else if (findTask(newTitle) > -1) {
    if (newTitle === titleOnEdit) {
      return true;
    } else {
      showError("Task Title already exist!");
      return false;
    }
  } else {
    return true;
  }
}

// Find Task Index by Title.
function findTask(search) {
  return taskList.findIndex(
    (task) => task.title.toLowerCase() === search.toLowerCase()
  );
}

// Search tasks By Their Title and Hide Unmached Tasks.
function searchTask(event) {
  const searchText = event.target.value;
  taskList.forEach((task) => {
    task.hide = task.title.includes(searchText) ? false : true;
  });
  renderTaskList();
}

// FindOut which Button Pressed and Run Function.
function btnFunc(event) {
  const target = event.target.closest("li");
  const targetTitle = target && target.querySelector("h3").innerText;
  if (event.target.closest(".done-btn")) {
    doneTask(targetTitle);
  } else if (event.target.closest(".edit-btn")) {
    editTask(targetTitle);
  } else if (event.target.closest(".remove-btn")) {
    removeTask(targetTitle);
  } else if (event.target.closest(".info-btn")) {
    showInfo(target);
  }
}

// Change Task Status to Done/Undone.
function doneTask(title) {
  const index = findTask(title);
  taskList[index].isDone = taskList[index].isDone ? false : true;
  renderTaskList();
}

// Remove Task.
function removeTask(title) {
  const index = findTask(title);
  taskList.splice(index, 1);
  renderTaskList();
}

// Prepare Task Editing.
function editTask(title) {
  const index = findTask(title);
  titleOnEdit = title;
  showPopup(title, index);
}

// Show Task Edit PopUp.
function showPopup(title, index) {
  const popupElem = document.getElementById("edit-popup");

  const inputElems = popupElem.querySelectorAll("input");
  const descriptionElem = popupElem.querySelector("textarea");

  const description = taskList[index].description;
  const date = taskList[index].date;

  inputElems[0].value = title;
  inputElems[1].value = date;
  descriptionElem.value = description;

  popupElem.classList.add("popup-show");
}

// Apply Edited Task Data.
function applyEdit() {
  popupElem = document.getElementById("edit-popup");
  const inputElems = popupElem.querySelectorAll("input");
  const descriptionElem = popupElem.querySelector("textarea");
  const editTitle = inputElems[0].value;
  const editDescription = descriptionElem.value;
  const editDate = inputElems[1].value;

  if (isNewTitleValid(editTitle) || editTitle === titleOnEdit) {
    const index = findTask(titleOnEdit);
    taskList[index].title = editTitle;
    taskList[index].description = editDescription;
    taskList[index].date = editDate;
    hidePopup(popupElem);
    renderTaskList();
  }
}

// Hide Task Edit PopUp.
function hidePopup(popup) {
  titleOnEdit = "";
  popup.classList.remove("popup-show");
}

// Show Task Description on a Small PopUp an hide Others.
function showInfo(target) {
  const allPopupInfo = document.querySelectorAll(".info-popup");
  allPopupInfo.forEach((element) => {
    element.classList.remove("info-popup-show");
  });

  const popupInfo = target.querySelector(".info-popup");
  popupInfo.classList.add("info-popup-show");
}

// Save all Task on Local storage.
function saveTaskData() {
  localStorage.setItem("taskData", JSON.stringify(taskList));
}

// Show Error on popUp.
function showError(message) {
  const errorElem = document.querySelector(".error-popup");
  errorElem.innerText = message;
  errorElem.style.opacity = "1";
  setTimeout(() => {
    errorElem.style.opacity = "0";
  }, 2000);
}

// Initial Event Listener.
document
  .getElementById("task-list-container")
  .addEventListener("click", (e) => {
    btnFunc(e);
  });

document.getElementById("search-input").addEventListener("keyup", (e) => {
  searchTask(e);
});

document.getElementById("edit-popup").addEventListener("click", (e) => {
  if (e.target === e.currentTarget) {
    hidePopup(e.currentTarget);
  }
});

document.getElementById("edit-btn").addEventListener("click", () => {
  applyEdit();
});

document.body.addEventListener("click", (e) => {
  if (!e.target.closest(".info-box")) {
    document.querySelectorAll(".info-popup").forEach((element) => {
      element.classList.remove("info-popup-show");
    });
  }
});
