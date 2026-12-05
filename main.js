console.log('Скрипт запущен');
console.log('field:', document.querySelector('.field'));
console.log('container_save:', document.querySelector('.new-div'));
console.log('btn_save:', document.querySelector('.btn-save'));









let desc_btn = document.querySelector(".desc__btn");
let main_page = document.querySelector(".main-page");
let editor = document.querySelector(".editor");
let return_back = document.querySelector(".return-back");

const new_div = document.querySelector(".new-div");
if (new_div) {
  new_div.classList.remove("show");
  new_div.classList.add("hide");
}

let current_color = "rgb(255,0,0)";
let current_tool = "pen";

let one_cell = {};
let history = [];
let cells_indexes = [];

let option_pen = document.querySelector('option[value="pen"]');
let option_rubber = document.querySelector('option[value="rubber"]');
let option_deleteAll = document.querySelector('option[value="deleteAll"]');
let option_deleteneed = document.querySelector('option[value="deleteneed"]');
let solid_line = document.querySelector('option[value="solid_line"]');
let dell_solid_line = document.querySelector('option[value="dell_solid_line"]');

let palit__select = document.querySelector(".palit__select");
let btn_save = document.querySelector(".btn-save");
let btn_clear = document.querySelector(".btn-clear");
let select_history = document.querySelector(".history");
let palit_body = document.querySelector(".palit__body");

let ismousedown = false;

let input = document.querySelector(".palit_input");

const field = document.querySelector(".field");

if (!field) {
  console.error("ОШИБКА: Не найден элемент .field. Проверь HTML: внутри .editor должен быть <div class=\"field\"></div>");
} else {
  field.innerHTML = "";
  for (let i = 0; i < 450; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.id = i;
    field.appendChild(cell);
  }
}

document.addEventListener("mousedown", () => {
  ismousedown = true;
});

document.addEventListener("mouseup", () => {
  ismousedown = false;
});

document.querySelectorAll(".cell").forEach(cell => {
  const id = cell.dataset.id;

  cell.addEventListener("mousedown", () => {
    if (current_tool === "rubber") {
      delete one_cell[id];
      cell.style.backgroundColor = "";
    } else if (current_tool === "pen") {
      cell.style.backgroundColor = current_color;
      one_cell[id] = current_color;
    }
  });

  cell.addEventListener("mouseenter", () => {
    if (!ismousedown) return;

    if (current_tool === "solid_line") {
      cell.style.backgroundColor = current_color;
      one_cell[id] = current_color;
    } else if (current_tool === "dell_solid_line") {
      cell.style.backgroundColor = "";
      delete one_cell[id];
    }
  });
});

if (palit__select) {
  palit__select.addEventListener("change", function() {
    switch (this.value) {
      case "pen":
        current_tool = "pen";
        break;
      case "rubber":
        current_tool = "rubber";
        break;
      case "deleteAll":
        if (confirm("Точно всё очищаем?")) {
          deleteAll();
          one_cell = {};
        } else {
          alert("Очистка отменена!");
        }
        this.value = "pen";
        current_tool = "pen";
        break;
      case "deleteneed":
        let need = prompt("Введите цвет по которому будем удалять (например #ff0000 или rgb(255, 0, 0))");
        if (need) {
          deleteneed(need);
        }
        this.value = "pen";
        current_tool = "pen";
        break;
      case "solid_line":
        current_tool = "solid_line";
        break;
      case "dell_solid_line":
        current_tool = "dell_solid_line";
        break;
      case "fill_all_color":
        let fill_need_color = prompt("Введите цвет для заливки (например #fff или rgb(255, 255, 255))");
        if (fill_need_color) {
          fill_all_colorr(fill_need_color);
        }
        this.value = "pen";
        current_tool = "pen";
        break;
    }
  });
}

function toRgb(color) {
  let div = document.createElement("div");
  div.style.backgroundColor = color;
  return div.style.backgroundColor;
}

function deleteAll() {
  let cells = document.querySelectorAll(".cell");
  cells.forEach(cell => {
    cell.style.backgroundColor = "";
  });
}

function fill_all_colorr(fill_need_color) {
  let cells = document.querySelectorAll(".cell");
  cells.forEach(cell => {
    cell.style.backgroundColor = fill_need_color;
    let id = cell.dataset.id;
    one_cell[id] = fill_need_color;
  });
}

function deleteneed(need) {
  if (!need || need.trim() === "") {
    alert("Вы ничего не ввели");
    return;
  }
  let need_rgb = toRgb(need);
  let cells = document.querySelectorAll(".cell");
  cells.forEach(cell => {
    let id = cell.dataset.id;
    if (cell.style.backgroundColor === need_rgb) {
      cell.style.backgroundColor = "";
      delete one_cell[id];
    }
  });
}

if (input) {
  input.addEventListener("input", function(e) {
    current_color = this.value.trim();
  });
}

let container_save = document.querySelector(".new-div");
let btn_cancel = document.querySelector(".new-button");
let input_save = document.querySelector(".new");

const showForm = () => {
  if (container_save) {
    container_save.classList.add('show');
    container_save.classList.remove('hide');
  }
  if (input_save) {
    input_save.value = "";
    input_save.focus();
  }
};

const hideForm = () => {
  if (container_save) {
    container_save.classList.remove('show');
    container_save.classList.add('hide');
  }
};

const getCellsIndexes = () => {
  cells_indexes = [];
  document.querySelectorAll(".cell").forEach(c => {
    let bg = c.style.backgroundColor;
    if (bg && bg !== "transparent" && bg !== "") {
      let id = c.dataset.id;
      if (!cells_indexes.includes(id)) {
        cells_indexes.push(id);
      }
    }
  });
  return cells_indexes;
};

const handleCancel = () => {
  hideForm();
};

const handleLocalStorageSave = (drawing) => {
  let drawings = JSON.parse(localStorage.getItem('drawings'));
  if (drawings) {
    drawings.push(drawing);
  } else {
    drawings = [drawing];
  }
  localStorage.setItem('drawings', JSON.stringify(drawings));
};

const handleLocalStorageLoad = () => {
  return JSON.parse(localStorage.getItem('drawings'));
};

const createHistoryOptions = () => {
  if (!select_history) return;
  while (select_history.firstChild) {
    select_history.removeChild(select_history.firstChild);
  }
  let drawings = handleLocalStorageLoad();
  if (drawings && drawings.length) {
    drawings.forEach(d => {
      let option = document.createElement("option");
      option.textContent = d.name;
      option.value = d.id;
      option.className = "option_history";
      select_history.appendChild(option);
    });
  }

  let option = document.createElement("option");
  option.textContent = "История";
  option.value = "";
  option.disabled = true;
  option.selected = true;
  select_history.appendChild(option);
};

const handleClearHistory = () => {
  if (confirm("Точно очищаем историю?")) {
    while (select_history.firstChild) {
      select_history.removeChild(select_history.firstChild);
    }
    localStorage.removeItem('drawings');
    history = [];
    createHistoryOptions();
  }
};

const handleSave = () => {
  showForm();
  if (input_save) {
    input_save.addEventListener("keydown", function(e) {
      if (e.key === "Enter") {
        let name = this.value.trim() || "Без названия";

        let hascolor = false;
        for (let key in one_cell) {
          if (one_cell[key] && one_cell[key] !== "" && one_cell[key] !== "transparent") {
            hascolor = true;
            break;
          }
        }

        if (!hascolor) {
          alert("Нет закрашенных клеток для сохранения!");
          hideForm();
          return;
        }

        let drawID = new Date().getTime().toString() + name;
        let newDrawing = {
          id: drawID,
          name: name,
          cells: { ...one_cell }
        };
        handleLocalStorageSave(newDrawing);
        createHistoryOptions();
        hideForm();
      }
    });
  }
};

const handleLoadFromHistory = (e) => {
  let drawID = e.target.value;
  if (!drawID) { return; }
  const drawings = handleLocalStorageLoad();
  if (!drawings) { return; }
  let drawing = drawings.find(item => item.id === drawID);

  if (!drawing) {
    alert("Нет такого рисунка");
    return;
  }

  document.querySelectorAll(".cell").forEach(c => {
    c.style.backgroundColor = "";
  });
  one_cell = {};

  for (let index in drawing.cells) {
    let color = drawing.cells[index];
    let cell = Array.from(document.querySelectorAll(".cell")).find(c => c.dataset.id === index);
    if (cell) {
      cell.style.backgroundColor = color;
      one_cell[index] = color;
    }
  }
};

createHistoryOptions();

if (btn_save) btn_save.addEventListener("click", handleSave);
if (btn_cancel) btn_cancel.addEventListener("click", handleCancel);
if (btn_clear) btn_clear.addEventListener("click", handleClearHistory);
if (select_history) select_history.addEventListener("change", handleLoadFromHistory);