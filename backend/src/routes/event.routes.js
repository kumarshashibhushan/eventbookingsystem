const router = require("express").Router();
const c = require("../controllers/event.controller");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");

router.post("/", auth, role("ORGANIZER"), c.createEvent);
router.put("/:id", auth, role("ORGANIZER"), c.updateEvent);
router.get("/", c.getEvents);
router.get("/my", auth, role("ORGANIZER"), c.getMyEvents);

module.exports = router;
