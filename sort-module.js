const sortStrings = (arr) => [...arr].sort((a, b) => a.localeCompare(b));

module.exports = { sortStrings };