let desc_btn = document.querySelector(".desc__btn");
let main_page = document.querySelector(".main-page");
let editor = document.querySelector(".editor");
let return_back = document.querySelector(".return-back");

const new_div = document.querySelector(".new-div")
new_div.classList.remove("show")
new_div.classList.add("hide")

let current_color = "rgb(255,0,0)";
let current_tool = "pen";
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
let ismousedown = false


let input = document.querySelector(".palit_input");

palit__select.addEventListener("change", function() {
    switch(this.value) {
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
            let need = prompt("Введите цвет по которому будем удалять");
            deleteneed(need);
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
            let fill_need_color = prompt("Введите цвет по которому будем заливать");
            fill_all_colorr(fill_need_color);
            this.value = "pen";
            current_tool = "pen";
            break;
    }
})

function toRgb(color) {
    let div = document.createElement("div");
    div.style.backgroundColor = color;
    return div.style.backgroundColor;
}

function deleteAll() {
    let cells = document.querySelectorAll(".cell");
    cells.forEach(cell => {
        cell.style.backgroundColor = "";
    })
}

function fill_all_colorr(fill_need_color) {
    let cells = document.querySelectorAll(".cell");
    cells.forEach(cell => {
        cell.style.backgroundColor = fill_need_color;
        one_cell[cell.id] = fill_need_color;
    })
}

function deleteneed(need) {
    if (need === "") {
        alert("Вы ничего не ввели");
    } else {
        let need_rgb = toRgb(need);
        let cells = document.querySelectorAll(".cell");
        cells.forEach(cell => {
            if (cell.style.backgroundColor === need_rgb) {
                cell.style.backgroundColor = "";
                delete one_cell[cell.id];
            }
        })
    }
}

let one_cell = {};
let history = [];
let cells_indexes = [];

let field = document.querySelector(".field");
for (let i = 0; i < 450; i++) {
    let cell = document.createElement("div");
    cell.classList.add("cell");
    cell.id = i;
    field.appendChild(cell);

    cell.addEventListener("click", function() {
        let index = Number(this.id);
        if (current_tool === "rubber") {
            delete one_cell[index];
            this.style.background = ""
            if (index !== -1) {
                cells_indexes.splice(index, 1);
            }
        } else if (current_tool === "pen") {
            cell.style.backgroundColor = current_color;
            one_cell[index] = this.style.backgroundColor;
            
        }
    })

    cell.addEventListener("mousedown", function(e) {
        if (current_tool === "solid_line") {
            e.preventDefault();
            ismousedown = true;
            this.style.backgroundColor = current_color;
            one_cell[this.id] = current_color;
        } else if (current_tool === "dell_solid_line") {
            e.preventDefault();
            ismousedown = true;
            this.style.backgroundColor = "";
            delete one_cell[this.id];
        }
    })

    cell.addEventListener("mouseover", function(e) {
        e.preventDefault();
        if (ismousedown && current_tool === "solid_line") {
            this.style.backgroundColor = current_color;
            one_cell[this.id] = current_color;
        } else if (ismousedown && current_tool === "dell_solid_line") {
            this.style.backgroundColor = "";
            delete one_cell[this.id];
        }
    })
}

input.addEventListener("input", function() {
    current_color = this.value;
})

document.addEventListener("mouseup", function() {
    ismousedown = false;
})

let container_save = document.querySelector(".new-div");
let btn_cancel = document.querySelector(".new-button");
let input_save = document.querySelector(".new");

const showForm = () => {
    container_save.classList.add('show');
    container_save.classList.remove('hide');
    input_save.value = "";
    input_save.focus();
}

const hideForm = () => {
    container_save.classList.remove('show');
    container_save.classList.add('hide');
}

const getCellsIndexes = () => {
    cells_indexes = [];
    document.querySelectorAll(".cell").forEach(c => {
        let bg = c.style.backgroundColor;
        if (bg && bg !== "transparent" && bg !== "") {
            if (!cells_indexes.includes(c.id)) {
                cells_indexes.push(c.id);
            }
        }
    })
    return cells_indexes;
}

const handleCancel = () => {
    hideForm();
}

const handleLocalStorageSave = (drawing) => {
    let drawings = JSON.parse(localStorage.getItem('drawings'));
    if (drawings) {
        drawings.push(drawing);
    } else {
        drawings = [drawing];
    }
    localStorage.setItem('drawings', JSON.stringify(drawings));
}

const handleLocalStorageLoad = () => {
    return JSON.parse(localStorage.getItem('drawings'));
}

const createHistoryOptions = () => {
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
        })
    } 
    let option = document.createElement("option");
    option.textContent = "История";
    option.value = "";
    option.disabled = true;
    option.selected = true;
    select_history.appendChild(option);
}

const handleClearHistory = () => {
    if (confirm("Точно очищаем историю?")) {
        while (select_history.firstChild) {
            select_history.removeChild(select_history.firstChild);
        }
        localStorage.removeItem('drawings');
        history = [];
        createHistoryOptions();   
    }
}

const handleSave = () => {
    showForm();
    input_save.addEventListener("keydown", function(e) {
        if (e.key === "Enter") {
            let name = this.value.trim() || "Без названия";

            let hascolor = false;
            for (let key in one_cell){
                if (one_cell[key] && one_cell[key] !== "" && one_cell[key] !== "transparent"){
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
                cells: {...one_cell}
            }
            handleLocalStorageSave(newDrawing);
            createHistoryOptions();
            hideForm();
        }
    })
}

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
    })
    one_cell = {};
    for (let index in drawing.cells){
        let color = drawing.cells[index];
        let cell = document.getElementById(index);
        if (cell){
            cell.style.backgroundColor = color;
            one_cell[index] = color;
        }
    }
}


createHistoryOptions();

btn_save.addEventListener("click", handleSave);
btn_cancel.addEventListener("click", handleCancel);
btn_clear.addEventListener("click", handleClearHistory);
select_history.addEventListener("change", handleLoadFromHistory);