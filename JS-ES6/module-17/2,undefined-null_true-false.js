//======================= undefined vs null ==========================
// Example-1:
let x;
if (x === undefined) console.log("No value");
Intermediate
function getUser(name) {
  return name || null;
}
Advanced
const user = {};
console.log(user.name ?? "Not found"); // nullish coalescing


//============================== truthy vs falsy =================================
//Example-1:
if ("hello") console.log("truthy");
if (0) console.log("won't run"); // falsy

// Example-2:
if (1) console.log("yes");
// Intermediate
let name = "";
if (!name) console.log("Empty name");
Advanced
const input = 0;
const result = input || 100; // 100 (because 0 is falsy)

