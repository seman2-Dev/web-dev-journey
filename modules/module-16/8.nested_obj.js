// const user = {
//     name: "simon",
//     age: 30,
//     something: [30,565,35,35,78],
//     company: {
//         name: "programing hero",
//         establised: "12-04-2019"
//     }
// }
// console.log(user.age, user.something, user.company);
// const key = "company";
// console.log(user[key]);

const user1 = {
    name: "simon",
    age: 30,
    something: [30,565,35,35,78],
    company: {
        name: "programing hero",
        establised: "12-04-2019",
        address: {
            location: "Mirpur Dhaka",
            street: "something"
        }
    },
}
const key = "company";
console.log(user1.company.name, user1.company.address.location);
console.log(user1?.company?.name, user1?.company?.address?.location);

