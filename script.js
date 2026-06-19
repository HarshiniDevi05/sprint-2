let columns = 3;
let columnData = [];
let draggedIndex = null;
let currentEditIndex = null;

// Initialize data
function initializeColumns() {
  columnData = Array.from({ length: columns }, (_, i) => ({
    title: "Column " + (i + 1),
    color: "#d3d3d3"
  }));
}
function changePriority(selectElement) {

    const taskCard = selectElement.parentElement;

    if (selectElement.value === "URGENT") {
        taskCard.style.backgroundColor = "red";
    } else {
        taskCard.style.backgroundColor = "";
    }

}

// Render Grid
function renderGrid() {
  const grid = document.getElementById("grid");
  grid.innerHTML = "";

  columnData.forEach((col, index) => {

    const div = document.createElement("div");
    div.className = "column";
    div.style.backgroundColor = col.color;

    // Make column draggable
    div.draggable = true;

    div.addEventListener("dragstart", () => {
      draggedIndex = index;
    });

    div.addEventListener("dragover", (e) => {
      e.preventDefault();
    });

    div.addEventListener("drop", () => {
      const draggedItem = columnData[draggedIndex];

      columnData.splice(draggedIndex, 1);
      columnData.splice(index, 0, draggedItem);

      renderGrid();
    });

    div.innerHTML = `
  <h3>${col.title}</h3>

  <button onclick="editColumn(${index})">Edit</button>

  <div class="task-card">

      <h4>Sample Task</h4>

      <select onchange="changePriority(this)">
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="URGENT">URGENT</option>
      </select>

  </div>
`;

    grid.appendChild(div);
  });

  grid.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;
}

// Add Column
function addColumn() {
  columns++;

  columnData.push({
    title: "Column " + columns,
    color: "lightgray"
  });

  renderGrid();
}

// Remove Column
function removeColumn() {
  if (columns > 1) {
    columns--;
    columnData.pop();
    renderGrid();
  }
}

// Set Number of Columns
function setColumns() {
  const value = parseInt(document.getElementById("columnCount").value);

  if (value >= 1) {
    columns = value;
    initializeColumns();
    renderGrid();
  }
}

// Reorder Columns
function reorderColumns() {
  const input = document.getElementById("orderInput").value.trim();

  if (!input) return;

  const order = input.split(" ").map(num => parseInt(num) - 1);

  const newData = [];

  for (let i = 0; i < order.length; i++) {
    if (columnData[order[i]]) {
      newData.push(columnData[order[i]]);
    }
  }

  if (newData.length === columnData.length) {
    columnData = newData;
    renderGrid();
  } else {
    alert("Please enter a valid order.");
  }
}

// Edit Column
function editColumn(index) {
  currentEditIndex = index;

  document.getElementById("editor").style.display = "block";

  document.getElementById("titleInput").value =
    columnData[index].title;

  document.getElementById("colorInput").value =
    columnData[index].color;
}
function saveColumn() {

  const title =
    document.getElementById("titleInput").value;

  const color =
    document.getElementById("colorInput").value;

  columnData[currentEditIndex].title = title;
  columnData[currentEditIndex].color = color;

  document.getElementById("editor").style.display = "none";

  
function changePriority(selectElement) {

    const taskCard = selectElement.parentElement;

    if (selectElement.value === "URGENT") {
        taskCard.style.backgroundColor = "red";
        taskCard.style.color = "white";
    } else {
        taskCard.style.backgroundColor = "white";
        taskCard.style.color = "black";
    }

}

  renderGrid();
}


// Start App
initializeColumns();
renderGrid();