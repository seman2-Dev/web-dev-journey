//  Example-1:---------------
// function greet(name, callback) {
//   console.log("Hello " + name);
//   callback();
// }
// function sayBye() {
//   console.log("Goodbye!");
// }
// greet("Sajjad", sayBye);

//Example-2:-------------------
// function calculator (a,b, cb) {
//     let sum = a+b;
//     cb(sum);
// }
// function displayResult (result) {
//     console.log(result);
// }
// calculator(5,5, displayResult);

//Example-3:----------------
function registerStudent (cb) {
    console.log("User is registering. Need more data!");
    cb();
}
function userBasicInfo () {
    let student = {
        name: "simon",
        roll: 39898,
        semister: "5th"
    }
    console.log(student);
}
function pastAcademicInfo () {
    let pastInfo = {
        colledge: "Shatkhira polytechnic",
        semister: "4th"
    }
    console.log(pastInfo);
}
console.log(registerStudent(userBasicInfo))
console.log(registerStudent(pastAcademicInfo));
