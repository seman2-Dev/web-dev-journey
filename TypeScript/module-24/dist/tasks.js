"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Problem-1: Age Rating Access
const getAgeRatingAccess = (age) => {
    if (age < 7) {
        return "Everyone";
    }
    else if (age >= 7 && age <= 12) {
        return "Everyone 10+";
    }
    else if (age >= 13 && age <= 16) {
        return "Teen";
    }
    else {
        return "Mature";
    }
};
// console.log(getAgeRatingAccess(15)); // Output: "Teen"
// console.log(getAgeRatingAccess(10)); // Output: "Everyone 10+"
// console.log(getAgeRatingAccess(5)); // Output: "Everyone"
// console.log(getAgeRatingAccess(20)); // Output: "Mature"
// Problem-2: Smart home WiFi signal status
const getWiFiSignalStatus = (signalStrength) => {
    if (signalStrength <= 20) {
        return "Poor";
    }
    else if (signalStrength >= 21 && signalStrength <= 50) {
        return "Fair";
    }
    else if (signalStrength >= 51 && signalStrength <= 80) {
        return "Good";
    }
    else {
        return "Excellent";
    }
};
const calculateTotalListeningTime = (tracks) => {
    let totalMinutes = 0;
    for (const track of tracks) {
        totalMinutes += track.minutes;
    }
    return totalMinutes;
};
const tracks = [
    { title: "Track 1", minutes: 3 },
    { title: "Track 2", minutes: 4 },
    { title: "Track 3", minutes: 3 },
];
function getPlayerStatus(player) {
    let totalScore = 0;
    for (const score of player.scores) {
        totalScore += score;
    }
    let average = totalScore / player.scores.length;
    let rank = "Rookie";
    if (average >= 80) {
        rank = "MVP";
    }
    return { name: player.name, average, rank };
}
const canAccessOfflineMode = (tier) => {
    switch (tier) {
        case "free":
            return false;
        case "pro":
            return true;
        case "premium":
            return true;
        default:
            return false;
    }
};
// console.log(canAccessOfflineMode("free")); // Output: false
// console.log(canAccessOfflineMode("pro")); // Output: true
// console.log(canAccessOfflineMode("premium")); // Output: true
// Problem-7:
const findMenuItemByTag = (menu, tag) => {
    return menu.filter(item => item.tags.includes(tag));
};
const menu = [
    { name: "Burger", price: 550, tags: "vegan" },
    { name: "Tofu Wrap", price: 450, tags: "vegan" },
    { name: "Salad", price: 40, tags: "spicy" },
    { name: "Pizza", price: 80, tags: "spicy" },
];
const renderNotification = (notification) => {
    if (notification.type === "like") {
        return `You have a new like from ${notification.fromUser}.`;
    }
    else if (notification.type === "system") {
        return `System Notification: ${notification.message}`;
    }
    return "";
};
// console.log(renderNotification({ type: "like", fromUser: "Asia" })); // Output: "You have a new like from Asia."
// console.log(renderNotification({ type: "system", message: "Your subscription is expiring soon." })); // Output: "System Notification: Your subscription is expiring soon."
// Problem-9:
const updateStoreUsage = (currentUsageMB, action) => {
    if (action.type === "upload") {
        return currentUsageMB + action.sizeMB;
        // Usage can never go below 0 — if a delete would take it below 0, the result should just be 0. 
    }
    else if (action.type === "delete" && action.sizeMB > currentUsageMB) {
        return 0;
    }
    return currentUsageMB;
};
console.log(updateStoreUsage(2000, { type: "upload", sizeMB: 500 })); // Output: 2500
console.log(updateStoreUsage(2000, { type: "delete", sizeMB: 300 })); // Output: 1700
console.log(updateStoreUsage(2000, { type: "delete", sizeMB: 3000 })); // Output: 2000
//# sourceMappingURL=tasks.js.map