const { bookingQueue, eventQueue } = require("../config/queue");

bookingQueue.process(async (job) => {
  const { email, eventTitle } = job.data;
  console.log(
    `📧 Booking confirmation email sent to ${email} for event ${eventTitle}`
  );
});

eventQueue.process(async (job) => {
  const { eventId, customers } = job.data;
  customers.forEach((email) =>
    console.log(`🔔 Notified ${email} about update in event ${eventId}`)
  );
});

console.log("Queue workers started");
