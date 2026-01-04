const logger = require("../logger");
const random = require("../utils/random");

module.exports.start = function () {
  setInterval(() => {
    const req = random.request();

    const level =
      req.statusCode >= 500 ? "error" : req.statusCode >= 400 ? "warn" : "info";

    logger.log(level, "HTTP request handled", {
      service: "web-api",
      env: "production",
      ...req,
    });
  }, 50); // mỗi 500ms sinh 1 log
};
