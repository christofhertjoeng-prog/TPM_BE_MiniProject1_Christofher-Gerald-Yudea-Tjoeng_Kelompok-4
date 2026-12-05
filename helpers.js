// Check the form data. Returns an object that holds error messages.
export const validateGame = ({ title, platform, hours }) => {
  const errors = {};

  if (title.length < 2) {
    errors.title = "Title must be at least 2 characters.";
  }

  if (platform === "") {
    errors.platform = "Please choose a platform.";
  }

  if (hours < 0) {
    errors.hours = "Hours cannot be negative.";
  }

  return errors;
};