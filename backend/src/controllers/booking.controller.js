const Booking = require("../models/booking.model");
const Event = require("../models/event.model");
const confirm = require("../jobs/bookingConfirmation.job");

exports.bookEvent = async (req, res) => {
  const { eventId, numberOfTickets } = req.body;
  const event = await Event.findById(eventId);
  if (!event) return res.status(404).json({ message: "Event not found" });

  const existingBookings = await Booking.find({
    event: eventId,
    status: "CONFIRMED",
  });
  const bookedTickets = existingBookings.reduce(
    (sum, b) => sum + b.numberOfTickets,
    0
  );
  if (bookedTickets + numberOfTickets > event.capacity) {
    return res.status(400).json({ message: "Not enough tickets available" });
  }

  const totalPrice = event.price * numberOfTickets;
  const booking = await Booking.create({
    event: event._id,
    customer: req.user.id,
    numberOfTickets,
    totalPrice,
  });

  await confirm(req.user.email, event);

  res.json({ message: "Booking successful", booking });
};

exports.getMyBookings = async (req, res) => {
  const bookings = await Booking.find({ customer: req.user.id }).populate(
    "event"
  );
  res.json(bookings);
};
