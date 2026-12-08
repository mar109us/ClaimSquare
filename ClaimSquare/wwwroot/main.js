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

async function activateSquare(index) {
    await fetchData()
    await addSquare(index)
    markSquareActive(index)
    getActive()
}

function markSquareActive(index) {
    squares[index].active = true;
    const pixel =
        document.getElementById(`pixel-${index}`);
    pixel.classList.add("pixel--active");
}


function getActive() {
    activeSquares = []
    for (let square of squares) {
        if (square.active) {
            activeSquares.push(square.index)
        }
    }
    console.log(activeSquares);
}

async function fetchData() {
    const allSquares = await getSquares()
    console.log("All from server:", allSquares)
    for (let square of allSquares) {
        markSquareActive(square.index)
    }
}
setInterval(fetchData, 250)
