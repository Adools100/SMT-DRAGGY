let currentLevel = 1;
let score = 0;
let correctMatches = 0;
let totalMatches = 0;
let draggedItems = new Set();

const levels = [
  // Levels 1-5: Basic Introduction
  {
    title: "Farm Animals",
    instruction: "Match the animals to their sounds!",
    dropInstruction: "Animal Sounds",
    items: [
      { content: "🐄", type: "animal", target: "Moo" },
      { content: "🐷", type: "animal", target: "Oink" },
      { content: "🐑", type: "animal", target: "Baa" },
    ],
  },
  {
    title: "Count to 5",
    instruction: "Match numbers to their word forms!",
    dropInstruction: "Number Words",
    items: [
      { content: "1", type: "number", target: "One" },
      { content: "2", type: "number", target: "Two" },
      { content: "3", type: "number", target: "Three" },
      { content: "4", type: "number", target: "Four" },
      { content: "5", type: "number", target: "Five" },
    ],
  },
  {
    title: "Basic Shapes",
    instruction: "Match shapes to their names!",
    dropInstruction: "Shape Names",
    items: [
      { content: "⭐", type: "shape", target: "Star" },
      { content: "🟠", type: "shape", target: "Circle" },
      { content: "🔺", type: "shape", target: "Triangle" },
      { content: "⬛", type: "shape", target: "Square" },
    ],
  },
  {
    title: "Primary Colors",
    instruction: "Match colored hearts to color names!",
    dropInstruction: "Color Names",
    items: [
      { content: "💚", type: "color", target: "Green" },
      { content: "💙", type: "color", target: "Blue" },
      { content: "🧡", type: "color", target: "Orange" },
    ],
  },
  {
    title: "First Letters A-D",
    instruction: "Match uppercase to lowercase letters!",
    dropInstruction: "Lowercase Letters",
    items: [
      { content: "A", type: "letter", target: "a" },
      { content: "B", type: "letter", target: "b" },
      { content: "C", type: "letter", target: "c" },
      { content: "D", type: "letter", target: "d" },
    ],
  },
  // Levels 6-10: Building Skills
  {
    title: "Count 6-10",
    instruction: "Match bigger numbers!",
    dropInstruction: "Number Words",
    items: [
      { content: "6", type: "number", target: "Six" },
      { content: "7", type: "number", target: "Seven" },
      { content: "8", type: "number", target: "Eight" },
      { content: "9", type: "number", target: "Nine" },
      { content: "10", type: "number", target: "Ten" },
    ],
  },
  {
    title: "More Colors",
    instruction: "Learn new colors!",
    dropInstruction: "Color Names",
    items: [
      { content: "💛", type: "color", target: "Yellow" },
      { content: "💜", type: "color", target: "Purple" },
      { content: "❤️", type: "color", target: "Red" },
      { content: "🤍", type: "color", target: "White" },
      { content: "🖤", type: "color", target: "Black" },
    ],
  },
  {
    title: "Letters E-H",
    instruction: "More letter matching!",
    dropInstruction: "Lowercase Letters",
    items: [
      { content: "E", type: "letter", target: "e" },
      { content: "F", type: "letter", target: "f" },
      { content: "G", type: "letter", target: "g" },
      { content: "H", type: "letter", target: "h" },
    ],
  },
  // Levels 11-15: Advanced Skills
  {
    title: "Letters I-L",
    instruction: "Keep learning letters!",
    dropInstruction: "Lowercase Letters",
    items: [
      { content: "I", type: "letter", target: "i" },
      { content: "J", type: "letter", target: "j" },
      { content: "K", type: "letter", target: "k" },
      { content: "L", type: "letter", target: "l" },
    ],
  },
  {
    title: "Teen Numbers",
    instruction: "Match teen numbers!",
    dropInstruction: "Number Words",
    items: [
      { content: "11", type: "number", target: "Eleven" },
      { content: "12", type: "number", target: "Twelve" },
      { content: "13", type: "number", target: "Thirteen" },
      { content: "14", type: "number", target: "Fourteen" },
      { content: "15", type: "number", target: "Fifteen" },
    ],
  },
  // Levels 16-20: Complex Skills
  {
    title: "Letters M-P",
    instruction: "More alphabet fun!",
    dropInstruction: "Lowercase Letters",
    items: [
      { content: "M", type: "letter", target: "m" },
      { content: "N", type: "letter", target: "n" },
      { content: "O", type: "letter", target: "o" },
      { content: "P", type: "letter", target: "p" },
    ],
  },
  {
    title: "Big Numbers",
    instruction: "Match bigger numbers!",
    dropInstruction: "Number Words",
    items: [
      { content: "20", type: "number", target: "Twenty" },
      { content: "30", type: "number", target: "Thirty" },
      { content: "60", type: "number", target: "Sixty" },
      { content: "70", type: "number", target: "Seventy" },
    ],
  },

  // Levels 21-25: Expert Level

  {
    title: "Body Parts",
    instruction: "Match body parts to actions!",
    dropInstruction: "Body Actions",
    items: [
      { content: "👁️", type: "body", target: "See" },
      { content: "👂", type: "body", target: "Hear" },
      { content: "👃", type: "body", target: "Smell" },
      { content: "👅", type: "body", target: "Taste" },
      { content: "✋", type: "body", target: "Touch" },
    ],
  },
  {
    title: "Letters U-X",
    instruction: "Almost done with alphabet!",
    dropInstruction: "Lowercase Letters",
    items: [
      { content: "U", type: "letter", target: "u" },
      { content: "V", type: "letter", target: "v" },
      { content: "W", type: "letter", target: "w" },
      { content: "X", type: "letter", target: "x" },
    ],
  },
];
function initializeLevel(level) {
  const levelData = levels[level - 1];
  const dragItemsContainer = document.getElementById("dragItems");
  const dropZonesContainer = document.getElementById("dropZones");
  const instructions = document.getElementById("instructions");
  const dropInstructions = document.getElementById("dropInstructions");

  // Clear containers
  dragItemsContainer.innerHTML = "";
  dropZonesContainer.innerHTML = "";

  // Update instructions
  instructions.textContent = levelData.instruction;
  dropInstructions.textContent = levelData.dropInstruction;

  // Shuffle items for variety
  const shuffledItems = [...levelData.items].sort(() => Math.random() - 0.5);
  const shuffledTargets = [
    ...new Set(levelData.items.map((item) => item.target)),
  ].sort(() => Math.random() - 0.5);

  totalMatches = levelData.items.length;
  correctMatches = 0;
  draggedItems.clear();

  // Create drag items
  shuffledItems.forEach((item, index) => {
    const dragItem = document.createElement("div");
    dragItem.className = `drag-item ${item.type}`;
    dragItem.draggable = true;
    dragItem.textContent = item.content;
    dragItem.dataset.target = item.target;
    dragItem.dataset.index = index;

    dragItem.addEventListener("dragstart", handleDragStart);
    dragItem.addEventListener("dragend", handleDragEnd);

    dragItemsContainer.appendChild(dragItem);
  });

  // Create drop zones
  shuffledTargets.forEach((target) => {
    const dropZone = document.createElement("div");
    dropZone.className = "drop-zone";
    dropZone.textContent = target;
    dropZone.dataset.target = target;

    dropZone.addEventListener("dragover", handleDragOver);
    dropZone.addEventListener("drop", handleDrop);
    dropZone.addEventListener("dragenter", handleDragEnter);
    dropZone.addEventListener("dragleave", handleDragLeave);

    dropZonesContainer.appendChild(dropZone);
  });

  updateProgress();
}

function handleDragStart(e) {
  if (draggedItems.has(e.target.dataset.index)) {
    e.preventDefault();
    return;
  }

  e.dataTransfer.setData("text/plain", e.target.dataset.index);
  e.dataTransfer.setData("target", e.target.dataset.target);
  e.dataTransfer.setData("content", e.target.textContent);
}

function handleDragEnd(e) {}

function handleDragOver(e) {
  e.preventDefault();
}

function handleDragEnter(e) {
  if (
    e.target.classList.contains("drop-zone") &&
    !e.target.classList.contains("filled")
  ) {
    e.target.classList.add("drag-over");
  }
}

function handleDragLeave(e) {
  if (e.target.classList.contains("drop-zone")) {
    e.target.classList.remove("drag-over");
  }
}

function handleDrop(e) {
  e.preventDefault();

  const dropZone = e.target;
  if (
    !dropZone.classList.contains("drop-zone") ||
    dropZone.classList.contains("filled")
  ) {
    return;
  }

  dropZone.classList.remove("drag-over");

  const draggedIndex = e.dataTransfer.getData("text/plain");
  const draggedTarget = e.dataTransfer.getData("target");
  const draggedContent = e.dataTransfer.getData("content");
  const dropTarget = dropZone.dataset.target;

  // Mark item as used
  const draggedElement = document.querySelector(
    `[data-index="${draggedIndex}"]`
  );
  draggedItems.add(draggedIndex);
  draggedElement.classList.add("used");

  // Fill the drop zone
  dropZone.classList.add("filled");
  dropZone.innerHTML = `<div class="dropped-item">${draggedContent}</div>`;

  // Check if correct match
  if (draggedTarget === dropTarget) {
    correctMatches++;
    score += 10;
    dropZone.style.animation = "celebrationPop 1s ease";

    // Success feedback
    setTimeout(() => {
      dropZone.style.animation = "";
    }, 500);
  } else {
    // Wrong match - still allow progression but different feedback
    dropZone.style.borderColor = "#f56565";
    setTimeout(() => {
      dropZone.style.borderColor = "#48bb78";
    }, 1000);
  }

  document.getElementById("score").textContent = score;
  updateProgress();

  // Check if level complete
  if (draggedItems.size === totalMatches) {
    setTimeout(() => {
      completeLevel();
    }, 500);
  }
}

function updateProgress() {
  const progress = (draggedItems.size / totalMatches) * 100;
  document.getElementById("progressFill").style.width = progress + "%";
}

function completeLevel() {
  const modal = document.getElementById("levelComplete");
  const title = document.getElementById("celebrationTitle");
  const text = document.getElementById("celebrationText");
  const button = document.getElementById("nextButton");

  if (currentLevel >= 10) {
    modal.classList.add("game-complete");
    if (score > 40) {
      title.textContent = "🏆 Congratulations! 🏆";
      text.textContent = `You completed all levels! Final Score: ${score}`;
    } else if (score <= 40) {
      title.textContent = "🍾 Congratulations! 🍾";
      text.textContent = `You completed all levels! Final Score: ${score}`;
    }
    title.style.color = 'white'
    button.textContent = "Play Again";
    button.onclick = restartGame;
  } else {
    if (score > 0) {
      text.textContent = `Great job! Score: ${score}. Ready for the next challenge?`;
      title.textContent = "🎉 Level Complete! 🎉";
    } else if (score <= 0) {
      title.textContent = "Level Complete! 👍";
      text.textContent = `Hey, You can do better in the next round Score: ${score}. Let's crush this`;
    }

    button.textContent = "Next Level";
    button.onclick = nextLevel;
  }

  modal.style.display = "block";
}

function nextLevel() {
  document.getElementById("levelComplete").style.display = "none";
  document.getElementById("levelComplete").classList.remove("game-complete");

  if (currentLevel < 10) {
    currentLevel++;
    document.getElementById("currentLevel").textContent = currentLevel;
    initializeLevel(currentLevel);
  }
}

function restartGame() {
  currentLevel = 1;
  score = 0;
  document.getElementById("currentLevel").textContent = currentLevel;
  document.getElementById("score").textContent = score;
  document.getElementById("levelComplete").style.display = "none";
  document.getElementById("levelComplete").classList.remove("game-complete");
  initializeLevel(currentLevel);
}

// Initialize the game
document.addEventListener("DOMContentLoaded", () => {
  initializeLevel(currentLevel);
});
