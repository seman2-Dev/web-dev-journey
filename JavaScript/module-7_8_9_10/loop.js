// ----------------for loop----------------
// for(let i=0; i<10;i++){
//     console.log(i);
// }

// for(let i=10; i>=0; i--){
//     console.log(i);
// }

// for(let i=1; i<=10; i+=2){
//     console.log(i);
// }

// for(let i=20; i>=0; i-=2){
//     console.log(i);
// }

// const num = 3;
// for(let i=1; i<=10; i++){
//     console.log(num + "x" + i + "=" + i*num);
// }

// let sum = 0;
// for(let i = 0; i<=15; i++){
//     sum = sum + i;
//     console.log(i, sum);
// }

// let sum = 0;
// for(let i = 1; i<=10; i++){
//     console.log(i, sum);
//     sum = sum + i;
// }

// ------------while loop--------------------
// let i = 0;
// while(i < 10){
//     console.log("inside the while loop: " + i);
//     i++;
// }

// let i = 0;
// while(i > 10){
//     console.log("Value is:" + i);
//     i++;
// }

// -------------break--------------------
// for(let i=0; i<=10; i++){
//     if(i > 6){
//         console.log("Loop was breked");
//         break;
//     }
//     console.log(i);
// }

// let count = 0;
// while(count <= 10){
//     if(count > 5){
//         console.log("Loop is break")
//         break;
//     }
//     console.log(count);
//     count++;
// }
// console.log("Loop is finished");

// --------------------continue-------------------
// for(let i=0; i<=10; i++){
//     if(i == 4){
//         continue;
//     }
//     console.log("Value of i:" + i);
// }

// for(let i=0; i<=10; i++){
//     if(i%2 === 0){
//         continue;
//     }
//     console.log("Value is:" + i);
// }

// -------------------do-while--------------------------
let i = 0;
do{
    console.log("Value is:" + i)
    i++;
}while(i > 5);
