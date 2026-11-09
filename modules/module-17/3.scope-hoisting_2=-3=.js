
// Scope ======3 types: Global, Block, function
// var maintain function Scope only
// let and const maintain Block and function Scope both

// 2. Block "Scope"=========
let name1 = "simon";
if (true) {
    console.log(name1);
}
for (let i =0; i<5; i++) {
    let test = "something";
    console.log(name1);
}

if (true) {
    let age = 56;
    console.log(age);
}

// 3. function "Scope"=========

/************************ Hoisting *******************************/
// console.log(add(23,56));
// function add (a,b){
//     return a+b;
// }
// console.log(add(39,98));
