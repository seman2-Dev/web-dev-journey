//Example-1
// function creatCounter () {
//     let counter = 0;
//     return function () {
//         counter++;
//         return counter;
//     }
// }
// let counter = creatCounter;
// console.log(counter());
// console.log(counter());
// console.log(counter());

//Example-2
// function cashRegister () {
//     let amount = 0;
//     return function (payableAmount) {
//         // console.log(payableAmount);
//         amount+=payableAmount;
//         return amount;
//     }
// }
// let coffeShopCounter = cashRegister();
// let juiceBer = cashRegister();
// let Resturent = cashRegister();

// console.log("Coffee Shop: ",coffeShopCounter(300));
// console.log("Resturent: ",Resturent(890));
// console.log("Coffee Shop: ",coffeShopCounter(400));
// console.log("juiceBer: ",juiceBer(230));
// console.log("Coffee Shop: ",coffeShopCounter(500));
