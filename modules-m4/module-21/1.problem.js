// const printUser = (user: { name: string; age: number }) => {
//     console.log(`${user.name} is ${user.age} years old.`);
// };
// const user = { name: "Simon", age: 27 };
// printUser(user);
// const product = {
//     name: "Laptop",
//     price: 1000,
//     isAvailable: true
// };
// const { name: productName, price: productPrice, isAvailable: productIsAvailable } = product;
// console.log(`${productName} costs $${productPrice} and is ${productIsAvailable ? "available" : "not available"}.`);
//4. make a student array and count the students
// const userArrays = ([
//     { name: "Simon", age: 27 },
//     { name: "John", age: 30 },
//     { name: "Alice", age: 21 },
//     { name: "Aice", age: 25 },
//     { name: "Alicin", age: 23 },
// ]);
// const studentCount = userArrays.length;
// console.log(`There are ${studentCount} students in the array.`);
//5. make a tuple for a man with name and age
// const man = ["Simon", 27] as const;
// console.log(`The man's name is ${man[0]} and he is ${man[1]} years old.`);
//6. make a user object where name required and email optional
// type User = {
//     name: string;
//     email?: string;
// };
// const user: User = {
//     name: "Simon",
//     email: "simon@example.com"
// };
// console.log(`User's name is ${user.name}.`);
// console.log(`User's email is ${user.email}.`);
//7. cheaking even nubber
const isEven = (num) => {
    return num % 2 === 0;
};
const numberToCheck = 4;
console.log(`${numberToCheck} is ${isEven(numberToCheck) ? "even" : "odd"}.`);
export {};
