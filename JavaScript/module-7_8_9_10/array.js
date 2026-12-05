/*----------Array------------*/
// const num = [23, 43, 47, 99, 50, 39];
// const fruits = ['mango', 'apple', 'banana', 'orange', 'coconut'];
// const isGood = [true, false, false, true, true, false];

/* -------------------Array length & index ---------------*/
// const district = ["Rajshahi","Natore","Bogura","Shirajgang","Pabna","Chapai"];
// console.log(district.length);
// const fruit1 = fruits[1];
// fruits[2] = "Jackfruit";
// console.log(fruits);

/* --------------Array Push & Pop -------------------*/
// const num = [30,20,40,50,60,10,90,70]
// const firstInNum = num.push(80,29);
// console.log(num);
// const firstOut = num.pop();
// console.log(num);

/* ------------------Array Shift & unshift ---------------*/
// const num = [45,68,24,13,56,97,84,37,65,48,82];
// const firstShift = num.shift();
// console.log(num);
// const firstUnshift = num.unshift(10);
// console.log(num);

/* --------------Array include------------------- */
// const num = [45,68,24,13,56,97,84,37,65,48,82];
// const isHere = num.includes(13);
// console.log(isHere);
// const isHere2 = num.includes(31);
// console.log(isHere2);

// const num = [45,68,24,13,56,97,84,37,65,48,82];
// if(num.includes(65)){
//     console.log("Yes it's here!")
// }

/* --------------------Array 'concat"  ----------*/
// const num = [45,68,24,13,56,97,84,37,65,48,82];
// const num2 = [45,68,32,20];
// const margeArr = num.concat(num2);
// console.log(margeArr);

/* -------------------Array "join"----------------- */
// const nums = [12,565,78,95,46,21,56,78,45];
// const joined = nums.join(",");
// console.log(joined);
// const joined1 = nums.join("");
// console.log(joined1);
// const joined2 = nums.join(" ");
// console.log(joined2);

/* -----------------------Array "slice & splice"--------------- */
// const numbers = [45,89,58,21,56,35,48,75,24,26];
// const slice = numbers.slice(1,5);
// console.log("The slice numbers: " + slice);
// console.log(numbers);

// const parts = numbers.splice(2,2);
// console.log("The splice numbers: " + parts);
// const parts1 = numbers.splice(2,2,100,200,300);
// console.log("The splice numbers: " + parts1);
// console.log(numbers);

/*---------------------- Array 'sort' ------------------*/
// const numbers = [45,89,58,21,56,35,48,75,24,26];
// numbers.sort();
// console.log(numbers);

// const fruits = ["mango", "orange", "banana", 'guava', "jackfruit"];
// fruits.sort();
// console.log(fruits);


/* ---------Find index number, object type, array or not!-------------*/ 
// const num = [45,68,24,13,56,97,84,37,65,48,82];
// const position = num.indexOf(45);

// console.log("Position of 45 is; " + position);

// console.log(typeof num);

// console.log(Array.isArray(num));

// const digits = [34,89,56,12,43,11,23];
// for(let i=0; i<digits.length; i++){
//     console.log("Index number: " + i, digits[i]);
// }

// for(const number of num){
//     console.log("Current number is: " + number);
// }

/*-----------------reversed-----------------*/
const numbers = [85,89,63,25,45,68,48,26,15,59,70];
const reversed = numbers.reverse();
console.log(numbers);

