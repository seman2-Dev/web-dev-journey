// For learning typescript go to https://www.typescriptlang.org/docs/handbook/intro.html

// For convert typescript file: tsc fileName - it will be create a file in fileName
// If we change in ts file and want to see the change in js then we need to convert the file with tsc
// Then: node FileName


// let items = "laptop";
// let student = ["simon", "salen", "sultan"];
// let price = 1020;
// // items = false;
// console.log(items);
// console.log(student);
// console.log(price);


/* =================================== Primitive data type ======================================
number, string, boolean, null, undefined, bigint, symbol */
// let district : string = "Rajshhi";
// district = "Natore";
// let stock : number = 290;
// stock = 234.50;
// stock = -504;
// // const isAvailable : boolean = false;
// // console.log(district);
// // console.log(stock);
// // console.log(isAvailable);


// Array --------------------------------------
// const books: string[] = ["Paradocical Sazid", "The Alchemist", "The Monk Who Sold His Ferrari"];
// const numbers : number[] = [12,34,56,77,43,78,48];
// const shoopingList : (string | number)[] = ["laptop", 23, "mouse", 45, "keyboard"];
// numbers.push(39);
// numbers.pop();
// // console.log(numbers);


// ===================== Object ===========================
const examine : {name:string, age:number, isPassed:boolean}= {
    name: "simon",
    age: 27,
    isPassed: true,
}
// examine.age = 30;
// console.log(student);


const books : {
    name: string,
    //name: "simon"   // literals --- (rarely used)
    author: string,
    price: number,
    pages: number,
    isUsed?: boolean   // Optional property
} = {
    name: "Paradocical Sazid",
    author: "Arif Azad",
    price: 70,
    pages: 168,
    // isUsed: true
}


// Tuples---------------------------------- [latitude, longitude]
const location : [number,number] = [23.456, 45];
const entries : [string,number] = ['age', 23];
//  console.log(location);
//  console.log(entries);


/* =================================== function =======================================
1. parameter, 2. return (string, boolean, number) / no return (void) */

function add (num1:number, num2:number) : number{
    const total = num1 + num2;
    return total;
}
const result = add(23,46);
// console.log(result);


function calculate (numbers: number[], tax: number, accountant?: string): boolean { 
    //if we don't need any return then use void
    return false;
}
// calculate([345,4655,45], 0.5, 'sinom')
// console.log(calculate);


const getLargeName = (name1:string, name2:string):string => {
    if (name1.length > name2.length) {
        return name1;
    } else {
        return name2;
    }
}
const largeName = getLargeName("simonist", "saleen");
// console.log(largeName);


// ------------------------------------------- map() ------------------------------------
// const marks: number[] = [23, 45, 67, 89, 90];
// const newMarks = marks.map((mark: number): number => mark + 5);
// console.log(newMarks);


// -------------------------------- destructuring ------------------------------
const users = {
    name: "simon",
    age: 27,
    isPassed: true
}
// const name = users.name;
// const age = users.age;
// const isPassed = users.isPassed;
// const {name, age, isPassed} = {name: "simon", age: 27, isPassed: true};
// const {age, isPassed: userIsPassed} = users;


// const userInfo = ["Hermis AI", 10];
// const [, userAge] = userInfo;


const aiModel = {
    name: "Ollama qwen2.5",
    version: 2.5,
    isAvailable: true,
    features: ["text generation", "image generation", "code generation"]
}
const {name: modelName, ...version} = aiModel;
// console.log(version);
   

// const numbers: number[] = [23, 45, 67, 89, 90];
// const [first, second, ...rest] = numbers;
// console.log(first);
// console.log(second);
// console.log(rest);


function calculateTax(price: number | string, tax: number): number {
    if (typeof price === "string") {
        price = parseFloat(price);
    }
    if (price === null || isNaN(price)) {
        throw new Error("Invalid price value");
    }
    return price * tax;
}
const totalTax = calculateTax(100, 0.5);
const totalTax2 = calculateTax("200", 0.5);
// console.log(totalTax);
// console.log(totalTax2);


// ---------------------------------------- null --------------------------------------
// const myWork: number | null = null;
// console.log(myWork);


//----------------------------------- any -------------------------------------
let myVariable: any = "Hello";
myVariable = 42;
myVariable = true;
myVariable = { name: "Simon", age: 27 };
// console.log(myVariable);


function buyBook(bookName: string, price: number, discount?: number): String {
    if (discount === undefined) {
        discount = 0; // Default discount if not provided
    }
    return `You bought the book "${bookName}" for $${price-discount}.`;
}
buyBook("The Alchemist", 15.99);



export{} // for toggle variable name error use: 1. export{}, 2. change variable name
