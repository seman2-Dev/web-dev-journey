//Task-1:========================================
/*
function checkTemp(temp){
    if(temp <= 10){
        return "It's so cold!";
    }
    if(temp > 10 && temp < 35){
        return "It's normal water.";
    }
    else {
        return "It's so hot!";
    }
    
}
console.log(checkTemp(38));
console.log(checkTemp(10));
console.log(checkTemp(20));
*/

//Task-2:======================================
// function reverseNum (num) {
//     let str = num.toString().split("").reverse().join("");
//     return Number(str);
// }
// console.log(reverseNum(12345));

//Task-3:=================================
/*
function productOfDigits(num){
    let total = 1;
    let str = num.toString();
    for(let char of str){
        total *= Number(char); 
    }
    return total;
}
console.log(productOfDigits(234));
console.log(productOfDigits(4040));

// Get odd numbers-----------------------
function getOddNum (n) {
    let Odds = [];
    for (let i = 1; i <= n; i++){
        if (i % 2 !== 0){
            Odds.push(i);
        }
    }
    return Odds;
}
console.log(getOddNum(10));
*/

//Task-4:=========================================
/*
function countVowels (str) {
    let vawels = "aeiou";
    let count = 0;
    for (let i = 0; i <= str.length; i++){
        if (vawels.includes(str[i])){
            count = count + 1;
        }
    }
    return count;
}
console.log(countVowels("JavaScript Debugger"));

function remove1stAndLast (str){
    console.log(str.slice(1,-1));
}
remove1stAndLast("JavaScript");
*/

//Task-5:======================================
/*
function isPalindrome (str) {
    let palindrome = str.split("").reverse().join("");
    if (palindrome === str){
        return "It's palindrome!";
    }else{
        return "It's a regular word.";
    }
}
console.log(isPalindrome("nail"));
console.log(isPalindrome("eye"));

function findShortWord (sentence) {
    let words = sentence.split(" ");
    let shortest = words[0];
    for (let i = 1; i < words.length; i++){
        if (words[i].length < shortest.length) {
            shortest = words[i];
        }
    }
    return "In this sentence, '" + shortest + "' is the shortest word.";
}
console.log(findShortWord("JavaScript is a fun language"));
*/

//Task-6:==============================================
/*
function find2ndsmallestNum (num) {
    let smallest = Infinity;
    let secondSmallest = Infinity;
    for (let i = 0; i < num.length; i++){
        let current = num[i];
        if (current < smallest) {
            secondSmallest = smallest;
            smallest = current;
        }else if (current < secondSmallest && current !== smallest) {
            secondSmallest = current;
        }
    }
    if (secondSmallest === Infinity) {
        return "There is no second smallest number.";
    }
    return secondSmallest;
}
console.log(find2ndsmallestNum([45,87,352,140,87,32,83,51,103]));

function countMultiplesOf3 (num) {
    let count = 0;
    for (let i = 0; i < num.length; i++) {
        if (num[i] % 3 === 0){
            count = count + 1;
        }
    }
    return count;
}
console.log(countMultiplesOf3([5,9,12,48,57,24,69,81,30]));
*/

//Task-7:===============================================
/*
function avarageOfArray (numbers) {
    let total = 0;
    let avarage = 0;
    for (let i = 0; i < numbers.length; i++){
        total = total + numbers[i];
        avarage = total / numbers.length;
    }
    return avarage;
}
console.log(avarageOfArray([2,4,6,8,10,20,5,3]));


// function avarageOfArray (numbers) {
//     let total = 0;
//     for (let i = 0; i < numbers.length; i++){
//         total = total + numbers[i];
//     }
//     let avarage = total / numbers.length;
//     return avarage;
// }
// console.log(avarageOfArray([2,4,6,8,10]));

function keepEvenNum (numbers) {
    let result = [];
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] % 2 === 0) {
            result.push(numbers[i]);
        }
    }
    return result;
}
console.log(keepEvenNum([-22,54,69,87,-28,56,15,35,84]));
*/

//Task-8:==========================================
/*
function listKey (obj) {
    let keys = [];
    return Object.keys(obj);
}
console.log(listKey({name:"Sinom", roll:23, age : 21, city : "Rajshahi"}));

function getValueOrDefault (obj,key,defaultValue) {
    if (!obj) return defaultValue;
    if (obj[key] !== undefined && obj[key] !== null) {
        return obj[key];
    }
    return defaultValue;
    // return obj && obj[key] !== undefined ? obj[key] : defaultValue;
}
let person = {name:"Sinom", age:21};
console.log(getValueOrDefault(person,"age",0));
console.log(getValueOrDefault(person,"grade", "N/A"));
*/

//Task-9:=========================================
function getWordsLongerThan (words,minLength) {
    let longWords = [];
    for (let i = 0; i < words.length; i++) {
        if (words[i].length > minLength) {
            longWords.push(words[i]);
        }
    }
    return longWords;
}

function countArray(arr) {
    let count = 0;
    for (let i = 0; i < arr.length; i++){
        count++;
    }
    return count;
}
let words = ["cat", "elephant", "dog", "hippopotamus", "ox"];
let longWords = getWordsLongerThan(words, 3);
console.log(longWords);
let total = countArray(longWords);
console.log(total);

//Task-10:========================================
/*
function isPerfectSquare (num) {
    if (num < 0) return false;
    const sqrt = Math.sqrt(num);
    return Number.isInteger(sqrt);
}
console.log(isPerfectSquare(16));

function reverseWord (sentence) {
    let reverseSentence = sentence.split(" ").reverse().join(" ");
    return reverseSentence;
}
console.log(reverseWord("Hello JS Learner!"));

function removeDuplicates (numbers) {
    let unique = [];
    for (let i = 0; i < numbers.length; i++) {
        if (!unique.includes(numbers[i])){
            unique.push(numbers[i]);
        }
    }
    return unique;
}
console.log(removeDuplicates([1,2,2,3,1,4,5]));

// function removeDuplicates (numbers) {
//     return [...new Set(numbers)];
// }
// console.log(removeDuplicates([1,2,2,3,1,4,5]));

function invertObject (obj) {
    let inverted = {};
    for (let key in obj) {
        inverted[obj[key]] = key;
    }
    return inverted;
}
console.log(invertObject({a:1, b:2, c:3}));

// function invertObjectToMap(obj) {
//     let inverted = new Map();
//     for (let key in obj) {
//         inverted.set(obj[key], key); // obj[key] stays a raw Number key
//     }
//     return inverted;
// }
// const result = invertObjectToMap({ a: 1, b: 2, c: 3 });
// console.log(result);
*/
