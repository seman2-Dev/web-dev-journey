/* Even/Odd counter-----------------*/
// let n;
// for(n=2; n<=20; n+=2){
//         console.log("The Even Number is:" + n);
// }

// let n;
// for(n=1; n<=10; n+=2){
//     console.log("The odd number is: " + n);
// }

/* 2. sum of Digits --------------------*/
// let sun=0;
// for(let n=0; n<=10; n++){
//     console.log("Sum of the series:" + sum);
// }

/* 3.Reverse Number-----------------------*/
// for(let i=10; i>=0; --i){
//     console.log("The reverse num is:" + i);
// }

/* 4. Multiplication Table Generator----------------*/
// const n =5;
// for(let i=0; i<=10; i++){
//     console.log(n + "X" + i + "=" + i*n);
// }

/* 5. Factor Finder---------------------*/
// let num = 20;
// for(let i=0; i<=20; i++){
//     if(num%i===0){
//         console.log(i);
//     }
// }

/* 6. Prime Number Checker------------------*/
function isPrime(num){
    if (num <= 1) return false;

    for(let i=2; i<num; i++){
    if(num%i===0){
        return false;
        }
    }
    return true; 
}
const userInput = 17;
console.log(`Is ${userInput} a prime number? `, isPrime(userInput));


/* 9. Pattern Printing----------------------*/
// let n=5;
// for(let i=1; i<=n; i++){
//     let line = '';

//     for(let j=1; j<=i; j++) line += '*';
//     console.log(line);
// }

// let n=5;
// for(let i=n; i>=1; --i){
//     let line = '';

//     for(let j=1; j<=i; j++) line += '*';
//     console.log(line);
// }