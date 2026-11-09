// type Student = {
//     name: string,
//     roll: number,
//     major: string,
//     session: string,
//     cgpa?: number,
// }

// const student1 : Student = {
//     name: "sinom",
//     roll: 344365,
//     major: "Computer Science",
//     session: "2022-2023",
// }

// const student2 : Student = {
//     name: "John Doe",
//     roll: 123456,
//     major: "Mathematics",
//     session: "2021-2022",
//     cgpa: 3.8,
// }

// const student3 : Student = {
//     name: "Jane Smith",
//     roll: 789012,
//     major: "Physics",
//     session: "2020-2021",
//     cgpa: 3.9,
// }

// console.log(student1);
// console.log(student2);
// console.log(student3);

// Type in TypeScript --------------------------------------------
// type User = "Male" | "Female" | "Other";
// type Role = "Admin" | "User" | "Guest";

// type Product = {
//     id: number,
//     name: string,
//     price: number,
//     description?: string,
// }

// const products: Product[] = [{
//     id: 1,
//     name: "Laptop",
//     price: 999.99,
// },
// {
//     id: 2,
//     name: "Smartphone",
//     price: 499.99,
//     description: "A high-end smartphone with a great camera.",
// },
// {
//     id: 3,
//     name: "Headphones",
//     price: 199.99,
// }];

// console.log(products);


// Interface in TypeScript --------------------------------------------
// interface Employee {
//     name: string;
//     age: number;
//     email: string;
//     department?: string;
// }

// const mark: Employee = {
//     name: "Mark Smith",
//     age: 30,
//     email: "mark@example.com",
//     department: "Engineering"
// };

// const bill: Employee = {
//     name: "Bill Johnson",
//     age: 25,
//     email: "bill@example.com",
//     department: "Marketing"
// };

// const team : Employee[] = [mark, bill, {
//     name: "Mark Smith",
//     age: 30,
//     email: "mark@example.com",
//     department: "Marketing",
// }];

// //====================================================

// function displayEmployees(employee: Employee): void { // Function to display employee details
//         console.log(`Name: ${employee.name}`);
//         console.log(`Age: ${employee.age}`);
//         console.log(`Email: ${employee.email}`);
//         if (employee.department) {
//             console.log(`Department: ${employee.department}`);
//         }
// }
// displayEmployees({name: "Mark Smith", age: 30, email: "mark@gmail.com", department: "Engineering"});

// function printEmployeeDetails({name, age, email, department}: Employee): void { // Function to print employee details using destructuring
//     console.log(`Name: ${name}`);
//     console.log(`Age: ${age}`);
//     console.log(`Email: ${email}`);
//     if (department) {
//         console.log(`Department: ${department}`);
//     }
// }
// printEmployeeDetails({name: "Bill Johnson", age: 25, email: "bill@gmail.com", department: "Marketing"});
// printEmployeeDetails(mark);

// //================================================
// type user = "Admin" | "User" | "Moderator" | "Guest";
// interface User {
//     name: string;
//     role: user;
//     email: string;
// }
// interface Admin extends User {
//     role: "Admin";
//     permissions: string[];
// }
// interface Moderator extends User {
//     role: "Moderator";
//     permissions: string[];
// }
// interface Guest extends User {
//     role: "Guest";
// }
// const adminUser: Admin = {
//     name: "Alice",
//     role: "Admin",
//     email: "alice@example.com",
//     permissions: ["read", "write", "delete"]
// };


// Generic in TypeScript --------------------------------------------
// interface Response<T> {
//     status: number;
//     message: string;
//     data: T;
// }

// const handleResponse = <T>(response: Response<T>): void => {
//     console.log(`Status: ${response.status}`);
//     console.log(`Message: ${response.message}`);
//     console.log(`Data:`, response.data);
// };
// const transactionResponse: Response<{ transactionId: string; amount: number }> = {
//     status: 200,
//     message: "Transaction successful",
//     data: { transactionId: "abc123", amount: 100.5 }
// };
// handleResponse(transactionResponse);

// // Example usage with a specific type
// interface User {
//     id: number;
//     name: string;
// }

// const userResponse: Response<User> = {
//     status: 200,
//     message: "User fetched successfully",
//     data: { id: 1, name: "John Doe" }
// };
// handleResponse(userResponse);

// // Example usage with an array of users
// const usersResponse: Response<User[]> = {
//     status: 200,
//     message: "Users fetched successfully",
//     data: [
//         { id: 1, name: "John Doe" },
//         { id: 2, name: "Jane Smith" }
//     ]
// };
// handleResponse(usersResponse);

// function userStatus <T>(InitialValue: T): { getValue: (newValue?: T) => T } {
//     let value = InitialValue;
//     function getValue(newValue?: T){
//         value = newValue ?? value;
//         return value;
//     }
//     return { getValue };
// }
// userStatus<string>("Active");
// userStatus<number>(1);
// userStatus<boolean>(true);

// interface User {
//     name: string;
//     age: number;
//     email: string;
// }
// userStatus<User>({ name: "John Doe", age: 30, email: "john@example.com" });


// Enum in TypeScript ------------------- tsc > node ./dist/index.js -------------------------
// enum Day {
//     Friday,
//     Saturday,
//     Sunday,
//     Monday,
//     Tuesday,
//     Wednesday,
//     Thursday
// }
// const today: Day = Day.Friday;
// console.log(`Today is: ${Day[today]}`); // Output: Today is: Friday

// enum Color {
//     Red = "RED",
//     Green = "GREEN",
//     Blue = "BLUE"
// }
// const favoriteColor: Color = Color.Green;
// console.log(`My favorite color is: ${favoriteColor}`); // Output: My favorite color is: GREEN

// assertion in TypeScript ------“আমি জানি না value-এর ভিতরে কী type-এর data আছে।” -------------------------
// let value: unknown;
// // value.toUpperCase(); // Error: Object is of type 'unknown'.
// // value.toFixed(2); // Error: Object is of type 'unknown'.

// let myValue = value as string; // Type assertion to string
// const upperCaseValue = myValue.toUpperCase(); // Now it's safe to call string methods
// console.log(upperCaseValue); // Output: (depends on the actual value of 'value')

// const myNumber = value as number; // Type assertion to number
// const fixedValue = myNumber.toFixed(2); // Now it's safe to call number methods
// console.log(fixedValue); // Output: (depends on the actual value of 'value')

// let data: unknown;
// interface User {
//     name: string;
//     age: number;
//     email: string;
// }
// const userData = data as User; // Type assertion to User interface
// console.log(userData.name);

// // as const assertion in TypeScript ===== “এই value-টাকে যতটা সম্ভব literal এবং readonly হিসেবে রাখো।” -------------------------
// const kamrul : User = {
//     name: "Kamrul Hasan",
//     age: 25,
//     email: "kamrul@example.com"
// } as const;
// console.log(kamrul.name);



// Practice-------------
// type User = {
//     id: number,
//     name: string,
//     price: number
// }
// const Users: User = {
//         id: 2,
//         name: "Jane Smith",
//         price: 29.99
// }

// function getProduct(product:string):string {
//     return `${product} - $999`;
// }

// type Product = {
//     onBay: ()=> void{

//     };