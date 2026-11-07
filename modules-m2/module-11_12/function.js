//--------------- function --------------
// function class5(){
//     console.log("Let's start the function journey!");
//     console.log("How you all are?");
//     return;
// }
// class5();

// function summation(num1,num2){
//     console.log("You have provided: ", num1, num2);
//     const sum = num1 +num2;
//     console.log('Summation: ',sum);
// }
// summation(88,30);

// function summation2(a,b,c,d){
//     const sum = a+b+c+d;
//     console.log('Summation: ', sum);
//     const mul = sum*3;
//     console.log("Multiplication: ",mul);
//     const div = sum/4;
//     console.log("Divition: ",div);
//     const sub = mul-div;
//     console.log("Substruction: ",sub);
// }
// summation2(30,20,50,80);

// function square(Number){
//     const square = Number*Number;
//     console.log("Square of the number: ",square);
//     return square;
// }
// // const number = 20;
// // square(number);

// const number = square(20);
// console.log(number);

//------------------------- with "String" ----------------------
// function userName(name1,name2){
//     const fullname = name1 + " " + name2;
//     return fullname;
// }
// const user1 = userName('mariz', ' mia');
// console.log(user1);
// const user2 = userName('muntasir', ' biswash');
// console.log(user2);

// function doubleOrHalf(price, isDouble){
//     if(isDouble === true){
//         const askinngPrice = price*2;
//         return askinngPrice;
//     }
//     else{
//         const askinngPrice =price/2;
//         return askinngPrice;
//     }
// }
// const myPrice = doubleOrHalf(100,true);
// console.log("Price for mango people: ", myPrice);
// const myPrice2 = doubleOrHalf(200,false);
// console.log("Price for amla: ",myPrice2);

//-------------------how to use function--------------------
const numbers = [65,98,24,35,68,87,12,20,35,62,51,53]; 

function evenNumber (numbers){
let evens = [];
    for(const num of numbers){
        console.log(num);
        if(num%2===0){
            console.log('even ',num);
            evens.push(num);
        }
    }
    return evens;
}
const result = evenNumber(numbers);
console.log("Even numbers: ",result);