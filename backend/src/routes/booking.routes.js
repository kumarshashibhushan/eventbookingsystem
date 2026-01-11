const router = require("express").Router();
const c = require("../controllers/booking.controller");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");

router.post("/", auth, role("CUSTOMER"), c.bookEvent);
router.get("/my", auth, role("CUSTOMER"), c.getMyBookings);

module.exports = router;
