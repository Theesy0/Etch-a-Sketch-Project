const container = document.querySelector(".container");
const gridbtn = document.querySelector("button");

let rows = 16;
let cols = 16;
let total = rows * cols;

let defaultGrid = createGrid();

function changeGrid() {
    console.log(container.querySelectorAll("p"))
    const gridNum = Number(prompt("Please enter the number of squares per row (less than 100)", ""));
    if (gridNum < 100) {
        rows = gridNum;
        cols = gridNum;
        total = rows * cols;
        console.log(rows);
        defaultGrid = 
        defaultGrid = createGrid();
    }

}

gridbtn.addEventListener("click", function() {changeGrid()})




function createGrid() {
    for (let i = 0; i < total; i++) {
        const grid = document.createElement("p");
        grid.classList.add("grid");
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


