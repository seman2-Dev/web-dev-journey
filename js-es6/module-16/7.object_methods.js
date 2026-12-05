// const user = {
//     name: "simon",
//     age: 19,
//     id: 345678,

// }
// const keys = Object.keys(user);
// const values = Object.values(user);
// // console.log(keys,values);
// console.log(keys.length,values.length);

// for (let elem of keys) {
//     console.log(elem,user[elem]);
// }

/* ============================ entries ==================== */
// const user1 = {
//     name: "simon",
//     age: 19,
//     id: 345678,

// }
// const keys = Object.keys(user1);
// const values = Object.values(user1);
// const entries = Object.entries(user1);
// console.log(entries);

// for (let elem of entries) {
//     const [key, value] = elem;
//     console.log(key, value);
// }

/* ====================== delete ======================= */
// const user2 = {
//     name: "simon",
//     age: 19,
//     id: 345678,
// }
// delete user.age;
// console.log(user);
// delete user.id;
// console.log(user);

/* =============== seal ================= add & delete not allowed but edit is allowed */
// const user3 = {
//     name: "simon",
//     pin: 19097,
//     accountNumber: 345678,
// }
// Object.seal(user3);
// user3.nomineeName = "something";
// // delete user3.pin;
// console.log(user3);

/* =============== freeze ================= add, edit, delete not allowed */
const user4 = {
    name: "simon",
    pin: 19097,
    accountNumber: 345678,
}
Object.freeze(user4);
user4.pin = 45676;
user4.nomineeName = "something";
delete user3.name;
console.log(user4);