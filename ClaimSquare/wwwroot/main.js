const canvas = document.getElementById("board");
const context = canvas.getContext("2d");

const board = {
    row: 500,
    column: 500,
    squareSize: 15,
    activeColor: "black",
}

class SQUARE {
    constructor(row, column) {
        this.row = row;
        this.column = column;
        this.active = false;
    }
}

let squares = []
let activeSquares = []

function createBoard() {
    for (let rowIndex = 0; rowIndex < board.row; rowIndex++) {
        for (let columnIndex = 0; columnIndex < board.column; columnIndex++) {
           squares.push(new SQUARE(rowIndex, columnIndex));
        }
    }
}
createBoard()

function setupCanvas() {
    canvas.width = board.column;
    canvas.height = board.row;
    canvas.style.width = `${board.column * board.squareSize}px`;
    canvas.style.height = `${board.row * board.squareSize}px`;
    canvas.style.backgroundSize = `${board.squareSize}px ${board.squareSize}px`;
    context.fillStyle = board.activeColor;
}
setupCanvas()

function drawSquare(index) {
    const square = squares[index];
    if (square.active) {
        context.fillRect(square.column, square.row, 1, 1);
    } else {
        context.clearRect(square.column, square.row, 1, 1);
    }
}

function handleBoardClick(event) {
    const column = Math.floor(event.offsetX / board.squareSize);
    const row = Math.floor(event.offsetY / board.squareSize);
    if (column < 0 || column >= board.column) return;
    if (row < 0 || row >= board.row) return;
    const index = row * board.column + column;
    console.log(`Clicked square ${index} (row ${row}, column ${column})`);
    activateSquare(index);
}

let savingCount = 0
let changeNumber = 0
async function activateSquare(index) {
    savingCount++
    changeNumber++
    try {
        if (squares[index].active) {
            markSquareInactive(index);
            await removeSquare(index);
        } else {
            markSquareActive(index);
            await addSquare(index);
        }
    } catch (error) {
        console.error(`Could not save square ${index}:`, error.message);
    }
    savingCount--
    getActive()
}

function markSquareActive(index) {
    squares[index].active = true;
    drawSquare(index);
}
function markSquareInactive(index) {
    squares[index].active = false;
    drawSquare(index);
}
function clearActiveSquares() {
    for (let index = 0; index < squares.length;
         index++) {
        if (squares[index].active)
            markSquareInactive(index);
    }
}

function getActive() {
    activeSquares = []
    for (let square of squares) {
        if (square.active) {
            activeSquares.push(square.index)
        }
    }
}

async function fetchData() {
    if (savingCount > 0) return
    const changeNumberAtStart = changeNumber
    const allSquares = await getSquares()
    if (changeNumber !== changeNumberAtStart) return
    clearActiveSquares()
    for (let square of allSquares) {
        markSquareActive(square.index)
    }
}
setInterval(fetchData, 1000)
