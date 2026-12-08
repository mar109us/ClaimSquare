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
    squares[index].active = true;
    console.log(squares[index]);
    updateSquareView(index);
}

function updateSquareView(index) {
    const pixel =
        document.getElementById(`pixel-${index}`);
    pixel.classList.add("pixel--active");
} 


