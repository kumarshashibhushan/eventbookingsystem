const { eventQueue } = require("../config/queue");

module.exports = async (eventId, customers) => {
  await eventQueue.add({ eventId, customers: customers.map((c) => c.email) });
};
