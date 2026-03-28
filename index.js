const dropdown = document.getElementById('dropdown');
const row = document.getElementById('row');
const col = document.getElementById('column');
const replace = document.getElementById('replace');
const resetBtn = document.getElementById('reset');
const grid = document.querySelector('.grid');

let gridSize = 3;
let cursorRow = 0;
let cursorCol = 0;
let matrix = [];

function createMatrix(size) {
    gridSize = size;
    grid.innerHTML = '';
    grid.style.setProperty('--cols', size);

    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            const newGrid = document.createElement('div');
            newGrid.classList.add('cell');
            newGrid.dataset.row = r;
            newGrid.dataset.col = c;
            newGrid.addEventListener('click', handleCellClick);
            grid.appendChild(newGrid);
        }
    }

    resetMatrix();
}

// Restores matrix to the preset for the current size and re-renders.
// We deep copy the preset so floodFill() can't mutate the original —
// that way reset always brings back the exact same starting state.
function resetMatrix() {
    matrix = PRESETS[gridSize].map(r => [...r]);
    renderGrid();
    moveCursor(0, 0);
}

// Reads from matrix and syncs every cell's text and color to match.
function renderGrid() {
    grid.querySelectorAll('.cell').forEach(cell => {
        const r = parseInt(cell.dataset.row);
        const c = parseInt(cell.dataset.col);
        cell.textContent = matrix[r][c];
        // data-value drives the background color via CSS attribute selectors —
        // no need to manually add/remove color classes for each value
        cell.dataset.value = matrix[r][c];
        cell.classList.remove('cursor');
    });
    const cursorCell = getCell(cursorRow, cursorCol);
    if (cursorCell) cursorCell.classList.add('cursor');
}

function getCell(r, c) {
    return grid.querySelector(`[data-row="${r}"][data-col="${c}"]`);
}

function moveCursor(r, c) {
    const prevCell = getCell(cursorRow, cursorCol);
    if (prevCell) prevCell.classList.remove('cursor');

    cursorRow = r;
    cursorCol = c;

    const nextCell = getCell(cursorRow, cursorCol);
    if (nextCell) nextCell.classList.add('cursor');

    row.value = r;
    col.value = c;
}

function handleCellClick(event) {
    const r = parseInt(event.target.dataset.row);
    const c = parseInt(event.target.dataset.col);
    moveCursor(r, c);
}

function handleCoordinateChange() {
    const r = parseInt(row.value);
    const c = parseInt(col.value);
    if (isNaN(r) || isNaN(c)) return;
    if (r < 0 || r >= gridSize || c < 0 || c >= gridSize) return;
    moveCursor(r, c);
}

dropdown.addEventListener('change', (event) => {
    createMatrix(parseInt(event.target.value));
});

resetBtn.addEventListener('click', resetMatrix);

const coords = [row, col];
for (let coord of coords) {
    coord.addEventListener('input', handleCoordinateChange);
}

document.addEventListener('keydown', (event) => {
    const directions = {
        ArrowUp:    [-1,  0],
        ArrowDown:  [ 1,  0],
        ArrowLeft:  [ 0, -1],
        ArrowRight: [ 0,  1],
    };

    if (event.key === 'r') {
        resetMatrix();
        return;
    }

    if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        const toReplace = parseInt(replace.value);
        if (isNaN(toReplace)) return;
        floodFill(matrix, cursorRow, cursorCol, toReplace);
        renderGrid();
        return;
    }

    const delta = directions[event.key];
    if (!delta) return;
    event.preventDefault();

    const newRow = cursorRow + delta[0];
    const newCol = cursorCol + delta[1];
    if (newRow < 0 || newRow >= gridSize || newCol < 0 || newCol >= gridSize) return;
    moveCursor(newRow, newCol);
});

createMatrix(parseInt(dropdown.value));
