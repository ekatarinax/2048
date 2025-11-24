//functions for initiating a board and changing colors on it

let width = 4;
let cells = [];
let zeroCount = 0;
const myGrid = document.getElementById("grid");

function createBoard()
{
    zeroCount = width * width;

    for (let i = 0; i < width; i++) {
        let cellRow = [];
        for (let j = 0; j < width; j++) {
            const cellContainer = document.createElement('div');
            cellContainer.innerHTML = 0;
            myGrid.appendChild(cellContainer);
            cellRow.push(cellContainer);
        }
        cells.push(cellRow);
    }

    generateNum();
    generateNum();
}

function generateNum() {
    if (zeroCount == 0) { return; }

    const randRow = Math.floor(Math.random() * width);
    const randCol = Math.floor(Math.random() * width);

    if (cells[randRow][randCol].innerHTML == 0) {
        cells[randRow][randCol].innerHTML = 2;
        zeroCount--;
    }
    else { generateNum(); }
}

function setCellColor(cellX) {

    let cellNum = cellX.innerHTML;

    const colors = ["brown", "bisque","burlywood", "chocolate", 
        "sienna", "#FF8000","darkolivegreen", "darkorange", "olive",
        "crimson", "khaki", "peachpuff"]
    const nums = [0, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048];
    const n = nums.length;
    for (let i = 0; i < n; i++) {
        if (cellNum == nums[i]) {
            cellX.style.background = colors[i];
            break;
        }
    }
    if (cellNum <= 4 || cellNum >512) {
        cellX.style.color = colors[0];
    }
    else{
        cellX.style.color = colors[1];
    }
}

function setAllColors() {
    for (let i = 0; i < width; i++) {
        for (let j = 0; j < width; j++) {
            setCellColor(cells[i][j]);
        }
    }
}

function startGame()
{
    createBoard();
    setAllColors();
}