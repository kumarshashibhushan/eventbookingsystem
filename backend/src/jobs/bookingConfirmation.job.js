const { bookingQueue } = require("../config/queue");

module.exports = async (email, event) => {
  await bookingQueue.add({ email, eventTitle: event.title });
};
