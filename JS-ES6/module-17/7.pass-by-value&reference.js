// =================pass by value ===================
// function change (x) {
//   x = 100;
// }
// let a = 10;
// change(a);
// console.log(a); // ?

// let x = 5;
// let y = x;
// y = 20;
// console.log(x, y); //?

// Example-3: by primitive data--------
// let name = "simon";
// let age = 30;
// function myFunc (myName, myAge) {
//   myName = "simon billa";
//   myAge = 20;
//   console.log(myName, myAge);
// }
// myFunc(name, age);
// console.log(name, age);

// =================pass by reference=====================
// Example-1:
// function changeObj (o) {
//   o.name1 = "changed";
// }
// let p = {name1: "simon"};
// changeObj(p);
// console.log(p.name1);

// Example-2:
// let obj1 = {value:49};
// let obj2 = obj1;
// obj2 = 20;
// console.log(obj1, obj2);

// Example-4: by primitive data-------
let student = {
  name : "simon",
  age : 27,
}
function myFunc2 (data) {
  data.name = "simon billa";
  console.log(data);
}
myFunc2(student);
console.log(student);