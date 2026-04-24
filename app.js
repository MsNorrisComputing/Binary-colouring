const puzzles = [
  {
    id: "rocket",
    name: "Rocket Launch",
    bits: 2,
    description: "A simple starter puzzle with four colours and a clear shape.",
    palette: [
      { value: 0, name: "Sky", color: "#dcefff" },
      { value: 1, name: "Rocket Body", color: "#f6f1e8" },
      { value: 2, name: "Flame", color: "#ff9b54" },
      { value: 3, name: "Window", color: "#245f73" },
    ],
    grid: [
      [0,0,0,0,0,1,1,0,0,0,0,0],
      [0,0,0,0,1,1,1,1,0,0,0,0],
      [0,0,0,0,1,3,3,1,0,0,0,0],
      [0,0,0,0,1,1,1,1,0,0,0,0],
      [0,0,0,1,1,1,1,1,1,0,0,0],
      [0,0,0,1,1,1,1,1,1,0,0,0],
      [0,0,1,1,1,1,1,1,1,1,0,0],
      [0,0,1,1,1,1,1,1,1,1,0,0],
      [0,0,0,1,1,1,1,1,1,0,0,0],
      [0,0,0,0,2,1,1,2,0,0,0,0],
      [0,0,0,2,2,2,2,2,2,0,0,0],
      [0,0,0,0,2,0,0,2,0,0,0,0],
    ],
  },
  {
    id: "bee",
    name: "Binary Bee",
    bits: 3,
    description: "A slightly richer puzzle with six colours and more binary decoding practice.",
    palette: [
      { value: 0, name: "Background", color: "#fff8dc" },
      { value: 1, name: "Wing", color: "#d9eef7" },
      { value: 2, name: "Yellow Stripe", color: "#f3c64d" },
      { value: 3, name: "Black Stripe", color: "#2f2a2a" },
      { value: 4, name: "Cheek", color: "#f08c82" },
      { value: 5, name: "Eye", color: "#5f3dc4" },
    ],
    grid: [
      [0,0,0,0,0,0,0,0,0,0,0,0],
      [0,0,0,1,1,0,0,1,1,0,0,0],
      [0,0,1,1,1,1,1,1,1,1,0,0],
      [0,1,1,2,2,2,2,2,2,1,1,0],
      [0,1,2,2,3,3,3,3,2,2,1,0],
      [1,1,2,3,2,2,2,2,3,2,1,1],
      [1,1,2,3,2,4,4,2,3,2,1,1],
      [0,1,2,3,2,5,5,2,3,2,1,0],
      [0,1,1,2,3,2,2,3,2,1,1,0],
      [0,0,1,1,2,2,2,2,1,1,0,0],
      [0,0,0,1,1,0,0,1,1,0,0,0],
      [0,0,0,0,0,0,0,0,0,0,0,0],
    ],
  },
  {
    id: "flower",
    name: "Spring Flower",
    bits: 3,
    description: "A calm finish task with a larger spread of colours and repeated code patterns.",
    palette: [
      { value: 0, name: "Background", color: "#f7f4ea" },
      { value: 1, name: "Petal", color: "#ef7d97" },
      { value: 2, name: "Centre", color: "#f6bd60" },
      { value: 3, name: "Leaf", color: "#5b8c5a" },
      { value: 4, name: "Stem", color: "#3f6f4a" },
      { value: 5, name: "Sky Accent", color: "#b8e1ef" },
    ],
    grid: [
      [0,0,0,0,0,5,5,0,0,0,0,0],
      [0,0,0,1,1,5,5,1,1,0,0,0],
      [0,0,1,1,1,1,1,1,1,1,0,0],
      [0,1,1,1,2,2,2,2,1,1,1,0],
      [0,1,1,2,2,2,2,2,2,1,1,0],
      [0,0,1,1,2,2,2,2,1,1,0,0],
      [0,0,0,1,1,2,2,1,1,0,0,0],
      [0,0,0,0,0,4,4,0,0,0,0,0],
      [0,0,0,0,0,4,4,0,0,0,0,0],
      [0,0,0,0,3,3,3,3,0,0,0,0],
      [0,0,0,3,3,0,0,3,3,0,0,0],
      [0,0,3,3,0,0,0,0,3,3,0,0],
    ],
  },
];

const state = {
  selectedPuzzleId: puzzles[0].id,
  selectedValue: null,
  revealed: new Set(),
};

const elements = {
  puzzleSelect: document.querySelector("#puzzle-select"),
  puzzleTitle: document.querySelector("#puzzle-title"),
  puzzleDescription: document.querySelector("#puzzle-description"),
  selectedColourName: document.querySelector("#selected-colour-name"),
  progressText: document.querySelector("#progress-text"),
  scoreText: document.querySelector("#score-text"),
  board: document.querySelector("#board"),
  palette: document.querySelector("#palette"),
  resetButton: document.querySelector("#reset-button"),
};

function getPuzzle() {
  return puzzles.find((puzzle) => puzzle.id === state.selectedPuzzleId) ?? puzzles[0];
}

function toBinary(value, bits) {
  return value.toString(2).padStart(bits, "0");
}

function getPaletteEntry(puzzle, value) {
  return puzzle.palette.find((entry) => entry.value === value);
}

function getTotalTileCount(puzzle) {
  return puzzle.grid.flat().length;
}

function renderPuzzleOptions() {
  elements.puzzleSelect.innerHTML = "";

  puzzles.forEach((puzzle) => {
    const option = document.createElement("option");
    option.value = puzzle.id;
    option.textContent = `${puzzle.name} (${puzzle.bits}-bit)`;
    elements.puzzleSelect.appendChild(option);
  });

  elements.puzzleSelect.value = state.selectedPuzzleId;
}

function updateProgress() {
  const puzzle = getPuzzle();
  const total = getTotalTileCount(puzzle);
  const solved = state.revealed.size;
  const percent = Math.round((solved / total) * 100);

  elements.progressText.textContent = `${percent}%`;
  elements.scoreText.textContent = `${solved} / ${total}`;

  if (solved === total) {
    elements.selectedColourName.textContent = "Puzzle complete";
  }
}

function renderPalette() {
  const puzzle = getPuzzle();
  elements.palette.innerHTML = "";

  puzzle.palette.forEach((entry) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "palette-swatch";
    button.dataset.value = String(entry.value);
    button.setAttribute("aria-pressed", String(state.selectedValue === entry.value));

    button.innerHTML = `
      <span class="swatch-chip" style="--swatch:${entry.color}"></span>
      <span class="swatch-text">
        <strong>${toBinary(entry.value, puzzle.bits)}</strong>
        <span>${entry.name}</span>
      </span>
    `;

    button.addEventListener("click", () => {
      state.selectedValue = entry.value;
      elements.selectedColourName.textContent = `${entry.name} (${toBinary(entry.value, puzzle.bits)})`;
      renderPalette();
    });

    elements.palette.appendChild(button);
  });
}

function markTileAttempt(tile, isCorrect) {
  tile.classList.remove("incorrect", "correct-flash");
  void tile.offsetWidth;
  tile.classList.add(isCorrect ? "correct-flash" : "incorrect");
}

function handleTileClick(event) {
  const tile = event.currentTarget;
  const puzzle = getPuzzle();
  const row = Number(tile.dataset.row);
  const column = Number(tile.dataset.column);
  const key = `${row}-${column}`;
  const value = puzzle.grid[row][column];

  if (state.revealed.has(key) || state.selectedValue === null) {
    return;
  }

  if (state.selectedValue === value) {
    const entry = getPaletteEntry(puzzle, value);
    state.revealed.add(key);
    tile.style.setProperty("--tile-fill", entry?.color ?? "#ffffff");
    tile.classList.add("is-revealed");
    tile.setAttribute("aria-label", `${entry?.name ?? "Tile"} revealed`);
    markTileAttempt(tile, true);
    updateProgress();
    return;
  }

  markTileAttempt(tile, false);
}

function renderBoard() {
  const puzzle = getPuzzle();
  const rows = puzzle.grid.length;
  const columns = puzzle.grid[0].length;

  elements.board.innerHTML = "";
  elements.board.style.setProperty("--columns", String(columns));

  puzzle.grid.forEach((rowValues, rowIndex) => {
    rowValues.forEach((value, columnIndex) => {
      const tile = document.createElement("button");
      const key = `${rowIndex}-${columnIndex}`;
      const entry = getPaletteEntry(puzzle, value);
      const revealed = state.revealed.has(key);

      tile.type = "button";
      tile.className = "tile";
      tile.dataset.row = String(rowIndex);
      tile.dataset.column = String(columnIndex);
      tile.textContent = toBinary(value, puzzle.bits);
      tile.setAttribute("aria-label", `Binary tile ${toBinary(value, puzzle.bits)}`);

      if (revealed) {
        tile.classList.add("is-revealed");
        tile.style.setProperty("--tile-fill", entry?.color ?? "#ffffff");
      }

      tile.addEventListener("click", handleTileClick);
      elements.board.appendChild(tile);
    });
  });

  elements.board.style.setProperty("--rows", String(rows));
}

function renderPuzzle() {
  const puzzle = getPuzzle();
  elements.puzzleTitle.textContent = puzzle.name;
  elements.puzzleDescription.textContent = `${puzzle.description} This puzzle uses ${puzzle.bits}-bit binary numbers.`;

  if (state.selectedValue === null || !getPaletteEntry(puzzle, state.selectedValue)) {
    state.selectedValue = puzzle.palette[0]?.value ?? null;
  }

  const selectedEntry = getPaletteEntry(puzzle, state.selectedValue);
  elements.selectedColourName.textContent = selectedEntry
    ? `${selectedEntry.name} (${toBinary(selectedEntry.value, puzzle.bits)})`
    : "Choose a colour";

  renderPalette();
  renderBoard();
  updateProgress();
}

function resetBoard() {
  state.revealed = new Set();
  renderBoard();
  updateProgress();
}

function initialise() {
  renderPuzzleOptions();
  renderPuzzle();

  elements.puzzleSelect.addEventListener("change", (event) => {
    state.selectedPuzzleId = event.target.value;
    state.revealed = new Set();
    renderPuzzle();
  });

  elements.resetButton.addEventListener("click", resetBoard);
}

initialise();