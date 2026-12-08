const app = document.getElementById("app");

const board = {
    row: 100,
    column: 100,
}

class SQUARE {
    constructor(row, column) {
        this.row = row;
        this.column = column;
    }
}

let squares = []

function createBoard() {
    for (let rowIndex = 1; rowIndex < board.row; rowIndex++) {
        for (let columnIndex = 1; columnIndex < board.column; columnIndex++) {
           squares.push(new SQUARE(rowIndex, columnIndex));
        }
    }
}

function updateView() {
    app.innerHTML = "asdfdf"
}

function view() {
    
}

updateView()