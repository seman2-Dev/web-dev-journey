// For learning OOP go to: https://phi-lab-next.vercel.app/lab/oop/why-objects

// const name: string = "John Doe";
// console.log(`Hello, ${name}! Welcome to TypeScript.`);

class Person {
    name: string; age: number; email: string; // Optional property
// Constructor to initialize the properties of the Person class
    constructor(name: string, age: number, email: string) {
        this.name = name;
        this.age = age;
        this.email = email;

    }
// Instance method to greet the person
    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}
const person1 = new Person("Alice", 30, "alice@example.com");
person1.greet(); // Output: Hello, my name is Alice and I am 30 years old.

// 


