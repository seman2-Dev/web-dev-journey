//------------ dot access ----------------
// const person = {
//     name :"sinom",
//     roll : 324456,
//     dept : "cst",
//     shift : "day",
//     age : 21
// }
// console.log(person.dept);
// const age = person.age;
// console.log(person);
// person.roll = 832320;
// console.log(person.roll);

//-------------- bracket[] access --------------
const person2 = {
    name : "sinom",
    roll : 324456,
    dept : "cst",
    shift : "day",
    age : 21,
    "home address" : "Bandorban",
    'father:name' : "vaigan"
}
console.log(person2['name']);
console.log(person2["home address"]);
person2['home address'] = "Rajshahi";
const periond = 'shift';
console.log(person2[periond]);
person2['mother'] = "mammi";
console.log(person2['mother']);