let container = document.getElementById('container');
let selectedCellSet = new Set();
let idToCell = new Map();

// Create top header (A–Z)
for (let i = 0; i <= 26; i++) {
  let cell = document.createElement('div');
  cell.className = 'cell header-cell';
  if (i !== 0) {
    cell.innerHTML = String.fromCharCode(64 + i);
  }
  container.append(cell);
}

// Create rows and data cells
for (let i = 1; i <= 100; i++) {
  // Row header (1–100)
  let headerCell = document.createElement('div');
  headerCell.className = 'cell header-cell';
  headerCell.innerHTML = i;
  container.append(headerCell);

  for (let j = 1; j <=
    
    
    26; j++) {
    let newCell = document.createElement('div');
    newCell.row = i;
    newCell.col = j;
    newCell.id = i + "_" + j;
    newCell.contentEditable = true;
    newCell.className = 'cell data-cell';
    newCell.addEventListener('click', selection);
    container.append(newCell);
    idToCell.set(newCell.id, newCell);
  }
}

// ✅ Selection logic
function selection(e) {
  let clickedCell = e.target;

  // Single click (no ctrl/meta)
  if (!e.ctrlKey && !e.metaKey) {
    for (let t of selectedCellSet) {
      t.classList.remove('selected');
    }
    selectedCellSet.clear();
    clickedCell.classList.add('selected');
    selectedCellSet.add(clickedCell);
  } else {
    // Multi-select with Ctrl/Command
    if (selectedCellSet.has(clickedCell)) {
      clickedCell.classList.remove('selected');
      selectedCellSet.delete(clickedCell);
    } else {
      clickedCell.classList.add('selected');
      selectedCellSet.add(clickedCell);
    }
  }
}

// ✅ Save to localStorage
let saveBtn = document.getElementById('save');
saveBtn.addEventListener('click', addToLocalStorage);

function addToLocalStorage() {
  let filledColumn = [];
  let cells = document.querySelectorAll('.data-cell');
  for (let t of cells) {
    if (t.innerText.trim() !== "") {
      filledColumn.push({
        id: t.id,
        value: t.innerText
      });
    }
  }
  localStorage.setItem('filledColumn', JSON.stringify(filledColumn));
  console.log('Saved:', filledColumn);
}

// ✅ Load saved data from localStorage
function setDefaultValues() {
  let filledColumn = JSON.parse(localStorage.getItem('filledColumn')) || [];
  for (let t of filledColumn) {
    let cell = idToCell.get(t.id);
    if (cell) cell.innerText = t.value;
  }
}
setDefaultValues();


let boldBtn = document.getElementById('bold');
boldBtn.addEventListener('click', () => {
  for (let cell of selectedCellSet) {
    if (cell.style.fontWeight === 'bold') {
      cell.style.fontWeight = 'normal';
    } else {
      cell.style.fontWeight = 'bold';
    }
  }
});

let fontbutton = document.getElementById('font');
fontbutton.addEventListener('change', () => {
  let font = fontbutton.value;
  for (let cell of selectedCellSet) {
    cell.style.fontFamily = font;
  }
});
