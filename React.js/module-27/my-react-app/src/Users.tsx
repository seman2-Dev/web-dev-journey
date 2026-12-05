import UserCard from "./UserCard";

interface User {
  email: string;
  isLogin?: boolean;
}

const users: User[] = [
  { email: 'john@example.com', isLogin: true },
  { email: 'jane@example.com', isLogin: false },
  { email: 'bob@example.com', isLogin: true },
];


export default function Users() {
  return (
    <>
    <h1>Users</h1>
    <div>
        {
            users.map(user => <UserCard email={user.email} isLogin={user.isLogin} />)
        }
    </div>
    </>
  )
}



// export default function Users() {
//   return (
//     <>
//     <h1>Users</h1>
//     <div>
//         {
//             users.map(user => <li>{user.email}</li>)
//         }
//     </div>
//     </>
//   )
// }