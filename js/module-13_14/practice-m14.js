//Task-1:-----------------------------------------
function sayHi (name) {
    console.log("Hi! " + name);
}
sayHi("Billa");
sayHi("Billu".toUpperCase());

function square (num) {
    return num * num;
}
console.log(square(5));

//Task-2:-----------------------------------------
function checkScore (score) {
    if (score >= 50){
        return "Pass";
    }else{
        return "Fail";
    }
}
console.log(checkScore(49));

//Task-3:-----------------------------------------
function countUpTo (n) {
    let count = 0;
    for (let i = 1; i <= n; i++) {
        count = count + 1;
    }
    return count;
}
console.log(countUpTo(5));

//Task-4:-----------------------------------------
function getFirstElement (arr) {
    return arr[0];
}
console.log(getFirstElement([10,20,30,40,50]));

//Task-5:-----------------------------------------
function subtract (a, b) {
    return a - b;
}
console.log(subtract(200, 90));

//Task-6:-----------------------------------------
function isEmpty (string) {
    if (string.length === 0) { 
        return true;
    }else{
        return false;
    }
}
console.log(isEmpty(""));

//Task-7:-----------------------------------------
function getOddNum(numbers){
    let odds = [];
    for(let i = 0; i <= numbers.length; i++){
        if ( numbers[i] % 2 === 1){
            odds.push(numbers[i]);
        }
    }
    return odds;
}
console.log(getOddNum([1,2,3,4,5,6,7,8,9]));

//Task-8:-----------------------------------------
function countVowels(string){
    let vowels = "aeiou";
    let count = 0;
    for (let i =0; i <= string.length; i++){
        if (vowels.includes(string[i])){
            count = count + 1;
        }
    }
    return count;
}
console.log(countVowels("olive oil"))

//Task-9:-----------------------------------------
function celToFahren(celsius){
    return celsius*9/5+3;
}
console.log(celToFahren(0));

function sumArray (numbers) {
    let total = 0;
    for (let i = 0; i < numbers.length; i++){
        total = total + numbers[i];
    }
    return total;
}
console.log(sumArray([1,2,3,4,5]));

function updateAge(person,newAge){
    person.age = newAge;
    return person;
}
console.log(updateAge({name:"Aluvai", age:20}, 21));