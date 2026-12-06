// map()
// let nums = [10,20,30,40,50,60,70];
// let result = nums.map(n => n*2);
// console.log(result);

// const triple = nums.map(n => n*3);
// console.log(triple);

// forEach(element => { });
// nums.forEach(n => {console.log(n)});
// nums.forEach((elem, index, arr) => {console.log("Element: ",elem, "Index:",index, "Array:",arr)});
    
// ----------------- filter () ------------------
// let arr = [87,98,36,8,67,54,97,34];
// let arrFilter = arr.filter(n => n%2===0);
// console.log(arrFilter);

// let price = [44,96,65,900,64,94,211];
// let expensiveProduct = price.filter(elem => elem > 200);
// console.log(expensiveProduct);

let phones = [
    {
    name : "Xiomi Redmi 12",
    price : 16000
    },
    {
    name: "Xiomi Redmi 12C",
    price: 14000
    },
    {
    name : "Sumsung Aultra Pro",
    price: 50500
    }
]
let chipestPhones = phones.filter(phones => phones.price <=20000);
console.log(chipestPhones);
let expensiveProduct = phones.find(phones => phones.price >20000);
console.log(expensiveProduct);
