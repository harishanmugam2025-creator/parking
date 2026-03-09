"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getReports = exports.getBookings = exports.getUsers = void 0;
const getUsers = (req, res) => {
    return res.json([{ id: '1', name: 'John Doe', role: 'driver' }]);
};
exports.getUsers = getUsers;
const getBookings = (req, res) => {
    return res.json([]);
};
exports.getBookings = getBookings;
const getReports = (req, res) => {
    return res.json({ totalRevenue: 1500, totalUsers: 34 });
};
exports.getReports = getReports;
