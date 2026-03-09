"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bookingController_1 = require("../controllers/bookingController");
const router = (0, express_1.Router)();
router.post('/create', bookingController_1.createBooking);
router.get('/user', bookingController_1.getUserBookings);
router.post('/cancel/:id', bookingController_1.cancelBooking);
exports.default = router;
