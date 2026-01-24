function isValidUrl(string) {
  try {
    new URL(string);
    return true;
  } catch (e) {
    return false;
  }
}

module.exports = {
  isValidUrl,
  // Add other helper functions here
};