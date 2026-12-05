// Problem-1: Write a function that takes an age as input and returns the ticket price based on the following criteria:
const getTicketPrice = (age:number):number => {
    if (age < 5) 
        return 0;
    else if (age >= 5 && age <= 12) 
        return 100;
    else if (age >= 13 && age <= 59) 
        return 200;
    else 
        return 120;
}
// console.log(getTicketPrice(4)); // 0
// console.log(getTicketPrice(10)); // 100
// console.log(getTicketPrice(30)); // 200
// console.log(getTicketPrice(70)); // 120

// Problem-2: Write a function that takes a stock level as input and returns the stock status based on the following criteria:
const getStockStatus = (stock:number):string => {
    if (stock === 0){ 
        return "Out of Stock";
    } else if(stock >= 1 && stock <= 5){
        return "Almost Sold Out";
    } else if (stock >= 6 && stock <= 20){
        return "Available";
    } else 
        return "In Stock";
}
// console.log(getStockStatus(0)); // "Out of Stock"
// console.log(getStockStatus(3)); // "Almost Sold Out"
// console.log(getStockStatus(15)); // "Available"
// console.log(getStockStatus(25)); // "In Stock"

// Problem-3: Write a function that takes a user object as input and returns a formatted string with the user's information.
const formatUserProfile = (user: User): string => {
    return `${user.name} is a ${user.age} year old lives in ${user.city}`;
}

interface User {
    name: string;
    age: number;
    city: string;
    email?: string;
}

const user1: User = { name: "Fanim", age: 22, city: "Dhaka", email: "fanim@example.com" };
// console.log(formatUserProfile(user1)); // "Fanim is a 22-year-old lives in Dhaka"

// problem-4: Write a function that takes an array of cart items and returns the total cost.
const calculateCartTotal = (cartItems: CartItem[]): number => {
    let total = 0;
    for (const item of cartItems) {
        total += item.price * item.quantity;
    }
    return total;
}
interface CartItem {
    name: string;
    price: number;
    quantity: number;
}
const cart: CartItem[] = [
    { name: "Item 1", price: 10, quantity: 2 },
    { name: "Item 2", price: 20, quantity: 1 },
    { name: "Item 3", price: 5, quantity: 5 }
];
// console.log(calculateCartTotal(cart)); // 65

/*
 Problem-5: Write a function that takes a student object as input and returns the student object, calculate the average of all marks, determine whether the student passed, 
and return a new object containing name, average, and result. */
const getStudentResult = (student: Student): StudentResult => {
    const totalMarks = student.marks.reduce((acc, mark) => acc + mark, 0);
    const average = totalMarks / student.marks.length;
    const result = average >= 40 ? "Pass" : "Fail";
    return { name: student.name, average, result };
}

interface Student {
    name: string;
    marks: number[];
}

interface StudentResult {
    name: string;
    average: number;
    result: string;
}

const student1: Student = { name: "John", marks: [70, 80, 90] };
// console.log(getStudentResult(student1)); // { name: "John", average: 80, result: "Pass" }

// Problem-6: Write a function that takes a role as input and returns whether the user has permission to edit content based on the following criteria:

type Role = "admin" | "editor" | "viewer";

const canEdit = (role: Role): boolean => {
    return role === "admin" || role === "editor";
}
// console.log(canEdit("admin")); // true
// console.log(canEdit("editor")); // true
// console.log(canEdit("viewer")); // false
// console.log(canEdit("guest")); // Error: Argument of type '"guest"' is not assignable to parameter of type 'Role'.

// Problem-7: Write a function that takes an array of products and a category, and returns all products in that category.
const findProduct = (products: Product[], category: string): Product[] => {
    return products.filter(product => product.category === category);
}

interface Product {
    name: string;
    category: string;
    price: number;
}

const products: Product[] = [
    { name: "iPhone 15", category: "Phone", price: 90000 },
    { name: "Galaxy S24", category: "Phone", price: 85000 },
    { name: "MacBook Pro", category: "Laptop", price: 120000 },
    { name: "Dell XPS", category: "Laptop", price: 120000 }
];
// console.log(findProduct(products, "Phone"));
// console.log(findProduct(products, "Laptop"));

// Problem-8: Write a function that takes a patient object as input and returns the patient's status based on the following criteria:
interface GeneralPatient {
    name: string;
    age: number;
    type: "general";
}
interface EmergencyPatient {
    name: string;
    age: number;
    type: "emergency";
    emergencyLevel: number; // Emergency level are: 1-Critical, 2-Serious, 3-Moderate
}
type Patient = GeneralPatient | EmergencyPatient;

const getPatientStatus = (patient: GeneralPatient | EmergencyPatient): string => {
    if (patient.type === "emergency" && patient.emergencyLevel === 1) {
        return "Critical Emergency";
    } else if (patient.type === "emergency" && patient.emergencyLevel === 2) {
        return "Serious Emergency";
    } else if (patient.type === "emergency" && patient.emergencyLevel === 3) {
        return "Moderate Emergency";
    } else {
        return "General Patient";
    }
};

const patient1: GeneralPatient = { name: "Rahim", age: 35, type: "general" };
const patient2: EmergencyPatient = { name: "Karim", age: 60, type: "emergency", emergencyLevel: 1 };
const patient3: EmergencyPatient = { name: "Hasan", age: 45, type: "emergency", emergencyLevel: 3 };
// console.log(getPatientStatus(patient1)); // "General Patient"
// console.log(getPatientStatus(patient2)); // "Critical Emergency"
// console.log(getPatientStatus(patient3)); // "Moderate Emergency"

// Problem-9:
interface Deposit {
    type: "deposit";
    amount: number;
}
interface Withdrawal {
    type: "withdrawal";
    amount: number;
}
type Transaction = Deposit | Withdrawal;

const processTransaction = (balance: number, transaction: Deposit| Withdrawal): number | string => {
    if (transaction.type === "deposit") {
        return balance + transaction.amount;
    } else if (transaction.type === "withdrawal" && transaction.amount > balance) {
        return "Insufficient balance";
    }
    else if (transaction.type === "withdrawal") {
        return balance - transaction.amount;
    } else {
        throw new Error("Invalid transaction type");
    }
};

const deposit: Deposit = { type: "deposit", amount: 2000 };
const withdrawal: Withdrawal = { type: "withdrawal", amount: 2000 };
const withdrawal2: Withdrawal = { type: "withdrawal", amount: 7000 };
// console.log(processTransaction(5000, deposit)); // 7000
// console.log(processTransaction(5000, withdrawal)); // 3000
// console.log(processTransaction(5000, withdrawal2)); // "Insufficient balance"
