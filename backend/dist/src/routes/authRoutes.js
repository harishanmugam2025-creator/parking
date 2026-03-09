"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// src/routes/authRoutes.ts
const express_1 = require("express");
const authController_1 = require("../controllers/authController");
const router = (0, express_1.Router)();
router.post('/register-driver', authController_1.registerDriver);
router.post('/register-owner', authController_1.registerOwner);
router.post('/login', authController_1.login);
router.post('/admin-login', authController_1.adminLogin);
router.post('/forgot-password', authController_1.forgotPassword);
exports.default = router;
