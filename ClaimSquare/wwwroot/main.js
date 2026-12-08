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

function activateSquare(index) {
    const pixel = document.getElementById(`pixel-${index}`);
    if (squares[index].active) {
        squares[index].active = false
        pixel.classList.remove("pixel--active");
    }
    else {
        squares[index].active = true;
        pixel.classList.add("pixel--active");
    }
    getActive()
}


function getActive() {
    activeSquares = []
    for (let square of squares) {
        if (square.active) {
            activeSquares.push(square)
        }
    }
    console.log(activeSquares);
}

async function fetchData() {
    let allSquares = await getSquares()
    console.log("All from server:", allSquares)
    for (let square of allSquares) {
        console.log(square.index)
        activateSquare(square.index)
    }
}
fetchData()
