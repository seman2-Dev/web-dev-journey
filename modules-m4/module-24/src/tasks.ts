// Problem-1: Age Rating Access
const getAgeRatingAccess = (age: number): string => {
  if (age < 7) {
    return "Everyone";
  } else if (age >= 7 && age <= 12) {
    return "Everyone 10+";
  } else if (age >=13 && age <= 16) {
    return "Teen";
  } else {
    return "Mature";
  }
};
// console.log(getAgeRatingAccess(15)); // Output: "Teen"
// console.log(getAgeRatingAccess(10)); // Output: "Everyone 10+"
// console.log(getAgeRatingAccess(5)); // Output: "Everyone"
// console.log(getAgeRatingAccess(20)); // Output: "Mature"

// Problem-2: Smart home WiFi signal status
const getWiFiSignalStatus = (signalStrength: number): string => {
  if (signalStrength <= 20) {
    return "Poor";
  } else if (signalStrength >= 21 && signalStrength <= 50) {
    return "Fair";
  } else if (signalStrength >= 51 && signalStrength <= 80) {
    return "Good";
  } else {
    return "Excellent";
  }
};
// console.log(getWiFiSignalStatus(10)); // Output: "Poor"
// console.log(getWiFiSignalStatus(35)); // Output: "Fair"
// console.log(getWiFiSignalStatus(65)); // Output: "Good"
// console.log(getWiFiSignalStatus(95)); // Output: "Excellent"

// Problem-3: Esports Player Profile Card
// interface Player {
//   username: string;
//   level: number;
//   region: string;
// }
// const formatPlayerCard = (player: Player): string => {
//   return `${player.username} is a level ${player.level} from ${player.region}`;
// };
// // console.log(formatPlayerCard({
// //   username: "PlayerOne",
// //   level: 42,
// //   region: "Asia"
// // }));

// problem-4:
interface Tracks {
  title: string;
  minutes: number;
}

const calculateTotalListeningTime = (tracks: Tracks[]): number => {
  let totalMinutes = 0;
  for (const track of tracks) {
    totalMinutes += track.minutes;
  }
  return totalMinutes;
};

const tracks: Tracks[] = [
  { title: "Track 1", minutes: 3 },
  { title: "Track 2", minutes: 4 },
  { title: "Track 3", minutes: 3 },
];
// console.log(calculateTotalListeningTime(tracks)); // Output: 10

// Problem-5:
interface Player {
  name: string,
  scores: number[]
}
function getPlayerStatus (player: Player): { name: string, average: number, rank: string }  {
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

// console.log(getPlayerStatus({ name: "John", scores: [90, 85, 80] })); // Output: { name: "John", average: 85, rank: "MVP" }

// Problem-6: Offline Mode Access
type Tier = "free" | "pro" | "premium";
const canAccessOfflineMode = (tier: Tier): boolean => {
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
const findMenuItemByTag = (menu: MenuItem[], tag: string): MenuItem[] => {
  return menu.filter(item => item.tags.includes(tag));
};

interface MenuItem {
  name: string;
  price: number;
  tags: "vegan" | "spicy";
}

const menu: MenuItem[] = [
  { name: "Burger", price: 550, tags: "vegan" },
  { name: "Tofu Wrap", price: 450, tags: "vegan" },
  { name: "Salad", price: 40, tags: "spicy" },
  { name: "Pizza", price: 80, tags: "spicy" },
];
// console.log(findMenuItemByTag(menu, "vegan")); // Output: [{ name: "Burger", price: 550, tags: "vegan" }, { name: "Tofu Wrap", price: 450, tags: "vegan" }]
// console.log(findMenuItemByTag(menu, "gluten-free")); // Output: []

// Problem-8: Notification Rendering
interface LikeNotification {
  type: "like";
  fromUser: "Asia"
}
interface SystemNotification {
  type: "system";
  message: "Your subscription is expiring soon.";
  actionUrl?: "/billing"
}
const renderNotification = (notification: LikeNotification | SystemNotification): string => {
  if (notification.type === "like") {
    return `You have a new like from ${notification.fromUser}.`;
  } else if (notification.type === "system") {
    return `System Notification: ${notification.message}`;
  }
  return "";
};

// console.log(renderNotification({ type: "like", fromUser: "Asia" })); // Output: "You have a new like from Asia."
// console.log(renderNotification({ type: "system", message: "Your subscription is expiring soon." })); // Output: "System Notification: Your subscription is expiring soon."


// Problem-9:
const updateStoreUsage = (currentUsageMB: number, action: UploadAction | DeleteAction): number => {
  if (action.type === "upload") {
    return currentUsageMB + action.sizeMB;
  } else if (action.type === "delete" &&  action.sizeMB > currentUsageMB) {
    return 0;
  }
  return currentUsageMB;
};

interface UploadAction {
  type: "upload";
  sizeMB: number;
}

interface DeleteAction {
  type: "delete";
  sizeMB: number;
}

// console.log(updateStoreUsage(2000, { type: "upload", sizeMB: 500 })); // Output: 2500
// console.log(updateStoreUsage(2000, { type: "delete", sizeMB: 300 })); // Output: 1700
// console.log(updateStoreUsage(2000, { type: "delete", sizeMB: 3000 })); // Output: 2000

// Problem-10:
type VehicleType = "scooter" | "ebike" | "moped";
const calculateRentalFee = (vehicle: VehicleType, minutes: number): number => {
  let ratePerMinute = 0;
  switch (vehicle) {
    case "scooter":
      ratePerMinute = 15;
      break;
    case "ebike":
      ratePerMinute = 20;
      break;
    case "moped":
      ratePerMinute = 25;
      break;
  }
  return ratePerMinute * minutes;
};

// console.log(calculateRentalFee("scooter", 30)); // Output: 450
// console.log(calculateRentalFee("ebike", 45)); // Output: 900
// console.log(calculateRentalFee("moped", 60)); // Output: 1500