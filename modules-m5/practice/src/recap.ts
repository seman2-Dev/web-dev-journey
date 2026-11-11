/* Must recap for starting react:
1. Destructuring --- obj, array 
2. Spread operator --- obj, array 
3. filter(), map(), find(), includes()
4. Ternary operator
5. Logical && operator
6. Optional chaining operator (?.) / Nullish coalescing operator (??)
7. Promise
 */

// 1. Destructuring --- obj, array ------------------------
const person = {
  name: "John",
  age: 30,
  address: {
    city: "New York",
    country: "USA"
  }
};

// Object destructuring
const { name, age, address } = person;
console.log(name); // John
console.log(age); // 30
console.log(address.city); // New York

// Array destructuring
const numbers = [1, 2, 3, 4, 5];
const [first, second, ...rest] = numbers;
console.log(first); // 1
console.log(second); // 2
console.log(rest); // [3, 4, 5]

// 2. Spread operator --- obj, array --------------------------------
const newPerson = { ...person, age: 31 };
console.log(newPerson.age); // 31

const newNumbers = [...numbers, 6, 7];
console.log(newNumbers); // [1, 2, 3, 4, 5, 6, 7]

// 3. filter(), map(), find(), includes() -------------------------------
const filteredNumbers = numbers.filter(num => num > 2);
console.log(filteredNumbers); // [3, 4, 5]

const mappedNumbers = numbers.map(num => num * 2);
console.log(mappedNumbers); // [2, 4, 6, 8, 10]

const foundNumber = numbers.find(num => num === 3);
console.log(foundNumber); // 3

const includesNumber = numbers.includes(4);
console.log(includesNumber); // true

// 4. Ternary operator -------------------------------
const isAdult = age >= 18 ? "Yes" : "No";
console.log(isAdult); // Yes

// 5. Logical && operator -------------------------------
const isLoggedIn = true;
isLoggedIn && console.log("User is logged in"); // User is logged in

// 6. Optional chaining operator (?.) / Nullish coalescing operator (??) -------------------------------
const user = {
  profile: {
    name: "Alice"
  }
};

console.log(user.profile?.name); // Alice
// console.log(user.profile?.age ?? "Age not available"); // Age not available

// 7. Promise -------------------------------
const fetchData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const data = { id: 1, name: "Sample Data" };
      resolve(data);
    }, 1000);
  });
};

fetchData()
  .then(data => console.log(data)) // { id: 1, name: "Sample Data" }
  .catch(error => console.error(error));