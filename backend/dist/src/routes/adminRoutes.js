"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const adminController_1 = require("../controllers/adminController");
const router = (0, express_1.Router)();
router.get('/users', adminController_1.getUsers);
router.get('/bookings', adminController_1.getBookings);
router.get('/reports', adminController_1.getReports);
exports.default = router;
