// Our data is an array of objects (it lives in memory only)
let games = [
  { id: 1, title: "Valorant", platform: "PC", hours: 120, status: "Playing" },
  { id: 2, title: "Elden Ring", platform: "PlayStation", hours: 45, status: "Completed" },
];

// The id for the next new game
let nextId = 3;

// Get all games (spread operator makes a copy of the array)
export const getGames = () => [...games];

// Find one game by id
export const findGame = (id) => games.find((game) => game.id === id);

// Add a game
export const addGame = (data) => {
  const newGame = { id: nextId, ...data };
  games.push(newGame);
  nextId++;
};

// Edit a game
export const updateGame = (id, data) => {
  const index = games.findIndex((game) => game.id === id);
  games[index] = { ...games[index], ...data };
};

// Delete a game (keep every game except the one with this id)
export const deleteGame = (id) => {
  games = games.filter((game) => game.id !== id);
};

// Count the total hours of all games
export const getTotalHours = () => {
  const hoursList = games.map((game) => game.hours);

  let total = 0;
  hoursList.forEach((hours) => {
    total += hours;
  });

  return total;
};