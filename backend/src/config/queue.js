const Queue = require("bull");

const bookingQueue = new Queue(
  "bookingConfirmation",
  process.env.REDIS_URL || "redis://127.0.0.1:6379"
);
const eventQueue = new Queue(
  "eventUpdateNotification",
  process.env.REDIS_URL || "redis://127.0.0.1:6379"
);

module.exports = { bookingQueue, eventQueue };
