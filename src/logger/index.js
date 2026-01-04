const textLogger = require("./text-logger");
const jsonLogger = require("./json-logger");

module.exports = {
  log(level, message, meta) {
    textLogger.log(level, message, meta);
    jsonLogger.log(level, message, meta);
  },
};
