//======================== Spread and rest operator ===========================
// let arr = [10,20,30,40,50];
// console.log(`The array is: `, ...arr);

// let maxNumber = Math.max(...arr);
// console.log(maxNumber);
// let minNumber = Math.min(...arr);
// console.log(minNumber);

// let arr2 = [`The array is: `,...arr];
// let arr2 = [`The array is: `,...arr, 70,60,80];
// arr.push(90);
// console.log(`The array is: `,arr);
// console.log(arr2);

// let students = {
//     name: "sinom",
//     roll: 390
// }

// // let student2 = students;
// let student2 = {...students};
// students.something = "test";
// console.log(students)
// console.log(student2);

// function sum (a,b,c, ...restNumbers) {
// console.log('The rest numbers:', restNumbers);
// return a+b+c;
// }
// console.log(sum(20,30,40,40,90,87,96,60));

// // let student2 = students;
// let student2 = {...students,gpa: "5.00"};
// students.something = "test";
// console.log(students)
// console.log(student2);

// function sum (a,b,c, ...restNumbers) {
// console.log('The rest numbers:', restNumbers);
// let sum = 0;
// for (let numbers of restNumbers) {
//     sum = sum+numbers;
// }
// return a+b+c+sum;
// }
// console.log(sum(20,30,40,40,90,87,96,60));