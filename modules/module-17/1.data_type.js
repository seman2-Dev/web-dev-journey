/* Primitive data type:- string, number, boolean, undefined, null */
// let name = "sinom";
// let name2 = name;
// let roll = 298;
// let isMarried = false;
// let result = undefined;
// let salary = null;
// console.log(typeof name,typeof roll, typeof isMarried, typeof result, typeof salary);

// name = "habib";
// console.log(name2);

/* Non-Primitive: function, object, array */
let student = {
    name: "sinom",
}
let student2 = student;
let arr = [545,54,4454,544,241,987];
function add (a,b) {
    return a+b;
}
console.log(typeof student, typeof arr, typeof add);

student.age = 26;
console.log(student2);
arr.push(389);
console.log(arr);

