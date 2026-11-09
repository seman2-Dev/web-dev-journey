"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Problem-1: Write a TypeScript function that takes a battery level (number) as input and returns a string indicating the battery status based on the following criteria:
const getBatteryStatus = (batteryLevel) => {
    if (batteryLevel >= 0 && batteryLevel <= 20) {
        return "Low";
    }
    else if (batteryLevel >= 21 && batteryLevel <= 50) {
        return "Medium";
    }
    else if (batteryLevel >= 51 && batteryLevel <= 90) {
        return "High";
    }
    else {
        return "Full";
    }
};
function formatBookingConfirmation(booking) {
    return `Booking confirmed for ${booking.name} on ${booking.guests} at ${booking.time}.`;
}
//# sourceMappingURL=assignment_.js.map