"use strict";
// backend/src/models/types.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentStatus = exports.BookingStatus = exports.ParkingStatus = exports.Role = void 0;
var Role;
(function (Role) {
    Role["DRIVER"] = "DRIVER";
    Role["OWNER"] = "OWNER";
    Role["ADMIN"] = "ADMIN";
})(Role || (exports.Role = Role = {}));
var ParkingStatus;
(function (ParkingStatus) {
    ParkingStatus["PENDING"] = "PENDING";
    ParkingStatus["APPROVED"] = "APPROVED";
    ParkingStatus["REJECTED"] = "REJECTED";
})(ParkingStatus || (exports.ParkingStatus = ParkingStatus = {}));
var BookingStatus;
(function (BookingStatus) {
    BookingStatus["PENDING"] = "PENDING";
    BookingStatus["CONFIRMED"] = "CONFIRMED";
    BookingStatus["COMPLETED"] = "COMPLETED";
    BookingStatus["CANCELLED"] = "CANCELLED";
})(BookingStatus || (exports.BookingStatus = BookingStatus = {}));
var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["PENDING"] = "PENDING";
    PaymentStatus["SUCCESS"] = "SUCCESS";
    PaymentStatus["FAILED"] = "FAILED";
    PaymentStatus["REFUNDED"] = "REFUNDED";
})(PaymentStatus || (exports.PaymentStatus = PaymentStatus = {}));
