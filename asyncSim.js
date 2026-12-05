// Wait for some time (Promise + setTimeout)
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Pretend to load data from a server
export const fakeLoad = async () => {
  await delay(1500);
};

// Pretend to save data to a server
// Tip: type "error" as the game title to see try...catch work
export const fakeSave = async (data) => {
  await delay(1000);

  if (data.title.toLowerCase() === "error") {
    throw new Error("Failed to save the game (simulated error).");
  }
};