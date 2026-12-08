const app = document.getElementById("app");

const board = {
    row: 500,
    column: 500,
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

function updateView() {
    app.innerHTML = view()
}
updateView()

function view() {
    let board = ""
    for (let index = 0; index < squares.length;
         index++) {
        let pixelClass = "pixel";
        if (squares[index].active) pixelClass = "pixel pixel--active";
        board += `
            <div id="pixel-${index}"                 
            class="${pixelClass}"                              
            onclick="activateSquare(${index})"></div>`
    }
    return board;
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
    const pixel = document.getElementById(`pixel-${index}`);
    pixel.classList.add("pixel--active");
}
function markSquareInactive(index) {
    squares[index].active = false;
    const pixel = document.getElementById(`pixel-${index}`);
    pixel.classList.remove("pixel--active");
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
