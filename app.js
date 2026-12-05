import { getGames, findGame, addGame, updateGame, deleteGame, getTotalHours } from "./data/state.js";
import { validateGame } from "./utils/helpers.js";
import { fakeLoad, fakeSave } from "./utils/asyncSim.js";
import {
  getFormValues,
  fillForm,
  clearForm,
  showErrors,
  showMessage,
  renderStats,
  renderGames,
} from "./ui/render.js";

// null = adding a new game, a number = the id of the game we are editing
let editingId = null;

const form = document.querySelector("#game-form");

// Show the games and the stats on the screen
const showAll = () => {
  const games = getGames();
  renderGames(games, handleEdit, handleDelete);
  renderStats(games.length, getTotalHours());
};

// When the form is submitted (add or update)
const handleSubmit = async (event) => {
  event.preventDefault(); // stop the page from reloading

  const data = getFormValues();
  const errors = validateGame(data);
  showErrors(errors);

  // If there are errors, stop here
  if (Object.keys(errors).length > 0) return;

  try {
    showMessage("Saving...", "loading");
    await fakeSave(data);

    if (editingId === null) {
      addGame(data);
    } else {
      updateGame(editingId, data);
    }

    editingId = null;
    clearForm();
    showAll();
    showMessage("Game saved!", "success");
  } catch (error) {
    showMessage(error.message, "error");
  }
};

// When the Edit button is clicked
const handleEdit = (id) => {
  const game = findGame(id);
  editingId = id;
  fillForm(game);
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// When the Delete button is clicked
const handleDelete = (id) => {
  const game = findGame(id);

  if (confirm(`Delete "${game.title}"?`)) {
    deleteGame(id);
    showAll();
    showMessage("Game deleted.", "success");
  }
};

// Run when the page opens: pretend to load data
const init = async () => {
  try {
    showMessage("Loading games...", "loading");
    await fakeLoad();
    showAll();
    showMessage("Games loaded!", "success");
  } catch (error) {
    showMessage(error.message, "error");
  }
};

form.addEventListener("submit", handleSubmit);
init();