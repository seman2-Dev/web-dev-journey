// slice ============================
// let arr = [10, 20, 30, 40, 50];
// let result = arr.slice(1, 4);
// console.log(result); // [20, 30, 40]

// let arr1 = [1, 2, 3, 4];
// console.log(arr1.slice(-2)); // [3, 4]

// reduce =======================
// Exemple-1
let arr2 = [1, 2, 3, 4];
let sum = arr2.reduce((acc, curr) => {
  return acc + curr;
}, 0);
console.log(sum); // 10

//Exemple-2
let arr = ["a", "b", "a"];
let count = arr.reduce((acc, val) => {
  acc[val] = (acc[val] || 0) + 1;
  return acc;
}, {});
console.log(count); // { a: 2, b: 1 }

//Exemple-3
