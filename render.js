// Get the elements from the HTML
const gameList = document.querySelector("#game-list");
const message = document.querySelector("#message");
const formTitle = document.querySelector("#form-title");
const submitBtn = document.querySelector("#submit-btn");

const titleInput = document.querySelector("#game-title");
const platformInput = document.querySelector("#game-platform");
const hoursInput = document.querySelector("#game-hours");
const statusInput = document.querySelector("#game-status");

// Read the values from the form
export const getFormValues = () => ({
  title: titleInput.value.trim(),
  platform: platformInput.value,
  hours: Number(hoursInput.value),
  status: statusInput.value,
});

// Put a game's data into the form (for editing)
export const fillForm = (game) => {
  const { title, platform, hours, status } = game;

  titleInput.value = title;
  platformInput.value = platform;
  hoursInput.value = hours;
  statusInput.value = status;

  formTitle.textContent = "Edit Game";
  submitBtn.textContent = "Update Game";
};

// Empty the form and go back to "add" mode
export const clearForm = () => {
  titleInput.value = "";
  platformInput.value = "";
  hoursInput.value = "";
  statusInput.value = "Backlog";

  formTitle.textContent = "Add New Game";
  submitBtn.textContent = "Add Game";
};

// Show error messages under the inputs
export const showErrors = (errors) => {
  document.querySelector("#error-title").textContent = errors.title || "";
  document.querySelector("#error-platform").textContent = errors.platform || "";
  document.querySelector("#error-hours").textContent = errors.hours || "";
};

// Show a message. type = "loading", "success", or "error"
export const showMessage = (text, type) => {
  message.textContent = text;
  message.className = `message ${type}`;
};

// Show the stats at the top
export const renderStats = (totalGames, totalHours) => {
  document.querySelector("#stat-games").textContent = totalGames;
  document.querySelector("#stat-hours").textContent = totalHours;
};

// Make one table cell with text inside
const makeCell = (text) => {
  const td = document.createElement("td");
  td.textContent = text;
  return td;
};

// Show the list of games in the table
export const renderGames = (games, onEdit, onDelete) => {
  gameList.textContent = ""; // clear the table first

  // If there are no games, show a message
  if (games.length === 0) {
    const row = document.createElement("tr");
    const cell = makeCell("No games yet. Add your first game!");
    cell.colSpan = 6;
    cell.className = "empty-row";
    row.appendChild(cell);
    gameList.appendChild(row);
    return;
  }

  // Make one row for each game
  games.forEach((game, index) => {
    const { id, title, platform, hours, status } = game;
    const row = document.createElement("tr");

    row.appendChild(makeCell(index + 1));
    row.appendChild(makeCell(title));
    row.appendChild(makeCell(platform));
    row.appendChild(makeCell(`${hours} h`));

    // Status cell with a colored badge
    const statusCell = document.createElement("td");
    const badge = document.createElement("span");
    badge.textContent = status;
    badge.className = `badge ${status.toLowerCase()}`;
    statusCell.appendChild(badge);
    row.appendChild(statusCell);

    // Action cell with Edit and Delete buttons
    const actionCell = document.createElement("td");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => onEdit(id));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";
    deleteBtn.addEventListener("click", () => onDelete(id));

    actionCell.appendChild(editBtn);
    actionCell.appendChild(deleteBtn);
    row.appendChild(actionCell);

    gameList.appendChild(row);
  });
};