//Task-1:
// function keyword (string) {
//     if (string === "var") {
//         return "Can redeclare, can reassign";
//     }
//     else if (string === "const") {
//         return "Cannot redeclare, Cannot reassign";
//     }
//     else if (string === "let") {
//         return "Cannot redeclare, can reassign"
//     }
//     else {
//         return "Invalid";
//     }
// }
// console.log(keyword(let));
// console.log(keyword("var"));
// console.log(keyword("const"));
// console.log(keyword("int"));

//Task-2:========================
// function bookTicket (movie, seats=1, pricePerSeat=300) {
//     if (
//         typeof movie != "string" ||
//         typeof seats != "number" ||
//         typeof pricePerSeat != "number" ||
//         seats < 0 ||
//         pricePerSeat < 0
//     ) {
//         return "Invalid";
//     }
//     const ticketPrice = seats * pricePerSeat;
//     return `${movie} ${seats} seat(s), Total $${ticketPrice}`
// }
// console.log(bookTicket("Dune"));
// console.log(bookTicket("Dune", 3));
// console.log(bookTicket("Dune", 2, 450));
// console.log(bookTicket(123, 2));

//Task-3:======================
// function generateReceipt (customerName, items, total) {
//     if (!Array.isArray(items)) {
//         return "Invalid items";
//     }

//     return `Receipt for ${customerName}
//     Ttems: ${items.join(", ")}
//     Total: $${total}`;
// }
// console.log(generateReceipt("Rakib", ["Pen", "Book"], 150));
// console.log(generateReceipt("Sadi", ["Milk"], 60));
// console.log(generateReceipt("Tanvir", [], 0));


//Task-4:======================
// function calculateBMI (weight, height) {
//     if (typeof weight !== "number" || typeof height !== "number" || height <= 0) {
//         return "Invalid";
//     }
//     let bmi = weight / (height * height);
//     return bmi;
// }
// console.log(calculateBMI(70, 1.75).toFixed(2));
// console.log(calculateBMI(50, 1.6).toFixed(2));
// console.log(calculateBMI(70, -1.7));


//Task-5:===========================
// const mergeInventory = (arr1, arr2) => {
//     let mergedArrays = [...arr1, ...arr2];
//     return mergedArrays;
// }
// let arr1 = [23,56,75,26,64];
// let arr2 = [65,65,87,32,65];
// console.log(mergeInventory(arr1, arr2));

// const highestScore = (scores) => {
// let maxScore = Math.max(...scores);
// return maxScore;
// }
// let scores = [54,25,14,35,68,48,99,51,48,33];
// console.log(highestScore(scores));


//Task-6:============================
// const extraUserInfo = ({ name, age, hobbies: {firstHobby} }) => {
//     if (name === "") {
//         return "Invalid";
//     }
//     return `${name} (${age}) likes ${firstHobby}`;
// }

// const users = {
//     name: "Sadi",
//     age: 22,
//     hobbies: {
//         firstHobby: "reading", 
//         secondHobby:"coding",
//     },
// };
// console.log(extraUserInfo(users));


//Task-7:=======================
function manageInventoryObject(obj, action) {
  // Validate plain object
  if (
    obj === null ||
    typeof obj !== "object" ||
    Object.getPrototypeOf(obj) !== Object.prototype
  ) {
    return "Invalid";
  }

  // Validate action
  const validActions = ["keys", "values", "entries", "seal", "freeze"];

  if (
    typeof action !== "string" ||
    (!validActions.includes(action) && !action.startsWith("delete:"))
  ) {
    return "Invalid";
  }

  if (action === "keys") {
    return Object.keys(obj);
  }

  if (action === "values") {
    return Object.values(obj);
  }

  if (action === "entries") {
    return Object.entries(obj);
  }

  if (action.startsWith("delete:")) {
    const propName = action.slice(7);
    const newObj = { ...obj };
    delete newObj[propName];
    return newObj;
  }

  if (action === "seal") {
    return Object.seal(obj);
  }

  if (action === "freeze") {
    return Object.freeze(obj);
  }
}
// console.log(manageInventoryObject({a:1,b:2,c:3}, "keys"));
// console.log(manageInventoryObject({a:1,b:2,c:3}, "entries"));
// console.log(manageInventoryObject({a:1,b:2,c:3}, "delete:c"));
// console.log(manageInventoryObject({a:1,b:2,c:3}, "shrink"));


//Task-8:===========================
function printObjectDetails(obj, loopType) {
  if (loopType === "forin") {
    const result = [];

    for (const key in obj) {
      result.push(`${key}: ${obj[key]}`);
    }
    return result;
  }

  if (loopType === "forofentries") {
    const result = [];

    for (const [key, value] of Object.entries(obj)) {
      result.push(`${key}: ${value}`);
    }
    return result;
  }

  if (loopType === "entriesDestructure") {
    return Object.entries(obj).map(([key, value]) => `${key}: ${value}`);
  }
  return "Invalid";
}
console.log(printObjectDetails({fruit:"Mango", price:50}, "forin"));
console.log(printObjectDetails({fruit:"Mango", price:50}, "entriesDestructure"));
console.log(printObjectDetails({}, "loopThrough"));

//Task-9: Buggy code-
// var calculateTotal = function(items) { 
//   var total = 0; 
//   for (var i = 0; i < items.length; i++) { 
//     total = total + items[i].price; 
//   } 
//   return 'Total: ' + total + ' Taka'; 
// } 

//Fixed code:
// let calculateTotal = (items) => { 
//   let total = [...items]; 
//   for (let i = 0; i < items.length; i++) { 
//     total += items[i]; 
//   } 
//   return `Total: ${total} Taka`; 
// } 
// console.log(calculateBMI([{price:100},{price:250}]));
//Task-10:
