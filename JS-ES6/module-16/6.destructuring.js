//===================== Destructuring for object =================
// const student = {
//     name: "simon",
//     roll: 893,
//     age: 34
// }
// // const name = student.name;
// // const roll = student.age;
// // console.log(name,roll);
// console.log(student.name,student.age);

const student = {
    name: "simon",
    roll: 893,
    age: 34,
    marks: {
        physics:60,
        chemistry:70,
        math:90
    }
}
// const {age, name} = student;
// console.log(age,name);

// const {age, name:fullname} =student;
// console.log(age, fullname);

// const {age, name:fullname, marks} =student;
// const math = student.marks.math;
// console.log(age, fullname, math, marks);

const {age, name:fullname, marks: {physics,math}} = student;
console.log(age,fullname,physics,math);

//===================== Destructuring for array =================
// const numbers = [39,30,57,50,93,57,29];
// const ten = numbers[0];
// const twenty = [3];
// const [thirty_nine, , ,fifty, ,fifty_seven] = numbers;
// console.log(thirty_nine,fifty,fifty_seven);