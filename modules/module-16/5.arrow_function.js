//===================== Arrow function syntax ===========================
// const sayGreet = ()=> {
//     return "something";
// }

// const sayGreet1 = () => "Greet!";
// console.log(sayGreet1());

/* function sayGreet (name) {
return `Hello $(name), Good Morning!`;
}
*/
//for empty and multiple parameter -> require first bracket********
//for single parameter -> optional first bracket *********
//const sayGreet = (name) => `Hello $(name), Good Morning!`; //Implicit return
// const sayGreet = name => `Hello ${name}, Good Morning!`; //Implicit return
// console.log(sayGreet("simon"));

/*
const sumFirstThenMultiplayedBy5 = (a,b) => {
    const sum = a+b;
    const multiply = sum*5;
    return multiply;
}
*/
// const sumFirstThenMultiplyedBy5 = (a,b) => (a+b)*5;
// console.log(sumFirstThenMultiplyedBy5(5,5));

//============== "this" keyword ==================
/*
const student = {
    name: "sinom",
    age : 20,
    showName: function () {
        return student.name;
    }
}
console.log(student.showName());
*/
// const student = {
//     name: "sinom",
//     age : 20,
//     showName: function () {
//         console.log(this);
//         return `Name: ${this.name}. Age: ${this.age}`;
//     }
// }
// console.log(student.showName());



