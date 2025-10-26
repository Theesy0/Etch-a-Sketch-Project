let container = document.querySelector(".container");
const gridbtn = document.querySelector("button");
const body = document.querySelector("body");
const script = document.querySelector("script");

let rows = 16;
let cols = 16;
let total = rows * cols;

let defaultGrid = createGrid();

function changeGrid() {
    const gridNum = Number(prompt("Please enter the number of squares per row (less than 100)", ""));
    if ((gridNum < 100) && (gridNum > 0)) {
        rows = gridNum;
        cols = gridNum;
        total = rows * cols;
        console.log(rows);
        container.remove();
        container = document.createElement("div");
        container.classList.add("container");
        body.insertBefore(container, script);
        defaultGrid = createGrid();
    } else {
        alert ("Please try again");
    }

}

gridbtn.addEventListener("click", function() {changeGrid()})




function createGrid() {
    for (let i = 0; i < total; i++) {
        const grid = document.createElement("p");
        grid.classList.add("grid");
        const gridWidth = 640/rows + "px";
        grid.style.width = gridWidth;
        grid.addEventListener("mouseover", function () {grid.style.backgroundColor = getRandomColor()})
        container.appendChild(grid);
    }
}

function getRandomColor() {
    var letters = "0123456789ABCDEF";
    var color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}


