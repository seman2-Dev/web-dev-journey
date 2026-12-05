const printUser = (user: { name: string; age: number }) => {
// console.log(`${user.name} is ${user.age} years old.`);
};
const user = { name: "Simon", age: 27 };
printUser(user);


const product = {
    name: "Laptop",
    price: 1000,
    isAvailable: true
};
const { name: productName, price: productPrice, isAvailable: productIsAvailable } = product;
// console.log(`${productName} costs $${productPrice} and is ${productIsAvailable ? "available" : "not available"}.`);

// 4. make a student array and count the students
const userArrays = ([
    { name: "Simon", age: 27 },
    { name: "John", age: 30 },
    { name: "Alice", age: 21 },
    { name: "Aice", age: 25 },
    { name: "Alicin", age: 23 },
]);
const studentCount = userArrays.length;
// console.log(`There are ${studentCount} students in the array.`);


// 5. make a tuple for a man with name and age
const man = ["Simon", 27] as const;
// console.log(`The man's name is ${man[0]} and he is ${man[1]} years old.`);


// 6. make a user object where name required and email optional
type User = {
    name: string;
    email?: string;
};
const user20: User = {
    name: "Simon",
    email: "simon@example.com"
};
// console.log(`User's name is ${user20.name}.`);
// console.log(`User's email is ${user20.email}.`);


// 7. checking even number
const isEven = (num: number): boolean => {
    return num % 2 === 0;
};
const numberToCheck = 4;
// console.log(`${numberToCheck} is ${isEven(numberToCheck) ? "even" : "odd"}.`);


//8. make a function which can take any numbers and sum them
const sumNumbers = (numbers: number[]):number => {
    let total = 0;
    for (const num of numbers) {
        total += num;
    }
    return total;
}
// console.log(`The sum of the numbers is ${sumNumbers([1, 2, 3, 4, 5])}.`);


//9.
const user100 = {
    name: "Simon",
    age: 27,
    email: "simon@example.com",
    skills: ["JavaScript", "TypeScript", "React"],
    activeStatus: true
}
const userInfo = ({ name, age, email, skills, activeStatus }: { name: string; age: number; email: string; skills: string[]; activeStatus: boolean }) => {
    // console.log(`User's name is ${name}.`);
    // console.log(`User's age is ${age}.`);
    // console.log(`User's email is ${email}.`);
    // console.log(`User's skills are ${skills.join(", ")}.`);
    // console.log(`User is ${activeStatus ? "active" : "inactive"}.`);
}
userInfo(user100);


export {};