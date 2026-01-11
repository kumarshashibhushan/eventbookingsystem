const Event = require("../models/event.model");
const Booking = require("../models/booking.model");
const notify = require("../jobs/eventUpdateNotification.job");

exports.createEvent = async (req, res) => {
  const event = await Event.create({ ...req.body, organizer: req.user.id });
  res.json(event);
};

exports.updateEvent = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });
  if (event.organizer.toString() !== req.user.id) {
    return res.status(403).json({ message: "Forbidden" });
  }

  const updatedEvent = await Event.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  const bookings = await Booking.find({ event: updatedEvent._id }).populate(
    "customer"
  );
  await notify(
    updatedEvent._id,
    bookings.map((b) => b.customer)
  );

  res.json(updatedEvent);
};

exports.getEvents = async (req, res) => {
  const events = await Event.find().populate("organizer", "name email");
  res.json(events);
};

exports.getMyEvents = async (req, res) => {
  const events = await Event.find({ organizer: req.user.id });
  res.json(events);
};
