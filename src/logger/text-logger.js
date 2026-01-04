const winston = require("winston");
const DailyRotateFile = require("winston-daily-rotate-file");

module.exports = new winston.Logger({
  level: "info",
  transports: [
    new DailyRotateFile({
      filename: process.env.TEXT_FOLDER_PATH + "/app-%DATE%.log",
      datePattern: "YYYY-MM-DD",
      maxSize: "20m",
      maxFiles: "14d",
      format: winston.format.combine(
        winston.format.timestamp({
          format: "YYYY-MM-DD HH:mm:ss.SSS",
        }),
        winston.format.printf(({ timestamp, level, message, ...meta }) => {
          return `${timestamp} [${level.toUpperCase()}] ${message} ${JSON.stringify(
            meta
          )}`;
        })
      ),
    }),
  ],
});
