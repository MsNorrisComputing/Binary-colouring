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
    description: "A richer puzzle with six colours and more binary decoding practice.",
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
    description: "A calm finish task with repeated code patterns and a wider colour spread.",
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
  {
    id: "robot",
    name: "Robot Face",
    bits: 4,
    description: "An expert puzzle with more values, more colours, and tighter visual detail.",
    palette: [
      { value: 0, name: "Background", color: "#f1efe8" },
      { value: 1, name: "Metal", color: "#bfc8d6" },
      { value: 2, name: "Shadow", color: "#7f8aa1" },
      { value: 3, name: "Screen", color: "#8de1d1" },
      { value: 4, name: "Eye Glow", color: "#ffde59" },
      { value: 5, name: "Cheek", color: "#f39292" },
      { value: 6, name: "Mouth", color: "#384255" },
      { value: 7, name: "Antenna", color: "#d96c3d" },
    ],
    grid: [
      [0,0,0,0,0,0,7,7,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,7,0,0,0,0,0,0],
      [0,0,0,1,1,1,1,1,1,1,1,0,0,0],
      [0,0,1,1,2,2,2,2,2,2,1,1,0,0],
      [0,0,1,2,3,3,3,3,3,3,2,1,0,0],
      [0,1,1,2,3,4,3,3,4,3,2,1,1,0],
      [0,1,1,2,3,3,3,3,3,3,2,1,1,0],
      [0,1,1,2,3,5,3,3,5,3,2,1,1,0],
      [0,1,1,2,2,2,6,6,2,2,2,1,1,0],
      [0,0,1,1,2,6,6,6,6,2,1,1,0,0],
      [0,0,1,1,2,2,2,2,2,2,1,1,0,0],
      [0,0,0,1,1,1,1,1,1,1,1,0,0,0],
      [0,0,0,0,1,1,0,0,1,1,0,0,0,0],
      [0,0,0,0,1,1,0,0,1,1,0,0,0,0],
    ],
  },
];

const difficulties = [
  {
    id: "practice",
    name: "Practice",
    hideNames: false,
    timerSeconds: null,
    maxMistakes: null,
    scramblePalette: false,
  },
  {
    id: "challenge",
    name: "Challenge",
    hideNames: false,
    timerSeconds: 180,
    maxMistakes: 10,
    scramblePalette: true,
  },
  {
    id: "expert",
    name: "Expert",
    hideNames: true,
    timerSeconds: 150,
    maxMistakes: 6,
    scramblePalette: true,
  },
];

const state = {
  selectedPuzzleId: puzzles[0].id,
  selectedDifficultyId: difficulties[0].id,
  selectedValue: null,
  paletteOrder: [],
  revealed: new Set(),
  mistakes: 0,
  gameOver: false,
  timerRemaining: null,
  timerHandle: null,
};

const elements = {
  puzzleSelect: document.querySelector("#puzzle-select"),
  difficultySelect: document.querySelector("#difficulty-select"),
  puzzleTitle: document.querySelector("#puzzle-title"),
  puzzleDescription: document.querySelector("#puzzle-description"),
  selectedColourName: document.querySelector("#selected-colour-name"),
  progressText: document.querySelector("#progress-text"),
  scoreText: document.querySelector("#score-text"),
  mistakesText: document.querySelector("#mistakes-text"),
  timerText: document.querySelector("#timer-text"),
  statusText: document.querySelector("#status-text"),
  board: document.querySelector("#board"),
  palette: document.querySelector("#palette"),
  resetButton: document.querySelector("#reset-button"),
};

function getPuzzle() {
  return puzzles.find((puzzle) => puzzle.id === state.selectedPuzzleId) ?? puzzles[0];
}

function getDifficulty() {
  return difficulties.find((difficulty) => difficulty.id === state.selectedDifficultyId) ?? difficulties[0];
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

function formatTime(seconds) {
  if (seconds === null) {
    return "Off";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

function shuffle(array) {
  const copy = [...array];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }

  return copy;
}

function clearTimer() {
  if (state.timerHandle) {
    window.clearInterval(state.timerHandle);
    state.timerHandle = null;
  }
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

function renderDifficultyOptions() {
  elements.difficultySelect.innerHTML = "";

  difficulties.forEach((difficulty) => {
    const option = document.createElement("option");
    option.value = difficulty.id;
    option.textContent = difficulty.name;
    elements.difficultySelect.appendChild(option);
  });

  elements.difficultySelect.value = state.selectedDifficultyId;
}

function updateStatus(message) {
  elements.statusText.textContent = message;
}

function updateProgress() {
  const puzzle = getPuzzle();
  const difficulty = getDifficulty();
  const total = getTotalTileCount(puzzle);
  const solved = state.revealed.size;
  const percent = Math.round((solved / total) * 100);
  const mistakesLeft = difficulty.maxMistakes === null ? "Unlimited" : String(Math.max(difficulty.maxMistakes - state.mistakes, 0));

  elements.progressText.textContent = `${percent}%`;
  elements.scoreText.textContent = `${solved} / ${total}`;
  elements.mistakesText.textContent = mistakesLeft;
  elements.timerText.textContent = formatTime(state.timerRemaining);

  if (solved === total) {
    state.gameOver = true;
    clearTimer();
    elements.selectedColourName.textContent = "Puzzle complete";
    updateStatus("Solved. Nice binary work.");
  }
}

function renderPalette() {
  const puzzle = getPuzzle();
  const difficulty = getDifficulty();
  const paletteEntries = state.paletteOrder.length > 0
    ? state.paletteOrder
    : (difficulty.scramblePalette ? shuffle(puzzle.palette) : puzzle.palette);
  elements.palette.innerHTML = "";

  paletteEntries.forEach((entry) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "palette-swatch";
    button.dataset.value = String(entry.value);
    button.setAttribute("aria-pressed", String(state.selectedValue === entry.value));

    const label = difficulty.hideNames ? `Colour ${toBinary(entry.value, puzzle.bits)}` : entry.name;

    button.innerHTML = `
      <span class="swatch-chip" style="--swatch:${entry.color}"></span>
      <span class="swatch-text">
        <strong>${toBinary(entry.value, puzzle.bits)}</strong>
        <span>${label}</span>
      </span>
    `;

    button.addEventListener("click", () => {
      if (state.gameOver) {
        return;
      }

      state.selectedValue = entry.value;
      elements.selectedColourName.textContent = difficulty.hideNames
        ? `Binary ${toBinary(entry.value, puzzle.bits)} selected`
        : `${entry.name} (${toBinary(entry.value, puzzle.bits)})`;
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

function finishGame(message) {
  state.gameOver = true;
  clearTimer();
  updateStatus(message);
  renderBoard();
}

function handleWrongAttempt(tile) {
  const difficulty = getDifficulty();
  state.mistakes += 1;
  markTileAttempt(tile, false);
  updateProgress();

  if (difficulty.maxMistakes !== null && state.mistakes >= difficulty.maxMistakes) {
    finishGame("No mistakes left. Restart to try again.");
  } else {
    updateStatus("Not quite. Recheck the binary value and try again.");
  }
}

function handleTileClick(event) {
  const tile = event.currentTarget;
  const puzzle = getPuzzle();
  const row = Number(tile.dataset.row);
  const column = Number(tile.dataset.column);
  const key = `${row}-${column}`;
  const value = puzzle.grid[row][column];

  if (state.gameOver || state.revealed.has(key) || state.selectedValue === null) {
    return;
  }

  if (state.selectedValue === value) {
    const entry = getPaletteEntry(puzzle, value);
    state.revealed.add(key);
    tile.style.setProperty("--tile-fill", entry?.color ?? "#ffffff");
    tile.classList.add("is-revealed");
    tile.setAttribute("aria-label", `${entry?.name ?? "Tile"} revealed`);
    markTileAttempt(tile, true);
    updateStatus("Correct match.");
    updateProgress();
    return;
  }

  handleWrongAttempt(tile);
}

function renderBoard() {
  const puzzle = getPuzzle();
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
      tile.disabled = state.gameOver && !revealed;
      tile.setAttribute("aria-label", `Binary tile ${toBinary(value, puzzle.bits)}`);

      if (revealed) {
        tile.classList.add("is-revealed");
        tile.style.setProperty("--tile-fill", entry?.color ?? "#ffffff");
      }

      tile.addEventListener("click", handleTileClick);
      elements.board.appendChild(tile);
    });
  });
}

function startTimer() {
  const difficulty = getDifficulty();
  clearTimer();

  if (difficulty.timerSeconds === null) {
    state.timerRemaining = null;
    elements.timerText.textContent = "Off";
    return;
  }

  state.timerRemaining = difficulty.timerSeconds;
  elements.timerText.textContent = formatTime(state.timerRemaining);
  state.timerHandle = window.setInterval(() => {
    if (state.gameOver) {
      clearTimer();
      return;
    }

    state.timerRemaining -= 1;
    elements.timerText.textContent = formatTime(state.timerRemaining);

    if (state.timerRemaining <= 0) {
      finishGame("Time is up. Restart to play again.");
    }
  }, 1000);
}

function resetBoard() {
  const puzzle = getPuzzle();
  const difficulty = getDifficulty();

  state.revealed = new Set();
  state.paletteOrder = difficulty.scramblePalette ? shuffle(puzzle.palette) : [...puzzle.palette];
  state.mistakes = 0;
  state.gameOver = false;

  if (state.selectedValue === null || !getPaletteEntry(puzzle, state.selectedValue)) {
    state.selectedValue = puzzle.palette[0]?.value ?? null;
  }

  elements.selectedColourName.textContent = difficulty.hideNames
    ? `Binary ${toBinary(state.selectedValue, puzzle.bits)} selected`
    : `${getPaletteEntry(puzzle, state.selectedValue)?.name ?? "Choose a colour"} (${toBinary(state.selectedValue, puzzle.bits)})`;

  startTimer();
  renderPalette();
  renderBoard();
  updateProgress();
  updateStatus("Ready to play");
}

function renderPuzzle() {
  const puzzle = getPuzzle();
  const difficulty = getDifficulty();

  elements.puzzleTitle.textContent = puzzle.name;
  elements.puzzleDescription.textContent = `${puzzle.description} This puzzle uses ${puzzle.bits}-bit binary numbers in ${difficulty.name.toLowerCase()} mode.`;

  if (state.selectedValue === null || !getPaletteEntry(puzzle, state.selectedValue)) {
    state.selectedValue = puzzle.palette[0]?.value ?? null;
  }

  resetBoard();
}

function initialise() {
  renderPuzzleOptions();
  renderDifficultyOptions();
  renderPuzzle();

  elements.puzzleSelect.addEventListener("change", (event) => {
    state.selectedPuzzleId = event.target.value;
    state.selectedValue = null;
    renderPuzzle();
  });

  elements.difficultySelect.addEventListener("change", (event) => {
    state.selectedDifficultyId = event.target.value;
    renderPuzzle();
  });

  elements.resetButton.addEventListener("click", resetBoard);
}

initialise();
