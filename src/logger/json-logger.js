const winston = require("winston");
const DailyRotateFile = require("winston-daily-rotate-file");

module.exports = new winston.Logger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new DailyRotateFile({
      filename: process.env.JSON_FOLDER_PATH + "/app-%DATE%.json",
      datePattern: "YYYY-MM-DD",
      zippedArchive: false,
      maxSize: "20m",
      maxFiles: "14d",
    }),
  ],
});
