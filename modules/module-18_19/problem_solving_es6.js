//=================== 1.let_const_scope_template-string =============================
//Problem-1: fixed the scope bug- rewrite using let to fix the output-

// let status = "Order placed!";
// for (let i=1; i <= 3; i++) {
//     let status = "Processing Item" + i;
//     console.log(status);
// } 
// // console.log("Final status: " + status);

// //Problem-2: Receipt Generator (Template String)- Build a receipt 
// //Example: Input ("Pen",20,3) output: Pen x3 = 60 Taka

// function receiptGenerator (name, price, qty) {
//     // return name + " x" + qty + " = " + price*qty + " Taka ";
//     return `${name} x${qty} = ${price*qty} ${"Taka."}`;
// }
// console.log(receiptGenerator("Pen", 20, 3));

//================== 2.Default parameter and spread rest operator ====================
/*fe Problem 1: Flexible Total Calculator calculateTotal(...prices) using rest params, sums any number of prices, with a default discount = 0.
Example: calculateTotal(10, 100, 200, 300) -> 600
Example: calculateTotal(10, 160, 200) -> 270 (10 = discount%) */

// function calculateTotal (discount=10, ...prices) {
//     console.log(discount, prices);
//     // let total = 0;
//     // for (let i = 0; i < prices.length; i++) {
//     //     total += prices[i];
//     // }
//     let  total = prices.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
//     let discountAmount = (total*discount)/100;
//     console.log(discountAmount);
//     let afterDiscount = total - discountAmount;
//     return afterDiscount;
// }
// console.log(calculateTotal(10,100,200,50,300));


/*Problem-2: Merge & Deduplicate arrays 
Merge two arrays and remove deduplicate using spread + set 
Example: [1,2,3] + [2,3,4] -> [1,2,3,4] */

// let arr1 = [10, 20, 30,40, 50];
// let arr2 = [50, 60, 20, 90];
// let mergedArr = [...arr1, ...arr2];
// // console.log(mergedArr);
// /*
// let newArr = [];
// for (let i = 0; i < mergedArr.length; i++) {
//     if (!newArr.includes(mergedArr[i])) {
//         newArr.push(mergedArr[i]);
//     }
// } */
// let newArr = new Set(mergedArr); //what is the deference betwen set and arry?
// let newArr = [...new Set(mergedArr)];
// let newArr = Array.from(new Set(mergedArr));
// // console.log(newArr);


//============ Arrow Function, calculate Shipping and get grade ===================
/*
Problem 1: Arrow Function with Default Parameters & Logic 
Write an arrow function that calculates shipping cost based on 
order amount. Free shipping if amount >= 1000, otherwise charge a default fee 60 taka.
Example: calculateShipping(1200) -> "Free Shipping" 
Example: calculateShipping(500) -> "Shipping Fee: 60 Taka" 
Example: calculateShipping(560, 108) -> "Shipping Fee: 160 Taka" 
*/
// const calculateShipping = (orderAmount, shippingFee =50) =>{
//     // if (orderAmount >= 1000) {
//     //     return "Free Shipping";
//     // }else{
//     //     return `Shipping Fee: ${shippingFee} Taka`; 
//     // }
//     return orderAmount >= 1000 ? "Free Shipping" : `Shipping Fee: ${shippingFee} Taka`; //Ternary syntax: condition ? true : false
// }
// console.log(calculateShipping(1200));
// console.log(calculateShipping(500));
// console.log(calculateShipping(500,100));

/* Problem 2: Arrow Function with sd Conditions
Write an arrow function that assigns'a grade based on marks. 
90+ -> "A+", 80-89 -> "A", 60-79 -> "B", below 60 -> "Fail"
Rules: if not number -> return "Invalid"
Example: getGrade(95) -> "A+"
Example: getGrade(82) -> "A"
Example: getGrade(45) -> "Fail" 7s */

// const getGrade = (mark) => {
// //     if (typeof mark != "number") {
// //         return "Invalid";
// //     }
// //     if (mark >= 90) {
// //         return "A+";
// //     }else if (mark >= 80) {
// //         return "A";
// //     }else if (mark >= 60) {
// //         return "B";
// //     }else {
// //         return "Fail";
// //     }

// // Nested operator
// return typeof mark!= "number" ? "Invalid" : mark >= 90 ? "A+" : mark >= 80 ? "A" : mark >= 60 ? "B+" : "Fail";
// };
// console.log(getGrade(88));
// console.log(getGrade(77));
// console.log(getGrade(49));
// console.log(getGrade("simon"));
// console.log(getGrade([]));

//============================ object and array destructuring =============================

/*Problem 1: Nested Response Extractor
Extract specific fields from a nested API-Like response object using destructuring, with renaming + default value.
Example: { user: { name: "Rafi", age: 22 } } -> extract name as userName, default age = 18 if missing
*/
// const responseExtractor = (obj) => {
//     const {user:{name:userName, age=18}} = obj;
//     // console.log(userName, age);
//     return { userName, age,};
// }
// console.log(responseExtractor({user:{name:"simon", age:22}}));
// console.log(responseExtractor({user:{name:"salmon", age:25}}));
// console.log(responseExtractor({user:{name:"Brokoli"}}));


/* Problem 2: Swap & Rest Extractor Swap two variables and extract first/rest elements from an array using destructuring, no temp variable.
Example: [a, b] = [b, a]
Example: [first, ...rest] = [10,20,30,40] -> first=10, rest=[20, 30,40] ; */

// let a = 20; let b = 30; [b, a] = [a, b]; //console.log(a,b);

// let numbers = [10, 20,30,40,50,60,70,80,90,100];
// let [first, ...rest] = numbers;
// console.log(first,rest);


//================================= object methods and optional chaining ======================
/*Problem 1: Most Expensive Product 
Given an object of product prices, use Object.keys() or Object.entries() + loop to find the most expensive product.
Example: { pen: 20, book: 150, bag: 500 } -> "bag" */

// const getExpensiveItemsTotal = (product) => {
//     // const entries = Object.entries(product);
//     // console.log(entries);
//     // for (let entrie of entries) {
//     //     console.log(entrie, product[entrie])
//     // }    

//     const keys = Object.keys(product);
//     let highest = 0;
//     let expensiveProductName = "";
//     // console.log(keys);
//     for (let key of keys) {
//         if (highest < product[key]) {
//             highest = product[key];
//             expensiveProductName = key;
//         }
//         // console.log(key, product[key]);
//     }
//     // console.log(highest, expensiveProductName);
//     return expensiveProductName;
// }
// console.log(getExpensiveItemsTotal({Pen: 50, Book: 550, Bag: 1000}));


/*Problem 2: Safe Nested Access -
Safely access deeply nested optional data using ?. and ?? without throwing errors.
Example: user?.address?.city ?? "City not found" when address is undefined */

// let user1 = {
//     name: "salmon",
// }
// let user2= {
//     name: "salmon",
//     address: {
//         city: "Chaipai-Nawab-Gang",
//     }
// }
// const getCity = (user) => {
//     return user.address?.city ?? `${user.name} City not found!`;
// }
// console.log(getCity(user1));
// console.log(getCity(user2));


//================================ Mixed real world challenge ================================
/*Problem 1; Add Grade to Each Student (Without Changing Original)
You have an array of student objects, each with name and marks. Create a NEW array where every student also has a "grade" field, based on their marks. The ORIGINAL array must stay exactly the same.
Grading rule: marks >= 98 -> "A+" marks >= 80 -> "A" marks >= 60 -> "B" below 60 -> "Fail"
Input: 
[ { name: "Rafi", marks: 85 }, 
{ nome: "Karim", marks: 45 } ]
Output (new array): 
[ { name: "Rafi", marks: 85, grade: "A" }, 
{ nome: "Karim", marks: 45, grade: "Fail" } ]
Original array must remain untouched (no "grade" field added to it.) */

// let students = [
//     {name: "salmon", marks: 85},
//     {name: "simon", marks: 45},
//     {name: "selam", marks: 95},
//     {name: "snoman", marks: 65},
// ];

// const addGrade = (students) => {
//     const getGrade = (marks) => {
//         if (marks >= 90) {
//             return "A+";
//         } else if (marks >= 80) {
//             return "A";
//         } else if (marks >= 60) {
//              return "B";
//         } else {
//             return "Fail";
//         }    
//     };

//     const modifiedStudents = students.map((student) => {
//         console.log(student, "student");
//         const {name, marks} = student;
//         const newStudentWithGrade = {name, marks, grade: getGrade(marks)};
//         return newStudentWithGrade;
//     });
//     return modifiedStudents;
// };
// console.log(addGrade(students));
// console.log(students);

/*Problem 2: Cart Total Calculator
You have an array of cart items, each with a name, price, and qty (quantity). Calculate:
1. Total number of items in the cart (sum of all qty)
2. Total cost (sum of price x qty for each item)
Then print one final message using a template string: "Total: X items, Y Taka"
Input: [ { name: "Pen", price: 100, qty: 1 }, { name: "Notebook", price: 160, qty: 2 } ]
Output: "Total: 3 items, 300 Taka"
Bonus: if the cart is missing (null/undefined), don't crash - print "Total: 0 items, 0 Taka" instead. */

// const products = [
//     { name: "Pen", price: 100, qty: 1 }, 
//     { name: "Notebook", price: 160, qty: 2 }
// ]
// const cartCalculator = (products) => {
//     let totalItems = 0;
//     let totalPrice = 0;
//     for (let product of products) {
//         console.log(product, "product");
//         totalItems += product.qty;
//         totalPrice = totalPrice + (product.price * product.qty);
//     }
//     // console.log(totalItems, totalPrice);
//     return `Total: ${totalItems|| 0} items, ${totalPrice ? totalPrice : 0} Taka.`
// }
// console.log(cartCalculator(products));



// m-19 ====================== map filter, Bulk discount and passing students ========================
/*Problem 1: Bulk Discount Applier
applyDiscount(prices, rate) — apply a discount % to every price in the array and return a NEW array. The ORIGINAL prices array must stay exactly the same.
Input: prices = [500, 1000, 250], rate =10 (10% discount)
Output: [450, 900, 225]
Original prices array must remain [500, 1000, 250] afterwards. */

// const applyDiscount = (prices, discountRate=10) => {
//     let pricesAfterDiscount = prices.map((elem,ind,arr) => {
//         console.log("Index: ",ind, elem);
//         const discountPrice = elem - ((elem*discountRate)/100);
//         return discountPrice;
//     });
//     return pricesAfterDiscount;
// };
// let productPrices = [500, 1000, 250];
// console.log(applyDiscount(productPrices));
// console.log("Products price: ",productPrices);

/*problem 2: Passing Students Filter
getPassingStudents(students, threshold) — return only the students whose marks ore greater than or equal to the given threshold.
Input: students = [ { name: "Rafi", marks: 75 }, { name: "Karim", marks: 46 }, { name: "Utsho", marks: 60 }, ] threshold = 68
Output: [ { nome: "Rafi", marks: 75 }, { name: "Utsho", marks: 60 }, ] 
*/
// let students = [
// { name: "Rafi", marks: 75 },
// { nome: "Karim", marks: 40 },
// { name: "Utsho", marks: 60 }, ], 

// let getPassingStudents = (students1, threshold) => {
//     let filteredStudents = students1.filter(student => {
//         console.log(student);
//         // if (student.marks >= threshold) {
//         //     return true;
//         // } else {
//         //     return false;
//         // }
//         return student.marks >= threshold;
//     });
//     return filteredStudents;
// };

// let students1 = [
// { name: "Rafi", marks: 75 },
// { nome: "Karim", marks: 40 },
// { name: "Utsho", marks: 60 }, 
// ]
// console.log(getPassingStudents(students1, 50));

//==================== find reduce user lookup and cart total ============================
/* Problem 1: User Lookup by ID 
findUserById(users, id) — find and return the single user object whose id matches. If no user matches,returns "User not found".
Input: users = [ { id: 1, name: "I afi" b{ id: 2, name: "Karim" }, ]
id = 2
Output: { id: 2, name: "Karim" } */
// let users = [
// { id: 1, name: "Rafi" bh 
// { td: 2, name: "karim" }, 
// { td: 3, name: "Utsho" }, 
// ];

// let users = [
// { id: 1, name: "Rafi" },
// { id: 2, name: "karim" }, 
// { id: 3, name: "Utsho" }, 
// ];

// let findUserById = (users, id) => {
//     let expectedId = users.find((user) => {
//         // console.log(user);
//         return user.id === id;
//     });
//     if (!expectedId) return "User not found";
//     return expectedId;
// };
// console.log(findUserById(users,2));


/* Problem 2; Shopping Cart Total (reduce) 
getCartTotal(cart) — sum price * qty across every item in the cart using reduce().
Input: cart = [ { name: "Pen", price: 20, qty: 3 }, { name; "Notebook", price: 58, qty: 2 }, ]
Output: 160 (20*3 + 50*2) */
// let cart = [
// { name: "Pen", price: 20, qty: 3 },
// { name: "Notebook", price: 58, qty: 2 },
// ];

// let cart = [
// { name: "Pen", price: 20, qty: 3 },
// { name: "Notebook", price: 58, qty: 2 },
// ];
// const getCartTotal = (cart) => {
//     let total = cart.reduce((Accumulator, elem) => {
//         console.log(Accumulator, elem);
//         return Accumulator = (elem.price * elem.qty);
//     }, 0);
//     return total;
// };
// console.log(getCartTotal(cart));


//======================= chaining array method filtered cart total ===========================
/*Problem: Filtered Cart Total (Chaining filter -> map -> reduce)
getExpensiveItemsTotal (cart, minPrice) — from the cart, keep only items priced at or above 'minPrice, then calculate the total cost (price * qty) of just those items — all in ONE chained expression.
Input: cart = [ { name: "Pen", price: 20, qty: 3 }, { name: "Headphone", price: 800, qty: 1 }, { name: "Notebook", price: 50, qty: 2 }, { name: "Watch", price: 1500, qty: 1 }, i
minPrice = 500
Output: 2300 (800*1 + 1500*1)
Build it Live, one step at a time (uncomment one block, Log, then move on): 
1. filter alone -> just the expensive items 
2. filter + map -> price*qty for each expensive item 
3. filter + map + reduce -> single total number 
*/
// let cart = [ 
//     { name: "Pen", price: 20, qty: 3 }, 
//     { name: "Headphone", price: 800, qty: 1 }, 
//     { name: "Notebook", price: 50, qty: 2 }, 
//     { name: "Watch", price: 1500, qty: 1 }, 
// ]

// const getExpensiveItemsTotal = (cart, minPrice) => {
//     let total = cart
//     .filter(product => product.price >= minPrice)
//     .map((product) => (product.price * product.qty))
//     .reduce((accumulator, currentValue) => accumulator + currentValue, 0);

//     //     let filteredProducts = cart.filter(product => product.price >= minPrice);
//     // // console.log(filteredProducts);
//     // let modifiedProducts = filteredProducts.map(
//     //     (product) => (product.price * product.qty)
//     // );
//     // // console.log(modifiedProducts);
//     // let total =modifiedProducts.reduce(
//     //     (accumulator, currentValue) => accumulator + currentValue
//     // ,0);
//     // console.log(modifiedProducts);
//     return total;
// };
// console.log(getExpensiveItemsTotal(cart,500));

//======================= Closures assignment life =============================
/* Assignment Life (Closures)
Real-Life scenario: On Programming Hero, every student gets 3 LIVES. Each time you submit an assignment LATE for 60 marks, you Lose 1 Life.
When Lives hit 0, you can't submit Late assignment for 60 marks. You want ONE function that can create a fresh, independent Life-counter.
createLifeCounter() — returns a function. Every time you coll that returned function (on a Late submission), it decreases a PRIVATE times count by 1 and returns the remaining Lives. There is NO global variable storing Lives — it Lives only inside the closure.
Input: const rahinLives = createLifeCounted); 
rahimLives(); // Late submission
rahimLives(); // late submission
Output: 2 1 
*/
// const createLifecounter = () => {
//     let lives = 3;
//     return () => {
//         lives--;
//         // console.log(lives);
//         return lives;
//     }
// }
// let rabimLives = createLifecounter();
// let rohanLives = createLifecounter();
// let ratulLives = createLifecounter();
// let rayhanLives = createLifecounter();

// console.log("Rabim: ", rabimLives());
// console.log("Rohan: ", rohanLives());
// console.log("Ratul: ", ratulLives());
// console.log("Ratul: ", ratulLives());
// console.log("Rayhan: ", rayhanLives());
// console.log("Rayhan: ", rayhanLives());
// console.log("Rohan", rohanLives());
// console.log("Rabim: ", rabimLives());
// console.log("Rohan: ", rohanLives());

//==================== callbacks Custom sort and mutation fix =========================
/*Problem 1; Custom Sort = Descending Numbers
sortDescending(nums) - sort an array of numbers from Largest to smallest, using a comparetor callback passed to .sort(). Return a NEW array — don't mutate the original nums array.
Input: [1, 10, 2, 25, 3]
Output: [25, 18, 3, 2, 1] 
*/
// const sortDescending = (nums) => {
//     // console.log(nums);
//     const arr2 = [...arr];
//     const sortedNumbers = arr2.sort((a,b) => {
//         // return a-b; //ascending order
//         return b-a; //descending order
//     });
//     return sortedNumbers;
// }
// const arr = [1, 10, 2, 25, 3];
// console.log(sortDescending(arr));
// console.log("Numbers before function call: ", arr);


/* Problem 2: Fix the Mutation Bug — Discount Preview 
previewDiscount(cart) — should return a NEW array showing what each cart item's price WOULD be after a 10% discount, WITHOUT changing Other original cart. The buggy version below accidentally mutates the original objects because objects/arrays are passed by REFERENCE 
— writing to item.price inside map() edits the very same object the original cart array points to.
Input: cart = [ { name: "Pen", price: 10 }, { name: "Bag", price: 580 }, ]
Output (new array; original cert price fields unchanged): [ { name: "Pen", price: 98 }, { name; "Bog", price: 45@ }, ] */
// Buggy version (for Live demo) - log cart before/after and watch the 
// ORIGINAL prices change even though we only meant to "preview".

// Buggy version
// const previewDiscount = (cart) => {
//     return cart.map((item) => {
//         item.price = item.price -item.price * 0.1;
//         return item;
//     });
// };

// let cart = [
//      { name: "Pen", price: 10 }, 
//      { name: "Bag", price: 500 }, 
// ];

// console.log("Beafore: ", cart);
// console.log("Preview: ", previewDiscount(cart));
// console.log("After", cart);

// fixed version
// const previewDiscount = (cart) => {
//     return cart.map((item) => {
//         item = item.price -item.price * 0.1;
//         return item;
//     });
// };

// let cart = [
//      { name: "Pen", price: 100 }, 
//      { name: "Bag", price: 500 }, 
// ];

// console.log("Beafore: ", cart);
// console.log("Preview: ", previewDiscount(cart));
// console.log("After", cart);

//fixed version-2
const previewDiscount = (cart) => {
    const updatedCart = cart.map((item) => {
        // console.log("item: ", item);
        return {
            // name: item.name;
            // color: item.color;
            ...item,
            price: item.price - (item.price * 0.1),
        };
    });
    // console.log(updatedCart, "updatedCart");
    return updatedCart;
};

let cart = [
     { name: "Pen", color: "Blue", price: 100 }, 
     { name: "Bag", color: "Red", price: 500 }, 
];

console.log("Beafore: ", cart);
console.log("Preview: ", previewDiscount(cart));
console.log("After", cart);

