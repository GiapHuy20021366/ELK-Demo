const crypto = require("crypto");

const methods = ["GET", "POST", "PUT", "DELETE"];
const paths = ["/api/login", "/api/users", "/api/orders", "/api/devices"];
const statusCodes = [200, 201, 400, 401, 403, 404, 500];

module.exports = {
  request() {
    return {
      traceId: crypto.randomUUID(),
      method: methods[Math.floor(Math.random() * methods.length)],
      path: paths[Math.floor(Math.random() * paths.length)],
      statusCode: statusCodes[Math.floor(Math.random() * statusCodes.length)],
      latencyMs: Math.floor(Math.random() * 900) + 50,
      clientIp: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(
        Math.random() * 255
      )}`,
      userAgent: "Mozilla/5.0",
      userId: Math.random() > 0.3 ? Math.floor(Math.random() * 1000) : null,
    };
  },
};
