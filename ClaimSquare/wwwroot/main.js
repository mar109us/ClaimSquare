const canvas = document.getElementById("board");
const context = canvas.getContext("2d");

const board = {
    row: 500,
    column: 500,
    squareSize: 15,
}

let selectedColor = PALETTE[0].dark

class SQUARE {
    constructor(row, column) {
        this.row = row;
        this.column = column;
        this.active = false;
        this.color = null;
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
}
setupCanvas()

function updatePaletteView() {
    document.getElementById("palette").innerHTML = paletteView();
}
updatePaletteView()

function paletteView() {
    let html = "";
    for (let hue of PALETTE) {
        html += `<div class="palette__hue">`;
        html += colorButtonView(hue.light, `Light ${hue.name}`);
        html += colorButtonView(hue.medium, `Medium ${hue.name}`);
        html += colorButtonView(hue.dark, `Dark ${hue.name}`);
        html += `</div>`;
    }
    return html;
}

function colorButtonView(color, label) {
    let colorClass = "palette__color";
    if (color === selectedColor) colorClass = "palette__color palette__color--selected";
    return `
        <button type="button"
        class="${colorClass}"
        style="background-color: ${color}"
        title="${label}"
        aria-label="${label}"
        onclick="selectColor('${color}')"></button>`;
}

function selectColor(color) {
    selectedColor = color;
    console.log(`Selected color ${selectedColor}`);
    updatePaletteView();
}

function drawSquare(index) {
    const square = squares[index];
    if (square.active) {
        context.fillStyle = square.color;
        context.fillRect(square.column, square.row, 1, 1);
    } else {
        context.clearRect(square.column, square.row, 1, 1);
    }
}

const drawing = {
    isActive: false,
    isErasing: false,
    color: null,
    lastRow: 0,
    lastColumn: 0,
    changedCount: 0,
}

function squarePositionFromMouse(event) {
    const position = {
        row: Math.floor(event.offsetY / board.squareSize),
        column: Math.floor(event.offsetX / board.squareSize),
    };
    return position;
}

function isOnBoard(row, column) {
    if (row < 0 || row >= board.row) return false;
    if (column < 0 || column >= board.column) return false;
    return true;
}

function startDrawing(event) {
    if (event.button !== 0) return;
    const position = squarePositionFromMouse(event);
    if (!isOnBoard(position.row, position.column)) return;
    event.preventDefault();
    const index = position.row * board.column + position.column;
    const square = squares[index];

    drawing.isActive = true;
    drawing.isErasing = false;
    if (square.active && square.color === selectedColor) drawing.isErasing = true;
    drawing.color = selectedColor;
    drawing.lastRow = position.row;
    drawing.lastColumn = position.column;
    drawing.changedCount = 0;
    console.log(`Started drawing at square ${index} (row ${position.row}, column ${position.column}), erasing: ${drawing.isErasing}`);
    drawOnSquare(index);
}

function continueDrawing(event) {
    if (!drawing.isActive) return;
    if (event.buttons !== 1) {
        stopDrawing();
        return;
    }
    const position = squarePositionFromMouse(event);
    if (position.row === drawing.lastRow && position.column === drawing.lastColumn) return;
    drawLine(drawing.lastRow, drawing.lastColumn, position.row, position.column);
    drawing.lastRow = position.row;
    drawing.lastColumn = position.column;
}

function stopDrawing() {
    if (!drawing.isActive) return;
    drawing.isActive = false;
    console.log(`Stopped drawing, ${drawing.changedCount} squares changed`);
}

function drawLine(fromRow, fromColumn, toRow, toColumn) {
    const rowDistance = toRow - fromRow;
    const columnDistance = toColumn - fromColumn;
    const steps = Math.max(Math.abs(rowDistance), Math.abs(columnDistance));
    for (let step = 1; step <= steps; step++) {
        const row = Math.round(fromRow + (rowDistance * step) / steps);
        const column = Math.round(fromColumn + (columnDistance * step) / steps);
        if (isOnBoard(row, column)) drawOnSquare(row * board.column + column);
    }
}

function drawOnSquare(index) {
    const square = squares[index];
    if (drawing.isErasing) {
        if (square.active && square.color === drawing.color) eraseSquare(index);
        return;
    }
    if (square.active && square.color === drawing.color) return;
    paintSquare(index, drawing.color);
}

let savingCount = 0
let changeNumber = 0
async function paintSquare(index, color) {
    const wasActive = squares[index].active;
    markSquareActive(index, color);
    drawing.changedCount++;
    savingCount++
    changeNumber++
    try {
        if (wasActive) {
            await changeSquareColor(index, color);
        } else {
            await addSquare(index, color);
        }
    } catch (error) {
        console.error(`Could not save square ${index}:`, error.message);
    }
    savingCount--
}

async function eraseSquare(index) {
    markSquareInactive(index);
    drawing.changedCount++;
    savingCount++
    changeNumber++
    try {
        await removeSquare(index);
    } catch (error) {
        console.error(`Could not remove square ${index}:`, error.message);
    }
    savingCount--
}

function markSquareActive(index, color) {
    squares[index].active = true;
    squares[index].color = color;
    drawSquare(index);
}
function markSquareInactive(index) {
    squares[index].active = false;
    squares[index].color = null;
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
        markSquareActive(square.index, square.color)
    }
}
setInterval(fetchData, 1000)
